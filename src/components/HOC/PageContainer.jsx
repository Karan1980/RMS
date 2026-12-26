import React from 'react'
import { Box } from '@mui/material'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'

 function PageContainer({ children, ...props }) {

   
  return (
    <Box display='flex' flexDirection='column' sx={{ height: '100vh', overflow: 'hidden' }}>
     {props?.showheader && <Header />}
        <Box sx={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }} {...props} >
          {children}
        </Box>
      { props?.showfooter && <Footer /> }
    </Box>
  )
}

export default PageContainer
