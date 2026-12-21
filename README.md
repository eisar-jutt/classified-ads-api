# Classified Ads REST API

A REST API backend for a marketplace where users can publish, browse, search and save classified advertisements. Built with Node.js, Express and MongoDB.
## Live Deployed API
- **Base URL:** https://classified-ads-api.vercel.app
- **API Docs / Root:** https://classified-ads-api.vercel.app/api

## Features
- Register/login with bcrypt password hashing and JWT authentication
- Protected user profile read/update endpoints
- Category and subcategory management (admin-protected writes)
- Ads CRUD with seller ownership checks
- Favorites: add, remove and list
- Search by text; filter by category, location and price range
- Pagination, request validation, centralized error handling, Helmet and CORS

## Tech stack
Node.js 18+, Express 5, MongoDB/Mongoose, JWT, bcryptjs, express-validator, Postman.

## Folder structure
```text
job-portal-api/ (rename folder to classified-ads-api if desired)
├── postman/Classified-Ads-API.postman_collection.json
├── src/config/
├── src/controllers/
├── src/middleware/
├── src/models/
├── src/routes/
├── src/utils/
├── src/validators/
├── .env.example
├── package.json
└── README.md
```

## Setup
1. Install Node.js 18 or newer and MongoDB (local or Atlas).
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `MONGO_URI` and a long random `JWT_SECRET`.
4. Run `npm start`. The API listens on `PORT` (default 5000).

## Environment variables
`PORT=5000`
`MONGO_URI=mongodb+srv://...`
`JWT_SECRET=replace-with-a-long-random-secret`
`ADMIN_EMAIL=your-admin-email@example.com` (optional; this email receives admin role at registration)

## API endpoints
| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Login and receive JWT |
| GET | `/api/users/me` | Yes | View profile |
| PUT | `/api/users/me` | Yes | Update profile |
| GET | `/api/categories` | No | List categories and subcategories |
| POST | `/api/categories` | Admin | Create category/subcategory |
| PUT/DELETE | `/api/categories/:id` | Admin | Update/delete category |
| GET | `/api/ads` | No | Search/filter/paginate ads |
| GET | `/api/ads/:id` | No | Ad details |
| POST | `/api/ads` | Yes | Create ad |
| PUT/DELETE | `/api/ads/:id` | Owner/Admin | Update/delete ad |
| GET | `/api/favorites` | Yes | List favorites |
| POST | `/api/favorites/:adId` | Yes | Add favorite |
| DELETE | `/api/favorites/:adId` | Yes | Remove favorite |
| GET | `/health` | No | Health check |

Search example: `/api/ads?q=phone&category=CATEGORY_ID&location=Karachi&minPrice=1000&maxPrice=50000&page=1&limit=10`

## Postman
Import `postman/Classified-Ads-API.postman_collection.json`. Set collection variable `baseUrl` to the deployed API URL and `token` after login. Set collection variable `baseUrl` to the deployed API URL and `token` after login.

## Admin setup
Set `ADMIN_EMAIL` before registering the matching account. Only that account receives the admin role and can create/update/delete categories. Never expose this email setting or JWT secret publicly.

## Deployment
Deploy on Render or Railway with build command `npm install`, start command `npm start`, and environment variables `MONGO_URI`, `JWT_SECRET`, and `NODE_ENV=production`. **Live API URL: Not deployed yet.** Replace this line with the real public URL after deployment.

## Academic note
This project is adapted as a Classified Ads API. Test all routes with your own MongoDB database and credentials before submission.
