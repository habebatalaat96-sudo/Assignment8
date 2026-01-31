import { Router } from "express";
import {  indexCreate, insertDocument , insertManyDocuments, updateBook ,
    findBook ,findAllBooks, genresBooks, skipLimit,
     yearInteger, bookExclude, deleteBook ,
     aggregation ,aggregation2, aggregation3} from './book.service.js'

const router = Router()




router.post('/create-index' , async(req , res)=>{

    let index = await indexCreate(req.body)
    if(index){
    res.json({message : "index created successfully" , index})

    }else{
    res.json({message : "index not created " })

    }

})


router.post('/insert-one-document' , async(req , res)=>{

    let document = await insertDocument (req.body)
        res.json({message : "document insert successfully" , document})

})

router.post('/insert-many-documents' , async(req,res)=>{

    let manyDocuments = await insertManyDocuments (req.body)
    res.json({message : "documents insert successfully" , manyDocuments})

})



router.patch('/update-book' , async(req,res)=>{

    let bookUpdated = await updateBook (req.body)
    if(bookUpdated){
    res.json({message : "book updated successfully" , bookUpdated})

    }else{
    res.json({message : "book not found " })

    }

})

router.get('/find-book' , async(req,res)=>{

    let {title} = req.query
    let bookFound = await findBook (title)
    if(bookFound){
            res.json({message : "book found successfully" , bookFound})

    }else{
            res.json({message : "book not found " })

    }

})


router.get('/find-all-books' , async(req,res)=>{

    let {from , to} = req.query
    let allBooks = await findAllBooks (from , to)
    if(allBooks){
            res.json({message : "books found successfully" , allBooks})

    }else{
        res.json({message : "books not found " })

    }

})


router.get('/find-genres-books' , async(req,res)=>{

    let {genres} = req.query
    let books = await genresBooks (genres)
    if(books){
            res.json({message : "books found successfully" , books})

    }else{
            res.json({message : "book not found " })

    }

})


router.get('/skip-limit' , async(req,res)=>{

    let result = await skipLimit()

    if(result){
            res.json({message : "books found successfully" , result})

    }else{
            res.json({message : "book not found " })

    }

})


router.get('/year-integer' , async(req,res)=>{

    let yearInt = await yearInteger()
    if(yearInt){
            res.json({message : "books found successfully" , yearInt})

    }else{
            res.json({message : "book not found " })

    }

})


router.get('/exclude-genres' , async(req,res)=>{

    let genresExclude = await bookExclude()
    if(genresExclude){
            res.json({message : "books found successfully" , genresExclude})

    }else{
            res.json({message : "book not found " })

    }

})


router.delete('/delete-book' , async(req,res)=>{

    let {year} = req.query
    let deletedBook = await deleteBook(year)
    if(deletedBook){
            res.json({message : "books deleted successfully" , deletedBook})

    }else{
            res.json({message : "book not found " })

    }

})

router.get('/aggregate1' , async(req,res)=>{

    let aggregate = await aggregation()
    if(aggregate){
            res.json({message : "books get successfully" , aggregate})

    }else{
            res.json({message : "book not found " })

    }

})

router.get('/aggregate2' , async(req,res)=>{

    let aggregate2 = await aggregation2()
    if(aggregate2){
            res.json({message : "books get successfully" , aggregate2})

    }
    else{
            res.json({message : "book not found " })

    }


})


router.get('/aggregate3' , async(req,res)=>{

    let aggregate3 = await aggregation3()
    if(aggregate3){
            res.json({message : "books get successfully" , aggregate3})

    }else{
            res.json({message : "book not found " })

    }

})


export default router