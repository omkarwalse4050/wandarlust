const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../utils/wrap.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middaleware.js");

const usercontroller = require("../controllers/user.js");

router
    .route("/signup")
    .get((usercontroller.rendersignup))
    .post(wrapAsync(usercontroller.signup));

//sign up
// router.get("/signup",(usercontroller.rendersignup));
// router.post("/signup", wrapAsync(usercontroller.signup));


router
    .route("/login")
    .get((usercontroller.renderlogin))
    .post(
    saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: '/login',
        failureFlash: true,
    }),
    (usercontroller.login)
);

// router.get("/login", (usercontroller.renderlogin));

// login route

// router.post(
//     "/login",
//     saveRedirectUrl,
//     passport.authenticate("local", {
//         failureRedirect: '/login',
//         failureFlash: true,
//     }),
//     (usercontroller.login)
// );

router.get("/logout", (usercontroller.logout));
module.exports = router;
