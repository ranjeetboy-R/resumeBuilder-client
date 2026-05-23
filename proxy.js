import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request) {
    const token = request.cookies.get("cvToken")?.value;
    const { pathname } = request.nextUrl;

    let payloadData = null;

    // ✅ Safe JWT verify
    try {
        if (token) {
            const secret = new TextEncoder().encode(process.env.JWT_SECRET);
            const { payload } = await jwtVerify(token, secret);
            payloadData = payload;
        }
    } catch (err) {
        payloadData = null;
    }


    // ✅ Admin redirect (login page se)
    if (
        token &&
        payloadData?.role === "admin" &&
        (pathname === "/auth/login" || pathname === "/")
    ) {
        return NextResponse.redirect(new URL("/admin", request.url));
    }

    // ✅ Admin protect
    if (pathname.startsWith("/admin")) {
        if (!token || payloadData?.role !== "admin") {
            return NextResponse.redirect(new URL("/auth/login", request.url));
        }
    }

    // --------------------------------------

    // ✅ User redirect (login page se)
    if (
        token &&
        payloadData?.role === "user" &&
        (pathname === "/auth/login" || pathname === "/")
    ) {
        return NextResponse.redirect(new URL("/user", request.url));
    }

    // ✅ User protect
    if (pathname.startsWith("/user")) {
        if (!token || payloadData?.role !== "user") {
            return NextResponse.redirect(new URL("/auth/login", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*", "/auth/login", "/", "/user/:path*"],
};