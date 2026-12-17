# Blog API & Decoupled Clients

<div align="center">

A decoupled, multi-tier blogging platform built for The Odin Project's NodeJS curriculum: featuring a stateless RESTful backend API and two independent React frontends for readers and authors.

**Built with:**

![NodeJS](https://img.shields.io/badge/node.js-%2343853D.svg?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/express-%23000000.svg?style=for-the-badge&logo=express&logoColor=white) ![PostgreSQL](https://img.shields.io/badge/postgresql-%23316192.svg?style=for-the-badge&logo=postgresql&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white) ![Neon](https://img.shields.io/badge/Neon-00E599?style=for-the-badge&logo=neon&logoColor=black) ![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB) ![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white) ![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens) ![Passport](https://img.shields.io/badge/Passport-34E27A?style=for-the-badge&logo=passport&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwindcss&logoColor=white) ![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

[View Code](https://github.com/BatetDev/top-project-blog-api) - [Live API](https://top-project-blog-api-m96z.onrender.com/api) - [Reader App](https://top-project-blog-api-reader.vercel.app/) - [Author App](https://top-project-blog-api-author.vercel.app/)

</div>

## 📖 About

Blog API is an architectural demonstration of a headless, decoupled backend serving multiple independent frontend applications. Instead of monolithic server-side rendering, the system separates content management and consumption across three dedicated services.

The system consists of:

1. **RESTful API Backend (`/api`):** Hosted on [Render](https://render.com/) with relational database persistence on [Neon](https://neon.tech/). Handles data storage, business logic, authorization, and CORS enforcement.
2. **Public Reader Frontend (`/client-reader`):** Hosted on [Vercel](https://vercel.com/). A public web client where visitors can browse published articles and submit comments anonymously.
3. **Private Author Frontend (`/client-author`):** Hosted on [Vercel](https://vercel.com/). An administrative dashboard where authenticated authors can draft, publish, edit, and delete posts, as well as moderate user comments.

The application emphasizes headless architecture, stateless authentication, and relational data modeling:

- **Stateless JWT Authentication:** Authentication without server-side sessions. Passport.js uses a `JwtStrategy` to extract and cryptographically verify Bearer tokens from incoming HTTP `Authorization` headers.
- **Strict CORS Origin Whitelisting:** Express middleware configured with dynamic origin validation, enforcing the Same-Origin Policy and allowing requests only from authorized Vercel production domains and local development ports.
- **Relational Integrity & Cascade Deletes:** PostgreSQL models configured via Prisma 7 with `onDelete: Cascade` constraints. Deleting a post automatically wipes all associated comments in a single transaction.
- **Nested RESTful Routing:** Nested endpoints (`/api/posts/:postId/comments`) configured using Express `mergeParams: true` to preserve parent route parameters across router modules.
- **ESM-First Prisma 7 ORM:** Model definitions, PostgreSQL enum publication states (`DRAFT`, `PUBLISHED`, `ARCHIVED`), and queries powered by Prisma 7 using the `@prisma/adapter-pg` driver adapter.

Built as part of The Odin Project's NodeJS curriculum.

## 🌫️ Key Features

✅ Decoupled architecture: one central API serving two independent React Single Page Applications  
✅ Stateless authentication via JSON Web Tokens (JWT) stored in client `localStorage`  
✅ Passwords hashed using `bcryptjs` (10 salt rounds)  
✅ Protected routes guarded via Passport.js JWT strategy (`requireAuth` middleware)  
✅ Generic auth failure responses preventing user enumeration attacks  
✅ Draft system: published posts are public; draft posts remain strictly isolated to the author client  
✅ Nested comment system allowing anonymous user contributions  
✅ Relational cascade deletion: removing a post cleans up all linked comments automatically  
✅ Author moderation controls: inline comment deletion and instant post status toggling  
✅ Cross-Origin Resource Sharing (CORS) locked down to whitelisted origins

## 🛠 Built With

### Backend (`/api`)

- [Node.js](https://nodejs.org/) (ES Modules) runtime
- [Express](https://expressjs.com/) for RESTful routing and middleware
- [PostgreSQL](https://www.postgresql.org/) for relational data persistence
- [Prisma ORM (v7)](https://www.prisma.io/) with `@prisma/adapter-pg` and `pg`
- [Passport.js](https://www.passportjs.org/) & `passport-jwt` for Bearer token verification
- [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken) for token signing and verification
- [bcryptjs](https://github.com/dcodeIO/bcrypt.js) for password hashing
- [cors](https://github.com/expressjs/cors) for origin whitelisting
- [Neon](https://neon.tech/) serverless PostgreSQL in production
- [Render](https://render.com/) web service hosting

### Frontends (`/client-reader` & `/client-author`)

- [React](https://react.dev/) for declarative component-based UI
- [Vite](https://vitejs.dev/) for tooling and bundling
- [React Router (v6)](https://reactrouter.com/) for client-side navigation
- [Tailwind CSS](https://tailwindcss.com/) for UI styling
- [Vercel](https://vercel.com/) for static frontend hosting

## 🧪 Getting Started

Requires Node.js 24.x and a PostgreSQL instance (local or Neon).

```bash
# Clone the repository
git clone https://github.com/BatetDev/top-project-blog-api.git

# Navigate to project root
cd top-project-blog-api
```

#### 1. Backend Setup (`/api`)

```bash
cd api
npm install
```

##### Configure environment variables

##### Create .env with DATABASE_URL, JWT_SECRET, and PORT (see below)

##### Apply migrations

```bash
npx prisma migrate dev
```

##### Generate Prisma client

```bash
npx prisma generate
```

##### Run backend development server (watches on port 3000)

```bash
npm run dev
```

#### 2. Reader Frontend Setup (`/client-reader`)

```bash
cd ../client-reader
npm install
```

##### Run reader client (port 5173)

```bash
npm run dev
```

#### 3. Author Frontend Setup (`/client-author`)

```bash
cd ../client-author
npm install
```

##### Run author client (port 5174)

```bash
npm run dev
```

##### Environment Variables (`api/.env`)

| Variable       | Purpose                                        |
| -------------- | ---------------------------------------------- |
| `DATABASE_URL` | PostgreSQL connection string (Neon or local)   |
| `JWT_SECRET`   | Secret key used to sign and verify Bearer JWTs |
| `PORT`         | Optional, defaults to `3000`                   |

##### Generate a secure JWT secret:

```bash
node -e "console.log(crypto.randomBytes(32).toString('hex'))"
```

## 📜 Credits

- Original project by: [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-blog-api)
