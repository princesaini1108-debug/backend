
import User from '../model/user.js'
// const bcrypt=require("bcrypt");
import bcrypt from "bcrypt"
const createUser = async (req, res) => {

    try {

        const { name, email, password } = req.body

        // console.log(name, email, empId)

        if (!name || !email) {
            return res.status(404).json({
                message: 'data not found'
            })
        }
        bcrypt.genSalt(10, function (err, salt) {
            bcrypt.hash(password, salt, async function (err, hash) {
                // Store hash in your password DB.
                await User.create({
                    name,
                    email,
                    password:hash
                })
            });
        });
        // data creation  .....

        // const user = await User.create({name, email, empId})

        // console.log(user)

        // send response to user

        res.status(200).json({
            success: true,
            message: 'data created successfully...',
            User
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: 'data has not created', error
        })
    }
}



const getUser = async (req, res) => {
    try {
        const user = await User.find()

        if (!user) {
            return res.status(404).json({
                message: 'data not found...',
                success: false
            })
        }

        res.status(200).json({
            success: true,
            User
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'server error', error
        })
    }
}

const updateUser = async (req, res) => {
    try {
        const { name, email, empId } = req.body

        let { userid } = req.params

        let user = await User.findById(userid)

        if (!user) {
            return res.status(404).json({
                message: 'user not found...',
                success: false
            })
        }

        let updatedUser = user


        if (name) {
            updatedUser = await User.findByIdAndUpdate(userid, { name }, { new: true })
        }

        if (email) {
            updatedUser = await User.findByIdAndUpdate(userid, { email }, { new: true })

        }

        if (empId) {
            updatedUser = await User.findByIdAndUpdate(userid, { empId }, { new: true })

        }


        res.status(200).json({
            message: 'data updated successfully...',
            updateUser,
            success: true
        })

    } catch (error) {
        res.status(500).json({
            message: 'failed to updated data internal server error',
            success: false
        })
    }
}



const deleteUser = async (req, res) => {
    try {
        const { userid } = req.params

        let deleteduser = await User.findByIdAndDelete(userid)

        res.status(200).json({
            success: true,
            message: 'user deleted successfully....',
            deleteUser
        })






    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'failed to delete user'
        })
    }

}


export { createUser, getUser, updateUser, deleteUser }