import mongoose  from "mongoose"

const recipeSchema = new mongoose.Schema({
    title:{type:String},
    image:{type:String},
    author:{type:String},
    location:{type:String},
    date:{type:String},
    time:{type:String},
    description:{type:String},
    ingredients:{type:[String],required:true},
}) 

const recipeModel = mongoose.models.recipe || mongoose.model("recipe",recipeSchema)

export default recipeModel;