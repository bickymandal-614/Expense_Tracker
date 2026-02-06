import express from "express"
import { createexpense, deleteExpenseById, getAllexpense, getById, updateexpense } from "../controllers/expenseControllers.js";
const router = express().router;

router.post("/create", createexpense)
//get
router.get("/get",getAllexpense)

//delete by id
router.delete("/delete/:id", deleteExpenseById)


//get by id 
router.get("/expense/get/:id",getById)

//update
router.put("/update/:id",updateexpense)
export default router