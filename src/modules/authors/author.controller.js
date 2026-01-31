import { Router } from "express";

import { addCollection } from './author.service.js'

const router = Router()


router.post('/add-collection' ,async (req , res)=>{

let collectionadded = await addCollection ( req.body)
res.json({message : "collection added successfully"})


})









export default router