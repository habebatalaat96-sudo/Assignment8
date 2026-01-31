import { Router } from "express";
import { insertLog ,aggregation4 } from "./logs.service.js";

const router = Router()



router.post('/insert-log' , async(req , res)=>{

    let log = await insertLog(req.body)

    if(log){
    res.json({message : "log insert successfully" , log})

    }else{
            res.json({message : "log not insert" })

    }

})


router.get('/aggregate4' , async(req,res)=>{

    let aggregate4 = await aggregation4()

    if(aggregate4){

            res.json({message : "books get successfully" , aggregate4})

    }else{
            res.json({message : "books not found " })

    }

})


export default router