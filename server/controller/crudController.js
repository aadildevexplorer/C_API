const crudModel = require("../model/crudModel");

const createModel = async (req, res) => {
  const { name, email, password } = req.body;
  const userAlreadyexist = await crudModel.findOne({ email });

  if (userAlreadyexist) {
    res.status(409).json({ msg: "User already exist" });
  }

  const users = new crudModel({ name, email, password });
  await users.save();
  res.status(201).json({
    users,
    msg: "User is created",
  });
};

const deleteModel = async (req, res) => {
  const model = await crudModel.findByIdAndDelete(req.params.id);
  if (!model) {
    res.status(400).json({ msg: "User not found" });
  }
  res.status(200).json({ msg: "User deleted" });
};

const updateModel = async (req, res) => {
  const model = await crudModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  if (!model) {
    return res.status(400).json({ msg: "Not found" });
  }

  res.status(200).json(model);
};

const getModels = async (req, res) => {
  const model = await crudModel.find({});
  if (!model) {
    res.status(404).json({
      msg: "Users Not found",
    });
  } else {
    res.status(200).json(model);
  }
};

const getSingleModel = async (req, res) => {
  const model = await crudModel.findById(req.params.id);
  if (!model) {
    return res.status(404).json({ msg: "User not found" });
  } else {
    res.status(200).json(model);
  }
};

module.exports = {
  createModel,
  deleteModel,
  updateModel,
  getModels,
  getSingleModel,
};
