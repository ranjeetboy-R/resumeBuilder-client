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

    // ✅ User protect
    if (pathname.startsWith("/user")) {
        if (!token || payloadData?.role !== "user") {
            return NextResponse.redirect(new URL("/auth/login", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/auth/login", "/user/:path*"],
};