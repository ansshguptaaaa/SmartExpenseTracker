const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const Groq = require('groq-sdk'); 
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Models
const Expense = require('./models/Expense');
const User = require('./models/User');
const authMiddleware = require('./middleware'); 

dotenv.config();
const app = express();
const SECRET_KEY = "Mera_Secret_Key_123";

// Middlewares
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected!"))
  .catch(err => console.log("❌ DB Connection Error:", err));

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// ---------------------------------------------------------
// 🔐 AUTH ROUTES (Signup & Login)
// ---------------------------------------------------------

app.post('/api/auth/signup', async (req, res) => {
    try {
        const { email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ email, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: "Account ban gaya!" });
    } catch (err) {
        res.status(400).json({ error: "Email already exists" });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: "Invalid Email/Password" });
        }
        const token = jwt.sign({ userId: user._id }, SECRET_KEY, { expiresIn: '7d' });
        res.json({ token, userId: user._id });
    } catch (err) {
        res.status(500).json({ error: "Login failed" });
    }
});

// ---------------------------------------------------------
// 💰 SECURE EXPENSE ROUTES
// ---------------------------------------------------------

// GET: Abhi test karne ke liye 'authMiddleware' ko temporarily comment kiya hai
app.get('/api/get-expenses', authMiddleware, async (req, res) => {
    try {
        const expenses = await Expense.find({ userId: req.user.userId }).sort({ createdAt: -1 });
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch data" });
    }
});

app.post('/api/add-smart-expense', authMiddleware, async (req, res) => {
    const { userInput } = req.body; 
    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: "Extract transaction info. Return ONLY JSON: {\"amount\": number, \"title\": \"string\", \"category\": \"string\"}." },
                { role: "user", content: userInput }
            ],
            model: "llama-3.3-70b-versatile",
            response_format: { type: "json_object" }
        });

        const extractedData = JSON.parse(chatCompletion.choices[0].message.content);

        const newExpense = new Expense({
            ...extractedData,
            userId: req.user.userId, // JWT Token se aayi ID
            rawInput: userInput
        });

        const savedExpense = await newExpense.save();
        res.status(200).json(savedExpense);
    } catch (error) {
        res.status(500).json({ error: "AI processing failed" });
    }
});

app.delete('/api/delete-expense/:id', authMiddleware, async (req, res) => {
    try {
        await Expense.findOneAndDelete({ _id: req.params.id, userId: req.user.userId });
        res.status(200).json({ message: "Deleted" });
    } catch (error) {
        res.status(500).json({ error: "Delete failed" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));