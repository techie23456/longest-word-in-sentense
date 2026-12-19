
//image-finder-007.vercel.app
import express from 'express'
import path from "path";
const app = express()
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static('public'))
app.use(express.json());
app.post('/api/submit', async(req,res)=>{ 
let longestWord = 0;
let longestWordInSentense;
const str = req.body.question
const strArr = str.split(' ');

   for(let i=0;i<strArr.length;i++){
      if(strArr[i].length > longestWord){
         longestWord = strArr[i].length
         longestWordInSentense = strArr[i]
      }
   }
   
   res.send({received:longestWordInSentense})

})

app.listen(8000,()=>{

    console.log(">>>>>>>Server started at port 8000")

})

export default app
