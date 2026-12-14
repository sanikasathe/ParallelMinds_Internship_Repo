
import type {Request,Response,} from "express";
import {createProducts,getProducts,getProduct,updateProduct,deleteProduct,patchProductDetails,  getInventoryReport,getProductsByCategory}from "../models/ProductModel.js";

//add 
const addProduct=async(req:Request,res:Response)=>{
    const {product_name,description,price,image_url,category_name,stock}=req.body;

    if(!product_name||!price||!category_name)
    {
        res.status(400).json({ statusCode: 400,message:"All fields are required"});
        return;
    }
    try{
        const product=await createProducts(
            product_name,description,price,image_url,category_name,stock
        );
        res.status(201).json({
           statusCode: 201,
            product
        });

    }catch(error)
    {
        console.log(error);
        res.status(500).json({ statusCode: 500,message:"failed to create product"})
        
    }
}

//read
const getAllProducts = async (req: Request, res: Response) => {
  try {
    const search = req.query.search as string | undefined;

    const products = await getProducts(search);

    res.status(200).json({
      statusCode: 200,
      products
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      statusCode: 500,
      message: "Failed to fetch products"
    });
  }
};

//getproduct(by id)
const getProductById= async (req: Request, res: Response) => {
  const product_id = Number(req.params.id);

  try {
    const product = await getProduct(product_id);

    if (!product) {
      res.status(404).json({ statusCode: 404, message: "Product not found" });
      return;
    }

    res.status(200).json({ statusCode:200,product});
  } catch (error) {
    res.status(500).json({  statusCode: 500,message: "Failed to fetch product" });
  }
};

//by category
const getProductsByCategoryController = async (req: Request, res: Response) => {
  try {
    const categoryName = req.params.categoryName || "";

    const products = await getProductsByCategory(categoryName);

    if (products.length === 0) {
      res.status(404).json({
        statusCode: 404,
        message: `No products found in category: ${categoryName}`
      });
      return;
    }

    res.status(200).json({
      statusCode: 200,
      products
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      statusCode: 500,
      message: "Failed to fetch products by category"
    });
  }
};

//EDIT PRODUCT
const editProduct = async (req: Request, res: Response) => {
  const product_id = Number(req.params.id);
  const { product_name, description, price, image_url, category_name,stock } = req.body;
  console.log("Update values:", {
  product_id,
  product_name,
  description,
  price,
  image_url,
  category_name,
  stock
});

  try {
    const product = await updateProduct(
      product_id,
      product_name,
      description,
      price,
      image_url,
      category_name,
       stock,
    );

    if (!product) {
      res.status(404).json({
        statusCode: 404,
        message: "Product not found"
      });
      return;
    }

    res.status(200).json({
      statusCode: 200,
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      statusCode: 500,
      message: "Failed to update product"
    });
  }
};

//patch
const patchProduct = async (req: Request, res: Response) => {
  const product_id = Number(req.params.id);

  try {
    const product = await patchProductDetails(product_id, req.body);

    if (!product) {
      res.status(404).json({
        statusCode: 404,
        message: "Product not found"
      });
      return;
    }

    res.status(200).json({
      statusCode: 200,
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      statusCode: 500,
      message: "Failed to update product"
    });
  }
};
//delete
const removeProduct = async (req: Request, res: Response) => {
  const product_id = Number(req.params.id);

  try {
    const product = await deleteProduct(product_id);

    if (!product) {
      res.status(404).json({  statusCode: 404,message: "Product not found" });
      return;
    }

    res.status(200).json({
       statusCode: 200,
      message: "Product deleted successfully",
      product
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ statusCode: 500, message: "Failed to delete product" });
  }
};

// get inventory report
const getInventory = async (req: Request, res: Response) => {
  try {
    const products = await getInventoryReport();

    const inventory = products.map((product) => ({
      ...product,
      stock_status:
        product.stock === 0
          ? "Out of Stock"
          : product.stock <= 5
          ? "Low Stock"
          : "In Stock"
    }));

    const lowStockProducts = inventory.filter(
      (product) => product.stock <= 5
    );

    res.status(200).json({
      statusCode: 200,
      totalProducts: inventory.length,
      lowStockCount: lowStockProducts.length,
      inventory,
      lowStockProducts
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      statusCode: 500,
      message: "Failed to fetch inventory"
    });
  }
};

export {addProduct,getAllProducts,getProductById,editProduct,patchProduct,removeProduct,getInventory,getProductsByCategoryController};
