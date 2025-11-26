# BookVoice - Voice-Enabled Book Reading Platform

A comprehensive book reading platform with voice commands, global library access, and an integrated marketplace for buying, selling, and exchanging books.

## 🚀 Features

### Voice Command Navigation
- Hands-free navigation using Web Speech API
- Natural language commands: "go to library", "search fiction", "next page", etc.
- Real-time voice recognition with visual feedback

### Global Library
- Access diverse content from around the world
- Multiple language support
- Advanced search and filtering
- Category-based browsing
- Reading progress tracking

### Affordable Marketplace
- Buy, sell, and exchange books
- Multiple listing conditions (new, like-new, excellent, good, fair)
- Secure order management
- Mock payment integration (ready for real payment gateway)

### Admin Dashboard
- User management
- Book content management (CRUD)
- Marketplace oversight
- Analytics and reporting
- Review moderation

## 📁 Project Structure

```
book-reading-app/
├── backend/          # Express API (MVC pattern)
├── frontend/         # React website (Vite + Tailwind + Zustand)
└── admin/            # React admin dashboard
```

## 🛠️ Technology Stack

### Backend
- **Framework**: Express.js (MVC pattern)
- **Database**: MySQL
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Security**: helmet, cors

### Frontend Website
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3.x
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Voice API**: Web Speech API

### Admin Dashboard
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3.x
- **State Management**: Zustand
- **Charts**: Recharts
- **Routing**: React Router v6

## 📋 Prerequisites

- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd book-reading-app
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env with your MySQL credentials

# Run migrations
npm run migrate

# Seed database with sample data
npm run seed

# Start development server
npm run dev
```

The backend API will run on `http://localhost:5000`

### 3. Frontend Website Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Admin Dashboard Setup

```bash
cd admin

# Install dependencies
npm install

# Start development server
npm run dev
```

The admin dashboard will run on `http://localhost:5174`

## 🔑 Default Credentials

### Admin Access
- **Email**: admin@bookapp.com
- **Password**: admin123

### Test User
- **Email**: john@example.com
- **Password**: password123

## 🎤 Voice Commands

Once logged in, click the floating microphone button and use these commands:

### Navigation
- "go to library" - Navigate to the library page
- "go to marketplace" - Open the marketplace
- "go to profile" - View your profile
- "go home" - Return to homepage

### Search
- "search [query]" - Search for books (e.g., "search science fiction")
- "find [query]" - Alternative search command

### Reading Controls
- "next page" - Turn to the next page
- "previous page" - Go back one page
- "play audio" - Start audiobook playback
- "pause audio" - Pause audio playback

## 🗄️ Database Schema

### Core Tables
- **Users** - User accounts and authentication
- **Books** - Book catalog with metadata
- **Categories** - Book categorization
- **Authors** - Author information
- **BookAuthors** - Many-to-many relationship
- **MarketplaceListings** - Books for sale/exchange
- **Orders** - Purchase transactions
- **Reviews** - Book reviews and ratings
- **ReadingProgress** - User reading tracking

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Books
- `GET /api/books` - Get all books (with filters)
- `GET /api/books/:id` - Get book by ID
- `GET /api/books/featured` - Get featured books
- `POST /api/books/:id/progress` - Update reading progress
- `POST /api/books/:id/reviews` - Add book review

### Marketplace
- `GET /api/marketplace/listings` - Get all listings
- `POST /api/marketplace/listings` - Create listing
- `POST /api/marketplace/orders` - Create order
- `GET /api/marketplace/orders` - Get user orders

### Voice
- `POST /api/voice/command` - Process voice command

### Admin (Protected)
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/users` - Manage users
- `POST /api/admin/books` - Add book
- `GET /api/admin/orders` - View all orders

## 🎨 Design Features

### Modern UI/UX
- Glassmorphism effects
- Gradient buttons and text
- Smooth animations and transitions
- Responsive design for all devices
- Custom scrollbar styling

### Color Palette
- **Primary**: Blue tones (#0ea5e9 - #0284c7)
- **Secondary**: Purple accents (#a855f7 - #9333ea)
- **Background**: Gradient from slate to blue/purple

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes (frontend & backend)
- Admin role verification
- CORS configuration
- Helmet security headers

## 🚀 Production Deployment

### Backend
1. Set up MySQL database
2. Configure production environment variables
3. Run migrations
4. Deploy to hosting service (e.g., Heroku, DigitalOcean)

### Frontend & Admin
1. Build production bundles: `npm run build`
2. Deploy `dist` folder to static hosting (e.g., Netlify, Vercel)
3. Configure API base URL

## 📝 Notes

- **File Storage**: Currently using local storage for demo. Production should use cloud storage (AWS S3, Cloudflare R2)
- **Payment Integration**: Marketplace uses mock payments. Integrate Stripe or PayPal for production
- **Voice Commands**: Requires HTTPS in production for Web Speech API

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your needs.

## 📄 License

MIT License
