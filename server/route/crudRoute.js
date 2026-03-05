import express from 'express'
import {addData} from '../controller/crudController.js'

const route = express.Router()

route.post("/createdata",addData)

export default route

// http://localhost:5000/api/users/createdata  