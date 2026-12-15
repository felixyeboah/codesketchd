namespace Cafe;

public record Order(int Cups, int Total);

public interface IRepository
{
    int Save(Order order);
    Order? Find(int id);
}

public static class Sale
{
    public static int Place(IRepository repo, int cups, int price)
    {
        return repo.Save(new Order(cups, cups * price));
    }
}
