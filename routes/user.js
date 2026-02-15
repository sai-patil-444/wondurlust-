const express=require("express"); 
const router=express.Router({mergeParams:true});  
const User=require("../models/user.js"); 
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware.js"); 
const userscontroller=require("../controllers/users.js")

router.get("/signup",userscontroller.renderSignupForm); //number 1 

router.post("/signup",userscontroller.signup);//number 2 


router.get("/login",userscontroller.renderLoginForm); //number 3 

router.post("/login", saveRedirectUrl, passport.authenticate("local", {  //number 4 
    failureRedirect:"/login",
    failureFlash:true
}), userscontroller.login);
 
//number 5 
router.get("/logout",userscontroller.logout);
module.exports=router;