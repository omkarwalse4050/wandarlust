const Listing = require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken});

module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
};

module.exports.rendernewform =  (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.createlisting = async (req, res) => {
    let response = await geocodingClient.
        forwardGeocode({
            query: req.body.listing.location,
            limit: 1,
        })
        .send();
    console.log(response.body.features[0].geometry);
    // res.send("done!");
    
    if (!req.file) {
        req.flash("error", "Please upload an image");
        return res.redirect("/listings/new");
    }

    let url = req.file.path;
    let filename = req.file.filename;
    const newListing = new Listing(req.body.listing);

    newListing.owner = req.user._id;
    newListing.image = { url, filename };
    
    newListing.geometry = response.body.features[0].geometry;

    let savedListing = await newListing.save();
    console.log(savedListing);
    // await newListing.save();
    
    req.flash("success", "new Listing Created !");
    res.redirect("/listings");
};
module.exports.showlisting = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        })
        .populate("owner");
    if (!listing) {
        req.flash("error", "listing you requested does not support");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
};

module.exports.editlisting = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit", { listing });
};

module.exports.updatelisting = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (typeof req.file !=="undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        await listing.save();  
    }
    listing.set(req.body.listing);
    await listing.save();
   
    req.flash("success", "Listing Updated Successfully !");
    res.redirect(`/listings/${id}`);
};
module.exports.deletelisting = async (req, res) => {
    let { id } = req.params;
    let deletedlisting = await Listing.findByIdAndDelete(id);
    req.flash("error", "Listing Deleted Successfully !");
    res.redirect("/listings");
};

