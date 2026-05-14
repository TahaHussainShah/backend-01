# 🌸 Bob & Blossom — Kids Fashion E-Commerce Platform

> Premium kids ethnic wear boutique platform — built with Next.js, Express.js, MongoDB & Cloudinary

---

## ✨ Project Overview

Bob & Blossom is a **production-grade, full-stack e-commerce platform** for a Pakistani kids fashion brand. Customers browse, customize, and order via WhatsApp. The admin panel provides full control over products, orders, customers, and media.

---

## 🛠 Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Frontend   | Next.js 14 (App Router) |
| Backend    | Express.js (Node.js)    |
| Database   | MongoDB Atlas           |
| Media      | Cloudinary              |
| Styling    | Tailwind CSS            |
| Animations | Framer Motion           |
| State      | Zustand (persist)       |
| Auth       | JWT                     |

---

## 📁 Project Structure

```
bob-and-blossom/
├── frontend/                    # Next.js App
│   └── src/
│       ├── app/
│       │   ├── page.tsx                 # Homepage
│       │   ├── shop/page.tsx            # Shop with filters
│       │   ├── product/[slug]/page.tsx  # Product detail
│       │   ├── cart/page.tsx            # Cart
│       │   ├── checkout/page.tsx        # Checkout + WhatsApp
│       │   └── admin/
│       │       ├── login/page.tsx       # Admin login
│       │       ├── page.tsx             # Dashboard
│       │       ├── products/page.tsx    # Product CRUD
│       │       ├── orders/page.tsx      # Order management
│       │       ├── customers/page.tsx   # Customer list
│       │       └── settings/page.tsx    # WhatsApp, videos, brand
│       ├── components/
│       │   ├── layout/          # Navbar, Footer
│       │   ├── home/            # Hero, Categories, Featured, CTA, Testimonials
│       │   ├── shop/            # ProductCard
│       │   └── ui/              # WhatsAppButton, Skeleton
│       ├── lib/                 # api.ts, whatsapp.ts, utils.ts
│       ├── store/               # cartStore.ts, adminStore.ts
│       └── types/               # TypeScript interfaces
│
└── backend/                     # Express.js API
    └── src/
        ├── models/              # Product, Order, Customer, Settings, Admin
        ├── controllers/         # Business logic per resource
        ├── routes/              # REST route definitions
        ├── middlewares/         # auth, errorHandler, notFound
        ├── config/              # database.js, cloudinary.js
        └── utils/               # AppError.js, seed.js
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)

---

### 1. Clone & Install

```bash
# Backend
cd bob-and-blossom/backend
npm install

# Frontend
cd ../frontend
npm install
```

---

### 2. Configure Backend Environment

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
NODE_ENV=development

# Get from MongoDB Atlas → Connect → Drivers
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/bob-and-blossom

# Any random strong string
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=30d

# Get from cloudinary.com → Dashboard
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Admin credentials
ADMIN_EMAIL=admin@bobandblossom.pk
ADMIN_PASSWORD=Admin@123

FRONTEND_URL=http://localhost:3000
```

---

### 3. Configure Frontend Environment

```bash
cd frontend
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_WHATSAPP_NUMBER=+923001234567
```

---

### 4. Seed the Database

```bash
cd backend
node src/utils/seed.js
```

This creates:
- ✅ Admin account (email + password from `.env`)
- ✅ Default site settings
- ✅ 6 sample products across all categories

---

### 5. Run Development Servers

```bash
# Terminal 1 — Backend (port 5000)
cd backend
npm run dev

# Terminal 2 — Frontend (port 3000)
cd frontend
npm run dev
```

Open:
- 🌐 **Frontend:** http://localhost:3000
- 🔐 **Admin Panel:** http://localhost:3000/admin/login
- 📡 **API:** http://localhost:5000/api/health

---

## 🔐 Admin Access

After seeding, log in at `/admin/login`:

| Field    | Value                       |
|----------|-----------------------------|
| Email    | `admin@bobandblossom.pk`    |
| Password | `Admin@123` (or from `.env`)|

---

## 📡 API Reference

### Products
| Method | Endpoint                     | Auth | Description           |
|--------|------------------------------|------|-----------------------|
| GET    | `/api/products`              | —    | List products (filter/sort/paginate) |
| GET    | `/api/products/categories`   | —    | Get category counts   |
| GET    | `/api/products/:id`          | —    | Product by ID         |
| GET    | `/api/products/slug/:slug`   | —    | Product by slug       |
| POST   | `/api/products`              | ✅   | Create product        |
| PUT    | `/api/products/:id`          | ✅   | Update product        |
| DELETE | `/api/products/:id`          | ✅   | Delete product + media|

**Query params for GET /api/products:**
```
?category=mehndi&sort=price-asc&page=1&limit=12&featured=true&search=lehenga
```

### Orders
| Method | Endpoint                     | Auth | Description         |
|--------|------------------------------|------|---------------------|
| POST   | `/api/orders`                | —    | Create order (public)|
| GET    | `/api/orders`                | ✅   | List orders         |
| GET    | `/api/orders/stats`          | ✅   | Dashboard stats     |
| GET    | `/api/orders/:id`            | ✅   | Order details       |
| PATCH  | `/api/orders/:id/status`     | ✅   | Update status       |

### Customers
| Method | Endpoint                      | Auth | Description         |
|--------|-------------------------------|------|---------------------|
| GET    | `/api/customers/lookup?email` | —    | Autofill by email   |
| GET    | `/api/customers`              | ✅   | List customers      |

### Upload (Admin only)
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| POST   | `/api/upload/image`   | Upload single image  |
| POST   | `/api/upload/images`  | Upload multiple images|
| POST   | `/api/upload/video`   | Upload video         |
| DELETE | `/api/upload/:pubId`  | Delete media         |

### Settings
| Method | Endpoint        | Auth | Description         |
|--------|-----------------|------|---------------------|
| GET    | `/api/settings` | —    | Get site settings   |
| PUT    | `/api/settings` | ✅   | Update settings     |

### Admin Auth
| Method | Endpoint           | Description       |
|--------|--------------------|-------------------|
| POST   | `/api/admin/login` | Login → JWT token |
| GET    | `/api/admin/me`    | Get current admin |
| GET    | `/api/admin/dashboard` | Dashboard stats|

---

## 🎨 Frontend Pages

### Public
| Route              | Description                           |
|--------------------|---------------------------------------|
| `/`                | Homepage — hero, categories, featured, testimonials, CTA |
| `/shop`            | Product grid with category filter + sort |
| `/shop?category=X` | Pre-filtered by category             |
| `/product/[slug]`  | Product detail — gallery, size/color/qty, add to cart |
| `/cart`            | Cart management                       |
| `/checkout`        | Checkout form + WhatsApp order        |

### Admin (requires login)
| Route                    | Description                   |
|--------------------------|-------------------------------|
| `/admin/login`           | Admin authentication          |
| `/admin`                 | Dashboard — stats + recent orders |
| `/admin/products`        | Full product CRUD with image upload |
| `/admin/orders`          | Order list + status management |
| `/admin/customers`       | Customer list                 |
| `/admin/settings`        | WhatsApp number, brand, videos |

---

## 📲 WhatsApp Order Flow

1. Customer fills checkout form
2. Frontend calls `POST /api/orders` → saved to DB
3. Customer data upserted into Customers collection (for future autofill)
4. `buildWhatsAppMessage()` creates formatted message with:
   - Customer name, phone, city, address
   - Full item list with sizes, colors, quantities
   - Total price
5. WhatsApp opens with prefilled message
6. Customer taps Send → order confirmed!

**Sample WhatsApp message:**
```
🌸 BOB & BLOSSOM — NEW ORDER 🌸
━━━━━━━━━━━━━━━━━━━━
👤 Customer Details
Name: Ayesha Khan
Email: ayesha@gmail.com
Phone: 0300-1234567
City: Lahore
Address: House 12, DHA Phase 5

━━━━━━━━━━━━━━━━━━━━
🛍️ Order Items

1. Bridal Lehenga Choli
   Size: 5-6Y
   Color: Rose Gold
   Qty: 1
   Price: PKR 8,500

━━━━━━━━━━━━━━━━━━━━
💰 Total: PKR 8,500
```

---

## 🗄 Database Models

### Product
```js
{ name, slug, description, price, originalPrice, category,
  sizes[], colors[{name, hex}], images[{url, publicId, alt}],
  video{url, publicId}, featured, inStock, tags[], rating, reviewCount }
```

### Order
```js
{ orderNumber, customer{name,email,phone,city,address,postalCode,notes},
  items[{product, productName, price, quantity, size, color}],
  totalAmount, status, whatsappSent }
```

### Customer
```js
{ name, email, phone, addresses[], totalOrders, totalSpent }
```

### Settings
```js
{ key:'global', whatsappNumber, heroVideo, featuredVideo,
  showcaseVideos[], brandName, tagline, instagramUrl, facebookUrl }
```

---

## ☁️ Cloudinary Setup

1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Go to Dashboard → copy Cloud Name, API Key, API Secret
3. Paste into `backend/.env`
4. Images are auto-optimized (`quality: auto, format: auto`)
5. Organized into folders: `bob-and-blossom/products/` and `bob-and-blossom/videos/`

---

## 🚢 Deployment

### Backend (Railway / Render)
1. Push backend folder to GitHub
2. Connect to Railway or Render
3. Add environment variables from `.env`
4. Build command: `npm install`
5. Start command: `npm start`

### Frontend (Vercel — recommended)
1. Push frontend folder to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_API_URL=https://your-backend.railway.app/api`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=+923001234567`
4. Deploy!

### MongoDB Atlas
1. Create cluster at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create database user
3. Whitelist IP: `0.0.0.0/0` (all IPs for cloud deployment)
4. Copy connection string to `MONGODB_URI`

---

## 🎨 Customization

### Brand Colors
Edit `frontend/tailwind.config.js` → `theme.extend.colors.brand`

### WhatsApp Number
Update in admin panel at `/admin/settings` — changes reflect immediately on all "Order via WhatsApp" buttons.

### Hero Video
Upload in admin panel at `/admin/settings` → Videos section. Falls back to animated gradient if no video is set.

### Adding Categories
1. Backend: add to Product model `category` enum
2. Frontend: add to `categoryLabels` and `categoryEmojis` in `src/lib/utils.ts`
3. Frontend: add to `CATEGORIES` array in `ShopPage`

---

## 🔒 Security Features

- JWT authentication for all admin routes
- Rate limiting (200 req/15min per IP)
- Helmet.js security headers
- CORS restricted to frontend URL
- Input validation on all POST/PUT routes
- Environment variables for all secrets
- bcrypt password hashing (12 rounds)

---

## 📦 Key Dependencies

### Backend
- `express` — web framework
- `mongoose` — MongoDB ODM
- `cloudinary` — media storage
- `multer` — file upload handling
- `jsonwebtoken` — JWT auth
- `bcryptjs` — password hashing
- `helmet` — security headers
- `express-rate-limit` — rate limiting
- `cors` — cross-origin resource sharing

### Frontend
- `next` 14 — React framework with App Router
- `framer-motion` — animations
- `zustand` — state management (cart + admin)
- `axios` — HTTP client
- `react-hot-toast` — notifications
- `tailwindcss` — utility-first CSS
- `lucide-react` — icons

---

## 🌸 Brand Identity

- **Primary color:** Rose `#E8426A`
- **Accent color:** Plum `#8B42BE`
- **Background:** Cream `#FDF8F3`
- **Display font:** Cormorant Garamond (elegant serif)
- **Body font:** DM Sans (clean sans-serif)
- **Accent font:** Alex Brush (calligraphic cursive)

---

## 📸 Credits

Built with ❤️ for Bob & Blossom — Dress Your Little Stars in Magic ✨

---

*Made in Pakistan 🇵🇰*
