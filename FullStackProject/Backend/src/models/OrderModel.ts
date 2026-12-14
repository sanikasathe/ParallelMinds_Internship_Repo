
import prisma from "../config/prisma.js";

interface IAddress {
  full_name: string;
  phone: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
}

interface IOrderItem {
  product_name: string;
  quantity: number;
}

interface IOrderData {
  user_id: number;
  address: IAddress;
  payment_type: string;
  items: IOrderItem[];
}

const createOrderModel = async (data: IOrderData) => {
  return await prisma.$transaction(async (tx) => {
    let subtotal = 0;

    const savedAddress = await tx.addresses.findFirst({
      where: {
        user_id: data.user_id,
        full_name: data.address.full_name,
        phone: data.address.phone,
        address_line: data.address.address_line,
        city: data.address.city,
        state: data.address.state,
        pincode: data.address.pincode
      }
    });

    const address = savedAddress || await tx.addresses.create({
      data: {
        user_id: data.user_id,
        full_name: data.address.full_name,
        phone: data.address.phone,
        address_line: data.address.address_line,
        city: data.address.city,
        state: data.address.state,
        pincode: data.address.pincode
      }
    });

    const orderItems: {
      product_id: number;
      quantity: number;
      price: number;
    }[] = [];

    for (const item of data.items) {
      if (
        !item.product_name ||
        !Number.isInteger(item.quantity) ||
        item.quantity <= 0
      ) {
        throw new Error("Invalid product name or quantity");
      }

      const product = await tx.products.findFirst({
        where: {
          product_name: item.product_name
        }
      });

      if (!product) {
        throw new Error("Product not found");
      }

      if (product.stock < item.quantity) {
        throw new Error(
          `Insufficient stock for ${product.product_name}. Available stock: ${product.stock}`
        );
      }

      const price = Number(product.price);

      subtotal += price * item.quantity;

      orderItems.push({
        product_id: product.product_id,
        quantity: item.quantity,
        price: price
      });
    }

    const totalAmount = Number((subtotal * 0.9).toFixed(2));

    for (const item of orderItems) {
      const result = await tx.products.updateMany({
        where: {
          product_id: item.product_id,
          stock: {
            gte: item.quantity
          }
        },
        data: {
          stock: {
            decrement: item.quantity
          }
        }
      });

      if (result.count === 0) {
        throw new Error("Insufficient stock");
      }
    }

    const order = await tx.orders.create({
      data: {
        user_id: data.user_id,
        address_id: address.address_id,
        payment_type: data.payment_type,
        total_amount: totalAmount,
        order_items: {
          create: orderItems
        }
      },
      include: {
        order_items: {
          include: {
            products: true
          }
        },
        addresses: true
      }
    });

    return order;
  });
};

const getOrdersModel = async (userId: number) => {
  return await prisma.orders.findMany({
    where: {
      user_id: userId
    },
    include: {
      addresses: true,
      order_items: {
        include: {
          products: true
        }
      }
    },
    orderBy: {
      order_date: "desc"
    }
  });
};

const getAdminDashboardModel = async () => {
  const totalOrders = await prisma.orders.count();

  const orders = await prisma.orders.findMany({
    select: {
      total_amount: true,
      order_items: {
        select: {
          quantity: true,
          price: true,
          products: {
            select: {
              product_id: true,
              product_name: true
            }
          }
        }
      }
    }
  });

  const revenue = orders.reduce(
    (total, order) => total + Number(order.total_amount),
    0
  );

  const productSales = new Map<
    number,
    {
      product_name: string;
      units_sold: number;
      sales: number;
    }
  >();

  orders.forEach((order) => {
    order.order_items.forEach((item) => {
      if (!item.products) {
        return;
      }

      const productId = item.products.product_id;
      const existingProduct = productSales.get(productId);

      if (existingProduct) {
        existingProduct.units_sold += item.quantity;
        existingProduct.sales += Number(item.price) * item.quantity;
      } else {
        productSales.set(productId, {
          product_name: item.products.product_name,
          units_sold: item.quantity,
          sales: Number(item.price) * item.quantity
        });
      }
    });
  });

  return {
    totalOrders,
    revenue,
    productSales: Array.from(productSales.values())
  };
};

export { createOrderModel, getOrdersModel, getAdminDashboardModel };
