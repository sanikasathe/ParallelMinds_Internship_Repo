
import prisma from "../config/prisma.js";

interface IAddressData {
  user_id: number;
  full_name: string;
  phone: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
}

//create
const addAddressModel = async (data: IAddressData) => {
  return await prisma.addresses.create({
    data: {
      user_id: data.user_id,
      full_name: data.full_name,
      phone: data.phone,
      address_line: data.address_line,
      city: data.city,
      state: data.state,
      pincode: data.pincode
    }
  });
};

//get
const getAddressesModel = async (user_id: number) => {
  return await prisma.addresses.findMany({
    where: {
      user_id: user_id
    }
  });
};

//update
const updateAddressModel = async (
  address_id: number,
  user_id: number,
  data: {
    full_name: string;
    phone: string;
    address_line: string;
    city: string;
    state: string;
    pincode: string;
  }
) => {
  const address = await prisma.addresses.findFirst({
    where: {
      address_id: address_id,
      user_id: user_id
    }
  });

  if (!address) {
    throw new Error("Address not found");
  }

  return await prisma.addresses.update({
    where: {
      address_id: address_id
    },
    data: data
  });
};

//delete
const deleteAddressModel = async (
  address_id: number,
  user_id: number
) => {
  const address = await prisma.addresses.findFirst({
    where: {
      address_id: address_id,
      user_id: user_id
    }
  });

  if (!address) {
    throw new Error("Address not found");
  }

  return await prisma.addresses.delete({
    where: {
      address_id: address_id
    }
  });
};

export { addAddressModel, getAddressesModel, updateAddressModel,deleteAddressModel };
