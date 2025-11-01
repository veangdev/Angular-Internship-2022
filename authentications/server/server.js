const express = require("express")
const bodyParser = require('body-parser')
const fs = require('fs');
const  PORT = 3000;
const api = require('./routers/api');;
const app = express()

app.use(bodyParser.json())

app.use('/api', api)
app.get('/', function(req,res){
    fs.readFile('./database/db.json', 'utf-8', (_err, jsonString)=>{
        res.send(JSON.parse(jsonString))
    })
})

app.listen(PORT, function(){
    console.log('Server runing at port', PORT)
})

// fs.writeFile('./database/db.json', JSON.stringify(newObject), err=>{
//     if(err){
//         console.log(err);
//     }else{
//         console.log('Files successfully written')
//     }
// })
