import { AppBar, Box, Button, Divider, Drawer, IconButton, List, ListItem, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import DashboardIcon from '@mui/icons-material/Dashboard';
import AddIcon from '@mui/icons-material/Add';
import DensitySmallIcon from '@mui/icons-material/DensitySmall';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import { SimpleTreeView, TreeItem } from '@mui/x-tree-view';
import AddTaskIcon from '@mui/icons-material/AddTask';
const MyApp = () => {
    let navigate = useNavigate()
    const [isopen, setisopen] = useState(false)

    let openDrawer = ()=>{
        setisopen(true)
    }
    let closeDrawer = ()=>{
        setisopen(false)
    }
    let renderLabel = (text,IconComp) =>(
        <Box sx={{display:'flex',alignItems: 'center',gap:1}}>
        <IconComp sx={{fontSize : 20}}/>
        <Typography sx={{fontSize: 16,fontWeight:600}}>{text}</Typography>
        </Box>
    )
    return (
        <>
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
                <Toolbar>
                    <IconButton
                    onClick={()=>{openDrawer()}}
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 2 }}
                    >
                         <MenuOpenIcon /> 
                    </IconButton>
                    {/* <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        News
                    </Typography> */}
                    <Box sx={{
                        display: "flex",
                        justifyContent: "center",
                        width: "100%"
                    }}>
                        <List sx={{
                            display: "flex",
                            cursor: "pointer"
                        }}>
                            <ListItem onClick={() => navigate("/")}>
                                <ListItemText>Home</ListItemText>
                            </ListItem>
                            <ListItem onClick={() => navigate("/about")}>
                                <ListItemText>About</ListItemText>
                            </ListItem>
                            <ListItem onClick={() => navigate("/contact")}>
                                <ListItemText>Contact</ListItemText>
                            </ListItem>

                            
                            <ListItem onClick={() => navigate("/products")}>
                                <ListItemText>Products</ListItemText>
                            </ListItem>
                            <ListItem onClick={()=>navigate('/cart')}>
                                <ListItemText>Carts</ListItemText>
                            </ListItem>
                             <ListItem onClick={()=>navigate('/order')}>
                                <ListItemText>Orders</ListItemText>
                            </ListItem>
                            
                            <ListItem onClick={() => navigate("/register")}>
                                <ListItemText>Register</ListItemText>
                            </ListItem>

                           <ListItem onClick={()=>navigate('/login')}>
                            <ListItemText>Login</ListItemText>
                           </ListItem>
                            <ListItem onClick={() => navigate("/profile")}>
                                <ListItemText>Profile</ListItemText>
                            </ListItem>
                        </List>
                    </Box>

                    {/* <Button color="inherit">Login</Button> */}
                </Toolbar>
            </AppBar>
        </Box>
        <Drawer open={isopen} onClose={closeDrawer}  >
            <List>
                <SimpleTreeView>
                  <TreeItem  itemId='1' label={renderLabel('DashBoard',DashboardIcon)}>
                  
                  </TreeItem>
                  <TreeItem itemId='2' label={renderLabel('Products',DensitySmallIcon)}>
                  <TreeItem itemId='3' label={<Link to='/all'>All Products</Link>}
                  onClick={closeDrawer}/>
                  <TreeItem itemId='4' label={<Link to='/add'>Add Products</Link>}
                  onClick={closeDrawer}/>
                  </TreeItem>

                  <TreeItem itemId='5' label={renderLabel('Orders',AddTaskIcon)}>
                  <TreeItem itemId='6' label={<Link to='/order'>Order Product</Link>}/>
                  </TreeItem>
                </SimpleTreeView>
            </List>
        </Drawer>
        </>
    )
}

export default MyApp