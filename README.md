# 📚 BookStore - Full-Stack E-Commerce Application

A modern, full-stack book e-commerce platform built with Next.js 15, TypeScript, MongoDB, and NextAuth.js. This application demonstrates a complete CRUD system with authentication, protected routes, and responsive design.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38B2AC)

---

## 🚀 Project Description

**BookStore** is a comprehensive e-commerce web application that allows users to browse, view, and manage books. The platform features user authentication (email/password and Google OAuth), public book browsing, detailed book views, and authenticated book creation functionality.

### Key Highlights:

- 🔐 Secure authentication with NextAuth.js (Credentials + Google OAuth)
- 📱 Fully responsive design for all devices
- 🎨 Modern UI with Shadcn UI components and Tailwind CSS
- ⚡ Optimized data fetching with TanStack Query
- 🗄️ MongoDB Atlas for cloud database
- 🔒 Protected routes for authenticated users
- 🎯 Type-safe development with TypeScript

---

## 🛠️ Tech Stack

### Frontend

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn UI
- **State Management:** TanStack Query
- **HTTP Client:** Axios
- **Notifications:** React Hot Toast

### Backend

- **API:** Next.js API Routes
- **Database:** MongoDB Atlas
- **ODM:** Mongoose
- **Authentication:** NextAuth.js v4
- **Password Hashing:** bcryptjs

---

## 📦 Setup & Installation

### Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (free tier)
- Google Cloud Console account (optional, for OAuth)

### Step 1: Clone the Repository

```bash
git clone https://github.com/Sahidulislam05/Book-Store
cd book-store
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Environment Configuration

Create a `.env.local` file in the root directory:

```bash
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/bookstore?retryWrites=true&w=majority

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<generate-with-openssl-rand-base64-32>

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=<your-google-client-id>
GOOGLE_CLIENT_SECRET=<your-google-client-secret>

# Feature Flags
NEXT_PUBLIC_GOOGLE_OAUTH_ENABLED=false  # Set to 'true' if using Google OAuth

# Environment
NODE_ENV=development
```

**Generate NEXTAUTH_SECRET:**

```bash
openssl rand -base64 32
```

### Step 4: MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user with password
4. Whitelist your IP address (use `0.0.0.0/0` for development)
5. Get your connection string and update `MONGODB_URI` in `.env.local`

### Step 5: Google OAuth Setup (Optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Client Secret to `.env.local`
7. Set `NEXT_PUBLIC_GOOGLE_OAUTH_ENABLED=true`

### Step 6: Run the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 🗺️ Route Summary

### Public Routes

| Route         | Description                                     |
| ------------- | ----------------------------------------------- |
| `/`           | Landing page with 7 sections                    |
| `/books`      | Browse all available books                      |
| `/books/[id]` | View detailed information about a specific book |
| `/login`      | User login page                                 |
| `/register`   | New user registration                           |

### Protected Routes (Authentication Required)

| Route        | Description               |
| ------------ | ------------------------- |
| `/books/add` | Add new book to the store |

### API Routes

| Endpoint                  | Method    | Description                       |
| ------------------------- | --------- | --------------------------------- |
| `/api/auth/[...nextauth]` | GET, POST | NextAuth authentication endpoints |
| `/api/register`           | POST      | User registration                 |
| `/api/books`              | GET       | Fetch all books                   |
| `/api/books`              | POST      | Create new book (protected)       |
| `/api/books/[id]`         | GET       | Fetch single book by ID           |

---

## ✨ Implemented Features

### 🏠 Landing Page (7 Sections)

1. **Hero Section** - Eye-catching welcome banner with CTA
2. **Popular Categories** - Featured book categories (Fiction, Non-Fiction, Science, Technology)
3. **Why Choose Us** - Value propositions (Vast Collection, Fast Delivery, Best Prices)
4. **How It Works** - 4-step process guide
5. **Testimonials** - Customer reviews and feedback
6. **Newsletter** - Email subscription form
7. **Call-to-Action** - Final conversion section

### 🔐 Authentication System

- **Email/Password Login** - Traditional credential-based authentication
- **Google OAuth** - One-click social login (optional)
- **User Registration** - New account creation with validation
- **Session Management** - JWT-based secure sessions
- **Protected Routes** - Middleware-based route protection
- **Auto Redirect** - Unauthenticated users redirected to login

### 📚 Book Management

#### Browse Books (`/books`)

- Grid layout with responsive cards
- Book information: title, author, description, price, stock
- Cover image display
- "View Details" button for each book
- Loading skeleton states
- Error handling

#### Book Details (`/books/[id]`)

- Large cover image
- Complete book information
- Category badge
- Stock availability status
- Price display
- "Add to Cart" button (disabled if out of stock)
- "Back to Books" navigation

#### Add Book (`/books/add`) - Protected

- Form validation with required fields
- Fields: title, author, description, price, image URL, category, stock
- Real-time form state management
- Success toast notification
- Auto-redirect after successful creation
- Error handling with user feedback

### 🎨 UI/UX Features

- **Responsive Design** - Mobile-first approach, works on all devices
- **Mobile Navigation** - Hamburger menu for small screens
- **Loading States** - Skeleton loaders during data fetch
- **Toast Notifications** - User feedback for actions
- **Modern Styling** - Gradient backgrounds, shadows, animations
- **Accessible Components** - Semantic HTML and ARIA labels
- **Sticky Navigation** - Always-visible navbar

### 🔧 Technical Features

- **Server-Side Rendering** - Next.js App Router
- **Client Components** - Interactive UI elements
- **API Routes** - RESTful backend endpoints
- **Database Connection Pooling** - Efficient MongoDB connections
- **Type Safety** - Full TypeScript coverage
- **Data Caching** - TanStack Query for optimal performance
- **Environment Variables** - Secure configuration management
- **Error Boundaries** - Graceful error handling

---

## 📂 Project Structure

```
book-store/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx          # Login page
│   │   │   └── register/page.tsx       # Registration page
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts  # NextAuth config
│   │   │   ├── register/route.ts       # User registration API
│   │   │   └── books/
│   │   │       ├── route.ts            # Get all/Create book
│   │   │       └── [id]/route.ts       # Get single book
│   │   ├── books/
│   │   │   ├── page.tsx                # Books list page
│   │   │   ├── [id]/page.tsx           # Book details page
│   │   │   └── add/page.tsx            # Add book page (protected)
│   │   ├── layout.tsx                  # Root layout with providers
│   │   ├── page.tsx                    # Landing page
│   │   ├── providers.tsx               # Query & Session providers
│   │   └── globals.css                 # Global styles
│   ├── components/
│   │   ├── ui/                         # Shadcn UI components
│   │   ├── Navbar.tsx                  # Responsive navigation
│   │   ├── Footer.tsx                  # Footer section
│   │   └── BookCard.tsx                # Book display card
│   ├── lib/
│   │   ├── mongodb.ts                  # MongoDB connection
│   │   ├── axios.ts                    # Axios configuration
│   │   └── utils.ts                    # Utility functions
│   ├── models/
│   │   ├── User.ts                     # User Mongoose model
│   │   └── Book.ts                     # Book Mongoose model
│   └── types/
│       ├── index.ts                    # TypeScript interfaces
│       └── next-auth.d.ts              # NextAuth type extensions
├── .env.local                          # Environment variables
├── next.config.js                      # Next.js configuration
├── tailwind.config.ts                  # Tailwind configuration
├── tsconfig.json                       # TypeScript configuration
└── package.json                        # Dependencies
```

---

## 🎯 Feature Explanations

### Authentication Flow

1. User registers with email/password or Google OAuth
2. Credentials are validated and password is hashed (bcryptjs)
3. User data is stored in MongoDB
4. On login, JWT token is generated
5. Token is stored in session cookies
6. Protected routes check session validity
7. Unauthorized users are redirected to login

### Data Fetching Strategy

- **TanStack Query** manages all server state
- Automatic caching reduces API calls
- Background refetching keeps data fresh
- Optimistic updates for better UX
- Loading and error states handled automatically

### Database Schema

**User Model:**

```typescript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  image: String (optional),
  timestamps: true
}
```

**Book Model:**

```typescript
{
  title: String,
  author: String,
  description: String,
  price: Number,
  image: String (URL),
  category: String,
  stock: Number,
  timestamps: true
}
```

### Security Measures

- Password hashing with bcryptjs (12 rounds)
- JWT-based session management
- CSRF protection via NextAuth
- Environment variable protection
- Input validation on client and server
- Protected API routes with session checks
- Secure cookie configuration

---

## 🧪 Testing the Application

### Test User Flow

1. **Visit Homepage** - Browse the landing page sections
2. **Register** - Create a new account at `/register`
3. **Login** - Sign in at `/login`
4. **Browse Books** - View all books at `/books`
5. **View Details** - Click any book to see full information
6. **Add Book** - Create a new book at `/books/add` (requires login)
7. **Logout** - Sign out from the navbar

### Sample Book Data

```json
{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "description": "A classic American novel set in the Jazz Age",
  "price": 12.99,
  "image": "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
  "category": "Fiction",
  "stock": 25
}
```

---

## 🚧 Troubleshooting

### Common Issues

**MongoDB Connection Error:**

```bash
# Check your MONGODB_URI in .env.local
# Ensure IP is whitelisted in MongoDB Atlas
# Verify database user credentials
```

**NextAuth Session Error:**

```bash
# Regenerate NEXTAUTH_SECRET
openssl rand -base64 32
# Ensure NEXTAUTH_URL matches your domain
# Clear browser cookies and restart server
```

**Build Errors:**

```bash
# Clear Next.js cache
rm -rf .next
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## 🔜 Future Enhancements

- 🛒 Shopping cart functionality
- 💳 Payment integration (Stripe)
- 📧 Email verification
- 🔍 Advanced search and filters
- ⭐ Book reviews and ratings
- 📊 Admin dashboard
- 📱 Mobile app (React Native)
- 🌐 Multi-language support

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js](https://next-auth.js.org/)
- [Shadcn UI](https://ui.shadcn.com/)
- [TanStack Query](https://tanstack.com/query)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

---

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the [Next.js documentation](https://nextjs.org/docs)
3. Open an issue on GitHub
4. Contact the development team

---

**Happy Coding! 🚀**
