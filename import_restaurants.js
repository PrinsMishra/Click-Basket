const fs = require('fs');
const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

const uri = "mongodb://localhost:27017";
const dbName = "Foodies";
const csvFile = "bangalore_restaurants_final.csv";

async function run() {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db(dbName);
        const collection = db.collection("restaurants");

        // Step 1: Delete previously imported (bad) data
        const deleted = await collection.deleteMany({ city: "Bangalore" });
        console.log(`Deleted ${deleted.deletedCount} old Bangalore records.`);

        // Step 2: Read CSV
        const data = fs.readFileSync(csvFile, 'utf8');
        const lines = data.split('\n').filter(l => l.trim() !== '');

        const restaurants = [];

        for (let i = 1; i < lines.length; i++) {
            // Split by comma — simple split works since no commas inside field values
            const parts = lines[i].split(',');

            // Columns: 0=id, 1=name, 2=area, 3=city, 4=lat, 5=lng, 6=cuisine, 7=rating, 8=menu1..12=menu5, 13=veg_nonveg, 14=cover_image, 15..18=food_images
            const restaurantId  = parts[0].trim();
            const restaurantName = parts[1].trim();
            const area          = parts[2].trim();
            const city          = parts[3].trim();
            const latitude      = parseFloat(parts[4].trim());
            const longitude     = parseFloat(parts[5].trim());
            const cuisine       = parts[6].trim();
            const rating        = parts[7].trim() ? parseFloat(parts[7].trim()) : null;
            const menu = [
                parts[8].trim(),
                parts[9].trim(),
                parts[10].trim(),
                parts[11].trim(),
                parts[12].trim()
            ].filter(m => m && m !== '');
            const coverImage = parts[14] ? parts[14].trim() : "https://via.placeholder.com/800x600?text=Restaurant";

            // Email: lowercase, no spaces, no special chars
            const emailPrefix = restaurantName.toLowerCase().replace(/[^a-z0-9]/g, '');
            const email = emailPrefix + "@gmail.com";
            const passwordRaw = email;
            const hashedPassword = await bcrypt.hash(passwordRaw, 10);

            const doc = {
                restaurantId: parseInt(restaurantId),
                name: restaurantName,
                email: email,
                password: hashedPassword,
                address: area + ", " + city,
                phoneNumber: "1234567890",
                description: cuisine + " Restaurant in " + area,
                imageUrl: coverImage,
                location: {
                    type: "Point",
                    coordinates: [longitude, latitude]  // MongoDB uses [lng, lat]
                },
                menu: menu,
                city: city,
                cuisine: cuisine,
                rating: rating
            };

            console.log(`→ Adding: ${restaurantName} | email: ${email} | lat: ${latitude} | lng: ${longitude} | menu: ${menu.join(', ')}`);
            restaurants.push(doc);
        }

        if (restaurants.length > 0) {
            await collection.insertMany(restaurants);
            console.log(`\n✅ Successfully imported ${restaurants.length} restaurants!`);
            
            // Ensure 2dsphere index
            await collection.createIndex({ location: "2dsphere" });
            console.log("✅ 2dsphere index active on location field.");
        }

    } catch (err) {
        console.error("❌ Error:", err.message);
    } finally {
        await client.close();
    }
}

run();
