import { app } from "./app";
import dotenv from 'dotenv';
dotenv.config();

const PORT: number = process.env.PORT ? Number(process.env.PORT) : 3000;

app.listen(PORT,(error?: Error)=>{
    error ? console.error(error) : console.log(`http://localhost:${PORT}`);
});