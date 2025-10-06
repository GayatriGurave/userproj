import { Box, Button, Card, CardActions, CardContent, CardMedia, Grid2, Typography } from '@mui/material'

import { useDispatch, useSelector } from 'react-redux'
import { calculateTotal, clearCart, decrementQty, incrementQty, removeItem } from '../redux/CartSlice'

import axios from 'axios'


const Carts = () => {
    let {cartItems,cartTotalAmount} = useSelector((state)=>state.cart)
    const { users } = useSelector((state) => state.userInfo);
     let dispatcher = useDispatch()
     
       
    let postOrder = async () =>{
         let finalItems = []
         cartItems.forEach(item => {
          finalItems.push({prodId : item._id, qty : item.qty })
         });
         console.log("FI",finalItems);
         const userId = users._id;
         let orderReqData = {
      orderTotalPrice : cartTotalAmount,
      userId,
      // userId : "68cbb3e16168e6d24bf965d2",
      orderItems : finalItems
    }
        
    try {
        let result = await axios.post("http://localhost:5000/api/createorder",orderReqData)
        console.log("Data",result.data);
      
       
        alert("Order Placed")
    } catch (error) {
        console.log(error);
    }
    }
    
  return (
    <>
    <Box>
        <Grid2 container spacing={3} padding={2}>
        {
             cartItems.map((prod)=>{
              let pId = prod._id
                return(
                     
                    <Grid2 size={{am:12,md:6,lg:3}} key={prod._id}>
                      <Card>
                        <CardMedia sx={{height:240}} 
                        image={`http://localhost:5000/${prod.prodImage?.replace('\\','/')}`}
                        />
                        <CardContent>
                            <Typography variant='h5'>{prod.title}</Typography>
                            <Typography variant='h5' color={prod.price>50? "error" : "primary"}>{prod.price}</Typography>
                        </CardContent>
                        <CardActions>
                            <Button onClick={()=>dispatcher(decrementQty({pId}))} variant='contained' color='error'>-</Button>
                            {prod.qty}
                            <Button onClick={()=>dispatcher(incrementQty({pId}))} variant='contained' color='primary'>+</Button>
                            <Button variant='contained' color='error' onClick={()=>dispatcher(removeItem({pId}))}>Remove</Button>
                        </CardActions>
                      </Card>
                    </Grid2>
                )
             })
        }
        </Grid2>
    </Box>
    <Typography>Total:{cartTotalAmount}</Typography>
    <Button variant='contained' color='primary'
    onClick={()=>postOrder()}
    >Place Order</Button>
    </>
  )
}

export default Carts

import { createSlice } from "@reduxjs/toolkit";


 const initialState = {
    cartItems: [],
    cartTotalAmount: 0,
    cartItemCount: 0
  }

let CartSlice = createSlice({
    name : "cart",
    initialState,
    reducers : {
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
    
        incrementQty : (state,actions)=>{
            let prod = state.cartItems.find((item)=>item._id==actions.payload.pId)
            prod.qty += 1 
          
      }
         },
        decrementQty : (state,actions)=>{
           let prod = state.cartItems.find((item)=>item._id==actions.payload.pId)
            prod.qty -= 1 
        
      },
    
        removeItem : (state,actions)=>{
            state.cartItems = state.cartItems.filter((item)=>
                item._id != actions.payload.pId
                
            )
          },
        calculateTotal : (state)=>{
            let totAmt = 0
            state.cartItems.forEach((item)=>{
                totAmt+=item.price * item.qty
                
            })
            state.cartTotalAmount = totAmt
            
      },
         
         clearCart : (state)=>{
            state.cartItems = []
            
         }
    }
);

export const {addItem,incrementQty,decrementQty,removeItem,calculateTotal,clearCart} = CartSlice.actions

export default CartSlice.reducer