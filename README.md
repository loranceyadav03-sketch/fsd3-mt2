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
| GET/POST | `/api/events` | List/create events |
| GET/PUT/DELETE | `/api/events/:id` | Read/update/delete event |
| GET | `/api/events/:eventId/registrations` | List registrations for an event |
| GET/POST | `/api/registrations` | List/create student registrations |
| GET/PUT/DELETE | `/api/registrations/:id` | Read/update/delete registration |
| GET/POST | `/api/student-registrations` | Alias for registration list/create |
| GET/PUT/DELETE | `/api/student-registrations/:id` | Alias for registration read/update/delete |

## Extra Event and Student Registration schemas
These endpoints were added to satisfy the PDF evaluation/final-submission references to Event REST APIs and Student Registration REST APIs.

### Event
- `eventName`: required string
- `description`: required string
- `eventDate`: required date
- `location`: required string
- `category`: required string
- `organizer`: required string

### Student Registration
- `eventId`: required existing Event ObjectId
- `studentName`: required string
- `rollNumber`: required string
- `contactEmail`: required valid email
- `registrationDate`: required date, defaults to current date

One roll number may register only once per event.

## Render deployment
The repository includes `render.yaml` for a Render Blueprint.

1. Push this repository to GitHub.
2. In Render, create a new Blueprint from the GitHub repository.
3. Set `MONGODB_URI` to the MongoDB Atlas connection string for `CampusLostFoundDB`.
4. Set `VITE_API_URL` to the deployed backend URL plus `/api`, for example:
   `https://campus-lost-found-api.onrender.com/api`
5. Apply the Blueprint and wait for both services to finish deploying.

Render static-site rewrites send React Router paths such as `/items/:id` to `index.html`.

## Important
- Database: `CampusLostFoundDB`
- Collection: `items`
- New reports default to `Open`.
- Do not commit `.env`, `node_modules`, or database credentials.
- Footer displays the submitted student name and university roll number.
