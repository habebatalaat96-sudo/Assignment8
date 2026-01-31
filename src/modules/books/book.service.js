import { db } from "../../database/connection.js";
import { Book } from "../../database/model/book.model.js";




export const indexCreate = async (data) => {


    let { title } = data
    const index = await Book.createIndex({ title })
    return index
}


export const insertDocument = async (data) => {

    let { title, author, year, genres } = data

    let document = await Book.insertOne({ title, author, year, genres })

    return document

}

export const insertManyDocuments = async (data) => {

    let { title, author, year, genres } = data

    let manyDocuments = await Book.insertMany(data)

    return manyDocuments
}


export const updateBook = async (data) => {

    let { title, year } = data


    let bookUpdated = await Book.updateOne({ title }, { $set: { year } })
    return bookUpdated
}

export const findBook = async (title) => {



    let bookFound = await Book.findOne({ title })
    return bookFound
}

export const findAllBooks = async (from, to) => {



    let allBooks = await Book.find({ year: { $gte: Number(from), $lte: Number(to) } }).toArray()
    return allBooks
}

export const genresBooks = async (genres) => {



    let books = await Book.find({ genres }).toArray()
    return books
}

export const skipLimit = async () => {



    let result = await Book.find().sort({ year: -1 }).skip(2).limit(3).toArray()



    return result
}


export const yearInteger = async () => {



    let yearInt = await Book.find({ year: { $type: "int" } }).toArray()



    return yearInt
}

export const bookExclude = async () => {



    let genresExclude = await Book.find({ $nor: [{ genres: "Horros" }, { genres: "scince fiction" }] }).toArray()



    return genresExclude
}


export const deleteBook = async (year) => {
    let deletedBook = await Book.deleteMany({ year: { $lt: Number(year) } })
    return deletedBook
}

export const aggregation = async () => {
    let aggregate = await Book.aggregate([{$match : {year:{$gt:2000}}},{$sort:{year:-1}}]).toArray()
    return aggregate
}

export const aggregation2 = async () => {
    let aggregate2 = await Book.aggregate([{$match : {year:{$gt:2000}}}, {$project : {title:1 , author:1 , year:1 , _id:0}}]).toArray()
    return aggregate2
}

export const aggregation3 = async () => {
    let aggregate3 = await Book.aggregate([{$unwind:{path:"$genres" , includeArrayIndex:"index" , preserveNullAndEmptyArrays : false}},{$project:{title:1 , genres:1 , _id:0}}]).toArray()
    return aggregate3
}

