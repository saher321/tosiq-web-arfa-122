import express from 'express'
import { addCustomer, allCustomers, deleteCutomer, editCustomer, updateCustomer } from './customer.controller.js'

const customerRouter = express.Router()
// http://localhost:3000/api/v1/customers
customerRouter.get("/customers", allCustomers)
customerRouter.post("/customers/add", addCustomer)
customerRouter.delete("/customers/delete/:id", deleteCutomer)
customerRouter.get("/customers/edit/:id", editCustomer)
customerRouter.put("/customers/update", updateCustomer)

export default customerRouter