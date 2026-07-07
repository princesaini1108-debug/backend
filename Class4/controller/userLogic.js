import employee from '../database/data.js'

const getUser = (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: 'data fetched successfully...',
            data: employee
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'failed to get data', error
        })
    }
}

// const postUser=(req,res)=>{
//     const {name,email,empId}=req.body;
//     employee.push({name,email,empId});
//     console.log(employee);

//     res.status(200).json({
//         success:true,
//         message:'data created successfully...',
//         data:employee
//     })
// }

const createUser = (req, res) => {
    const { name, email, empId } = req.body;
    if (!name || !email || !empId) {
        res.json({
            success: false,
            message: "should include the name email and empId"
        })
    }
    employee.push({ name, email, empId });

    console.log(employee)
    res.json({
        success: "true",
        message: "user is created successfully",
        data: employee


    })
}

// const put=(req,res)=>{
// const {name,newName}=req.body;
// const 
// }

const updateUser = (req, res) => {
    const { empId, name } = req.body;
    if (!empId || !name) {
        res.json({
            success: false,
            message: "empId needed"
        })
    }
    let user = employee.find((value) => value.empId === empId);
    if (!user) {
        res.json({

            success: false,
            message: "user doesn't exist"
        })
    }

    user.name = name;
    res.json({
        success: true,
        message: "user updated successfully",
        data: employee
    })
}

const deleteUser = (req, res) => {
    const { empId } = req.body;
    if (!empId) {
        res.json({
            success: false,
            message: "empId needed"
        })
    }
    const updatedEmployee = employee.filter((value) => value.empId !== empId);
    res.json({
        success: true,
        message: "user deleted successfully",
        data: updatedEmployee
    })
}








export { getUser, createUser, updateUser, deleteUser }