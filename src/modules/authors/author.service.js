import { db } from "../../database/connection.js";
// import { Author } from "../../database/model/author.model.js";


export const addCollection = async (data)=>{

    let {name , nationality} = data
     const collectionadded =  db.collection("authors").insertOne({name , nationality})


     return collectionadded
}