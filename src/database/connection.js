import { MongoClient }  from 'mongodb';

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

export const db = client.db("assignment_8")


export const databaseConnection = async ()=>{

await client.connect()
.then(()=>{

    console.log("connected to MongoDB");
    
})
.catch(err=>{

    console.log("failed to connect to MongoDB" ,err);
    
})
}













// import { Sequelize }  from 'sequelize'

// import {databaseHost , databaseName , databaseUser , databasePassword } from '../../config/env.service.js'

// const sequelize = new Sequelize(databaseName, databaseUser, databasePassword, {
//   host: databaseHost,
//   dialect: 'mysql' 
// });






// export const databaseSync = async ()=>{

//     try {

//        const User = await import ('./model/user.model.js');
//        const Blog = await import ('./model/blog.model.js')
//     const {relation} = await import ('./model/relations.js')

//   await sequelize.sync({alter : false});

//   console.log('Connection has been established successfully.');
// } catch (error) {
//   console.error('Unable to connect to the database:', error);
// }
// }

// export default sequelize