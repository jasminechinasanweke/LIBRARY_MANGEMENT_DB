

     import mongoose from 'mongoose';

const fineSchema = new mongoose.Schema(
  {
    member: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    borrow: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Borrow',
    },
    reason: {
      type: String,
      enum: ['Overdue', 'Damage', 'Lost'],
      required: true,
    },
    amount: {
      type: Number,
      required: [true, 'Please provide fine amount'],
      min: 0,
    },
    status: {
      type: String,
      enum: ['Pending', 'Paid', 'Waived', 'Cancelled'],
      default: 'Pending',
    },
    paidDate: {
      type: Date,
      default: null,
    },
    paymentMethod: {
      type: String,
      enum: ['Cash', 'Card', 'Online', 'Cheque'],
      default: null,
    },
    notes: {
      type: String,
      default: '',
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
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

export default mongoose.model('Fine', fineSchema); 