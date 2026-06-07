import { sendOtpEmail } from "../resend.mjs";
import { prisma } from "../prisma/prisma_client.mjs";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// ---------------------------------------signup section ---------------------------------------------------

const signup = async (req, res) => {
  // ------------------------------------create data in using "prisma.users.create"-------------------------------------
  const hashedpassword = await bcrypt.hash(req.body.password, 10);

  const users = await prisma.users.create({
    data: {
      name: req.body.name,
      email: req.body.email,
      password: hashedpassword,
      address: req.body.address,
    },
  });
  res.json({ users });
};

// ------------------------------------------login section----------------------------------------------------

const login = async (req, res) => {


  // ------------------------------------- first find unique email-------------------------------------------------

  const users = prisma.users.findUnique({
    where: {
      email: req.body.email,
    },
  });

  // --------------------------------- second find that users is found or not--------------------------------------------

  if (!users) {
    res.status(404).json({
      error: "user not found",
    });
    return;
  }

  // --------------------------------- third is compare the password of users and stores on server---------------------

  if (!(await bcrypt.compare(req.body.password, users.password))) {
    res.status(401).json({
      error: "password not found",
    });
    return;
  }

  // -------------- fourth is give the token to users--------------------------------------------

  const token = jwt.sign(
    { name: user.name, email: user.email, id: user.id },
    process.env.TOKEN_SECRET,
    { expiresIn: "15m" },
  );
  res.json({ massage: `login successfull welcome ${user.name}`, token: token });
};


// --------------------------------------- export section ---------------------------------

export { signup, login };
