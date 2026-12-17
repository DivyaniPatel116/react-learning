import * as React from 'react';
import { Slider, Typography, Stack } from '@mui/material';

//Range slider with color
function valuetext(value) {
  return `${value}°C`;
}

//Vertical slider
function getAriaValueText(value) {
  return `${value}°C`;
}

const CustomRangeSlider = () => {
  // Slider with small size and value label
  const [value, setValue] = React.useState(30);
  const handleChange = (event, newValue) => {
    setValue(newValue)
  };

  //Range slider with color
  const [rangeValue, setRangeValue] = React.useState([20, 37]);
  const handleRangeChange = (event, newValue) => {
    setRangeValue(newValue);
  };

  return <>
    <div className='form-row'>
      <div className='form-col col-6'>
        <div className='col-inner'>
          <Typography variant="h2" className='sub-title'>Slider with small size and value label</Typography>
          <Slider value={value} onChange={handleChange} size='small' valueLabelDisplay='auto' />
        </div>
        <div className='col-inner'>
          <Typography variant="h2" className='sub-title'>Slider with discrete,min & max value, value label</Typography>
          <Slider
            aria-label='temperature'
            defaultValue={30}
            step={10}
            min={0}
            max={200}
            marks
            shiftStep={30}
            valueLabelDisplay="on"
          />
        </div>
        <div className='col-inner'>
          <Typography variant="h2" className='sub-title'>Range slider with color</Typography>
          <Slider
            getAriaLabel={() => 'Temperature range'}
            value={rangeValue}
            onChange={handleRangeChange}
            valueLabelDisplay="auto"
            getAriaValueText={valuetext}
            color='customColor'
          />
        </div>
      </div>
      <div className='form-col col-6'>
        <Typography variant="h2" className='sub-title'>Vertical slider</Typography>
        <Stack sx={{ height: 230 }} spacing={1} direction="row">
          <Slider
            aria-label="Temperature"
            orientation="vertical"
            getAriaValueText={getAriaValueText}
            valueLabelDisplay="auto"
            defaultValue={30}
          />
        </Stack>
      </div>
    </div>
  </>;
};

export default CustomRangeSlider;