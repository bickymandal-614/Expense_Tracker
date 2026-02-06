import mongoose from "mongoose";
import { Schema } from "mongoose";
const expenseSchema = new Schema({
    amount: Number,
    description: String,
    category: {
        type: Schema.Types.ObjectId,
        ref: "Category"
    },
    date: Date
})
const Expense = mongoose.model("Expense", expenseSchema)
export default Expense