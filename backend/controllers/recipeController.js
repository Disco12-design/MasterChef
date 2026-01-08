
import { response } from "express";
import recipeModel from "../models/recipeModel.js";
import fs from "fs";

// add recipe  item
const addRecipe =  async (req,res) => {

try{
  
let image_filename = req.file ? req.file.filename : null;

const recipe = new recipeModel({
    
    title: req.body.title,
    author: req.body.author,
    location: req.body.location,
    date: req.body.date,
    time: req.body.time,
    description: req.body.description,
    ingredients: req.body.ingredients,
    image: image_filename,
    
});

await recipe.save();
    res.json({ success: true, message: "recipe Added" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error when uploading" });
  
}
}

// get all recipes

const listRecipe = async(req,res) =>{
 try {
    
    const recipe = await recipeModel.find({});
    res.json({success:true,data:recipe})
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error when uploading recipe list" });
    
  }
}

// remove all recipe
const removeRecipe = async(req,res) =>{
try {
  const recipe = await recipeModel.findById(req.body.id);
  fs.unlink(`upload/${recipe.image}`,()=>{})

  await recipeModel.findByIdAndDelete(req.body.id);
    res.json({ success:true, message: "Recipe removed" });
  
} catch (error) {
  console.log(error)
  res.json({ success: false, message: "Error when deleting" });
}
}

export{addRecipe,listRecipe,removeRecipe};