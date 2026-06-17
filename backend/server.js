import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import employeeRoutes from "./routes/employeeRoutes.js";


dotenv.config();
const app = express();
const PORT = 4000;

const corsOptions = {
  origin: "*", // 
}

app.use(cors(corsOptions));
app.use(express.json());;

app.use("/api/employee", employeeRoutes); 

app.use((err, req, res, next) =>{
    const statusCode = err.statusCode || 500; 

    const message = err.message || "Internal Server Error";

    return res.status(statusCode).json({ error: message });
})

app.get('/', (req, res) => {
  res.send('API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});