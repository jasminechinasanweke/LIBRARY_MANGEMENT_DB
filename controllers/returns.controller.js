import Returns from "../models/Returns.model.js";

// Create Return
export const createReturn = async (req, res) => {
  try {
    const returns = await Returns.create(req.body);

    res.status(201).json({
      success: true,
      message: "Book returned successfully",
      data: returns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Returns
export const getAllReturns = async (req, res) => {
  try {
    const returns = await Returns.find()
      .populate("borrow")
      .populate("member", "name email")
      .populate("book", "title isbn")
      .populate("processedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: returns.length,
      data: returns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Return
export const getReturnById = async (req, res) => {
  try {
    const returns = await Returns.findById(req.params.id)
      .populate("borrow")
      .populate("member", "name email")
      .populate("book", "title isbn")
      .populate("processedBy", "name email");

    if (!returns) {
      return res.status(404).json({
        success: false,
        message: "Return record not found",
      });
    }

    res.status(200).json({
      success: true,
      data: returns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Return
export const updateReturn = async (req, res) => {
  try {
    const returns = await Returns.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!returns) {
      return res.status(404).json({
        success: false,
        message: "Return record not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Return record updated successfully",
      data: returns,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Return
export const deleteReturn = async (req, res) => {
  try {
    const returns = await Returns.findByIdAndDelete(req.params.id);

    if (!returns) {
      return res.status(404).json({
        success: false,
        message: "Return record not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Return record deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};