import { createSlice } from "@reduxjs/toolkit";

const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: savedCart,
    cartTotalAmount: 0,
  },
  reducers: {
    addItem: (state, action) => {
      const newItem = { ...action.payload, qty: 1 };
      const existItem = state.cartItems.find(item => item._id === newItem._id);
      if (!existItem) {
        state.cartItems.push(newItem);
        state.cartItemCount = state.cartItems.length;
      
      } else {
        alert("Already Added");
      }
    },
    removeItem: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item._id !== action.payload.pId
      );
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
    incrementQty: (state, actions) => {
       let prod = state.cartItems.find((item)=>item._id==actions.payload.pId)
            prod.qty += 1
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
    decrementQty: (state, actions) => {
      let prod = state.cartItems.find((item)=>item._id==actions.payload.pId)
           prod.qty -= 1
            if(prod.qty<0){
              state.cartItems=[]
            }
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },
    clearCart: (state) => {
      state.cartItems = [];
      // state.cartTotalAmount = 0;
      // localStorage.removeItem("cartItems");
    },
     calculateTotal : (state)=>{
            let totAmt = 0
            state.cartItems.forEach((item)=>{
                totAmt+=item.price * item.qty
                
            })
            state.cartTotalAmount = totAmt
            
      },
  },
});

export const {
  addItem,
  removeItem,
  incrementQty,
  decrementQty,
  clearCart,
  calculateTotal,
} = cartSlice.actions;

export default cartSlice.reducer;
