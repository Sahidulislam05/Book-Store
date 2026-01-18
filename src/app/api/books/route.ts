import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import BookModel from "@/models/Book";
import { auth } from "@/lib/auth";

// GET all books (public)
export async function GET() {
  try {
    await connectDB();

    const books = await BookModel.find({}).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: books,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST create new book (protected)
export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const body = await request.json();
    const book = await BookModel.create(body);

    return NextResponse.json({ success: true, data: book }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
