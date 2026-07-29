import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide book title'],
      trim: true,
    },
    isbn: {
      type: String,
      required: [true, 'Please provide ISBN'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Author',
      required: [true, 'Please provide author'],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Please provide category'],
    },
    publishedDate: {
      type: Date,
    },
    publisher: {
      type: String,
      default: '',
    },
    totalCopies: {
      type: Number,
      required: [true, 'Please provide total copies'],
      min: [1, 'Must have at least 1 copy'],
    },
    availableCopies: {
      type: Number,
      required: true,
    },
    borrowedCopies: {
      type: Number,
      default: 0,
    },
    pages: {
      type: Number,
    },
    language: {
      type: String,
      default: 'English',
    },
    coverImage: {
      type: String,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Validate available copies don't exceed total
bookSchema.pre('save', function (next) {
  if (this.availableCopies > this.totalCopies) {
    this.availableCopies = this.totalCopies;
  }
  if (this.availableCopies < 0) {
    this.availableCopies = 0;
  }
  this.borrowedCopies = this.totalCopies - this.availableCopies;
});

export default mongoose.model('Book', bookSchema);
