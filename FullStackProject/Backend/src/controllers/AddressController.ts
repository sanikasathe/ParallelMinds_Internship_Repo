
import type { Request, Response } from "express";
import { addAddressModel, getAddressesModel,updateAddressModel,deleteAddressModel } from "../models/AddressModel.js";

interface IAuthRequest extends Request {
  user?: {
    userId: number;
    role: string;
  };
}
//add

const addAddress = async (req: IAuthRequest, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }

  try {
    const address = await addAddressModel({
      user_id: req.user.userId,
      full_name: req.body.full_name,
      phone: req.body.phone,
      address_line: req.body.address_line,
      city: req.body.city,
      state: req.body.state,
      pincode: req.body.pincode
    });

    res.status(201).json({
      statusCode:200,
      message: "Address added successfully",
      address
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to add address" });
  }
};

//read
const getAddresses = async (req: IAuthRequest, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }

  try {
    const addresses = await getAddressesModel(req.user.userId);
    res.status(200).json({ addresses });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to get addresses" });
  }
};

//update
const updateAddress = async (req: IAuthRequest, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }

  try {
    const address = await updateAddressModel(
      Number(req.params.address_id),
      req.user.userId,
      {
        full_name: req.body.full_name,
        phone: req.body.phone,
        address_line: req.body.address_line,
        city: req.body.city,
        state: req.body.state,
        pincode: req.body.pincode
      }
    );

    res.status(200).json({ message: "Address updated successfully", address });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to update address" });
  }
};

//delete

const deleteAddress = async (req: IAuthRequest, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Authentication required" });
    return;
  }

  try {
    const addresses = await getAddressesModel(req.user.userId);
    const address = addresses.find(
      (item) => item.address_id === Number(req.params.address_id)
    );

    if (!address) {
      res.status(404).json({ message: "Address not found" });
      return;
    }

    await deleteAddressModel(
      address.address_id,
      req.user.userId
    );

    res.status(200).json({
      statusCode: 200,
      message: "Address deleted successfully",
      address: address
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to delete address" });
  }
};
export {addAddress,getAddresses,updateAddress,deleteAddress};