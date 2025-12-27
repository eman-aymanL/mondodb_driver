import { MongoClient } from "mongodb";

const client = new MongoClient('mongodb://127.0.0.1:27017')

export const db = client.db('company');

export const connectDB = async()=>{ 

    try{
        await client.connect()
        console.log('connected to db successfully');
        
    }catch(error){
        console.log(`error connecting to db ${error}`);
    }
}