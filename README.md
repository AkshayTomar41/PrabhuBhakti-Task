# 🕉️ PrabhuBhakti – Modern Dynamic Landing Page

A high-performance, visually stunning **dynamic landing page** built using modern web technologies. This project demonstrates a scalable frontend architecture using **Next.js App Router**, dynamic API-driven sections, loading states, error handling, and a premium responsive UI.

---

## ✨ Features

* 🌐 **Dynamic Data-Driven Sections** – Hero, Ebooks, Courses, Webinars, Testimonials, Footer powered by APIs.
* 🚀 **Optimized Performance** – Built using Next.js App Router with Server Components.
* 🎨 **Premium UI/UX** – Modern responsive UI built with Tailwind CSS.
* ⌛ **Skeleton Loading** – Suspense-based loading states for better user experience.
* ⚠️ **Error Handling** – Error fallback UI and empty state handling.
* 📱 **Fully Responsive** – Works on Mobile, Tablet, and Desktop.
* 🔁 **Parallel Data Fetching** – Faster loading using Promise.all().
* 🧱 **Scalable Folder Structure** – Production-level project structure.

---

## 🛠️ Tech Stack

| Technology   | Use          |
| ------------ | ------------ |
| Next.js      | Framework    |
| React        | UI Library   |
| Tailwind CSS | Styling      |
| TypeScript   | Type Safety  |
| App Router   | Routing      |
| API Routes   | Backend APIs |
| Suspense     | Loading UI   |

---

## 🏛️ Project Structure

```
PrabhuBhakti-Task/
├── src/
│   ├── app/                # App Router (Pages & API Routes)
│   ├── components/         # Reusable Components
│   │   ├── UI/             # Skeleton, Error, Empty State
│   │   └── sections/       # Hero, Courses, Webinars, etc.
│   ├── lib/                # API Fetching Logic
│   └── types/              # TypeScript Types
├── public/                 # Images & Assets
├── .env.local              # Environment Variables
└── tailwind.config.js      # Tailwind Config
```

This structure follows **scalable production-level architecture**.

---

## 🚀 Getting Started

### 1. Clone Repository

```
git clone https://github.com/your-username/PrabhuBhakti-Task.git
cd PrabhuBhakti-Task
```

### 2. Install Dependencies

```
npm install
```

### 3. Environment Setup

Create a `.env.local` file and add:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 4. Run Project

```
npm run dev
```

Open: `http://localhost:3000`

---

## 🔧 Architecture Flow

```
User Request
     ↓
Next.js App Router
     ↓
Page Component
     ↓
Suspense Boundary
     ↓
API Fetch (lib/api.ts)
     ↓
 ┌───────────────┬───────────────┬───────────────┐
 │ Success       │ Error         │ Empty Data    │
 ↓               ↓               ↓
 Render UI       Error UI        Empty State UI
```

---

## ⚡ Performance Optimizations

* Server Components for faster rendering
* Parallel API fetching (Promise.all)
* Suspense-based loading UI
* Optimized images and assets
* Minimal client-side JavaScript
* Component-based architecture

---

## 🧠 What I Learned

* Next.js App Router Architecture
* Server vs Client Components
* Suspense and Error Boundaries
* API Fetching & Data Handling
* Scalable Folder Structure
* Performance Optimization
* Production-level project structure

---

## 🤝 Contributing

1. Fork the project
2. Create a new branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -m "Added new feature"`)
4. Push branch (`git push origin feature/new-feature`)
5. Create Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Akshay Tomar**

