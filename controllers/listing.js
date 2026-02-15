const Listing=require("../models/listing.js"); 


//number1
module.exports.index=async(req,res)=>{
    const allListing=await Listing.find({});
    res.render("listings/index.ejs",{allListing});
}  

//number2 
module.exports.renderNewForm=async(req,res)=>{ //number2    //isLoggidIn is the middleware like a function which we writtin in middleware.js file 
    res.render("listings/new.ejs");
}

//number3 
module.exports.showListing=async(req,res)=>{
    let {id}=req.params;
    const listing = await Listing.findById(id)
  .populate({
    path: "reviews",
    populate: {
      path: "author"
    }
  })
  .populate("owner");
    // console.log(listing);
    res.render("listings/show.ejs",{listing});
} 

// number4
module.exports.createListing=async(req,res)=>{ 
    try{ 
        let url=req.file.path;
        let filename=req.file.filename;
        //  console.log(url , ".....",filename);
         let alldata=req.body.listing;  
         let newalldata=Listing(alldata); 
         newalldata.image={url,filename};
         newalldata.owner=req.user._id; // when the user log in its data gets saved into req. object because of the populate 
          await newalldata.save(); 
          req.flash("success", "Data saved successfully!");
         res.redirect("/listings"); 
        // res.redirect("/listings?success=true");
    } catch(err){
        next(err);
    }
  
} 

// number5  
module.exports.renderEditForm=async(req,res)=>{ 
     let {id}=req.params;
    const listing=await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
} 

//number 6
module.exports.updateListing=async(req,res)=>{ 

    let {id}=req.params; 
   let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing}); 

   if (typeof req.file !== "undefined") {
   let url=req.file.path;
   let filename=req.file.filename; 
   listing.image={url,filename}; 
   await listing.save(); 
   } 

   res.redirect(`/listings/${id}`);
} 

//number 7 
module.exports.deleteListing=async(req,res)=>{
    let {id}=req.params; 
    await Listing.findByIdAndDelete(id);
     res.redirect("/listings");   
}