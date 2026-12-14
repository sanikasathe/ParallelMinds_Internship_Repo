
import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface IAdminProduct {
  product_id: number;
  product_name: string;
  description: string;
  price: number;
  stock: number;
  image_url: string;
  category_name: string;
  category_id: number;
}

interface ICategory {
  category_id: number;
  category_name: string;
}

interface IManageProductsProps {
  onProductDelete: () => void;
}

function ManageProducts({ onProductDelete }: IManageProductsProps) {
  const [adminProducts, setAdminProducts] = useState<IAdminProduct[]>([]);
  const [allCategories, setAllCategories] = useState<ICategory[]>([]);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const navigate = useNavigate();
  
useEffect(() => {
  const timer = setTimeout(() => {
    setDebouncedSearch(search);
  }, 500);

  return () => {
    clearTimeout(timer);
  };
}, [search]);

useEffect(() => {
  async function getAdminProducts() {
    try {

        if (
      debouncedSearch.trim().length > 0 &&
      debouncedSearch.trim().length < 3
    ) {
      setAdminProducts([]);
      return;
    }
      const response = await axios.get(
        "http://localhost:3001/api/products",
        {
          params: {
            search: debouncedSearch
          },
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      const products = response.data.products;
      setAdminProducts(Array.isArray(products) ? products : []);
    } catch (error) {
      console.log("Failed to fetch products:", error);
      setAdminProducts([]);
    }
  }

  getAdminProducts();
}, [debouncedSearch]);

  useEffect(() => {
    async function getCategories() {
      try {
        const response = await axios.get(
          "http://localhost:3001/api/categories",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const categories = response.data.data;
        setAllCategories(Array.isArray(categories) ? categories : []);
      } catch (error) {
        console.log("Failed to fetch categories:", error);
        setAllCategories([]);
      }
    }

    getCategories();
  }, []);

  function handleEdit(product: IAdminProduct) {
    setEditId(product.product_id);
    setName(product.product_name);
    setPrice(String(product.price));
    setDescription(product.description);
    setStock(String(product.stock));
    setMessage("");
  }

  async function handleUpdate() {
    if (editId === null) {
      return;
    }

    if (stock === "" || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
      alert("Please enter a valid stock quantity");
      return;
    }

    const existingProduct = adminProducts.find(
      (product) => product.product_id === editId
    );

    if (!existingProduct) {
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:3001/api/products/${editId}`,
        {
          product_name: name,
          price: Number(price),
          stock: Number(stock),
          description,
          image_url: existingProduct.image_url,
          category_name: existingProduct.category_name,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const updatedProduct =
        response.data.product || response.data.data || response.data;

      setAdminProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.product_id === editId
            ? { ...product, ...updatedProduct }
            : product
        )
      );

      setEditId(null);
      setName("");
      setPrice("");
      setDescription("");
      setStock("");
      setMessage("");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errors = error.response?.data?.errors;

        if (errors && errors.length > 0) {
          setMessage(
            errors.map((item: { message: string }) => item.message).join(", ")
          );
        } else {
          setMessage(
            error.response?.data?.message || "Failed to update product"
          );
        }
      } else {
        setMessage("Something went wrong");
      }
    }
  }

 
async function handleDelete(productId: number) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );

  if (!confirmDelete) {
    return;
  }

  try {
    const response = await axios.delete(
      `http://localhost:3001/api/products/${productId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );

    setAdminProducts((currentProducts) =>
      currentProducts.filter(
        (product) => product.product_id !== productId
      )
    );

    onProductDelete();

    alert(response.data.message || "Product deleted successfully");
  } catch (error) {
    console.log(error);
    alert("Failed to delete product");
  }
}
const filteredProducts = adminProducts.filter((product) => {
  return (
    category === "All" ||
    product.category_name === category
  );
});

  return (
    <Container className="manage-products">
      <Typography variant="h4" className="manage-products-title">
        Manage Products
      </Typography>

      <div className="manage-products-actions">
        <TextField
          label="Search Product"
          placeholder="Enter product name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          size="small"
          className="product-search"
        />

        <TextField
          select
          label="Category Sorting"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          size="small"
          className="category-sorting"
        >
          <MenuItem value="All">All</MenuItem>

{allCategories.map((item) => (
  <MenuItem key={item.category_id} value={item.category_name}>
    {item.category_name}
  </MenuItem>
))}

        </TextField>

        <Button
          variant="contained"
          className="add-product-button"
          onClick={() => navigate("/admin/add-product")}
        >
          + Add Product
        </Button>
      </div>

      <div className="products-list">
        {filteredProducts.length === 0 ? (
          <Typography>No products found</Typography>
        ) : (
          filteredProducts.map((product) => (
            <div className="product-item" key={product.product_id}>
              <Typography variant="h6" className="product-name">
                {product.product_name}
              </Typography>

              <Typography className="product-info">
                Category: {product.category_name}
              </Typography>

              <Typography className="product-price">
                Rs {product.price}
              </Typography>

              <Typography className="product-info">
                Stock: {product.stock}
              </Typography>

              <Typography className="product-info">
                {product.description}
              </Typography>

              <div className="product-buttons">
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </Button>

                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  onClick={() => handleDelete(product.product_id)}
                >
                  Delete
                </Button>
              </div>

              {editId === product.product_id && (
                <div className="edit-product-form">
                  <TextField
                    label="Product Name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    fullWidth
                    margin="normal"
                  />

                  <TextField
                    label="Price"
                    type="number"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    fullWidth
                    margin="normal"
                  />

                  <TextField
                    label="Stock Quantity"
                    type="number"
                    value={stock}
                    onChange={(event) => setStock(event.target.value)}
                    fullWidth
                    margin="normal"
                  />

                  <TextField
                    label="Description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    fullWidth
                    margin="normal"
                  />

                  {message && (
                    <Typography color="error">
                      {message}
                    </Typography>
                  )}

                  <Button
                    variant="contained"
                    onClick={handleUpdate}
                    sx={{ mt: 1, mr: 1 }}
                    disabled={
                      !name.trim() ||
                      price.trim() === "" ||
                      Number(price) < 0
                    }
                  >
                    Save
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={() => {
                      setEditId(null);
                      setMessage("");
                    }}
                    sx={{ mt: 1 }}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </Container>
  );
}

export default ManageProducts;
