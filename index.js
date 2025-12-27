import express from 'express'
import bootsrap from './src/app.controller.js';
const app = express()
const portNum =3000;

bootsrap(app,express)

app.listen(portNum,()=>{
    console.log(`server is running on portNum ${portNum}`);
    
})




