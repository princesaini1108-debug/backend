import mongoose from "mongoose";

const user=new mongoose.Schema({
    EmployeeName:{
        type:String,
        require:true
    },
    Email:{
        type:String,
        require:true,
        unique:true,
    },
    MobileNumber:{
        type:String,
        require:true
    },
    EmployeeID:{
        type:String,
        require:true
    },
    Designation:{
        type:String,
        require:true
    },
    Age:{
        type:String,
        require:true
    }
})

const User=mongoose.model("User",user)

export default User