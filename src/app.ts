import express from 'express'
import route from './routes/soraRoute'

const app = express()
const port = 3000

app.use(express.json())
app.use('/sora', route);

app.get('/', (req: express.Request, res: express.Response) => {
    res.send('Hello world')
})

app.listen(port, () => {
    console.log(`app listening on port ${port}`)
})