const std = @import("std");

pub fn serve(port: u16) !void {
    const addr = try std.net.Address.parseIp4("127.0.0.1", port);
    var server = try addr.listen(.{ .reuse_address = true });
    defer server.deinit();
    std.debug.print("Menu service listening on http://127.0.0.1:{d}\n", .{port});

    var buf: [1024]u8 = undefined;
    while (true) {
        const conn = try server.accept();
        defer conn.stream.close();
        const n = conn.stream.read(&buf) catch continue;
        const req = buf[0..n];
        const reply = if (std.mem.startsWith(u8, req, "GET /tea "))
            "HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\nContent-Length: 3\r\n\r\n250"
        else
            "HTTP/1.1 404 Not Found\r\nContent-Length: 9\r\n\r\nNot found";
        _ = conn.stream.writeAll(reply) catch {};
    }
}
