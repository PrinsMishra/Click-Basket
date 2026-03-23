import { MongoClient } from 'mongodb';

const uri = "mongodb://localhost:27017";
const dbName = "Foodies";

async function fixClassNames() {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db(dbName);
        
        // Fix Food collection
        const foodsResult = await db.collection("foods").updateMany(
            { "_class": "in.bushansirgur.foodiesapi.entity.FoodEntity" },
            { $set: { "_class": "in.prins.foodservice.entity.FoodEntity" } }
        );
        console.log(`Updated ${foodsResult.modifiedCount} foods to new package name.`);

        // Fix Restaurant collection (just in case they have old classes too)
        const restResult = await db.collection("restaurants").updateMany(
            { "_class": "in.bushansirgur.foodiesapi.entity.RestaurantEntity" },
            { $set: { "_class": "in.prins.restaurantservice.entity.RestaurantEntity" } }
        );
        console.log(`Updated ${restResult.modifiedCount} restaurants to new package name.`);

    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

fixClassNames();
