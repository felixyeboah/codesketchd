pub const Order = struct {
    drink: []const u8,
    cups: u32,
    total_cents: u32,
};

pub fn placeOrder(repo: anytype, drink: []const u8, cups: u32, unit_cents: u32) !usize {
    return repo.save(.{
        .drink = drink,
        .cups = cups,
        .total_cents = cups * unit_cents,
    });
}
