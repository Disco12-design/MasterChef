
import express from "express"
import multer from "multer"
import { addContact,listContact, removeContact } from "../controllers/contactController.js";

const contactRouter  = express.Router();

// Image Storage 

const storage = multer.diskStorage({
    destination:"upload",
    filename:(req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`)
    }
})

const upload = multer({storage:storage})

contactRouter.post("/add",upload.single("image"),addContact)
contactRouter.get("/list",listContact)
contactRouter.post("/remove",removeContact)

export default contactRouter