
import { useEffect, useState } from "react";
import { Button, Container, TextField, Typography, MenuItem } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface ICategory {
  category_id: number;
  category_name: string;
}

function AddProducts() {
  const navigate = useNavigate();

  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [newCategory, setNewCategory] = useState("");
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [message, setMessage] = useState("");

  async function fetchCategories() {
    try {
      const response = await axios.get("http://localhost:3001/api/categories", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setCategories(response.data.data);
    } catch (error) {
      console.log(error);
      setMessage("Failed to fetch categories");
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  async function handleAddCategory() {
    try {
      const response = await axios.post(
        "http://localhost:3001/api/categories",
        { category_name: newCategory },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const category = response.data.data;
      setCategories((previous) => [...previous, category]);
      setCategoryId(String(category.category_id));
      setNewCategory("");
      setShowNewCategory(false);
      setMessage("Category added successfully");
    } catch (error) {
      console.log(error);
      setMessage("Failed to add category");
    }
  }

  async function handleSubmit() {
    if (stock === "" || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
      setMessage("Please enter a valid stock quantity");
      return;
    }

    const selectedCategory = categories.find(
      (item) => item.category_id === Number(categoryId)
    );

    if (!selectedCategory) {
      setMessage("Please select a category");
      return;
    }

    try {
      await axios.post(
        "http://localhost:3001/api/products",
        {
          product_name: productName,
          description: description,
          price: Number(price),
          image_url: imageUrl,
          category_name: selectedCategory.category_name,
          stock: Number(stock)
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      navigate("/admin/products");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errors = error.response?.data?.errors;

        if (errors && errors.length > 0) {
          setMessage(
            errors.map((item: { message: string }) => item.message).join(", ")
          );
        } else {
          setMessage(error.response?.data?.message || "Failed to add product");
        }
      } else {
        setMessage("Something went wrong");
      }
    }
  }

  return (
    <Container className="add-product-page">
      <Typography variant="h4" className="add-product-title">
        Add Product
      </Typography>

      <div className="add-product-form">
        <TextField
          label="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          required
        />

        <TextField
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          multiline
          rows={3}
        />

        <TextField
          label="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <TextField
          label="Stock Quantity"
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />

        <TextField
          label="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          required
        />

        <TextField
          select
          label="Category"
          value={categoryId}
          onChange={(e) => {
            if (e.target.value === "new") {
              setShowNewCategory(true);
            } else {
              setCategoryId(e.target.value);
              setShowNewCategory(false);
            }
          }}
          required
        >
          {categories.map((category) => (
            <MenuItem key={category.category_id} value={String(category.category_id)}>
              {category.category_name}
            </MenuItem>
          ))}
          <MenuItem value="new">+ Add New Category</MenuItem>
        </TextField>

        {showNewCategory && (
          <>
            <TextField
              label="New Category Name"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              required
            />
            <Button
              variant="outlined"
              onClick={handleAddCategory}
              disabled={!newCategory.trim()}
            >
              Save Category
            </Button>
          </>
        )}

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!productName.trim() || !description.trim() || !price || Number(price) <= 0 || !imageUrl.trim() || !categoryId || showNewCategory}
        >
          Add Product
        </Button>

        {message && <Typography color="error">{message}</Typography>}
      </div>
    </Container>
  );
}

export default AddProducts;
