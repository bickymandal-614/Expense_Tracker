import expense from "../models/expense.js"
import Expense from "../models/expense.js"

export const createexpense =async(req,res)=>{
    try {
        const expense = await Expense.create(req.body)
        res.json(expense)
    } catch (error) {
        console.log(error)
    }
}

export const getAllexpense =async(req,res)=>{
  try {
    const expense = await Expense.find().populate("category", "title")
    res.json(expense)
  } catch (error) {
    console.log(error)
  }
}

export const getById =async(req,res)=>{
  try {
    const expense = await Expense.findById(req.params.id)
    res.json(expense)
  } catch (error) {
    console.log(error)
  }
}

export const updateexpense = async(req,res)=>{
  try {
    const id = req.params.id
    const updatedExpense = await Expense.findByIdAndUpdate(id,req.body)
    res.json(updatedExpense)
  } catch (error) {
    console.log(error)
  }
}

export const deleteExpenseById = async(req,res)=>{
  try {
    const id = req.params.id
    await Expense.findByIdAndDelete(id)
    res.send("Expense deleted successfully.")
  } catch (error) {
    console.log(error)
  }
}