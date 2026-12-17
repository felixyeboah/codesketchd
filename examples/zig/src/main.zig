const std = @import("std");
const arena_batch = @import("arena_batch.zig");
const menu_service = @import("menu_service.zig");
const orders_service = @import("orders_service.zig");

pub fn main() !void {
    var gpa = std.heap.GeneralPurposeAllocator(.{}){};
    defer _ = gpa.deinit();
    const allocator = gpa.allocator();

    const args = try std.process.argsAlloc(allocator);
    defer std.process.argsFree(allocator, args);

    if (args.len > 1 and std.mem.eql(u8, args[1], "batch")) {
        return arena_batch.run(10_000);
    }
    if (args.len > 1 and std.mem.eql(u8, args[1], "menu")) {
        return menu_service.serve(8081);
    }
    if (args.len > 1 and std.mem.eql(u8, args[1], "orders")) {
        return orders_service.serve(allocator, 8080);
    }

    const cups: u32 = 2;
    const price_cents: u32 = 250;
    std.debug.print("{d} teas for {d} cents\n", .{ cups, cups * price_cents });
}
