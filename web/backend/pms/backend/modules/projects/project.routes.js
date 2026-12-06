import express from 'express'
import { getCustomerNames } from './project.controller.js'

const projectRouter = express.Router()

projectRouter.get("/projects/customer-names", getCustomerNames)

export default projectRouter