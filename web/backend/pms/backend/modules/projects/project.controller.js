import Customer from "../customers/customer.model.js"

export const getCustomerNames = async (req, res) => {
    try {
        const customers = await Customer.find({})
        const customerNames = customers.map((c) => ({
            id: c._id,
            value: c.fullName
        }))

        return res.send({
            status: true,
            customerNames
        })
        
    } catch (error) {
        console.log("Error:", error)
    }
}