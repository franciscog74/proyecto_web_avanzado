import { NextRequest, NextResponse } from "next/server";
import { TOKEN_NAME } from "@/constants";

export default function Middleware(req: NextRequest) {
    const token = req.cookies.get(TOKEN_NAME)?.value;
    const { pathname } = req.nextUrl;
    if (pathname !== '/login' && pathname !== '/signup') {
        if (!token)
            return NextResponse.redirect(new URL("/login", req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: "/",
};