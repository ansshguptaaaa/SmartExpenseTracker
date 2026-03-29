const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
    // 🔴 Ye line sabse zaroori hai: Har kharcha kisi user se juda hoga
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    amount: { type: Number, required: true },
    title: { type: String, required: true },
    category: { type: String, default: 'General' },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Expense', ExpenseSchema);