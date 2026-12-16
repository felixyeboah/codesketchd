const std = @import("std");
const sale = @import("sale.zig");
const MemoryRepo = @import("memory_repo.zig").MemoryRepo;

test "empty repo returns null for missing id" {
    var repo = MemoryRepo.init(std.testing.allocator);
    defer repo.deinit();
    try std.testing.expectEqual(@as(?sale.Order, null), repo.find(1));
}

test "placeOrder saves receipt and returns id 1" {
    var repo = MemoryRepo.init(std.testing.allocator);
    defer repo.deinit();

    const id = try sale.placeOrder(&repo, "tea", 2, 250);
    try std.testing.expectEqual(@as(usize, 1), id);

    const saved = repo.find(id) orelse return error.TestUnexpectedResult;
    try std.testing.expectEqual(@as(u32, 500), saved.total_cents);
}
