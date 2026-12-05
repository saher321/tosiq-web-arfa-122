import Customer from "./customer.model.js"

export const allCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({})
        if (customers.length > 0) {
            return res.send({
                status: true,
                customers
            })
        } else {
            return res.send({
                status: false,
                message: "No records were found!"
            })
        }
    } catch (error) {
        console.log(error)
    }
}

export const addCustomer = async (req, res) => {
    const { fullName, email, contact, address } = req.body
    if (!fullName || !email || !contact || !address) {
        return res.send({
            status: false,
            message: "Fill all remaining field"
        })
    }

    try {
        const customer = await Customer.findOne({email: email})
        if (customer) {
            return res.send({
                status: false, 
                message: "Customer already exist with this email"
            })
        }

        const customerObj = { fullName, email, contact, address }
        const result = await Customer.create(customerObj)
        if (result) {
            return res.send({
                status: true,
                message: "Customer has been added"
            })
        } else {
            return res.send({
                status: false,
                message: "Failed to create customer"
            })
        }

    } catch (error) {
        console.log(error)
    }
}

export const deleteCutomer = async (req, res) => {
    const { id } = req.params
    if (!id) {
        return res.send({
            status: false,
            message: "Customer id not found"
        })
    }

    try {
        const customer = await Customer.findByIdAndDelete({_id: id})

        if (!customer) {
            return res.send({
                status: false,
                message: "Customer not found!"
            })
        } else {
            const customers = await Customer.find({})
            return res.send({
                status: true,
                customers,
                message: "Customer has been deleted"
            })
        }

    } catch (error) {
        console.log("Error:", error)
    }

}

export const editCustomer = async (req, res) => {
    const { id } = req.params
    
    if (!id) {
        return res.send({
            status: false,
            message: "Customer id not found"
        })
    }

    try {
        const customer = await Customer.findById({_id: id})

        if (!customer) {
            return res.send({
                status: false,
                message: "Customer not found!"
            })
        } else {
            return res.send({
                status: true,
                customer
            })
        }

    } catch (error) {
        console.log("Error", error)
    }
}

export const updateCustomer = async (req, res) => {
    const {_id, fullName, email, address, contact} = req.body

    try {
        const customer = await Customer.findByIdAndUpdate({_id: _id}, {fullName, email, address, contact})

        if (!customer) {
            return res.send({
                status: false,
                message: "Customer not found!"
            })
        } else {
            return res.send({
                status: true,
                message: "Customer has been updated"
            })
        }
    } catch (error) {
        console.log("Error", error)
    }
    
}