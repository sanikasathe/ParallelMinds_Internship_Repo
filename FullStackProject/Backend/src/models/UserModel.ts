import prisma from "../config/prisma.js";

//create user
const createUser = async (email: string, password: string) => {
  const result = await prisma.users.create(
    {
      data:{
        email:email,
        password:password
      },
      select:{
        user_id:true,
        email:true,
        role:true
      }
    }
   );
   return result;
  };

//find user
const getUserByEmail = async (email: string) => {
  const result = await prisma.users.findUnique(
  {
    where:{
      email
    }
  }
  );

  return result;
};


export { createUser, getUserByEmail };