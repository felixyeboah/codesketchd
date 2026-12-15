using Cafe;

var mode = args.Length > 0 ? args[0] : "cafe";
switch (mode)
{
    case "test":
        OrderTests.RunAll();
        break;
    case "menu":
        await MenuService.RunAsync();
        break;
    case "orders":
        await OrdersService.RunAsync();
        break;
    default:
        int cups = 2;
        int price = 250;
        Console.WriteLine($"{cups} teas for {cups * price} cents");
        break;
}
