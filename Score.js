const mongoose=require("mongoose");
module.exports=mongoose.model("Score",new mongoose.Schema({
 username:String,score:Number
}));
