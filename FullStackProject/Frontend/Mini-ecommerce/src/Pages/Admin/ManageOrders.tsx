import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

interface IOrderItem {
  order_item_id: number;
  product_id: number;
  quantity: number;
  price: string;
    products: {
    product_name: string;
  } | null;
}

interface IOrder {
  order_id: number;
  user_id: number | null;
  addresses: {
    full_name: string;
  } | null;
  total_amount: string;
  order_date: string | null;
  order_items: IOrderItem[];
  payment_type: string | null;
}

function ManageOrders() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<IOrder | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:3001/api/admin/orders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch orders");
        }

        setOrders(data.orders);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" sx={{ color: "#581c87", mb: 3 }}>
        Manage Orders
      </Typography>

      {loading ? (
        <Typography>Loading orders...</Typography>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : orders.length === 0 ? (
        <Typography>No orders found.</Typography>
      ) : (
        orders.map((order) => (
          <Paper
            key={order.order_id}
            elevation={2}
            sx={{
              p: 3,
              mb: 3,
              borderRadius: 2,
              borderLeft: "5px solid #581c87",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Typography>
                <strong>Customer Name:</strong>{" "}
                {order.addresses?.full_name || "N/A"}
              </Typography>

            </div>

            <Typography sx={{ mb: 1 }}>
              <strong>Total Amount:</strong>{" "}
              Rs. {Number(order.total_amount).toLocaleString("en-IN")}
            </Typography>

            <Typography sx={{ mb: 2 }}>
              <strong>Order Date:</strong>{" "}
              {order.order_date
                ? new Date(order.order_date).toLocaleDateString("en-IN")
                : "N/A"}
            </Typography>

            <Button
              variant="contained"
              sx={{ backgroundColor: "#581c87" }}
              onClick={() => setSelectedOrder(order)}
            >
              View Details
            </Button>
          </Paper>
        ))
      )}

      <Dialog
        open={selectedOrder !== null}
        onClose={() => setSelectedOrder(null)}
        fullWidth
        maxWidth="sm"
      >
        {selectedOrder && (
          <>
            <DialogTitle sx={{ color: "#581c87" }}>
              Order Details
            </DialogTitle>

            <DialogContent dividers>
              <Typography sx={{ mb: 2 }}>
                <strong>Products:</strong>
              </Typography>

              <div style={{ marginLeft: "16px" }}>
           {selectedOrder.order_items.map((item) => (
  <div
    key={item.order_item_id}
    style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "8px 0",
      borderBottom: "1px solid #eee",
    }}
  >
    <Typography>
      {item.products?.product_name || "Product unavailable"}
    </Typography>
    <Typography>Quantity: {item.quantity}</Typography>
  </div>
))}
              </div>

              <Typography sx={{ mt: 2 }}>
                <strong>Payment Type:</strong>{" "}
                {selectedOrder.payment_type || "N/A"}
              </Typography>

              <Typography sx={{ mt: 2 }}>
                <strong>Total Payment:</strong>{" "}
                Rs. {Number(selectedOrder.total_amount).toLocaleString("en-IN")}
              </Typography>
            </DialogContent>

            <DialogActions>
              <Button
                onClick={() => setSelectedOrder(null)}
                sx={{ color: "#581c87" }}
              >
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
}

export default ManageOrders;