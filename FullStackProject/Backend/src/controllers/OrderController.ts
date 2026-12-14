
import type { Request, Response } from "express";
import { createOrderModel, getOrdersModel,getAdminDashboardModel } from "../models/OrderModel.js";

interface IAuthRequest extends Request {
  user?: {
    userId: number;
    role: string;
  };
}

//add order
const addOrder = async (req: IAuthRequest, res: Response) => {
  const { address, payment_type, items } = req.body;

  if (!address) {
    res.status(400).json({
      statusCode: 400,
      message: "Delivery address is required"
    });
    return;
  }

  if (!Array.isArray(items) || items.length === 0) {
    res.status(400).json({
      statusCode: 400,
      message: "Order items are required"
    });
    return;
  }

  if (!payment_type) {
    res.status(400).json({
      statusCode: 400,
      message: "Payment type is required"
    });
    return;
  }

  if (!req.user) {
    res.status(401).json({
      statusCode: 401,
      message: "Authentication required"
    });
    return;
  }

  try {
    const order = await createOrderModel({
      user_id: req.user.userId,
      address,
      payment_type,
      items
    });

    res.status(201).json({
      statusCode: 201,
      message: "Order placed successfully",
      order
    });
  } catch (error) {
  console.log("Order Error:", error);

  if (error instanceof Error && error.message.startsWith("Insufficient stock")) {
    res.status(400).json({
      statusCode: 400,
      message: error.message
    });
    return;
  }

  res.status(500).json({
    statusCode: 500,
    message: "Failed to place order"
  });
}
};

//get order
const getOrders = async (req: IAuthRequest, res: Response) => {
  if (!req.user) {
    res.status(401).json({
      statusCode: 401,
      message: "Authentication required"
    });
    return;
  }

  try {
    const orders = await getOrdersModel(req.user.userId);

    res.status(200).json({
      statusCode: 200,
      orders
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      statusCode: 500,
      message: "Failed to fetch orders"
    });
  }
};


const getAdminDashboard = async (req: IAuthRequest, res: Response) => {
  try {
    const dashboard = await getAdminDashboardModel();

    res.status(200).json({
      statusCode: 200,
      dashboard
    });
  } catch (error) {
    console.log("Dashboard Error:", error);

    res.status(500).json({
      statusCode: 500,
      message: "Failed to fetch dashboard data"
    });
  }
};
export { addOrder, getOrders,getAdminDashboard };
