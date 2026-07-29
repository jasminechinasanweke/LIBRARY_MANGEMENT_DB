import Fine from "../models/Fine.js";

// Create Fine
export const createFine = async (req, res) => {
  try {
    const fine = await Fine.create(req.body);

    res.status(201).json({
      success: true,
      message: "Fine created successfully",
      data: fine,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Fines
export const getAllFines = async (req, res) => {
  try {
    const fines = await Fine.find()
      .populate("member", "name email")
      .populate("borrow")
      .populate("approvedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: fines.length,
      data: fines,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Fine
export const getFineById = async (req, res) => {
  try {
    const fine = await Fine.findById(req.params.id)
      .populate("member", "name email")
      .populate("borrow")
      .populate("approvedBy", "name email");

    if (!fine) {
      return res.status(404).json({
        success: false,
        message: "Fine not found",
      });
    }

    res.status(200).json({
      success: true,
      data: fine,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Fine
export const updateFine = async (req, res) => {
  try {
    const fine = await Fine.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!fine) {
      return res.status(404).json({
        success: false,
        message: "Fine not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Fine updated successfully",
      data: fine,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Fine
export const deleteFine = async (req, res) => {
  try {
    const fine = await Fine.findByIdAndDelete(req.params.id);

    if (!fine) {
      return res.status(404).json({
        success: false,
        message: "Fine not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Fine deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};