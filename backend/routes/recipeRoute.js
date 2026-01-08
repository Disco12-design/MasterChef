
import express from "express"
import { addRecipe,listRecipe,removeRecipe } from "../controllers/recipeController.js"
import multer from "multer"

const recipeRouter = express.Router();

// Image storage for upload

const storage = multer.diskStorage({

    destination:"upload",
    filename:(req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`)
    }
})

const upload = multer({storage:storage})


recipeRouter.post("/add",upload.single("image"),addRecipe)
recipeRouter.get("/list",listRecipe)
recipeRouter.post("/remove",removeRecipe)



export default recipeRouter