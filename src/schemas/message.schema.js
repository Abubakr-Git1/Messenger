import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
    message_text: { type: String },
    file: { type: String },
    user: { ref: 'User', type: mongoose.Schema.Types.ObjectId, required: true }
}, {
    versionKey: false,
    timestamps: true
});

export default mongoose.model('Message', messageSchema);