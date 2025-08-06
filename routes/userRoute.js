const express=require('express')
const router=express.Router();
router.use(express.json())

let userdata=[{
id:1,    
image_name:"butterfly",
image_url:"firstone",
image_details:"jpg"

},{
    id:2,
    image_name:"bird",
    image_url:"second",
    image_details:"jpg"

},{
    id:3,
    image_name:"flower",
    image_url:"third",
    image_details:"jpg"

}
]
router.get('/read',(req,res)=>{
    res.json(userdata)
})
router.post('/insert',(req,res)=>{
    const newUser=(req.body);
    userdata.push(newUser)
    res.json(newUser)
})

router.put('/:id',(req,res)=>{
    const userId=parseInt(req.params.id);
    const updatedUser=req.body;
    const user=userdata.find(user=>user.id===userId);
    if(user){
        Object.assign(user,updatedUser)
        res.status(200).send({message:"updated successfully", data:updatedUser})
    }else{
        res.status(401).send("user not found")
    }
});

router.delete('/:id',(req,res)=>{
    const userId=parseInt(req.params.id);
    const index=userdata.findIndex(user=>user.id===userId)
    if(index!==-1){
        userdata.splice(index,1)
        res.send("Deleted Successfully")
    }else{
        res.status(401).send({message:"deletion not happened"})
    }
});


module.exports=router;