```markdown
# ChitChat

A real-time chat application built with the MERN stack and Socket.io.

## Features
- Real-time messaging
- Online/offline user status
- JWT authentication
- Image sharing with Cloudinary
- Responsive UI

## Tech Stack
- **Frontend:** React, Tailwind CSS, DaisyUI, Zustand
- **Backend:** Node.js, Express.js, Socket.io
- **Database:** MongoDB

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/SakthiDurga/ChitChat-MERN-Chat-App-
   cd ChitChat-MERN-Chat-App-
   ```

2. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. Create a `.env` file in the `backend` folder:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. Run the app:
   ```bash
   # Backend
   cd backend && npm run dev

   # Frontend
   cd frontend && npm run dev
   ```
