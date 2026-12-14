
import prisma from "../config/prisma.js";

interface IProductPatch {
  product_name?: string;
  description?: string;
  price?: number;
  image_url?: string;
  category_id?: number;
}

//create
const createProducts = async (
  product_name: string,
  description: string,
  price: number,
  image_url: string,
  category_name: string,
  stock:number
) => {
  const category = await prisma.categories.findUnique({
    where: {
      category_name: category_name
    },
    select: {
      category_id: true
    }
  });

  if (!category) {
    throw new Error("Category not found");
  }

  const result = await prisma.products.create({
    data: {
      product_name: product_name,
      description: description,
      price: price,
      stock:stock,
      image_url: image_url,
      category_name: category_name,
      category_id: category.category_id
    }
  });

  return result;
};
//read(all products)


const getProducts = async (search?: string) => {
  const result = await prisma.products.findMany({
    where: {
      is_active: true,
      ...(search
        ? {
            product_name: {
              contains: search,
              mode: "insensitive"
            }
          }
        : {})
    },
    select: {
      product_id: true,
      product_name: true,
      description: true,
      price: true,
      stock: true,
      image_url: true,
      category_name: true,
      category_id: true
    },
    orderBy: {
      product_id: "asc"
    }
  });

  return result;
};


//getproduct(by id)


const getProduct = async (product_id: number) => {
  const result = await prisma.products.findFirst({
    where: {
      product_id: product_id,
      is_active: true
    }
  });

  return result;
};


//getproductsByCategory
const getProductsByCategory = async (categoryName: string) => {
  const result = await prisma.products.findMany({
    where: {
  is_active: true,
  category_name: {
    equals: categoryName,
    mode: "insensitive"
  }
},
    select: {
      product_id: true,
      product_name: true,
      description: true,
      price: true,
      stock: true,
      image_url: true,
      category_name: true,
      category_id: true
    },
    orderBy: {
      product_id: "asc"
    }
  });

  return result;
};
  
// update product
const updateProduct = async (
  product_id: number,
  product_name: string,
  description: string,
  price: number,
  image_url: string,
  category_name: string,
  stock: number
) => {
  const existingProduct = await prisma.products.findUnique({
    where: {
      product_id: product_id
    }
  });

  if (!existingProduct) {
    return null;
  }

  
  const result = await prisma.products.update({
    where: {
      product_id: product_id
    },
    data: {
      product_name: product_name,
      description: description,
      price: price,
      stock: stock,
      image_url: image_url,
      category_id: existingProduct.category_id,
      category_name: existingProduct.category_name
    }
  });

  return result;
};
//patch
const patchProductDetails = async (
  product_id: number,
  data: IProductPatch
) => {
  const existingProduct = await prisma.products.findUnique({
    where: { product_id: product_id }
  });

  if (!existingProduct) {
    return null;
  }

  const updateData: {
    product_name?: string;
    description?: string;
    price?: number;
    image_url?: string;
    category_id?: number;
    category_name?: string;
  } = {};

  if (data.product_name !== undefined) {
    updateData.product_name = data.product_name;
  }

  if (data.description !== undefined) {
    updateData.description = data.description;
  }

  if (data.price !== undefined) {
    updateData.price = data.price;
  }

  if (data.image_url !== undefined) {
    updateData.image_url = data.image_url;
  }

  if (data.category_id !== undefined) {
    const category = await prisma.categories.findUnique({
      where: { category_id: data.category_id }
    });

    if (!category) {
      throw new Error("Category not found");
    }

    updateData.category_id = category.category_id;
    updateData.category_name = category.category_name;
  }

  return await prisma.products.update({
    where: { product_id: product_id },
    data: updateData
  });
};
//delete


const deleteProduct = async (product_id: number) => {
  const existingProduct = await prisma.products.findUnique({
    where: {
      product_id: product_id
    }
  });

  if (!existingProduct || !existingProduct.is_active) {
    return null;
  }

  const orderReference = await prisma.order_items.count({
    where: {
      product_id: product_id
    }
  });

  const cartReference = await prisma.cart_items.count({
    where: {
      product_id: product_id
    }
  });

  if (orderReference > 0 || cartReference > 0) {
    return await prisma.products.update({
      where: {
        product_id: product_id
      },
      data: {
        is_active: false
      }
    });
  }

  return await prisma.products.delete({
    where: {
      product_id: product_id
    }
  });
};


// get inventory report
const getInventoryReport = async () => {
  const result = await prisma.products.findMany({
    select: {
      product_id: true,
      product_name: true,
      stock: true,
      price: true,
      category_name: true
    },
    orderBy: {
      stock: "asc"
    }
  });

  return result;
};

export { createProducts, getProducts, getProduct,updateProduct,deleteProduct,patchProductDetails,getInventoryReport,getProductsByCategory};
