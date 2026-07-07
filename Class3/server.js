import express from 'express'


const app = express()

const port = 4000

app.use(express.json())



// app.get('/', (req,res)=>{
//     res.send("<h1>Welcome to Backend...</h1>")
// })




// app.get('/about', (req,res)=>{
//     res.send('<h1>This is About Page</h1>')
// })





// let students = [
//     {
//         name:'Ankit',
//         age:27

//     },
//     {
//         name:'Rahul',
//         age:23
//     },
//     {
//         name:'Priya',
//         age:40
//     }
// ]


let students = ['ankit', 'Rahul', 'Priya']

 
app.get('/getuser', (req,res)=>{
    res.json({
        data:students,
        success:true,
        message: 'data fetched successfully...'
    })
})


  app.post('/createuser', (req,res)=>{
            const {name} = req.body
            students.push(name)

            console.log(students)

            res.json({
                success:true,
                message:'data create successfully',
                data:students
            })
  })


//   console.log(students)


// app.put() 

  app.put('/updateuser', (req,res)=>{
            const {name,newName} = req.body
            let index = students.indexOf(name)
            students[index]=newName

            // console.log(students)

            res.json({
                success:true,
                message:'data updated successfully',
                data:students
            })
  })

// app.delete()

app.delete('/deleteuser', (req,res)=>{
            const {name} = req.body
            let index = students.indexOf(name)
            students.splice(index, 1)                                                                                                                                                                                                                                                                                                                       

            // console.log(students)

            res.json({
                success:true,
                message:'data deleted successfully',
                data:students
            })
  })





// API 1 'page/job'

// API 2 'page/contact'
 

app.listen(port, ()=>{
    console.log('server is running in port : ', port)
})