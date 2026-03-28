const router=require("express").Router();
const Score=require("../models/Score");

router.post("/",async(req,res)=>{
 const s=new Score(req.body);
 await s.save();
 res.json("saved");
});

router.get("/",async(req,res)=>{
 const scores=await Score.find().sort({score:-1}).limit(10);
 res.json(scores);
});

module.exports=router;
