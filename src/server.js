import express from 'express';
import cors from 'cors';
import noteRoutes from '../routes/noteRoutes.js';
import connectDB from '../config/db.js';
import dotenv from 'dotenv';
import rateLimiter from '../middleware/rateLimiter.js';
dotenv.config();


const app = express();
const PORT = process.env.PORT || 5000;
// app.use(cors());

console.log("MONGO_URI - >", process.env.MONGO_URI)

// middleware
app.use(express.json());
app.use(rateLimiter)
app.use((req, res, next) =>{
  console.log("REQ RES NES")
  next()
})

app.use("/api/notes", noteRoutes);
app.get('/', (req, res) => {
  res.status(200).send('Hello World!');
});

connectDB().then(() =>{
  app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
});

})

