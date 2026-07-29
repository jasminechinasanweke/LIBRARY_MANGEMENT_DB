
import mongoose from 'mongoose';

const returnsSchema = new mongoose.Schema(
    {
        borrow: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Borrow',
            required: true,
        },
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
        returnDate: {
            type: Date,
            default: Date.now,
        },
        dueDate: {
            type: Date,
            required: true,
        },
        daysOverdue: {
            type: Number,
            default: 3,
        },
        fine: {
            type: Number,
            default: 40000,
        },
        fineStatus: {
            type: String,
            enum: ['Paid', 'Pending', 'Waived'],
            default: 'Pending',
        },
        bookCondition: {
            type: String,
            enum: ['Good', 'Minor Damage', 'Major Damage', 'Lost'],
            default: 'Good',
        },
        damageNotes: {
            type: String,
            default: '',
        },
        processedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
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

export default mongoose.model('Returns', returnsSchema);  