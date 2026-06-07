import{Router} from 'express';
import { login, signup } from './middilewares.mjs';
const usersRouter = Router()
usersRouter.post("/signup",signup)
.post("/login",login)
export{usersRouter}