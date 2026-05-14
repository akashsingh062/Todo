import connectDB from "@/app/lib/db";
import User from "@/app/lib/models/userModel";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const POST = async (req) => {
    try {
        await connectDB();
        const { name, email, password } = await req.json();
        if (!name || !email || !password) {
            return NextResponse.json(
                { message: "Please provide name, email and password" },
                { status: 400 }
            );
        }

        const user = await User.findOne({ email });
        if (user) {
            return NextResponse.json(
                { message: "User already exists" },
                { status: 400 }
            );
        }
        const hashedPassword = await bcrypt.hash(String(password), 10);
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save()
        const token = jwt.sign({ id: newUser._id, email: newUser.email }, process.env.JWT_SECRET, { expiresIn: "7d" });

        const response = NextResponse.json(
            { message: "User created successfully", token },
            { status: 201 }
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
            { message: "Signup Failed" },
            { status: 500 }
        );
    }
}