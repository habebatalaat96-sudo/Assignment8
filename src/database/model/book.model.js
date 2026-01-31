import {db} from "../connection.js"



export const Book =  db.collection("books", {
  validator: {
     $jsonSchema: {
      required: ["title"]
    }
   }
 })

