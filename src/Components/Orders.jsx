import { Box, Card, CardContent, Grid2, Typography } from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react'

 const orders = [
  { id: 1, customer: "John", total: 1200, date: "2025-09-01", items: [{ name: "Laptop", qty: 1, price: 1200 }] },
  { id: 2, customer: "Priya", total: 450, date: "2025-08-02", items: [{ name: "Shoes", qty: 1, price: 250 }, { name: "T-shirt", qty: 2, price: 100 }] },
  { id: 3, customer: "Amit", total: 300, date: "2025-07-02", items: [{ name: "Books", qty: 3, price: 100 }] },
  { id: 4, customer: "Sara", total: 900, date: "2025-06-03", items: [{ name: "Headphones", qty: 1, price: 900 }] },
  { id: 5, customer: "Kiran", total: 150, date: "2025-05-03", items: [{ name: "Notebook", qty: 5, price: 30 }] },
  { id: 6, customer: "Rahul", total: 700, date: "2025-04-04", items: [{ name: "Backpack", qty: 1, price: 700 }] },
  { id: 7, customer: "Meena", total: 120, date: "2025-03-04", items: [{ name: "Pen Set", qty: 3, price: 40 }] },
  { id: 8, customer: "Arjun", total: 1600, date: "2025-02-05", items: [{ name: "Tablet", qty: 1, price: 1600 }] },
  { id: 9, customer: "Nisha", total: 800, date: "2025-01-05", items: [{ name: "Watch", qty: 1, price: 800 }] },
  { id: 10, customer: "Ravi", total: 200, date: "2025-08-06", items: [{ name: "Shoes", qty: 1, price: 200 }] },
  { id: 11, customer: "Anita", total: 600, date: "2025-09-06", items: [{ name: "Bag", qty: 1, price: 600 }] },
  { id: 12, customer: "Deepak", total: 350, date: "2025-03-07", items: [{ name: "Headset", qty: 1, price: 350 }] },
  { id: 13, customer: "Sneha", total: 100, date: "2025-09-07", items: [{ name: "Scarf", qty: 2, price: 50 }] },
  { id: 14, customer: "Manish", total: 2200, date: "2025-09-08", items: [{ name: "Smartphone", qty: 1, price: 2200 }] },
  { id: 15, customer: "Pooja", total: 90, date: "2025-09-08", items: [{ name: "Cup", qty: 3, price: 30 }] },
  { id: 16, customer: "Vikram", total: 400, date: "2025-09-09", items: [{ name: "Shoes", qty: 2, price: 200 }] },
  { id: 17, customer: "Lakshmi", total: 1100, date: "2025-09-09", items: [{ name: "Mixer", qty: 1, price: 1100 }] },
  { id: 18, customer: "Karthik", total: 500, date: "2025-09-10", items: [{ name: "Keyboard", qty: 1, price: 500 }] },
  { id: 19, customer: "Geeta", total: 75, date: "2025-09-10", items: [{ name: "Notebook", qty: 3, price: 25 }] },
  { id: 20, customer: "Suresh", total: 2500, date: "2025-09-11", items: [{ name: "TV", qty: 1, price: 2500 }] }
];
   console.log(orders);
const Orders = () => {
    const [fromDate, setfromDate] = useState(null)
    const [toDate, settoDate] = useState(null)
    const [filterData, setfilterData] = useState([orders])
   
    useEffect(() => {
      let filterByDate = ()=>{
        let filtered = orders.filter((ord)=>(new Date(ord.date)>dayjs(fromDate).toDate() && new Date(ord.date)<=dayjs(toDate).toDate()))
        setfilterData(filtered)
        console.log("orders" , filtered);
      }
          filterByDate()
    }, [fromDate,toDate])
    
  return (
    <>
        <Box>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
            label="Select From Date"
            value={fromDate}
            sx={{m:"100px"}}
            onChange={(newDate)=>{
                setfromDate(newDate)
                console.log(newDate);
            }}
            format="YYYY-MM-DD"
            />

            <DatePicker
            label="Select To Date"
            value={toDate}
            sx={{m:"100px"}}
            onChange={(newDate)=>{
                settoDate(newDate)
                console.log(newDate);
            }}
            format="YYYY-MM-DD"
            />
            </LocalizationProvider>
        </Box>
        <Box>
            <Grid2 container spacing={3} padding={2}>
            {
                filterData.map((prod)=>{
                    return(
                        <Grid2 size={{sm:12,md:6,lg:3}} key={prod.id}>
                        <Card sx={{height:"100%",width:"100%",mb:2}}>
                            <CardContent>
                                <Typography variant='h4'>{prod.customer}</Typography>
                                <Typography variant='h4'>{prod.date}</Typography>
                                {/* <Typography variant='h4'>{prod.items.name}</Typography>
                                <Typography variant='h4'>{prod.items.price}</Typography> */}
                            </CardContent>
                        </Card>
                        </Grid2>
                    )
                })
            }
            </Grid2>
        </Box>
    </>
  )
}

export default Orders