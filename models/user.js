const mongoose=require("mongoose");  
const {Schema}=mongoose; 
const passportLocalMongoose=require("passport-local-mongoose").default; 

// we are using passport thats why we dont need to write username, email, password, 
// passport has its own username and password by default 
//thats why we have written the email only just 

const userSchema=new Schema({
    email:{
        type:String,
        required:true, 
    }
});

userSchema.plugin(passportLocalMongoose);
module.exports=mongoose.model("user", userSchema);