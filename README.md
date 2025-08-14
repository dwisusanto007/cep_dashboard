
# CEP Dashboard with Google OAuth

A modern admin dashboard built with React, Node.js, and Google OAuth integration.

## Features

- 📊 **Admin Dashboard** with AdminLTE theme
- 🔐 **Authentication System** (traditional login + Google OAuth)
- 👤 **User Management** 
- 📱 **Responsive Design**
- 🎨 **Modern UI Components**

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup
Make sure MongoDB is running on your system. The app will connect to:
```
mongodb://localhost:27017/cep_dashboard
```

### 3. Google OAuth Setup (Optional)

To enable Google login, you need to:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to "Credentials" and create "OAuth 2.0 Client IDs"
5. Add authorized redirect URIs:
   - `http://localhost:5000/auth/google/callback`
6. Copy the Client ID and Client Secret

### 4. Environment Configuration

#### Backend (.env in /server folder):
```env
MONGO_URI=mongodb://localhost:27017/cep_dashboard
PORT=5000

# Google OAuth Configuration (optional)
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
SESSION_SECRET=your_session_secret_here
```

#### Frontend (.env in root folder):
```env
# Google OAuth Configuration (optional)
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
```

### 5. Running the Application

#### Start Backend Server:
```bash
cd server
node app.cjs
```

#### Start Frontend Development Server:
```bash
npm run dev
```

#### Or run both simultaneously:
```bash
npm start
```

### 6. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## Default Login Credentials

For traditional login:
- **Username**: admin
- **Password**: password

## Project Structure

```
cep_dashboard/
├── src/                    # React frontend
│   ├── components/         # Reusable components
│   ├── pages/             # Page components
│   └── assets/            # Static assets
├── server/                # Node.js backend
│   ├── config/           # Database and passport config
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   └── app.cjs           # Server entry point
└── public/               # Public assets
```
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```

## Next Steps
- Implement authentication (login/logout)
- Build admin dashboard UI
- Connect to backend API (Node.js/Express)

Feel free to customize for your company requirements.
