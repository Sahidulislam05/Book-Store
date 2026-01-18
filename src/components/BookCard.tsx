import Link from "next/link";
import Image from "next/image";
import { Book } from "@/types";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Button } from "./ui/button";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition">
      <CardHeader className="p-0">
        <div className="relative h-64 w-full">
          <Image
            src={book.image}
            alt={book.title}
            fill
            className="object-cover"
          />
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <h3 className="font-bold text-lg mb-1 line-clamp-1">{book.title}</h3>
        <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">
          {book.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-blue-600">${book.price}</span>
          <span className="text-sm text-gray-500">Stock: {book.stock}</span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Link href={`/books/${book._id}`} className="w-full">
          <Button className="w-full">View Details</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
