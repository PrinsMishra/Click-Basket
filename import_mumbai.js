const fs = require('fs');
const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

const uri = "mongodb://localhost:27017";
const dbName = "Foodies";
const csvFile = "mumbai_restaurants_final.csv";

async function run() {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db(dbName);
        const collection = db.collection("restaurants");

        // Step 1: Delete previously imported Mumbai records to avoid duplicates
        const deleted = await collection.deleteMany({ city: "Mumbai" });
        console.log(`Deleted ${deleted.deletedCount} old Mumbai records.`);

        // Step 2: Read CSV
        const data = fs.readFileSync(csvFile, 'utf8');
        const lines = data.split('\n').filter(l => l.trim() !== '');

        const restaurants = [];
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash("12345", salt);

        for (let i = 1; i < lines.length; i++) {
            // Split by comma
            const parts = lines[i].split(',');

            // Columns: 0=id, 1=name, 2=area, 3=city, 4=lat, 5=lng, 6=cuisine, 7=rating, 8..12=menu, 13=veg_nonveg, 14=cover_image
            const restaurantId  = parts[0].trim();
            const restaurantName = parts[1].trim();
            const area          = parts[2].trim();
            const city          = parts[3].trim();
            const latitude      = parseFloat(parts[4].trim());
            const longitude     = parseFloat(parts[5].trim());
            const cuisine       = parts[6].trim();
            const rating        = parts[7].trim() ? parseFloat(parts[7].trim()) : 0.0;
            const menu = [
                parts[8].trim(),
                parts[9].trim(),
                parts[10].trim(),
                parts[11].trim(),
                parts[12].trim()
            ].filter(m => m && m !== '');
            const coverImage = (parts[14] && parts[14].trim() !== '') ? parts[14].trim() : "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";

            // Email generation
            const emailPrefix = restaurantName.toLowerCase().replace(/[^a-z0-9]/g, '');
            const email = emailPrefix + "@gmail.com";

            const doc = {
                restaurantId: parseInt(restaurantId),
                name: restaurantName,
                email: email,
                password: hashedPassword, // All set to "12345"
                address: area + ", " + city,
                phoneNumber: "1234567890",
                description: cuisine + " Restaurant in " + area,
                imageUrl: coverImage,
                location: {
                    type: "Point",
                    coordinates: [longitude, latitude]  // MongoDB [lng, lat]
                },
                menu: menu,
                city: city,
                cuisine: cuisine,
                rating: rating
            };

            restaurants.push(doc);
        }

        if (restaurants.length > 0) {
            await collection.insertMany(restaurants);
            console.log(`\n✅ Successfully imported ${restaurants.length} Mumbai restaurants!`);
            
            // Ensure 2dsphere index
            await collection.createIndex({ location: "2dsphere" });
            console.log("✅ 2dsphere geo-index active.");
        }

    } catch (err) {
        console.error("❌ Error:", err.message);
    } finally {
        await client.close();
    }
}

run();
