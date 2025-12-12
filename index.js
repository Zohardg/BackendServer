const express = require("express")
const app = express()
const products = require("./routes/products-routes")
// require("dotenv").config()
app.use(express.json())
app.use("/",products)


// app.get("/students/search", (req, res)=> {
//     const id = Number(req.query.id);
//     const theStudent = students.find(student => student.id === id)
//     if (theStudent) {
//         res.json(theStudent);
        
//     }
//     else {
//          res.status(404).send("Student not found");
//     }
// })



// app.put('/students/:id', (req, res) => {
//   const idFromParams = Number(req.params.id);
//   const updatedStudent = req.body;
//   const index = students.findIndex(student => student.id === idFromParams);
//   if (index !== -1) {
//     students[index] = updatedStudent; 
//     res.status(201).send("Student updated successfully");
//   }
//   else {
//     res.status(404).send("Student not found");
//   }
// });


// app.delete('/students/:id', (req, res) => {
//   const idFromParams = Number(req.params.id);
//   const prevLength = students.length;  
//   students = students.filter(student => student.id !== idFromParams);
//   if (students.length < prevLength) {
//     res.send("The student has been deleted");
//   } else {
//     res.status(404).send("Student not found");
//   }
// });

app.listen(3000,()=>{console.log("i am listening at port 3000")})