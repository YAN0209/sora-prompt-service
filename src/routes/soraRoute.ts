import express from 'express'
import { PromptCategory } from '../db/mongodb';

const route = express.Router()

route.get('/category', (req: express.Request, res: express.Response) => {
    // const category = new PromptCategory({categoryName: '全部'});
    // category.save();
    PromptCategory.find().exec().then(res => {
        res.forEach(category => console.log(category))
    });
    res.json({
        'test' : 'test1'
    })
});

export default route;