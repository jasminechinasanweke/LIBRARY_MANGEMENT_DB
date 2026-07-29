import Borrow from "../models/Borrow.model.js";

// Create Borrow Record
export const createBorrow = async (req, res) => {
  try {
    const borrow = await Borrow.create(req.body);

    res.status(201).json({
      success: true,
      message: "Book borrowed successfully",
      data: borrow,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Borrow Records
export const getAllBorrows = async (req, res) => {
  try {
    const borrows = await Borrow.find()
      .populate("member", "name email")
      .populate("book", "title isbn")
      .populate("issuedBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: borrows.length,
      data: borrows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get One Borrow Record
export const getBorrowById = async (req, res) => {
  try {
    const borrow = await Borrow.findById(req.params.id)
      .populate("member", "name email")
      .populate("book", "title isbn")
      .populate("issuedBy", "name email");

    if (!borrow) {
      return res.status(404).json({
        success: false,
        message: "Borrow record not found",
      });
    }

    res.status(200).json({
      success: true,
      data: borrow,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Borrow Record
export const updateBorrow = async (req, res) => {
  try {
    const borrow = await Borrow.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!borrow) {
      return res.status(404).json({
        success: false,
        message: "Borrow record not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Borrow record updated successfully",
      data: borrow,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Borrow Record
export const deleteBorrow = async (req, res) => {
  try {
    const borrow = await Borrow.findByIdAndDelete(req.params.id);

    if (!borrow) {
      return res.status(404).json({
        success: false,
        message: "Borrow record not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Borrow record deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};