# Campus Lost and Found Portal

Full Stack Development MT2 practical project.

## Tech stack
- React + Vite
- Node.js + Express
- MongoDB + Mongoose

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas connection string

## 1. Backend setup
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set your MongoDB connection string:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/CampusLostFoundDB
```
Start the backend:
```bash
npm run dev
```
API runs at `http://localhost:5000`.

## 2. Frontend setup
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

The frontend uses `/api` and Vite proxies it to `http://localhost:5000`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/items` | List items; supports `search`, `reportType`, `category` query parameters |
| POST | `/api/items` | Create item report |
| GET | `/api/items/:id` | Get one item |
| PUT | `/api/items/:id` | Update item fields/status |
| DELETE | `/api/items/:id` | Delete item |
| GET | `/api/dashboard` | Dashboard statistics |

## Important
- Database: `CampusLostFoundDB`
- Collection: `items`
- New reports default to `Open`.
- Do not commit `.env`, `node_modules`, or database credentials.
- Replace the footer placeholder with your name and university roll number before submission.
