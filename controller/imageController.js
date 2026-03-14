const image=require("../models/image");

//create image
const createImage = async (req, res) => {
  try {

    const newImage = new image({
      title: req.body.title,
      image: req.file.filename
    });

    await newImage.save();

    res.status(201).json(newImage);

  } catch (error) {
    res.status(500).json({
      message: "Failed to create image",
      error: error.message
    });
  }
};

//get all images
const getAllImages=async(req,res)=>{
    try{
        const images=await image.find();
        res.status(200).json(images);
    }catch(error){
        res.status(500).json({message:"Failed to get images",error:error.message});
    }
};

//get image by id
const getImageById=async(req,res)=>{
    try{
        const imageId=req.params.id;
        const imageData=await image
        .findById(imageId);
        if(!imageData){
            return res.status(404).json({message:"Image not found"});
        }
        res.status(200).json(imageData);
    }catch(error){
        res.status(500).json({message:"Failed to get image",error:error.message});
    }
};

//update image
const updateImage = async (req, res) => {
  try {

    const imageId = req.params.id;

    const updateData = {
      title: req.body.title
    };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updatedImage = await image.findByIdAndUpdate(
      imageId,
      updateData,
      { new: true }
    );

    if (!updatedImage) {
      return res.status(404).json({ message: "Image not found" });
    }

    res.status(200).json(updatedImage);

  } catch (error) {
    res.status(500).json({
      message: "Failed to update image",
      error: error.message
    });
  }
};

//delete image
const deleteImage=async(req,res)=>{
    try{
        const imageId=req.params.id;
        const deletedImage=await image.findByIdAndDelete(imageId);
        if(!deletedImage){
            return res.status(404).json({message:"Image not found"});
        }
        res.status(200).json({message:"Image deleted successfully"});
    }catch(error){
        res.status(500).json({message:"Failed to delete image",error:error.message});
    }
};

module.exports={
    createImage,
    getAllImages,
    getImageById,
    updateImage,
    deleteImage
};
