import { db } from "../../database/connection.js";
import { Logs } from "../../database/model/logs.model.js";

import { ObjectId } from "mongodb";

export const insertLog = async(data)=>{

    let {book_id , action} = data

    let log = await Logs.insertOne({book_id: new ObjectId(book_id) , action})


    return log
}

export const aggregation4 = async () => {
  let aggregate4 = await Logs.aggregate([
    {
      $lookup: {
        from: "books",
        localField: "book_id",
        foreignField: "_id",
        as: "book_details"
      }
    },
    {
      $project: {
        _id: 0,
        action: 1,
        book_details: {
          title: 1,
          author: 1,
          year: 1
        }
      }
    }
  ]).toArray()

  return aggregate4
}
