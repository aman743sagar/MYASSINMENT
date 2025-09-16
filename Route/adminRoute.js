import {Router} from 'express'
import { deleteTestimonial, getAllTestimonial, login, updateStatus } from '../Controller/adminControler.js'



const router=Router()



router.post("/login", login)
router.get('/getAllTestimonial',getAllTestimonial)
router.put("/updateTestimonial/:id",updateStatus)
router.delete("/delete/:id",deleteTestimonial)



export default router