import connectDB from "@/app/lib/db";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import User from "@/app/lib/models/userModel";
import Todo from "@/app/lib/models/todoModel";

export const DELETE = async (req, {params}) => {
    try {
        await connectDB();

        const { id } = await params;
        const token = req.cookies.get("auth_token")?.value
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decodedToken.id)
        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 })
        }
        const todo = await Todo.findById(id)
        if (!todo) {
            return NextResponse.json({ message: "Todo not found" }, { status: 404 })
        }
        if (todo.user.toString() !== user._id.toString()) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }
        await todo.deleteOne();
        return NextResponse.json({ message: "Success! Todo Deleted" }, { status: 200 })
    } catch (error) {
        console.log("error", error.message)
        return NextResponse.json({ message: "Failed to delete todo" }, { status: 500 })
    }
}   

export const PATCH = async (req, {params}) => {
    try {
        await connectDB();

        const { id } = await params;
        const { title, description, category, priority, dueDate, completed } = await req.json();

        const token = req.cookies.get("auth_token")?.value
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decodedToken.id)
        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 })
        }
        const todo = await Todo.findById(id)
        if (!todo) {
            return NextResponse.json({ message: "Todo not found" }, { status: 404 })
        }
        if (todo.user.toString() !== user._id.toString()) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }
        if(title) todo.title = title
        if(description) todo.description = description
        if(category) todo.category = category
        if(priority) todo.priority = priority
        if(dueDate) todo.dueDate = dueDate
        if(completed !== undefined) todo.completed = completed

        await todo.save();
        return NextResponse.json({ message: "Success! Todo Updated", todo }, { status: 200 })
    } catch (error) {
        console.log("error", error.message)
        return NextResponse.json({ message: "Failed to update todo" }, { status: 500 })
    }
}