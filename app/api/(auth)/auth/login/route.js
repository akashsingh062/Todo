import connectDB from "@/app/lib/db";
import User from "@/app/lib/models/userModel";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const POST = async (req) => {
    try {
        await connectDB();
        const { email, password } = await req.json();
        if (!email || !password) {
            return NextResponse.json(
                { message: "Please provide email and password" },
                { status: 400 }
            );
        }
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }
        const passwordMatch = await bcrypt.compare(String(password), user.password);
        if (!passwordMatch) {
            return NextResponse.json(
                { message: "Invalid password" },
                { status: 401 }
            );
        }
        const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" })

        const response = NextResponse.json(
            { message: "Login successful", token },
            { status: 200 }
        );
        response.cookies.set("auth_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 24 * 7,
            path: "/",
        });
        return response;
    } catch (error) {
        return NextResponse.json(
            { message: "Login Failed" },
            { status: 500 }
        );
    }
};
