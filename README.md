
# Aurelia Residences

An interactive 3D luxury real estate website built to showcase a premium residential project.

## Features

- Interactive 3D building visualization.
- Floor selection with highlighted floors.
- Apartment selection with property details.
- Apartment floor plan visualization.
- Interactive room tour with Living Room and Master Bedroom views.
- Contact form for booking a private viewing.
- Backend email integration using SMTP.

## Tech Stack

### Frontend
- Next.js
- React
- Three.js
- React Three Fiber
- React Three Drei
- CSS

### Backend
- Bun
- Elysia.js
- Nodemailer
- SMTP

## Project Structure

- `frontend/` – Next.js frontend application.
- `backend/` – Elysia backend and email functionality.

## Getting Started

### Prerequisites
- Bun installed
- Node.js installed

### 1. Run the Frontend

```bash
cd frontend
bun install
bun run dev
```

Open http://localhost:3000

### 2. Run the Backend

Open another terminal:

```bash
cd backend
bun install
bun run index.js
```

Backend runs at http://localhost:3001

### 3. Environment Variables

Create a `.env` file inside the backend folder:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-google-app-password
RECIPIENT_EMAIL=your-email@gmail.com
```

Replace the example values with your own credentials. Never upload your actual `.env` file or email password to GitHub.

## Contact

The contact form sends viewing requests through the backend email service.
