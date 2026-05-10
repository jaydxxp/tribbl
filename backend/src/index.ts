import Express from "express";
const app = Express();
app.use(Express.json());
app.get("/health",(req,res)=>{
    res.json({
        msg:"hey there"
    })
})
app.listen(3000);