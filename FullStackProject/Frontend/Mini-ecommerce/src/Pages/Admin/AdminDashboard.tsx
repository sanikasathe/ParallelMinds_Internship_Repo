
import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow
} from "@mui/material";
import axios from "axios";


interface ICustomer {
  user_id: number;
  role: string;
}

interface IProductSale {
  product_name: string;
  units_sold: number;
  sales: number;
}

interface IDashboard {
  totalOrders: number;
  revenue: number;
  productSales: IProductSale[];
}

interface IInventoryProduct {
  product_id: number;
  product_name: string;
  stock: number;
  price: string;
  category_name: string;
  stock_status: string;
}

interface IInventory {
  totalProducts: number;
  lowStockCount: number;
  inventory: IInventoryProduct[];
  lowStockProducts: IInventoryProduct[];
}

function AdminDashboard() {
  const [customers, setCustomers] = useState(0);
  const [dashboard, setDashboard] = useState<IDashboard>({
    totalOrders: 0,
    revenue: 0,
    productSales: []
  });

  const [inventory, setInventory] = useState<IInventory>({
    totalProducts: 0,
    lowStockCount: 0,
    inventory: [],
    lowStockProducts: []
  });

  useEffect(() => {
    async function fetchDashboard() {
      const headers = {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      };
      try {
        const response = await axios.get(
          "http://localhost:3001/api/admin/customers",
          { headers }
        );

        const data: ICustomer[] = response.data.customers;

        if (Array.isArray(data)) {
          setCustomers(data.length);
        }
      } catch (error) {
        console.log("Failed to fetch customers:", error);
      }

      try {
        const response = await axios.get(
          "http://localhost:3001/api/orders/admin/dashboard",
          { headers }
        );

        setDashboard(response.data.dashboard);
      } catch (error) {
        console.log("Failed to fetch dashboard data:", error);
      }

      try {
        const response = await axios.get(
          "http://localhost:3001/api/products/inventory",
          { headers }
        );

        setInventory(response.data);
      } catch (error) {
        console.log("Failed to fetch inventory:", error);
      }
    }

    fetchDashboard();
  }, []);

  return (
    <Container maxWidth="lg" className="admin-dashboard">
      <Typography variant="h4" className="admin-heading">
        Dashboard Overview
      </Typography>

      <div className="admin-summary">
        <Card>
          <CardContent>
            <Typography>Total Orders</Typography>
            <Typography variant="h4">{dashboard.totalOrders}</Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography>Customers</Typography>
            <Typography variant="h4">{customers}</Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography>Total Products</Typography>
            <Typography variant="h4">{inventory.totalProducts}</Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography>Order Revenue</Typography>
            <Typography variant="h4">
              Rs.{dashboard.revenue.toFixed(2)}
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography>Low Stock Products</Typography>
            <Typography variant="h4">{inventory.lowStockCount}</Typography>
          </CardContent>
        </Card>
      </div>

      <div className="product-sales">
        <Typography variant="h5">
          Low Stock Alerts ({inventory.lowStockCount})
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Available Stock</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {inventory.lowStockProducts.map((item) => (
              <TableRow key={item.product_id}>
                <TableCell>{item.product_name}</TableCell>
                <TableCell>{item.stock}</TableCell>
                <TableCell>{item.stock_status}</TableCell>
              </TableRow>
            ))}

            {inventory.lowStockProducts.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  No low-stock products
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="product-sales">
        <Typography variant="h5">
          Inventory Report
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Available Stock</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {inventory.inventory.map((item) => (
              <TableRow key={item.product_id}>
                <TableCell>{item.product_name}</TableCell>
                <TableCell>{item.category_name}</TableCell>
                <TableCell>Rs.{item.price}</TableCell>
                <TableCell>{item.stock}</TableCell>
                <TableCell>{item.stock_status}</TableCell>
              </TableRow>
            ))}

            {inventory.inventory.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No inventory available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="product-sales">
        <Typography variant="h5">
          Product Sales
        </Typography>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>
              <TableCell>Units Sold</TableCell>
              <TableCell>Sales</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {dashboard.productSales.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.product_name}</TableCell>
                <TableCell>{item.units_sold}</TableCell>
                <TableCell>Rs.{item.sales.toFixed(2)}</TableCell>
              </TableRow>
            ))}

            {dashboard.productSales.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  No product sales available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </Container>
  );
}

export default AdminDashboard;
