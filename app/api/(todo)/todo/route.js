import connectDB from "@/app/lib/db";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import User from "@/app/lib/models/userModel";
import Todo from "@/app/lib/models/todoModel";

export const GET = async (req) => {
    try {
        await connectDB();

        const token = req.cookies.get("auth_token")?.value
        if (!token) {
            return NextResponse.redirect(new URL('/login', req.url))
        }
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decodedToken.id)
        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 })
        }
        const todos = await Todo.find({ user: user._id })
        return NextResponse.json({ message: "Success", todos }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: "Failed to get todo" }, { status: 500 })
    }
}

export const POST = async (req) => {
    try {
        await connectDB();
        const { title, description, category, priority, dueDate, completed } = await req.json();
        const token = req.cookies.get("auth_token")?.value
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decodedToken.id)
        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 })
        }

        const todo = await Todo.create({
            title,
            description,
            category,
            priority,
            dueDate,
            completed,
            user: user._id
        })
        return NextResponse.json({ message: "Success! Todo Created", todo }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: "Failed to create todo" }, { status: 500 })
    }
}