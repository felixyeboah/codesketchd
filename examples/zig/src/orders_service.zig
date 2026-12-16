const std = @import("std");
const sale = @import("sale.zig");
const MemoryRepo = @import("memory_repo.zig").MemoryRepo;

fn fetchTeaPrice(allocator: std.mem.Allocator, menu_port: u16) ?u32 {
    const addr = std.net.Address.parseIp4("127.0.0.1", menu_port) catch return null;
    const stream = std.net.tcpConnectToAddress(addr) catch return null;
    defer stream.close();
    stream.writeAll("GET /tea HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n") catch return null;
    const raw = stream.readToEndAlloc(allocator, 4096) catch return null;
    defer allocator.free(raw);
    const sep = std.mem.indexOf(u8, raw, "\r\n\r\n") orelse return null;
    return std.fmt.parseInt(u32, std.mem.trim(u8, raw[sep + 4 ..], " \r\n"), 10) catch null;
}

pub fn serve(allocator: std.mem.Allocator, port: u16) !void {
    var repo = MemoryRepo.init(allocator);
    defer repo.deinit();

    const addr = try std.net.Address.parseIp4("127.0.0.1", port);
    var server = try addr.listen(.{ .reuse_address = true });
    defer server.deinit();
    std.debug.print("Orders service listening on http://127.0.0.1:{d}\n", .{port});

    var buf: [1024]u8 = undefined;
    var out_buf: [256]u8 = undefined;
    while (true) {
        const conn = try server.accept();
        defer conn.stream.close();
        const n = conn.stream.read(&buf) catch continue;
        const req = buf[0..n];

        if (std.mem.startsWith(u8, req, "POST /orders ")) {
            if (fetchTeaPrice(allocator, 8081)) |price| {
                const id = try sale.placeOrder(&repo, "tea", 2, price);
                const body = try std.fmt.bufPrint(&out_buf, "Order {d}: {d} cents", .{ id, 2 * price });
                var header_buf: [128]u8 = undefined;
                const header = try std.fmt.bufPrint(&header_buf, "HTTP/1.1 201 Created\r\nContent-Type: text/plain\r\nContent-Length: {d}\r\n\r\n", .{body.len});
                _ = conn.stream.writeAll(header) catch {};
                _ = conn.stream.writeAll(body) catch {};
            } else {
                _ = conn.stream.writeAll("HTTP/1.1 503 Service Unavailable\r\nContent-Length: 16\r\n\r\nMenu unavailable") catch {};
            }
        } else {
            _ = conn.stream.writeAll("HTTP/1.1 404 Not Found\r\nContent-Length: 9\r\n\r\nNot found") catch {};
        }
    }
}
