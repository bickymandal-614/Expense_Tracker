import express from 'express'
import mongoose from 'mongoose'
import dotenv from "dotenv"
import Category from './models/category.js'
import cors from "cors"
import dbConnection from './config/dbConnection.js'
import categoryRoutes from "./routes/categoryRoutes.js"
import expenseRoutes from "./routes/expenseRoutes.js"


dotenv.config()
const app = express()
app.use(cors())

app.use(express.json())


dbConnection()

app.use("/category",categoryRoutes)
app.use("/expense",expenseRoutes)


app.listen(process.env.PORT, () => {
  console.log('Server is running')
})

  