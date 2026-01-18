export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">📚 BookStore</h3>
            <p className="text-gray-400">
              Your one-stop destination for all kinds of books.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/books" className="hover:text-white">
                  All Books
                </a>
              </li>
              <li>
                <a href="/books/add" className="hover:text-white">
                  Add Book
                </a>
              </li>
              <li>
                <a href="/login" className="hover:text-white">
                  Login
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Fiction</li>
              <li>Non-Fiction</li>
              <li>Science</li>
              <li>Technology</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-gray-400">
              Email: support@bookstore.com
              <br />
              Phone: +880 1234-567890
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 BookStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
