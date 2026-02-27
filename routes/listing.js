const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrap.js");
const Listing = require("../models/listing.js");
const {isLoggedIn,isOwner, validateListing } = require("../middaleware.js");

const listingController = require("../controllers/listings.js");


const multer = require('multer');
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage });

router.get("/search", async (req, res) => {
  const { q } = req.query;

  if (!q || q.trim() === "") {
    const listings = await Listing.find({});
    return res.json(listings);
  }

  const listings = await Listing.find({
    $or: [
      { title: { $regex: q, $options: "i" } },
      { location: { $regex: q, $options: "i" } }
    ]
  });

  res.json(listings);
});

router
    .route("/")
    .get(wrapAsync(listingController.index))
    .post(
      isLoggedIn,
      upload.single("image"),
      validateListing,
      wrapAsync(listingController.createlisting)
    );

//index route
// router.get("/", wrapAsync(listingController.index));

//new route
router.get("/new", isLoggedIn,listingController.rendernewform);

//create route
// router.post("/", isLoggedIn, validateListing, wrapAsync(listingController.createlisting));

router
    .route("/:id")
    .get(wrapAsync( listingController.showlisting))
    .put(isLoggedIn,
      isOwner,
        upload.single("image"),
        validateListing,
        
        wrapAsync(listingController.updatelisting))
    .delete( isLoggedIn,isOwner,wrapAsync(listingController.deletelisting))

    
//show route
// router.get("/:id", listingController.showlisting);

///edit route
router.get("/:id/edit", isLoggedIn,isOwner,wrapAsync(listingController.editlisting ));

//update route
// router.put("/:id",isLoggedIn,isOwner, validateListing, wrapAsync(listingController.updatelisting));


//delete route
// router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.deletelisting));
module.exports = router;