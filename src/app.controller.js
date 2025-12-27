import empRouter from './Modules/employee/emp.controller.js'
import { connectDB } from './DB/connection.js'

const bootsrap = async (app,express)=>{
    app.use(express.json())

    await connectDB();
  
    app.use('/api/emp',empRouter)
  
    app.all('/*dummy',(req,res)=>{
        return res.status(404).json({message:'not Found handler'})
    })
}

export default bootsrap