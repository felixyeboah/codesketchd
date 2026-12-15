using System.Net;
using System.Text;

namespace Cafe;

public static class MenuService
{
    public static async Task RunAsync()
    {
        using var listener = new HttpListener();
        listener.Prefixes.Add("http://127.0.0.1:8081/");
        listener.Start();

        while (true)
        {
            var ctx = await listener.GetContextAsync();
            var path = ctx.Request.Url?.AbsolutePath;
            var (status, body) = (ctx.Request.HttpMethod, path) switch
            {
                ("GET", "/ready") => (200, "ok\n"),
                ("GET", "/tea") => (200, "250\n"),
                _ => (404, "Not found\n")
            };
            ctx.Response.StatusCode = status;
            var bytes = Encoding.UTF8.GetBytes(body);
            await ctx.Response.OutputStream.WriteAsync(bytes);
            ctx.Response.Close();
        }
    }
}
