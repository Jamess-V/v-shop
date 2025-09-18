import React from "react";
import {
  Table, TableHead, TableBody, TableRow, TableCell, TableContainer, Button
} from "@mui/material";

const DataTable = ({ data }) => {
  const sRef = React.useRef('')
  const [filteredData, setFilteredData] = React.useState(data);

  const handleSearch = () => {
    const keyword = sRef.current.value.toLowerCase();
    const L = data.filter(item => item.name.toLowerCase().includes(keyword));
    setFilteredData([...L]);
  }

  const sortAsc = () => {
    const sortedData = [...filteredData].sort((a, b) => a.name.localeCompare(b.nae));
    setFilteredData(sortedData);
  }
  const sortDesc = () => {
    const sortedData = [...filteredData].sort((a, b) => b.name.localeCompare(a.name));
    setFilteredData(sortedData);
  }
  const handleDelete = (row) => {
    console.log(row)
    filteredData.splice(row, 1);
    setFilteredData([...filteredData]);
  }

  return (
    <TableContainer component = "div" style = {{marginTop: '20px'}}>
      <input type = "text" placeholder = "Search..." ref = {sRef} />
      <Button onClick = {handleSearch}>Search</Button>
      &nbsp;&nbsp;&nbsp;&nbsp;
      Sort:
      <Button onClick = {sortAsc}>Asc</Button>
      <Button onClick = {sortDesc}>Desc</Button>

      <Table sx = {{ minWidth: 400}} aria-label = "simple table">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Qty</TableCell>
              <TableCell>Price</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredData.map((row, index) => (
              <TableRow key={index}>
                <TableCell>
                  <Button onClick={() => handleDelete(index)}>Delete</Button>
                </TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.quantity}</TableCell>
                <TableCell>{item.price}</TableCell>
              </TableRow>
            ))}
          </TableBody>
      </Table>
    </TableContainer>
  )

}

export default DataTable;
