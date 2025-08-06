const express=require('express')
const app=express();
const port=4000
app.use(express.json())

const userRoute=require('./routes/userRoute')
app.use('/base',userRoute)




app.listen(port,()=>{
    console.log(`server is running at ${port}`)
})