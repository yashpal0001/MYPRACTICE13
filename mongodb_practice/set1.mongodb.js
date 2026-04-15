const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";   // IPv4 safe
const dbName = "schoolDB";
const collectionName = "students";

async function setupMongo() {
    console.log("Script started");

    try {
        // Connect
        const client = await MongoClient.connect(url, {
            serverSelectionTimeoutMS: 5000
        });

        console.log("MongoDB connected");

        // Create / select DB
        const db = client.db(dbName);
        console.log("Database selected:", db.databaseName);

        // Create collection
        const collection = await db.createCollection(collectionName);
        console.log("Collection created:", collection.collectionName);

        // Insert test document (forces physical creation)
        const result = await collection.insertMany([
            
            {
            name: "Kuldeep",
            role: "student",
            course: "Node.js",
            createdAt: new Date()
        },
        {
            name:"yashpal",
            role:"student",
            course:"react_native",
            createdAt: new Date()
        },
        {
            name:"suraj",
            role:"student",
            course:"react_native",
            createdAt :new Date()
        },
        {
            name:"ashu",
            role:"student",
            course:"react_native",
            createdAt: new Date()
        },
        {
              name:"ashu11",
            role:"student",
            course:"react_native",
            createdAt: new Date()
        }
    ]);

        console.log("Document inserted with ID:", result.insertedId);

        // List collections (verification)
        const collections = await db.listCollections().toArray();
        console.log("Collections in DB:", collections.map(c => c.name));

        // Close connection
        await client.close();
        console.log("Connection closed");

    } catch (error) {
        console.error("Mongo Error:", error.message);
    }
}

setupMongo();

use ('schoolDB')

db.teachers.insertOne({
    name:"mohan",
    role:"teacher"
})