
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useSelector } from "react-redux";
import {
  Container,
  TextField,
  Button,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

interface ICartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
}

interface IRootState {
  cart: {
    cartItems: ICartItem[];
  };
}

interface IAddress {
  address_id: number;
  full_name: string;
  phone: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
}

function Checkout() {
  const cartItems = useSelector(
    (state: IRootState) => state.cart.cartItems
  );

  const [addresses, setAddresses] = useState<IAddress[]>([]);
  const [addressId, setAddressId] = useState("");
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [payment, setPayment] = useState("COD");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedAddress = addresses.find(
    (item) => String(item.address_id) === addressId
  );

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  useEffect(() => {
    async function loadAddresses() {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please log in to continue.");
        return;
      }

      //get address
      try {
        const response = await fetch(
          "http://localhost:3001/api/addresses",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load addresses.");
        }

        const savedAddresses: IAddress[] = data.addresses ?? [];

        setAddresses(savedAddresses);

        if (savedAddresses.length > 0) {
          setAddressId(String(savedAddresses[0].address_id));
        }
      } catch (error) {
        alert(
          error instanceof Error
            ? error.message
            : "Failed to load addresses."
        );
      }
    }

    loadAddresses();
  }, []);

  const saveAddress = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please log in to continue.");
      return;
    }

    try {
      setLoading(true);

      //cretae address
      const response = await fetch(
        "http://localhost:3001/api/addresses",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            full_name: name,
            phone,
            address_line: address,
            city,
            state,
            pincode,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save address.");
      }

      
      const addressResponse = await fetch(
        "http://localhost:3001/api/addresses",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const addressData = await addressResponse.json();

      if (!addressResponse.ok) {
        throw new Error(
          addressData.message || "Address saved, but failed to refresh."
        );
      }

      const savedAddresses: IAddress[] = addressData.addresses ?? [];

      setAddresses(savedAddresses);

      const savedAddress = data.address as IAddress | undefined;

      if (savedAddress?.address_id) {
        setAddressId(String(savedAddress.address_id));
      } else if (savedAddresses.length > 0) {
        setAddressId(
          String(savedAddresses[savedAddresses.length - 1].address_id)
        );
      }

      setShowAddressForm(false);
      setName("");
      setPhone("");
      setAddress("");
      setCity("");
      setState("");
      setPincode("");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Failed to save address."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (showAddressForm) {
      alert("Please save the new address or select a saved address.");
      return;
    }

    if (!selectedAddress) {
      alert("Please select a delivery address.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please log in to place your order.");
      return;
    }

    try {
      setLoading(true);

      //create
      const response = await fetch("http://localhost:3001/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          address: {
            full_name: selectedAddress.full_name,
            phone: selectedAddress.phone,
            address_line: selectedAddress.address_line,
            city: selectedAddress.city,
            state: selectedAddress.state,
            pincode: selectedAddress.pincode,
          },
          payment_type: payment,
          items: cartItems.map((item) => ({
            product_name: item.title,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to place order.");
      }

      alert("Order placed successfully!");
      window.location.href = "/orders";
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" className="checkout-container">
      <div className="checkout-page">
        <Typography variant="h4" className="checkout-title">
          Checkout
        </Typography>

        <Typography className="checkout-subtitle">
          Select a delivery address to complete your order.
        </Typography>

        <div className="checkout-form">
          <div className="checkout-section">
            <Typography className="checkout-section-title">
              Delivery Address
            </Typography>

            {addresses.length === 0 && !showAddressForm && (
              <Typography className="checkout-empty">
                No saved addresses yet. Please add a delivery address.
              </Typography>
            )}

            <RadioGroup
              value={addressId}
              onChange={(event) => {
                setAddressId(event.target.value);
                setShowAddressForm(false);
              }}
              className="checkout-address-list"
            >
              {addresses.map((item) => (
                <div
                  key={item.address_id}
                  className={`checkout-address-card ${
                    addressId === String(item.address_id)
                      ? "selected"
                      : ""
                  }`}
                >
                  <FormControlLabel
                    value={String(item.address_id)}
                    control={<Radio />}
                    label={
                      <Typography className="checkout-address-name">
                        {item.full_name}
                      </Typography>
                    }
                  />

                  <Typography className="checkout-address-text">
                    {item.phone}
                  </Typography>

                  <Typography className="checkout-address-text">
                    {item.address_line}
                  </Typography>

                  <Typography className="checkout-address-text">
                    {item.city}, {item.state} - {item.pincode}
                  </Typography>
                </div>
              ))}
            </RadioGroup>

            <Button
              variant="outlined"
              fullWidth
              className="checkout-add-address"
              onClick={() => {
                const previousAddress = selectedAddress || addresses[0];

                setName(previousAddress?.full_name || "");
                setPhone(previousAddress?.phone || "");
                setAddress("");
                setCity("");
                setState("");
                setPincode("");
                setShowAddressForm(true);
              }}
            >
              + Add New Address
            </Button>
          </div>

          <div className="checkout-section">
            <Typography className="checkout-section-title">
              Payment Method
            </Typography>

            <RadioGroup
              value={payment}
              onChange={(event) => setPayment(event.target.value)}
            >
              <div className="checkout-payment-card">
                <FormControlLabel
                  value="COD"
                  control={<Radio />}
                  label="Cash on Delivery"
                />
              </div>

              <div className="checkout-payment-card">
                <FormControlLabel
                  value="ONLINE"
                  control={<Radio />}
                  label="Online Payment"
                />
              </div>
            </RadioGroup>
          </div>

          <div className="checkout-section checkout-order-summary">
            <Typography className="checkout-section-title">
              Order Details
            </Typography>

            <div className="checkout-order-row">
              <Typography>Product Name</Typography>
              <Typography>Quantity</Typography>
            </div>

            {cartItems.map((item) => (
              <div className="checkout-order-row" key={item.id}>
                <Typography>{item.title}</Typography>
                <Typography>{item.quantity}</Typography>
              </div>
            ))}

            <div className="checkout-order-total">
              <Typography>Total Amount to Pay</Typography>
              <Typography>Rs. {totalAmount.toFixed(2)}</Typography>
            </div>

            <Button
              type="button"
              variant="contained"
              fullWidth
              className="checkout-button checkout-place-order"
              disabled={loading || cartItems.length === 0}
              onClick={handleSubmit}
            >
              {loading ? "Please wait..." : "Place Order"}
            </Button>
          </div>
        </div>
      </div>

      <Dialog
        open={showAddressForm}
        onClose={() => {
          if (!loading) {
            setShowAddressForm(false);
          }
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle className="checkout-dialog-title">
          Add New Address
        </DialogTitle>

        <form onSubmit={saveAddress}>
          <DialogContent>
            <Typography className="checkout-dialog-subtitle">
              Enter your delivery details.
            </Typography>

            <div className="checkout-fields">
              <TextField
                label="Full Name"
                fullWidth
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
              />

              <TextField
                label="Phone Number"
                fullWidth
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />

              <TextField
                label="Delivery Address"
                fullWidth
                required
                multiline
                rows={2}
                value={address}
                onChange={(event) => setAddress(event.target.value)}
              />

              <TextField
                label="City"
                fullWidth
                required
                value={city}
                onChange={(event) => setCity(event.target.value)}
              />

              <TextField
                label="State"
                fullWidth
                required
                value={state}
                onChange={(event) => setState(event.target.value)}
              />

              <TextField
                label="Pincode"
                fullWidth
                required
                value={pincode}
                onChange={(event) => setPincode(event.target.value)}
              />
            </div>
          </DialogContent>

          <DialogActions className="checkout-dialog-actions">
            <Button
              type="button"
              onClick={() => setShowAddressForm(false)}
              disabled={loading}
              variant="outlined"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Address"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  );
}

export default Checkout;
