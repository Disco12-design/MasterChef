
import { response } from "express";
import contactModel from "../models/contactModel.js";
import fs from "fs";

//add contact info

const addContact = async (req, res) => {

    let image_filename = req.file ? req.file.filename : null;
  
    try{
         const contact = new contactModel({
         name:req.body.name,
         title:req.body.title,
         bestDish:req.body.bestDish,
         contact:req.body.contact,
         location:req.body.location,
         rate:req.body.rate,
         boi:req.body.boi,
         image:image_filename,
    })

      await contact.save();
    res.json({ success: true, message: "Contact Added" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error when uploading contact" });
  }
}

// list  all contact details
const listContact =async(req,res) => {
  try {
    
    const contact = await contactModel.find({});
    res.json({success:true,data:contact})
  } catch (error) {
    console.log(error)
    res.json({ success: false, message: "Error when uploading contact list" });
    
  }
}

//remove all contact 
const removeContact = async(req,res) =>{
try {
  const contact = await contactModel.findById(req.body.id);
  fs.unlink(`upload/${contact.image}`,()=>{})

  await contactModel.findByIdAndDelete(req.body.id);
    res.json({ success:true, message: "Food contact" });
  
} catch (error) {
  console.log(error)
  res.json({ success: false, message: "Error when deleting contact" });
}
}


export{addContact,listContact,removeContact};