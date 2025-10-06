<div align="center">

# AskAlpha 📈
AI-Powered Stock Analysis Platform - Get comprehensive insights, data-driven reports, and verified sources for smarter investment decisions.

</div><br /><hr /><br />

<div align="center">

## LIVE - DEMO 🌐

**UI** 👉 [LINK](https://askalpha-college-project.vercel.app/)

</div>

<br/><hr/><br/>

## Project Overview
AskAlpha is an **AI-powered stock analysis platform** that leverages advanced machine learning and financial data to provide investors with comprehensive, data-driven insights. The platform uses Google's Gemini AI to analyze market trends, news, and financial metrics to generate accurate predictions and recommendations.

## Features
1. **Backend Server**:
   - APIs for user authentication and stock analysis
   - **Email Verification** using OTP for secure account creation
   - **Password Reset** functionality with OTP
   - Stock analysis endpoints powered by Gemini AI
   - Secure user authentication and authorization using **JWT**
   - MongoDB integration for user data and analysis history

2. **Frontend Application**:
   - **React** and **Tailwind CSS** for a responsive and modern interface
   - Comprehensive landing page with animations and full-screen sections
   - User authentication forms (Login, Registration, Password Reset)
   - Stock analysis interface with real-time AI-powered reports
   - History tracking for previous analyses
   - Responsive design optimized for all devices

---

## Tech Stack
- **Backend**:
  - **Node.js**: Server-side runtime
  - **Express.js**: Framework for building APIs
  - **MongoDB**: NoSQL database for storing user data and analysis reports
  - **JWT**: Token-based authentication
  - **Gemini AI**: Google's AI for stock analysis
  - **Nodemailer**: Email service for OTP verification

- **Frontend**:
  - **React**: JavaScript library for building user interfaces
  - **Tailwind CSS**: Utility-first CSS framework for styling
  - **React Router**: Client-side routing
  - **Axios**: HTTP client for API calls
  - **React Toastify**: Notification system

---

## Installation and Setup

### Prerequisites
- Node.js installed
- MongoDB database setup
- Google Gemini API key
- A valid email address for testing email verification (e.g., Gmail SMTP)

### Backend Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/MannJadwani/askalpha-college-project.git
   ```
2. Navigate to the backend directory:
   ```bash
   cd server
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Configure environment variables:
   Create a `.env` file in the server directory and add:
   ```env
   PORT=4000
   MONGO_URI=<your-mongodb-uri>
   JWT_SECRET=<your-jwt-secret>
   SMTP_EMAIL=<your-email>
   SMTP_PASSWORD=<your-email-password>
   GEMINI_API_KEY=<your-gemini-api-key>
   ```
5. Start the backend server:
   ```bash
   npm run server
   ```
   The backend server will run on `http://localhost:4000`.

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   Create a `.env` file in the client directory and add:
   ```env
   VITE_BACKEND_URL=http://localhost:4000
   ```
4. Start the frontend application:
   ```bash
   npm run dev
   ```
   The frontend app will run on `http://localhost:5173`.

---

## Project Structure

### Backend
```
server/
├── config/             # Configuration files (email, database, Gemini)
├── controllers/        # Logic for handling requests (auth, reports)
├── middleware/         # Middleware for authentication
├── models/             # Mongoose models (user, report)
├── routes/             # Express routes (auth, reports)
├── package.json        # Dependencies and scripts
└── server.js           # Entry point
```

### Frontend
```
client/
├── public/             # Static assets
├── src/
│   ├── assets/         # Images, icons, and templates
│   ├── components/     # Reusable UI components (Navbar, Header)
│   ├── context/        # App context and state management
│   ├── pages/          # Page components (Home, Login, AskAlpha, etc.)
│   ├── utils/          # Utility functions (notifications)
│   ├── App.jsx         # Main App component
│   ├── index.css       # Global styles
│   └── main.jsx        # Application entry point
├── package.json        # Dependencies and scripts
└── tailwind.config.js  # Tailwind CSS configuration
```

---

## Usage
- **Register**: Create a new account with email verification using OTP
- **Login**: Authenticate to access the platform
- **Stock Analysis**: Enter a stock symbol (e.g., AAPL) to get AI-powered analysis
- **View Reports**: Access your analysis history and detailed reports
- **Password Reset**: Reset password securely using OTP verification

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/send-verify-otp` - Send email verification OTP
- `POST /api/auth/verify-account` - Verify account with OTP
- `POST /api/auth/send-reset-otp` - Send password reset OTP
- `POST /api/auth/reset-password` - Reset password with OTP

### Reports
- `POST /api/report/analyze` - Analyze stock and generate report
- `GET /api/report/history` - Get user's analysis history

---

## Future Enhancements
- Real-time market data integration
- Advanced charting and visualization
- Portfolio tracking and management
- Social features for investment communities
- Mobile app development
- Multi-language support

---

## Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License
This project is licensed under the MIT License.

---

## Contact
For any questions or support, please contact:
- **Mann Jadwani** 👨‍💻 | [GitHub](https://github.com/MannJadwani)

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MannJadwani)

<br /><hr /><br /></content>
</xai:function_call">  
</xai:function_call name="read">
<parameter name="filePath">README.md