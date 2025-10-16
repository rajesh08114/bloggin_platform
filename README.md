Perfect 👍 You’ve already given all the right context. Here’s a clean, professional **README.md** you can directly include in your GitHub repo for your **Next.js + Cloudinary + Prisma (Drizzle ORM) Blogging Platform**.

I’ll format it in Markdown, with clarity and professionalism for evaluation or portfolio use.

---

# 📝 Blogging Platform

A modern, full-featured blogging platform built with **Next.js 15 (App Router)**, **Drizzle ORM**, **tRPC**, and **Cloudinary** for media management. It supports Markdown content editing, category management, and a responsive UI — all with type-safe APIs and schema validation.

---

## 🚀 Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/blog-platform.git
cd blog-platform
```

### 2️⃣ Install Dependencies

```bash
npm install
# or
yarn install
```

### 3️⃣ Set Up Environment Variables

Create a `.env` file in the project root with the following:

```env
DATABASE_URL="your_neon_postgres_connection_string"
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
NEXTAUTH_SECRET="any_random_secure_key"
```

### 4️⃣ Run Database Migrations

```bash
npx drizzle-kit generate
# or
npx drizzle-kit push
```

### 5️⃣ Start the Development Server

```bash
npm run dev
```

Your app should now be live at [http://localhost:3000](http://localhost:3000) 🎉

---

## 🧠 Tech Stack

| Layer            | Technology                  |
| ---------------- | --------------------------- |
| Framework        | **Next.js 15 (App Router)** |
| Database         | **PostgreSQL (Neon)**       |
| ORM              | **Drizzle ORM**             |
| API Layer        | **tRPC**                    |
| Validation       | **Zod**                     |
| State Management | **Zustand**                 |
| Query Management | **React Query** (via tRPC)  |
| Styling          | **Tailwind CSS**            |
| Content Editor   | **Markdown Editor**         |
| Image Hosting    | **Cloudinary**              |
| Language         | **TypeScript**              |

---

## ✅ Features Implemented

### 🧩 Priority 1 – Core Requirements (Must Have)

* [x] **Blog Post CRUD** (create, read, update, delete)
* [x] **Category CRUD**
* [x] **Assign multiple categories** to posts
* [x] **Blog listing page** showing all posts
* [x] **Individual post view page**
* [x] **Category-based filtering** on listing page
* [x] **Responsive navigation**
* [x] **Clean, minimal UI**

### ⚙️ Priority 2 – Expected Features (Should Have)

* [x] **Landing page** (Header/Hero, Features, Footer)
* [x] **Dashboard** for managing posts
* [x] **Draft vs Published** post status
* [x] **Loading and error states**
* [x] **Mobile-responsive design**
* [x] **Markdown-based content editor**

### ✨ Priority 3 – Bonus Features (Nice to Have)

* [x] **Full landing page** (Header, Hero, Features, CTA, Footer)
* [x] **Search functionality** for posts
* [ ] **Post statistics** (word count, reading time) – *Not implemented*
* [x] **Dark mode support**
* [x] **Image upload with Cloudinary**
* [x] **Post preview functionality**
* [x] **SEO meta tags**
* [x] **Pagination**

---

## 💡 Design & Implementation Decisions

* **Markdown Editor:** Chosen over a rich-text editor for simplicity, speed, and Markdown export compatibility.
* **Cloudinary Integration:** Enables fast, reliable image uploads and optimized delivery.
* **Drizzle ORM + Neon:** Lightweight, type-safe, and works seamlessly with serverless environments.
* **tRPC + Zod:** Ensures end-to-end type safety, no need for manual API schema definitions.
* **Next.js App Router:** Used for modern file-based routing and React Server Components.
* **Zustand:** Used only where lightweight global state management was necessary (e.g., theme toggling).
* **Tailwind CSS:** Ensures rapid, consistent styling and responsive layout building.

---

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

You are free to use, modify, and distribute this project for personal and commercial purposes, 
as long as you include the original copyright notice.


---

## 🧰 Troubleshooting Guide

Here are some common issues you might encounter while setting up or running the app — and how to fix them.

### ⚠️ 1. `DATABASE_URL` Errors
**Problem:**  
When running migrations or starting the dev server, you see:


Error: unable to connect to database

**Solution:**
- Double-check your `.env` file has a valid `DATABASE_URL`.  
- If using **Neon** or **Supabase**, ensure your project is *active* and not paused.  
- Run `npx drizzle-kit push` again to sync the schema.

---

### ⚠️ 2. Cloudinary Upload Not Working
**Problem:**  
Images fail to upload or you get a `401 Unauthorized` error.

**Solution:**
- Verify your `.env` contains correct:


NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

- Make sure these keys match your Cloudinary **dashboard** (not environment presets).  
- Check your Cloudinary account → **Settings → Security → "Unsigned uploads"** should be off unless you use signed uploads.

---

### ⚠️ 3. TypeScript or tRPC Type Errors
**Problem:**  
tRPC throws “Type mismatch” or “Expected input type” errors.

**Solution:**
- Ensure your **Zod schemas** match your frontend form data.  
- Restart the dev server — tRPC’s types are auto-generated at runtime.  
- Clear `.next` cache:
```bash
rm -rf .next && npm run dev

⚠️ 4. npx drizzle-kit push Fails

Problem:
You get Unknown database error or relation already exists.

Solution:

Run a reset:

npx drizzle-kit drop && npx drizzle-kit push


Or manually delete your local migration folder if it’s corrupted.

Make sure your PostgreSQL database credentials are correct.



