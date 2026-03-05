import express from "express"
import {addData,getdata,updateData,deleteData} from "../controller/crudController.js"

const route = express.Router()

route.post("/createdata", addData)
route.get("/getdata", getdata)
route.put("/updatedata/:id", updateData)
route.delete("/deletedata/:id", deleteData)

export default route

// http://localhost:5000/api/users/createdata  
// http://localhost:5000/api/users/getdata