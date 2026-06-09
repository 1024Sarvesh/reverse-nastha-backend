import{Router} from 'express';
import { forgetpassword, login, signup } from './middilewares.mjs';
const usersRouter = Router()
usersRouter.post("/signup",signup)
.post("/login",login)
.patch("/forgetpassword",forgetpassword)
export{usersRouter}