import express from 'express'
import dotenv from 'dotenv'
import crudRoute from './route/crudRoute.js'
import cors from 'cors'
import DBConnection from "./config/db.js"

dotenv.config()
const app = express();
DBConnection()
app.use(cors())
app.use(express.json())
app.use("/api/users", crudRoute)

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`SERVER IS ON : http://localhost:${PORT}`);
})
