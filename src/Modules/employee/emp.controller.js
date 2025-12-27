import {Router} from 'express'
import * as empServices from './emp.services.js'

const router = Router()


router.post('/create',empServices.createEmp)
router.get('/:id',empServices.getSingleEmp)
router.get('/',empServices.getAllEmp)
router.patch('/:id',empServices.updateEmp)
router.delete('/:id',empServices.deleteeEmp)


export default router;