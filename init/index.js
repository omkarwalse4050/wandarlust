const mongoose = require("mongoose");
const initData = require("./data");
const Listing = require("../models/listing");



main().then(() => {
    console.log("connected to DB ");
}).catch(err => {
    console.log(err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

const initDB = async () => {
    await Listing.deleteMany({}); // ✅ Remove old wrong-data docs
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6992144f15039793c871ffb3"
    }));
    await Listing.insertMany(initData.data); // ✅ Insert fresh data
    console.log("Data initialized");
}

initDB();
