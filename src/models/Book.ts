import mongoose, { Schema, Model } from "mongoose";
import { Book } from "@/types";

interface BookDocument extends Omit<Book, "_id">, Document {}

const BookSchema = new Schema<BookDocument>(
  {
    title: {
      type: String,
      required: [true, "Please provide a book title"],
    },
    author: {
      type: String,
      required: [true, "Please provide an author name"],
    },
    description: {
      type: String,
      required: [true, "Please provide a description"],
    },
    price: {
      type: Number,
      required: [true, "Please provide a price"],
      min: 0,
    },
    image: {
      type: String,
      required: [true, "Please provide an image URL"],
    },
    category: {
      type: String,
      required: [true, "Please provide a category"],
    },
    stock: {
      type: Number,
      required: [true, "Please provide stock quantity"],
      min: 0,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const BookModel: Model<BookDocument> =
  mongoose.models.Book || mongoose.model<BookDocument>("Book", BookSchema);

export default BookModel;
