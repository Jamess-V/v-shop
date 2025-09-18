import { useState, useRef } from 'react';
import accessortData from './accessory.json'
import DataTable from './components/DataTable.jsx';
import { useForm } from 'react-hook-form';

import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select'; 
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';

function App() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()
    // For a component, it must return a single JSX element. 
  // So if you have multiple elements, you need to wrap them in a single element. 
  // You can use <>...</> to wrap multiple elements (only in JSX). 
    const [selectedItem, setSelectedItem] = useState([
        { id: 1, name: "Mouse", quantity: 2, price: 10 },
        {id: 2, name: "Keyboard", quantity: 1, price: 20 },
    ])
    const quantiityRef = useRef()
    const productRef = useRef()
    const handleInput = (e) => {
        const order = {
            productId: productRef.current.value,
            quantity: quantiityRef.current.value
        }
        console.table(order)
    }

    const onSubmit = (e) => {
        const productedID = parseInt(productRedf.current.value)
        const product = accessortData.find(accessory => accessory.id === productedID)
        const order = {
            //id: productedID,
            //name: product.name,
            //price: product.price,
            ...product,
            quantity: quantityRef.current.value
        }
        console.table(order)
        selectedItems.push(order)
        setSelectedItem([...selectedItem])
    }

    const updatePrice = (e) => {
        const productId = parseInt(e.target.value)
        const product = accessortData.find(accessory => accessory.id === productId)
        setPrice(product.price)
    }
    return (
        <>
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Product:
            <Select
              // ref={productRef}
              {...register("product")}
            >
              {
                accessoryData.map((accessory, index) => {
                    return (
                      <option key={index} value={accessory.id}>
                        {accessory.name} -- {accessory.price}</option>
                    )
                }
                )

            }
    </select><br /> */}

    <FormControl sx={{ m: 1, minWidth: 220 }}>
        <InputLabel id ="demo-simple-select-label">Product</InputLabel>
        <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            label="Age"
            {...register("product")}
            >
            {
                accessoryData.map((accessory, index) => {
                    return (
                        <MenuItem key={index} value={accessory.id}>
                            {accessory.name} -- {accessory.price}
                        </MenuItem>
                    )
                }
                )
            }
        </Select>
    </FormControl>
    <br />
    {/* Quantity:
        <input type="number"
          // ref={quantityRef}
          {...register("quantity")}
        /> <br /> */}
    <FormControl sx={{ m: 1 }}>
          <InputLabel htmlFor="outlined-adornment-amount">Quantity</InputLabel>
          <OutlinedInput
            id="outlined-adornment-amount"
            startAdornment={<InputAdornment position="start">$</InputAdornment>}
            label="Quantity"
            {...register("quantity")}
          />
        </FormControl>

        <br />
        {/* <button onClick={handleSubmit}>Submit</button> */}
        <Button variant="outlined" type="submit">Submit</Button>
      </form >
      <hr />

      <DataTable data={selectedItems} />
    </>
  )
}
export default App