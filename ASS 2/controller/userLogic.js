import students from '../database/data.js'

const getUser = (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: 'data fetched successfully...',
            data: students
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
    const { name, age, Gender } = req.body;
    if (!name || !age || !Gender) {
        res.json({
            success: false,
            message: "should include the name age and gender"
        })
    }
    students.push({ name, age, Gender });

    console.log(students)
    res.json({
        success: "true",
        message: "user is created successfully",
        data: students


    })
}

// const put=(req,res)=>{
// const {name,newName}=req.body;
// const 
// }

const updateUser = (req, res) => {
    const { age, name } = req.body;
    if (!age || !name) {
        res.json({
            success: false,
            message: "age needed"
        })
    }
    let user = students.find((value) => value.age === age);
    if (!user) {
        res.json({

            success: false,
            message: "students doesn't exist"
        })
    }

    user.name = name;
    res.json({
        success: true,
        message: "students data updated successfully",
        data: students
    })
}

const deleteUser = (req, res) => {
    const { age } = req.body;
    if (!age) {
        res.json({
            success: false,
            message: "age needed"
        })
    }
    const updatedstudents = students.filter((value) => value.age !== age);
    res.json({
        success: true,
        message: "user deleted successfully",
        data: updatedstudents
    })
}








export { getUser, createUser, updateUser, deleteUser }