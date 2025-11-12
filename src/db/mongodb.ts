import mongoose from 'mongoose';

export const mongooseClient = mongoose.connect('mongodb://127.0.0.1:27017/test');

export const PromptCategory = mongoose.model('PromptCategory', new mongoose.Schema({
    id: String,
    categoryName: String,
    icon: String,
    index: Number,
    createAt: Date,
    updateAt: Date,
    deleteFlag: Boolean
}))
export const SoraPrompt = new mongoose.Schema({
    id: String,
    categoryId: String,
    content: String,
    videoUrl: String,
    index: Number,
    createAt: Date,
    updateAt: Date,
    deleteFlag: Boolean
})
