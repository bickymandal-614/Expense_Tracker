import mongoose from "mongoose";
import { Schema } from "mongoose";
const categorySchema = new Schema({
    title: String,
    status: Boolean
})
const Category = mongoose.model("Category", categorySchema)
export default Category