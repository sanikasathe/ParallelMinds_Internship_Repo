
import prisma from "../config/prisma.js";

const getAllOrders = async () => {
  const orders = await prisma.orders.findMany({
    include: {
      order_items: {
        include: {
          products: true,
        },
      },
      addresses: true,
    },
  });

  return orders;
};

const getAllCustomers = async () => {
  const customers = await prisma.users.findMany({
    where: {
      role: "customer",
    },
    select: {
      user_id: true,
      role: true,
    },
  });

  return customers;
};



export { getAllOrders,getAllCustomers };
