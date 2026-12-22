const { v2: cloudinary } = require("cloudinary");
const fs = require("fs");

cloudinary.config({
  cloud_name: process.env.CLOADINARY_CLOUD_NAME,
  api_key: process.env.CLOADINARY_API_KEY,
  api_secret: process.env.CLOADINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return;

    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });

    fs.unlinkSync(localFilePath);

    return response;
  } catch (error) {
    fs.unlinkSync(localFilePath);
    console.log("File upload failed", error);

    return null;
  }
};

module.exports = uploadOnCloudinary;
