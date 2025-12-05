import { Schema, model } from "mongoose";

const userSchema = new Schema({
    first_name: { type: String, required: true },
    last_name: { type: String },
    age: { type: Number, required: true },
    phone_number: { type: Number, required: true, unique: true}
}, {
    versionKey: false,
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

userSchema.virtual('messages', {
    ref: 'Message',
    localField: '_id',
    foreignField: 'user'
});

export default model('User', userSchema);