import mongoose from "mongoose";
import { nanoid } from "nanoid";

const commentSchema = new mongoose.Schema(
    {
        _id: { type: String, default: () => nanoid() },
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        postId: { type: String, ref: "Post" },
        createdAt: { type: Date },
        updatedAt: { type: Date },
    },
    { timestamps: true }
);

export const CommentModel = mongoose.model("Comment", commentSchema);