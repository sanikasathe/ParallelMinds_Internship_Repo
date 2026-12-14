
import prisma from "../src/config/prisma.js";

async function main() {
  const categories = [
    "Electronics",
    "Fashion",
    "Beauty",
    "Home & Kitchen"
  ];

  for (const category of categories) {
    await prisma.categories.upsert({
      where: {
        category_name: category
      },
      update: {},
      create: {
        category_name: category
      }
    });
  }

  const sampleProducts = [
    {
      product_name: "Smart Watch",
      description: "Smart watch with fitness tracking and health monitoring features.",
      price: 2500,
      stock: 10,
      category_name: "Electronics",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpnrmrxI4hOBJVJKPg0m_NiWCa2qtxSeqAapZ6sxeBbg&s=10"
    },
    
    {
      product_name: "Digital Camera",
      description: "Compact digital camera for capturing everyday moments.",
      price: 12000,
      stock: 5,
      category_name: "Electronics",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTckFD6jSvKIWeNnZq8U5b6KXeTK0FQdFcktAG-FemU2w&s=10"
    },
    {
      product_name: "Cotton T-Shirt",
      description: "Comfortable cotton t-shirt suitable for everyday wear.",
      price: 599,
      stock: 20,
      category_name: "Fashion",
      image_url: "data:image/webp;base64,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"
    },
    {
      product_name: "Running Sneakers",
      description: "Comfortable sneakers suitable for walking and running.",
      price: 1999,
      stock: 12,
      category_name: "Fashion",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRMfWjGqQ4bN01ImsV4MYZLSj8Nx7kwRtladCEkI-01w&s"
    },
    
    {
      product_name: "Face Moisturizer",
      description: "Daily face moisturizer for skin hydration.",
      price: 350,
      stock: 15,
      category_name: "Beauty",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX5FgR7VMqcHllcSLqSzi_KATBjV7QPxYNcXsnPP_cAg&s=10"
    },
    {
      product_name: "Water Bottle",
      description: "Reusable water bottle for home, office and travel.",
      price: 499,
      stock: 15,
      category_name: "Home & Kitchen",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYcNdXiRO76gTMPXGfc5dwYKJDD24_uq21zSqvC287lQ&s=10"
    },
    {
      product_name: "Coffee Mug",
      description: "Simple ceramic coffee mug for everyday use.",
      price: 299,
      stock: 20,
      category_name: "Home & Kitchen",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2ZXT8O8tt6tdqtCMkjTSgQv0H9HMUrpMOJs9N_iKScg&s=10"
    },
    {
      product_name: "Table Lamp",
      description: "Decorative table lamp for your bedroom or study table.",
      price: 799,
      stock: 7,
      category_name: "Home & Kitchen",
      image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxp3ZVFvqIoe6buxBV_-f2tEo446y9YW9qjA0VfLFj4w&s=10"
    }
  ];

  for (const product of sampleProducts) {
    const existingProduct = await prisma.products.findFirst({
      where: {
        product_name: product.product_name
      }
    });

    if (!existingProduct) {
      const category = await prisma.categories.findUnique({
        where: {
          category_name: product.category_name
        }
      });

      if (category) {
        await prisma.products.create({
          data: {
            product_name: product.product_name,
            description: product.description,
            price: product.price,
            stock: product.stock,
            image_url: product.image_url,
            category_name: product.category_name,
            category_id: category.category_id
          }
        });
      }
    }
  }

  console.log("Categories and sample products seeded successfully");
}

main()
  .catch((error) => {
    console.log(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
