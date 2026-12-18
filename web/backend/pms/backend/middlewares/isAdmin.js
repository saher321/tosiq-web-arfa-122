import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import User from '../modules/users/user.model.js'
dotenv.config()

export const isAdmin = async (req, res, next) => {
    try {
        const token = req.headers.authorization.split(' ')[1]
        if (!token) {
            return res.send({
                status: false,
                message: "Token not found"
            })
        }

        const decode = jwt.verify(token, process.env.SECRETE_KEY)
        const user = await User.findById({_id: decode.id})
        if (!user) {
            return res.send({
                status: false,
                message: "User isn't authenticated, Login again!"
            })
        }

        if (!user.isAdmin) {
            return res.send({
                status: false,
                message: "Access denied, contact to admin"
            })
        }

        req.user = user
        next()

    } catch (error) {
        return res.send({
            status: false,
            message: "Failed to valid request!"
        })
    }
}