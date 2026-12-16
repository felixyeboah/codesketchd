const std = @import("std");
const Order = @import("sale.zig").Order;

pub const MemoryRepo = struct {
    rows: std.ArrayList(Order),

    pub fn init(allocator: std.mem.Allocator) MemoryRepo {
        return .{ .rows = std.ArrayList(Order).init(allocator) };
    }

    pub fn deinit(self: *MemoryRepo) void {
        self.rows.deinit();
    }

    pub fn save(self: *MemoryRepo, order: Order) !usize {
        try self.rows.append(order);
        return self.rows.items.len;
    }

    pub fn find(self: *const MemoryRepo, id: usize) ?Order {
        if (id == 0 or id > self.rows.items.len) return null;
        return self.rows.items[id - 1];
    }
};
