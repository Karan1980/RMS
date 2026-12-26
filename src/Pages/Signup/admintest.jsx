import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

function admintest() {
  const items = [
    {
      id: 1,
      label: "Dashboard",
      email:"ks790941@gmail.com"
    },
    {
      id: 2,
      label: "Users",
      email:"monukumar82@gmail.com"
    },
    {
      id: 3,
      label: "Settings",
      email:"shivamsaini780@gmail.com"
    }
  ]

  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: "100%",
          height: "66.25rem",
        },
      }}
    >
      <Paper elevation={3} />
        
           </Box>
)
}
export default admintest;