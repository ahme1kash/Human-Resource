const express = require("express");
const {
    registerUser,
    loginUser,
    logoutUser,
} = require("../controllers/authControllers");

const getUserMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", getUserMiddleware, (req, res) => {
    res.json({
        id: req.user.id,
        admin_name: req.user.admin_name,
        email: req.user.email,
        organisation_id: req.user.organisation_id
    });
});

router.post("/logout", getUserMiddleware, logoutUser);


module.exports = router;
