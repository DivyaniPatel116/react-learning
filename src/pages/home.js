import React from 'react';
import { useTheme } from '@mui/material/styles';
import { Button, Checkbox, Typography, Box } from '@mui/material';
import CustomSnackbar from './custom-snackbar';
import CustomAutocomplete from './custom-autocomplete';
import CustomRangeSlider from './custom-range-slider';
import CustomFileUpload from './custom-file-upload';
import CustomDropdown from './custom-dropdown';

const Home = () => {
  const theme = useTheme();
  return <>
    <div className='wrapper'>
      <div className='header'></div>
      <div className="main">
        <div className="container">
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Button</Typography>
            <div className='section-inner'>
              Primary
              <Button variant="contained" sx={{ ml: 2, mr: 4 }}>Primary</Button>
              Secondary
              <Button variant="contained" color="secondary" sx={{ ml: 2, mr: 4 }}>
                Secondary
              </Button>
              Custom Color
              <Button variant="contained" color="customColor" sx={{ ml: 2, mr: 4 }}>
                Custom Color
              </Button>
            </div>
          </div>
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Checkbox</Typography>
            <div className='section-inner'>
              <Checkbox color='primary' defaultChecked />
              <Checkbox color='secondary' defaultChecked />
              <Checkbox color='customColor' defaultChecked />
            </div>
          </div>
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Breakpoint</Typography>
            <div className='section-inner'>
              {/* <div className={classes.responsiveBox}>Responsive Box</div> */}
            </div>
          </div>
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Background color using theme</Typography>
            <div className='section-inner'>
              <Box
                sx={{
                  backgroundColor: theme.palette.background.default,
                  color: theme.palette.primary.contrastText,
                  height: '30px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Typography sx={{ color: theme.palette.primary.contrastText }}>Hello, Background!</Typography>
              </Box>
            </div>
          </div>
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Snackbar</Typography>
            <div className='section-inner'>
              <CustomSnackbar />
            </div>
          </div>
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Autocomplete</Typography>
            <div className='section-inner'>
              <CustomAutocomplete />
            </div>
          </div>
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Range slider</Typography>
            <div className='section-inner'>
              <CustomRangeSlider />
            </div>
          </div>
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>File Upload</Typography>
            <div className='section-inner'>
              <CustomFileUpload />
            </div>
          </div>
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Dropdown</Typography>
            <div className='section-inner'>
              <CustomDropdown />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className='footer'></div>
  </>;
};

export default Home;