import express from "express";
import { log } from "node:console";


const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/' , (req,res)=>{
  console.log("Server created");
  
})


app.listen(PORT, () => {
  console.log("Server listening on port", PORT);
});


