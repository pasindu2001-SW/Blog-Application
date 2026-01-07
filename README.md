# React + Node (MERN) Blog Project

Fullstack blog application (React + Vite frontend, Node/Express + MongoDB backend) with file upload (AWS S3), JWT auth, categories, posts, and user profile/settings.

## Tech
- Frontend: React (Vite)
- Backend: Node.js, Express, MongoDB, Mongoose
- File storage: AWS S3
- Auth: JWT
- Email: nodemailer

## Repo layout
- [Backend](Backend/) — Express API
- [React-blog-project](React-blog-project/) — Frontend (Vite + React)

## Quick start

Prerequisites:
- Node.js >= 16
- MongoDB connection (local or hosted)
- AWS credentials if using S3

1. Backend
   - Copy and edit env variables (create `.env` based on your env example)
   - Install and run:
     ```bash
     cd Backend
     npm install
     npm start
     ```
   - Entry: [Backend/index.js](Backend/index.js) which loads [Backend/app.js](Backend/app.js).

2. Frontend
   - Install and run:
     ```bash
     cd React-blog-project
     npm install
     npm run dev
     ```
   - Frontend entry: [React-blog-project/src/main.jsx](React-blog-project/src/main.jsx)

API base: see [Backend/app.js](Backend/app.js) (API routes are mounted under `/api/v1`).

## Useful commands
- Backend: `npm start` (in /Backend)
- Frontend: `npm run dev` (in /React-blog-project)

## Important backend files & symbols
- Routes: [Backend/routes](Backend/routes/)
- Controllers: [Backend/controller](Backend/controller/)
- Auth middleware: [Backend/middlewares/isAuth.js](Backend/middlewares/isAuth.js)
- Error handler: [Backend/middlewares/errorHandler.js](Backend/middlewares/errorHandler.js)
- File upload middleware: [Backend/middlewares/upload.js](Backend/middlewares/upload.js)
- AWS helper: [Backend/utils/awsS3.js](Backend/utils/awsS3.js)
- Models: [Backend/models](Backend/models/)

## Frontend notes
- Axios instance: [React-blog-project/src/utils/axiosInstance.js](React-blog-project/src/utils/axiosInstance.js)
- Layouts: [React-blog-project/src/components/layout](React-blog-project/src/components/layout/)
- Context: [React-blog-project/src/components/context/AuthContex.jsx](React-blog-project/src/components/context/AuthContex.jsx)

## Environment variables (backend)
Set these in your backend environment file:
- `PORT` — server port
- `CONNECTION_URL` — MongoDB connection string
- `JWT_SECRET` — JWT signing secret
- `SENDER_EMAIL`, `EMAIL_PASSWORD` — for nodemailer
- `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_BUCKET_NAME`, `AWS_REGION` — for S3

## Tips
- Protected routes use the `isAuth` middleware.
- Errors are formatted by `errorHandler` in `middlewares`.
- File uploads are proxied to S3 via `utils/awsS3.js`.

## License
MIT
