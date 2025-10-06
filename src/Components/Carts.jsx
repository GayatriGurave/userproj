import React, { useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Grid2,
  Typography,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  calculateTotal,
  clearCart,
  decrementQty,
  incrementQty,
  removeItem,
  addItem,
} from "../redux/CartSlice";
import axios from "axios";

const Carts = () => {
  const { cartItems, cartTotalAmount } = useSelector((state) => state.cart);
  const { users } = useSelector((state) => state.userInfo);
  const dispatch = useDispatch();

  // ✅ Load cart from localStorage when page opens
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    if (savedCart.length > 0 && cartItems.length === 0) {
      savedCart.forEach((item) => dispatch(addItem(item)));
    }
  }, [dispatch]);

  // ✅ Recalculate total when cart changes
  useEffect(() => {
    dispatch(calculateTotal());
  }, [cartItems, dispatch]);

  // ✅ Save to backend and clear cart
  const postOrder = async () => {
    try {
      const finalItems = cartItems.map((item) => ({
        prodId: item._id,
        qty: item.qty,
      }));

      const orderReqData = {
        orderTotalPrice: cartTotalAmount,
        userId: users._id,
        orderItems: finalItems,
      };

      const result = await axios.post(
        "http://localhost:5000/api/createorder",
        orderReqData
      );

      console.log("Order Created:", result.data);
      alert("✅ Order Placed Successfully");

      dispatch(clearCart()); // clear after order
    } catch (error) {
      console.error("Order Error:", error);
      alert("❌ Failed to place order");
    }
  };

  return (
    <>
      <Box>
        <Grid2 container spacing={3} padding={2}>
          {cartItems.length === 0 ? (
            <Typography variant="h5" sx={{ m: 2 }}>
              🛒 Your cart is empty
            </Typography>
          ) : (
            cartItems.map((prod) => {
              const pId = prod._id;
              return (
                <Grid2 size={{ am: 12, md: 6, lg: 3 }} key={prod._id}>
                  <Card>
                    <CardMedia
                      sx={{ height: 240 }}
                      image={`http://localhost:5000/${prod.prodImage?.replace(
                        "\\",
                        "/"
                      )}`}
                    />
                    <CardContent>
                      <Typography variant="h5">{prod.title}</Typography>
                      <Typography
                        variant="h6"
                        color={prod.price > 50 ? "error" : "primary"}
                      >
                        ₹{prod.price}
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button
                        onClick={() => dispatch(decrementQty({ pId }))}
                        variant="contained"
                        color="error"
                      >
                        -
                      </Button>
                      <Typography sx={{ mx: 1 }}>{prod.qty}</Typography>
                      <Button
                        onClick={() => dispatch(incrementQty({ pId }))}
                        variant="contained"
                        color="primary"
                      >
                        +
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => dispatch(removeItem({ pId }))}
                      >
                        Remove
                      </Button>
                    </CardActions>
                  </Card>
                </Grid2>
              );
            })
          )}
        </Grid2>
      </Box>

      {cartItems.length > 0 && (
        <>
          <Typography variant="h6" sx={{ m: 2 }}>
            Total: ₹{cartTotalAmount}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            sx={{ m: 2 }}
            onClick={postOrder}
          >
            Place Order
          </Button>
        </>
      )}
    </>
  );
};

export default Carts;
