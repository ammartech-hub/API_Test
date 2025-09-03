import Product from "../models/thingmodel.js";

// Get all thing
const getthing = async (req, res) => {
  try {
    const thing = await Product.getAll();
    res.status(200).json({
      status: "success",
      message: "Fetched All thing",
      data: thing,
      statusCode: 200,
    });
  } catch (error) {
    console.error("Get All thing Error:", error);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
      error: error.message,
      statusCode: 500,
    });
  }
};

// Get thing by ID
const getthingById = async (req, res) => {
  try {
    const { id } = req.params;
    const thing = await Product.getById(id);

    if (!thing) {
      return res.status(404).json({
        status: "error",
        message: "thing not found",
        statusCode: 404,
      });
    }

    res.status(200).json({
      status: "success",
      message: "Fetched thing by ID",
      data: thing,
      statusCode: 200,
    });
  } catch (error) {
    console.error("Get thing By ID Error:", error);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
      error: error.message,
      statusCode: 500,
    });
  }
};

// Create thing
const creatething = async (req, res) => {
  try {
    const { name, price, quantity } = req.body;
    const newthing = await Product.create(name, price, quantity);

    res.status(201).json({
      status: "success",
      message: "thing created successfully",
      data: newthing,
      statusCode: 201,
    });
  } catch (error) {
    console.error("Create thing Error:", error);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
      error: error.message,
      statusCode: 500,
    });
  }
};

// Update thing
const updatething = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, quantity } = req.body;

    const updatedthing = await Product.update(id, name, price, quantity);

    if (!updatedthing) {
      return res.status(404).json({
        status: "error",
        message: "thing not found",
        statusCode: 404,
      });
    }

    res.status(200).json({
      status: "success",
      message: "thing updated successfully",
      data: updatedthing,
      statusCode: 200,
    });
  } catch (error) {
    console.error("Update thing Error:", error);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
      error: error.message,
      statusCode: 500,
    });
  }
};

// Delete thing
const deletething = async (req, res) => {
  try {
    const { id } = req.params;
    await Product.remove(id);

    res.status(200).json({
      status: "success",
      message: "thing deleted successfully",
      statusCode: 200,
    });
  } catch (error) {
    console.error("Delete thing Error:", error);
    res.status(500).json({
      status: "error",
      message: "Internal Server Error",
      error: error.message,
      statusCode: 500,
    });
  }
};

export { getthing, getthingById, creatething, updatething, deletething };
