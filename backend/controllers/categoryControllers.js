import Category from "../models/category.js"

export const createCategory =async(req,res)=>{
    try {
        const category = await Category.create(req.body)
        res.json(category)
    } catch (error) {
        console.log(error)
    }
}

export const getAllCategory =async(req,res)=>{
  try {
    const category = await Category.find()
    res.json(category)
  } catch (error) {
    console.log(error)
  }
}

export const getById =async(req,res)=>{
  try {
    const category = await Category.findById(req.params.id)
    res.json(category)
  } catch (error) {
    console.log(error)
  }
}

export const updateCategory = async(req,res)=>{
  try {
    const categories = await Category.findByIdAndUpdate("6980576e16117e6d01e9c579",req.body)
  } catch (error) {
    console.log(error)
  }
}