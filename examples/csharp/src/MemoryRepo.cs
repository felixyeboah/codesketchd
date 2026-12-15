namespace Cafe;

public sealed class MemoryRepo : IRepository
{
    private readonly List<Order> _rows = [];
    private readonly object _gate = new();

    public int Save(Order order)
    {
        lock (_gate)
        {
            _rows.Add(order);
            return _rows.Count;
        }
    }

    public Order? Find(int id)
    {
        lock (_gate)
        {
            if (id < 1 || id > _rows.Count) return null;
            return _rows[id - 1];
        }
    }
}
