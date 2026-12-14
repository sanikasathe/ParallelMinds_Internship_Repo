import type { Request, Response } from "express";
import {
  getAllOrders,getAllCustomers
} from "../models/AdminModel.js";

const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await getAllOrders();

    res.status(200).json({
      message: "Orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};

const getCustomers = async (req: Request, res: Response) => {
  try {
    const customers = await getAllCustomers();

    res.status(200).json({
      message: "Customers fetched successfully",
      customers,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to fetch customers",
    });
  }
};

export {  getOrders,getCustomers};