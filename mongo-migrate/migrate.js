const { MongoClient } = require('mongodb');

const localUri = 'mongodb://127.0.0.1:27017';
const remoteUri = 'mongodb+srv://mishraprins323_db_user:Prins05688%40@clickbasket.b4njaiw.mongodb.net/';

async function migrate() {
    console.log("Connecting to both local and cloud databases...");
    const localClient = new MongoClient(localUri);
    const remoteClient = new MongoClient(remoteUri);
    
    try {
        await localClient.connect();
        await remoteClient.connect();
        console.log("Successfully connected to Local MongoDB and Cloud MongoDB Atlas!");

        const dbsToMigrate = ['Foodies', 'FoodiesAuth', 'FoodiesOrders'];
        
        for (const dbName of dbsToMigrate) {
            console.log('\n📦 Starting migration for database: ' + dbName);
            const localDb = localClient.db(dbName);
            const remoteDb = remoteClient.db(dbName);
            
            const collections = await localDb.listCollections().toArray();
            
            for (const colInfo of collections) {
                const colName = colInfo.name;
                const localDocs = await localDb.collection(colName).find({}).toArray();
                
                if (localDocs.length > 0) {
                    console.log('   ➔ Copying ' + localDocs.length + ' items from ' + colName);
                    await remoteDb.collection(colName).deleteMany({});
                    await remoteDb.collection(colName).insertMany(localDocs);
                } else {
                    console.log('   ➔ Skipping ' + colName + ' (empty)');
                }
            }
        }
        console.log("\n🎉 MIGRATION 100% COMPLETE! All your local data is now in the Cloud!");
    } catch (error) {
        console.error("\n❌ Error during migration:");
        console.error(error);
    } finally {
        await localClient.close();
        await remoteClient.close();
    }
}

migrate();
