import User from "../Models/User.js";

const createuser = async (req, res) => {
    try {
        const { EmployeeName, Email, MobileNumber, EmployeeID, Designation, Age } = req.body;
        const user = await User.create({
            EmployeeName,
            Email,
            MobileNumber,
            EmployeeID,
            Designation,
            Age
        });

        console.log(user)
        return res.status(201).json({
            success: true,
            message: "data creates succesfully...",
            user
        })
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "error occurred",
            error

        })
    }
};

const getuser = async (req, res) => {
    try {
        const user = await User.find();
            
        
        res.status(200).json({
            success: true,
            message: "user data found sucessfully...",
            user
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "server error ..."
        })
    }
};

const updateUser = async (req, res) => {
    try {
        const { EmployeeName, Email, EmployeeID, MobileNumber, Designation, Age } = req.body;
        const { userid } = req.params;
        let user = await User.findById(userid);

        if (!user) {
            return res.status(404).json({
                message: "user not found",
                success: false
            })
        }

        let updateUser = user;

        if (EmployeeName) {
            updateUser = await User.findByIdAndUpdate(userid, { EmployeeName }, { new: true });

        }
        if (Email) {
            updateUser = await User.findByIdAndUpdate(userid, { Email }, { new: true });

        }
        if (MobileNumber) {
            updateUser = await User.findByIdAndUpdate(userid, { MobileNumber }, { new: true });

        }

        if (EmployeeID) {
            updateUser = await User.findByIdAndUpdate(userid, { EmployeeID }, { new: true });

        }

        if (Designation) {
            updateUser = await User.findByIdAndUpdate(userid, { Designation }, { new: true });

        }
        if (Age) {
            updateUser = await User.findByIdAndUpdate(userid, { Age }, { new: true });

        }

        res.status(200).json({
            success: true,
            message: "data updated succesfully...",
            updateUser
        })
    } catch (error) {
        res.status(500).json({
            message: "failed to update data ",
            success: false
        })
    }
};

const deleteUser = async (req, res) => {
    try {
        const { userid } = req.params;
        let deleteduser = await User.findByIdAndDelete(userid);

        if (!deleteduser) {
            return res.status(404).json({
                success: true,
                message: "user not found ..."
            })
        }
        res.status(200).json({
            success: true,
            message: "user deleted successfully....",
            deleteduser,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "failed to delete user",
            error: error.message,
        });

    }
}

export {createuser,getuser,updateUser,deleteUser}