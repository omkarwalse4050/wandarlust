const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const { required } = require("joi");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    url: String,
    filename : String,
  },

  // image: {
  //   filename: {
  //     type: String,
  //     default: "listingimage",
  //   },
  //   url: {
  //     type: String,
  //     default: "https://media.timeout.com/images/106280160/750/562/image.jpg",
  //   },
  // },
  price: {
    type: Number,
    required:true,
    default: 0,
  },
  location: String,
  country: String,
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref:"Review",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref : "User",
  },
  geometry: {
    type: {
      type: String,
      enum: ['Point'],
      required:true
    },
    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: v => Array.isArray(v) && v.length === 2,
        message: "Geometry.coordinates must be [lng, lat]"
      }
    },


  },

});

listingSchema.post("findOneAndDelete", async(listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
