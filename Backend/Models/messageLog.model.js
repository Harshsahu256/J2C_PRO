import mongoose from 'mongoose';

const messageLogSchema = new mongoose.Schema({
    guestId: {
        type: mongoose.Schema.Types.Mixed,
        default: null,
    },
    phone: {
        type: String,
        required: true,
        trim: true,
    },
    templateName: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['success', 'failure'],
        required: true,
    },
    response: {
        type: String,
        default: '',
    },
}, {
    timestamps: true,
});

messageLogSchema.index({ phone: 1, createdAt: -1 });

const MessageLog = mongoose.model('MessageLog', messageLogSchema);
export default MessageLog;