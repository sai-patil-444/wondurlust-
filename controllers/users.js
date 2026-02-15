const User=require("../models/user.js");
 
//number 1 
module.exports.renderSignupForm= (req,res)=>{
    res.render("users/signup.ejs");
} 

//number 2 
module.exports.signup=async(req,res)=>{ 
    try{ 
        let{username,email,password}=req.body;
    const newUser=new User({email,username});
   let result=await User.register(newUser,password); //first parameter is the new user and second is the password.... 
                                                      // as we are using passport thats why it dont require to give everything uername and password are 
                                                      //allready written by passport in the schema 
//    console.log(result);
   req.flash("success","welcome to wonderlust"); 
   res.redirect("/listings");

    }catch(err){
       req.flash("error",err.message);
       res.redirect("/signup"); 
    }
    
} 

// number 3 
module.exports.renderLoginForm=(req,res)=>{
    res.render("users/login.ejs");
} 

//number 4 
module.exports.login= async(req,res)=>{
         req.flash("success","Welcome to Wonderlust ! ");
         let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);

} 

//number 5 
module.exports.logout=(req,res)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        } 
        req.flash("success","You logged out ✓ ");
        res.redirect("/listings");
    });
}