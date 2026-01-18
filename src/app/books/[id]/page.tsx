"use client";

import { useQuery } from "@tanstack/react-query";
import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import axiosInstance from "@/lib/axios";
import { Book } from "@/types";
import { Button } from "@/components/ui/button";

export default function BookDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  const {
    data: book,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["book", id],
    queryFn: async () => {
      const response = await axiosInstance.get(`/books/${id}`);
      return response.data.data as Book;
    },
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="animate-pulse">
          <div className="h-96 bg-gray-200 rounded-lg mb-6" />
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-4" />
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-8" />
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-red-600">Book not found</p>
        <Link href="/books">
          <Button className="mt-4">Back to Books</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="relative h-96 md:h-[600px]">
          <Image
            src={book?.image}
            alt={book?.title}
            fill
            className="object-cover rounded-lg"
          />
        </div>

        <div>
          <h1 className="text-4xl font-bold mb-4">{book?.title}</h1>
          <p className="text-xl text-gray-600 mb-6">by {book?.author}</p>

          <div className="mb-6">
            <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {book?.category}
            </span>
          </div>

          <div className="mb-6">
            <span className="text-3xl font-bold text-blue-600">
              ${book.price}
            </span>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">Stock:</h3>
            <p className={book.stock > 0 ? "text-green-600" : "text-red-600"}>
              {book.stock > 0 ? `${book.stock} available` : "Out of stock"}
            </p>
          </div>

          <div className="mb-8">
            <h3 className="font-semibold mb-2">Description:</h3>
            <p className="text-gray-700 leading-relaxed">{book.description}</p>
          </div>

          <div className="flex gap-4">
            <Button size="lg" disabled={book.stock === 0}>
              Add to Cart
            </Button>
            <Link href="/books">
              <Button size="lg" variant="outline">
                Back to Books
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
