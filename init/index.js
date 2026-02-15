const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js"); 

main().then(()=>{
    console.log("connection is successfull");
}).catch((err)=>{
    console.log(err);
})
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wonderlust"); //whatsapp is the database name 
}

const initDB=async ()=>{
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("data inserted successfully");
} 

initDB();