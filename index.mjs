import express from 'express';
import { usersRouter } from './users/route.mjs';
const app = express()
const PORT = 3000;

app.use(express.json())
app.use("/users",usersRouter)


app.listen(PORT,()=>{
console.log(`server started on ${PORT} port`)
})