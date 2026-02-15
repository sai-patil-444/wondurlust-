if (process.env.NODE_ENV != "production") {
    require("dotenv").config();
}

const express=require("express");
const app=express();
const port=8080;
const mongoose=require("mongoose"); 
const path=require("path");
const Listing=require("./models/listing.js"); 
const Review=require("./models/review.js"); 
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate"); 
const listingsRouter=require("./routes/listing.js"); 
const reviewRouter=require("./routes/review.js"); 
const userRouter=require("./routes/user.js");
const session=require("express-session"); 
const MongoStore = require("connect-mongo").default;
const flash=require("connect-flash"); 
const passport=require("passport");
//const LocalStrategy=require("passport-local");
const LocalStrategy = require("passport-local").Strategy;

const User=require("./models/user.js");
const dbUrl = process.env.ATLASDB_URL;

app.set("view engine","ejs"); 
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public"))); 

const store = MongoStore.create({
    mongoUrl: dbUrl,
    collectionName: "sessions",
});

const sessionOption={ 
     store: store,
    secret:"mysecretcode",
    resave:false,
    saveUninitialized:true, 
    cookie:{
        expires:Date.now()+ 7 * 24 * 60 * 60 * 1000 , 
        maxAge: 7 * 24 * 60 * 60 * 1000 , 
        httpOnly:true 
    }
}; 

app.use(session(sessionOption)); 
app.use(flash()); 
 
//connection to the mongoDB 
main().then(()=>{
    console.log("connection is successfull");
}).catch((err)=>{
    console.log(err);
})
async function main(){
    //await mongoose.connect("mongodb://127.0.0.1:27017/wonderlust"); //wonderlust is the database name 
    await mongoose.connect(dbUrl);
}


app.use(passport.initialize());
app.use(passport.session()); 

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error"); 
    res.locals.currUser=req.user;
    next();
}); 
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.get("/demouser", async (req, res) => {
    try {
        let fakeUser = new User({
            email: "patilsainath444@gmail.com",
            username: "sainath",
        });

        let registeredUser = await User.register(fakeUser, "mypassword");
        res.send(registeredUser);

    } catch (err) {
        console.error(err);
        res.send(err.message);
    }
}); 


app.use("/listings",listingsRouter); 
app.use("/listings/:id/reviews", reviewRouter); 
app.use("/",userRouter);

app.use((err, req, res, next) => {
    console.log("ERROR:", err);
    res.send(err.message);
})

app.listen(port,()=>{
    console.log("server Started successfully");
});