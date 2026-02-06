import mongoose from "mongoose";
import { Schema } from "mongoose";
const blogSchema = new Schema({
    title: String,
    author: String,
    description: String,
    category: String,
    views: Number,
    status: Boolean
})
const Blog = mongoose.model("Blog", blogSchema)
export default Blog