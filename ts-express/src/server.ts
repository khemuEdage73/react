import express,{Request , Response} from 'express'

const app = express();

app.use(express.json())

interface CreateUserbody{
    name:string,
    age:number
}

app.get("/", (req:Request, res: Response)=>{
            res.send("Hello from get server")
})

app.post("/users", (req:Request<{},{}, CreateUserbody>, res:Response)=>{
    const {name, age} = req.body
    res.json({message:`created ${name}, age${age}`})

})

app.listen(4000, ()=>{
    console.log("listening to the server 4000")
})