import { MongoClient } from 'mongodb';

const uri = "mongodb://localhost:27017";
const dbName = "Foodies";

async function check() {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db(dbName);
        
        console.log("--- RESTAURANTS ---");
        const restaurants = await db.collection("restaurants").find().toArray();
        restaurants.forEach(r => {
            console.log(`ID: ${r._id} | Name: ${r.name} | Image: ${r.imageUrl ? (r.imageUrl.substring(0, 50) + "...") : "NULL"}`);
        });

        console.log("\n--- FOODS ---");
        const foods = await db.collection("foods").find().toArray();
        foods.forEach(f => {
            console.log(`ID: ${f._id} | Name: ${f.name} | RestaurantID: ${f.restaurantId} | Image: ${f.imageUrl ? (f.imageUrl.substring(0, 50) + "...") : "NULL"}`);
        });

    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

check();
