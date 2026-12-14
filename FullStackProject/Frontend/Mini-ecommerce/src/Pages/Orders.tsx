
import { useEffect, useState } from "react";
import {Container,Typography,Card,CardContent,CircularProgress,Box,Button, Collapse} from "@mui/material";

interface IOrderItem {
  order_item_id: number;
  quantity: number;
  price: number | string;
  products: {
    product_name: string;
  } | null;
}

interface IOrder {
  order_id: number;
  total_amount: number | string;
  order_date: string | null;
  order_items: IOrderItem[];
}

function Orders() {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null);

  useEffect(() => {
    const loadOrders = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please log in to view your orders.");
        setLoading(false);
        return;
      }

      //get orders
      try {
        const response = await fetch("http://localhost:3001/api/orders", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load orders.");
        }

        setOrders(data.orders ?? []);
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "Failed to load orders."
        );
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  //view details
  const handleViewDetails = (orderId: number) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Typography
        variant="h4"
        sx={{ fontWeight: 700, color: "#581c87", mb: 1 }}
      >
        My Orders
      </Typography>

      <Typography sx={{ color: "text.secondary", mb: 4 }}>
        Track and view your recent orders.
      </Typography>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
          <CircularProgress sx={{ color: "#581c87" }} />
        </Box>
      )}

      {!loading && message && (
        <Typography color="error">{message}</Typography>
      )}

      {!loading && !message && orders.length === 0 && (
        <Card sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
          <Typography variant="h6">No orders yet</Typography>
          <Typography color="text.secondary">
            Your placed orders will appear here.
          </Typography>
        </Card>
      )}

      {!loading &&
        !message &&
        orders.map((order) => (
          <Card
            key={order.order_id}
            sx={{
              mb: 2.5,
              borderRadius: 3,
              boxShadow: "0 3px 15px rgba(0,0,0,0.07)",
              border: "1px solid #eee",
              "&:hover": {
                boxShadow: "0 5px 20px rgba(88,28,135,0.12)"
              }
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2
                }}
              >
                <Box>
                  <Typography
                    sx={{ fontSize: 14, color: "text.secondary", mb: 0.5 }}
                  >
                    Order Date
                  </Typography>

                  <Typography sx={{ fontWeight: 600 }}>
                    {order.order_date
                      ? new Date(order.order_date).toLocaleDateString()
                      : "Date unavailable"}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#581c87",
                      mt: 1.5
                    }}
                  >
                    Rs. {Number(order.total_amount).toFixed(2)}
                  </Typography>
                </Box>

                <Box sx={{ textAlign: "right" }}>

                  <Box>
                    <Button
                      size="small"
                      onClick={() => handleViewDetails(order.order_id)}
                      sx={{
                        color: "#581c87",
                        textTransform: "none",
                        fontWeight: 600
                      }}
                    >
                      {expandedOrder === order.order_id
                        ? "Hide Details"
                        : "View Details"}
                    </Button>
                  </Box>
                </Box>
              </Box>

              <Collapse in={expandedOrder === order.order_id}>
                <Box
                  sx={{
                    mt: 2,
                    pt: 2,
                    borderTop: "1px solid #eee"
                  }}
                >
                  <Typography sx={{ fontWeight: 600, mb: 1.5 }}>
                    Products
                  </Typography>

                  {order.order_items.map((item) => (
                    <Box
                      key={item.order_item_id}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mb: 1
                      }}
                    >
                      <Typography sx={{ color: "text.secondary" }}>
                        {item.products?.product_name || "Product unavailable"}
                      </Typography>

                      <Typography sx={{ fontWeight: 600 }}>
                        Qty: {item.quantity}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Collapse>
            </CardContent>
          </Card>
        ))}
    </Container>
  );
}

export default Orders;
