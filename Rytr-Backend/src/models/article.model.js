import mongoose, { Schema } from 'mongoose';

const articlePostSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
        },
        content: {
            type: String,
            required: true,
        },
        featuredImage: {
            type: String,
            required: false,
        },
        status: {
            type: String,
            enum: ['inactive', 'active'],
            default: 'active',
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    { timestamps: true }
);

export const Article = mongoose.model('Article', articlePostSchema);
