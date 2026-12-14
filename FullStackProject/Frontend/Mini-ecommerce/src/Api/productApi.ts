
const API_URL = import.meta.env.VITE_API_URL;

interface IBackendProduct {
  product_id: number;
  product_name: string;
  price: number | string;
  category_name: string;
  description: string;
  image_url: string;
   stock: number;
}

// All products
export async function getProducts() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/products`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch products");
  }

  return data.products.map((product: IBackendProduct) => ({
    id: product.product_id,
    title: product.product_name,
    price: Number(product.price),
    category: product.category_name,
    thumbnail: product.image_url,
     stock: product.stock,
  }));
}

// Single product
export async function getProductById(id: string) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/products/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch product");
  }

  const product = data.product || data;

  return {
    id: product.product_id,
    title: product.product_name,
    price: Number(product.price),
    category: product.category_name,
    description: product.description,
    thumbnail: product.image_url,
    stock: product.stock,
  };
}
