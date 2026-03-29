# 🧠 SmartExpenseTracker (MoneyMind AI)

SmartExpenseTracker (alias **MoneyMind AI**) is an intelligent, full-stack application that leverages natural language processing to make tracking expenses as easy as sending a text message. Instead of manually categorizing and entering amounts, simply type what you spent (e.g., *"Dinner pe 500 gaye"*) and the AI will automatically parse the amount, title, and category for you.

## 🚀 Key Features
- **AI-Powered Input:** Integrates with the `Groq` API (using `llama-3.3-70b-versatile` model) to extract structured JSON data from natural language strings.
- **Secure Authentication:** JWT-based authentication with bcrypt password hashing. User-specific expense tracking.
- **Cross-Platform Frontend:** Built with React Native & Expo to work seamlessly on Android and iOS (Desktop/Web migration is planned).
- **History & Management:** View total spends, a list of recent activities, and easily delete accidental entries.

## 🛠️ Technology Stack
### Backend (Node.js & Express)
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **AI Integration:** Groq SDK (`llama-3.3-70b-versatile`)
- **Security:** JWT (JSON Web Tokens), bcryptjs
- **Other:** dotenv, cors

### Frontend (React Native & Expo)
- **Framework:** React Native (Expo SDK 54)
- **Networking:** Axios
- **Storage:** `@react-native-async-storage/async-storage` for token persistence
- **Icons:** `lucide-react-native`, `@expo/vector-icons`

## 📁 Project Structure

```text
SmartExpenseTracker/
├── Backend/                 # Express Server & API logic
│   ├── models/              # MongoDB Schema definitions (User.js, Expense.js)
│   ├── index.js             # Application entry point & route definitions
│   ├── middleware.js        # JWT Auth Validation Middleware
│   └── package.json         # Backend dependencies
│
└── Frontend/                # Expo Mobile App
    └── MoneyMind/
        ├── App.js           # Main UI & State Logic
        ├── app.json         # Expo Config
        └── package.json     # Frontend dependencies
```

## ⚙️ Environment Variables Setup
To run the project locally, you must create a `.env` file in the `Backend` directory with the following variables:

```env
MONGO_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
PORT=5000
```
> Note: The JWT `SECRET_KEY` is currently hardcoded in `Backend/index.js` as `"Mera_Secret_Key_123"`. For production, migrate this to your `.env` file.

## 🏃 Setup & Installation Guide

### 1. Start the Backend
```bash
cd Backend
npm install
npm start
# Server should now be running on http://localhost:5000
```

### 2. Start the Frontend
*Important: Open `Frontend/MoneyMind/App.js` and update `BASE_URL` on line 11 to match your local IP address before starting if testing on a physical mobile device.*
```bash
cd Frontend/MoneyMind
npm install
npm start
# Opens the Expo developer tools allowing you to scan the QR code via Expo Go
```

## 🔌 API Endpoints
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Register a new user account | No |
| `POST` | `/api/auth/login` | Authenticate and retrieve JWT token | No |
| `GET` | `/api/get-expenses` | Fetch all expenses for the logged-in user | Yes |
| `POST` | `/api/add-smart-expense`| Submit natural language text to be AI parsed & saved | Yes |
| `DELETE`| `/api/delete-expense/:id`| Delete an expense entry by its Mongo ID | Yes |
