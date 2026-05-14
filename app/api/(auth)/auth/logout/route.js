import connectDB from "@/app/lib/db";
import { NextResponse } from "next/server";


export const GET = async (req) => {
    
    try {
        connectDB()
        const response = NextResponse.json({ message: "Logout successful" }, { status: 200 });
        response.cookies.delete("auth_token");
        return response;
    } catch (error) {
        return NextResponse.json(
            { message: "Logout Failed" },
            { status: 500 }
        );
    }
}