const express = require("express");
const { userRegister, userLogin, userLogout, refreshAccessToken } = require("../controllers/user.controller");
const upload = require("../middlewares/multer.middleware");
const verifyJWT = require("../middlewares/auth.middleware");

const router = express.Router();

router.post(
  "/register",
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "coverImage", maxCount: 1 },
  ]),
  userRegister,
);

router.post("/login", userLogin);
router.post("/logout", verifyJWT, userLogout);
router.post("/refresh-token", refreshAccessToken);

module.exports = router;
