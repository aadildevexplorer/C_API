const express = require("express");
const { createModel, deleteModel, updateModel, getModels, getSingleModel } = require("../controller/crudController");

const router = express.Router();

router.post("/create", createModel);
router.delete('/delete/:id' , deleteModel)
router.put('/update/:id' , updateModel)
router.get('/users' , getModels)
router.get('/user/:id' , getSingleModel)

module.exports = router;
