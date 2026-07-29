
import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema(
    {
        member: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        book: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Book',
            required: true,
        },
        reservationDate: {
            type: Date,
            default: Date.now,
        },
        status: {
            type: String,
            enum: ['Active', 'Ready', 'Cancelled', 'Fulfilled'],
            default: 'Active',
        },
        expiryDate: {
            type: Date,
            default: () => new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
        },
        notificationSent: {
            type: Boolean,
            default: false,
        },
        queuePosition: {
            type: Number,
        },
        cancelledAt: {
            type: Date,
            default: null,
        },
        cancelledReason: {
            type: String,
            default: '',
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

export default mongoose.model('Reservation', reservationSchema); 