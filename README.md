# Finance Backend Assessment - Jayant Kumar Dikshit

**Candidate:** Jayant Kumar Dikshit  
**UID:** 22BCS12406 | Chandigarh University  
**Tech Stack:** Node.js, Express, Prisma ORM, PostgreSQL (Supabase), Zod, JWT, Bcrypt.

---

## Project Summary

Maine ye backend system ek finance dashboard ke liye build kiya hai jisme Role-Based Access Control (RBAC) ka use kiya gaya hai. Iska main logic ye hai ki different users jaise Admin, Analyst aur Viewer apne roles ke hisab se hi data access kar sakein. Maine architecture ko clean rakhne ke liye Layered Structure (Routes, Controllers, Services) follow kiya hai taaki code maintainable rahe.

## My Approach and Logic

### 1. Security and RBAC

Maine ek custom middleware banaya hai jo JWT token verify karta hai aur check karta hai ki user ka role kya hai.

- **Admin:** Full access (Create, Update, Delete records).
- **Analyst:** Sirf records dekh sakta hai aur dashboard analytics access kar sakta hai.
- **Viewer:** Sirf basic dashboard data dekh sakta hai, koi changes nahi kar sakta.

### 2. Database and Aggregations

PostgreSQL ka use kiya hai Supabase ke through. Dashboard summary ke liye maine Prisma ki groupBy aur sum queries likhi hain jo runtime par Total Income, Expense aur Net Balance calculate karti hain. Isse manually loop chalane ki zaroorat nahi padti aur performance achi rehti hai.

### 3. Data Validation

Manual checks ki jagah maine Zod library use ki hai. Isse faida ye hai ki agar frontend se galat data (jaise negative amount ya invalid email) aata hai, toh backend use wahi rok deta hai aur clear error message deta hai.

---

## API Endpoints

### Auth

- **POST /api/auth/register** : New user sign-up (Default role: VIEWER).
- **POST /api/auth/login** : Secure login (Returns JWT token).

### Records (Protected by Roles)

- **GET /api/records** : List all entries (With category and type filters).
- **POST /api/records** : Add new entry (Admin Only).
- **PUT /api/records/:id** : Edit entry (Admin Only).
- **DELETE /api/records/:id** : Remove entry (Admin Only).

### Analytics

- **GET /api/dashboard/summary** : Get totals and category-wise breakdown (Admin and Analyst Only).

---

## Decisions and Tradeoffs

- **Why Prisma:** Maine Prisma choose kiya kyunki ye type-safety deta hai aur development fast ho jati hai. Professional projects mein ye maintainability badha deta hai.
- **Error Handling:** Maine ek global errorMiddleware banaya hai taaki har error ka response format same rahe (success: false, message: ...).
- **User Status:** Maine ek status field rakhi hai (ACTIVE/INACTIVE). Agar admin kisi user ko block karna chahe, toh wo database se status change karke access rok sakta hai.

---

## Setup Instructions

1. **Install Dependencies:** `npm install`

2. **Environment Setup:** Root folder mein `.env` file banayein aur ye variables daalein:
   `DATABASE_URL="your_supabase_url"`
   `JWT_SECRET="jayant_secret_22BCS12406"`
   `PORT=5000`

3. **Database Migration:** `npx prisma migrate dev --name init`

4. **Run Server:** `npm run dev`

---

Developed with focus on clean code and logical structure by Jayant Kumar Dikshit