import express from 'express';
import dotenv from "dotenv";
import mongoose from 'mongoose';
import courseRoute from './routes/course.route.js'
import fileUpload from 'express-fileupload';
const app = express()
dotenv.config();
//middleware
app.use(express.json());

const port=process.env.PORT || 3000
const DB_URI=process.env.MONGO_URI
try{
   await mongoose.connect(DB_URI)
  console.log("Connnected to MongoDB")
}catch(error){
  console.log(error)
}
//defining routes
app.use("/api/v1/course",courseRoute);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})