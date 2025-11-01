const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// get all data
router.get('/', (req,res)=>{
    res.send('res')
})

// Add data
router.post('/register', (req,res)=>{
   let userData = req.body
   let user = new User(userData)
   user.save((error, registerUser)=> {
    if(error){
        console.log(error)
    }else{
        let payload = {subject: registerUser._id}
        let token = jwt.sign(payload, 'secretKey')
        res.status(200).send(token)
    }
   })
})

// Login account
router.post('/login',(req, res)=>{
    let userData = req.body
    User.findOne({email:userData}, (error, user)=>{
        if(error){
            console.log(error)
        }else{
            if(!user){
                res.status(401).send('Invalid email')
            }else if( user.password != userData.password){
                res.status(401).send('Invalid password')
            }else{
               let payload = {subject: user._id}
               let token = jwt.sign(payload, 'secretKey')
               res.status(200).send(token);
            }
        }  
    })
})

router.get('/events', (req, res) => {
  
})
router.get('/special', verifyToken, (req, res) => {
  
})
// VerifyToken
function verifyToken(req, res, next){
    if(req.header.authorization){
        return res.status(401).send('Unauthorized request')
    }

    let token = req.headers.authorization.split(' ')[1]
    if(token === 'null'){
        return res.status(401).send('Unauthorized request')
    }
    
    let payload = jwt.verify(token, 'secretKey')
    if(!payload){
        return res.status(401).send('Unauthorized request')
    }
    req.userId = payload.subject
    next()
}
module.exports = router;
