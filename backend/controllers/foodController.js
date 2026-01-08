import { response } from "express";
import foodModel from "../models/foodModel.js";
import fs from "fs";

// add food item
const addFood = async (req, res) => {
  try {

    let image_filename = req.file ? req.file.filename : null;

    const food = new foodModel({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: image_filename,
    });

    await food.save();
    res.json({ success: true, message: "Food Added" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error when uploading" });
  }
};

// get all food list

const listFood =async(req,res) => {
  try {
    
    const foods = await foodModel.find({});
    res.json({success:true,data:foods})
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error when uploading food list" });
    
  }
}

// remove food items 

const removeFood = async(req,res) =>{
try {
  const food = await foodModel.findById(req.body.id);
  fs.unlink(`upload/${food.image}`,()=>{})

  await foodModel.findByIdAndDelete(req.body.id);
    res.json({ success:true, message: "Food removed" });
  
} catch (error) {
  console.log(error)
  res.json({ success: false, message: "Error when deleting" });
}
}



export { addFood,listFood,removeFood};
