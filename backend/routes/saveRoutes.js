const express = require('express');
const router = express.Router();
const upload = require("../middleware/upload");

router.post("/add-room", upload.single("image"), async(req,res) => {
    try{
        const imageuUrl = req.file.path;

        const newRoom = {
            name: req.body.name,
            price: req.body.price,
            image: imageuUrl,
        };

        //save in db 
        res.json(newRoom);
    }catch(error){
        res.status(500).json({ error: "Failed"});
    }
});

module.exports = router;