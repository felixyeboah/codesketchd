using System.Net;
using System.Text;

namespace Cafe;

public static class OrdersService
{
    private static readonly MemoryRepo Repo = new();
    private static readonly HttpClient Client = new() { Timeout = TimeSpan.FromSeconds(2) };

    public static async Task RunAsync()
    {
        using var listener = new HttpListener();
        listener.Prefixes.Add("http://127.0.0.1:8080/");
        listener.Start();

        while (true)
        {
            var ctx = await listener.GetContextAsync();
            var method = ctx.Request.HttpMethod;
            var path = ctx.Request.Url?.AbsolutePath ?? "";

            if (method == "GET" && path == "/ready")
            {
                await ReplyAsync(ctx.Response, 200, "ok\n");
                continue;
            }

            if (method == "GET" && path.StartsWith("/orders/"))
            {
                var ok = int.TryParse(path["/orders/".Length..], out int id);
                var row = ok ? Repo.Find(id) : null;
                if (row is null)
                {
                    await ReplyAsync(ctx.Response, 404, "Order not found\n");
                    continue;
                }
                await ReplyAsync(ctx.Response, 200, $"Order {id}: {row.Total} cents\n");
                continue;
            }

            if (method == "POST" && path == "/orders")
            {
                using var reader = new StreamReader(ctx.Request.InputStream);
                var raw = (await reader.ReadToEndAsync()).Trim();
                int cups = raw == "" ? 2 : (int.TryParse(raw, out int parsed) ? parsed : -1);
                if (cups < 1 || cups > 5)
                {
                    await ReplyAsync(ctx.Response, 400, "Send 1 to 5 cups\n");
                    continue;
                }

                try
                {
                    var text = (await Client.GetStringAsync("http://127.0.0.1:8081/tea")).Trim();
                    if (!int.TryParse(text, out int price) || price < 1 || price > 10000)
                        throw new InvalidOperationException("Bad price");
                    int id = Sale.Place(Repo, cups, price);
                    ctx.Response.Headers.Add("Location", $"/orders/{id}");
                    await ReplyAsync(ctx.Response, 201, $"Order {id}: {cups * price} cents\n");
                }
                catch
                {
                    await ReplyAsync(ctx.Response, 503, "Menu unavailable\n");
                }
                continue;
            }

            await ReplyAsync(ctx.Response, 404, "Not found\n");
        }
    }

    private static async Task ReplyAsync(HttpListenerResponse res, int status, string body)
    {
        res.StatusCode = status;
        var bytes = Encoding.UTF8.GetBytes(body);
        await res.OutputStream.WriteAsync(bytes);
        res.Close();
    }
}
