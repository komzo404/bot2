

const express=require('express')
const mongoose=require('mongoose')
const getBot=require('./bot.js')
const app=express()
const MONGO_URL = 'mongodb://ruslan:ruslan@ac-nz06mme-shard-00-00.i15opiw.mongodb.net:27017,ac-nz06mme-shard-00-01.i15opiw.mongodb.net:27017,ac-nz06mme-shard-00-02.i15opiw.mongodb.net:27017/test?ssl=true&replicaSet=atlas-gtz5vm-shard-0&authSource=admin&appName=Cluster0'

const PORT=4100



app.use(express.json())
async function dbConnect() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("Bazaga ulandi");
    } catch (err) {
        console.error(err);
    }
}
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
dbConnect();
getBot()




