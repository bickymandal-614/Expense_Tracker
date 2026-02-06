import express from "express"
import { createCategory, getAllCategory, getById, updateCategory } from "../controllers/categoryControllers.js";
const router = express().router;

router.post("/create", createCategory)
//get
router.get("/get",getAllCategory)

//get by id 
router.get("/category/get/:id",getById)

//update
router.put("/category/update",updateCategory)
export default router