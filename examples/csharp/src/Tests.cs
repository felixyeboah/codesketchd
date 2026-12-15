namespace Cafe;

public static class OrderTests
{
    public static void RunAll()
    {
        SavesReceiptAndReadsItBack();
        MissingOrderReturnsNull();
        Console.WriteLine("All 2 tests passed.");
    }

    private static void SavesReceiptAndReadsItBack()
    {
        var repo = new MemoryRepo();
        int id = Sale.Place(repo, 2, 250);
        if (id != 1) throw new Exception($"Expected ID 1, got {id}");
        var saved = repo.Find(id);
        if (saved is null || saved.Total != 500)
            throw new Exception($"Expected 500 cents, got {saved?.Total}");
    }

    private static void MissingOrderReturnsNull()
    {
        var repo = new MemoryRepo();
        if (repo.Find(1) is not null)
            throw new Exception("Expected null for missing order #1");
    }
}
