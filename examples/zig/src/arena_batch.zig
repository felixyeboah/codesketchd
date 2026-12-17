const std = @import("std");
const sale = @import("sale.zig");
const MemoryRepo = @import("memory_repo.zig").MemoryRepo;

pub fn run(count: usize) !void {
    var arena = std.heap.ArenaAllocator.init(std.heap.page_allocator);
    defer arena.deinit(); // frees every order in the batch at once

    var repo = MemoryRepo.init(arena.allocator());
    var total_cents: u64 = 0;
    for (0..count) |_| {
        const id = try sale.placeOrder(&repo, "tea", 2, 250);
        if (repo.find(id)) |order| {
            total_cents += order.total_cents;
        }
    }
    std.debug.print("Processed {d} orders in an ArenaAllocator ({d} cents total)\n", .{ count, total_cents });
}
