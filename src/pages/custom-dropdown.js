import React from 'react';
import { InputLabel, MenuItem, FormControl, Typography, Select, OutlinedInput, Checkbox, ListItemText, Box, Chip, FormHelperText } from '@mui/material';
import { default as ReactSelect, components } from "react-select";

// Multi select
const names = [
  'Oliver Hansen',
  'Van Henry',
  'April Tucker',
  'Ralph Hubbard',
  'Omar Alexander',
  'Carlos Abbott',
  'Miriam Wagner',
  'Bradley Wilkerson',
  'Virginia Andrews',
  'Kelly Snyder',
];

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

//Single select with search
const colourOptions = [
  { value: 'ocean', label: 'Ocean', color: '#00B8D9', isFixed: true },
  { value: 'blue', label: 'Blue', color: '#0052CC', isDisabled: true },
  { value: 'purple', label: 'Purple', color: '#5243AA' },
  { value: 'red', label: 'Red', color: '#FF5630', isFixed: true },
  { value: 'orange', label: 'Orange', color: '#FF8B00' },
  { value: 'yellow', label: 'Yellow', color: '#FFC400' },
  { value: 'green', label: 'Green', color: '#36B37E' },
  { value: 'forest', label: 'Forest', color: '#00875A' },
  { value: 'slate', label: 'Slate', color: '#253858' },
  { value: 'silver', label: 'Silver', color: '#666666' },
];

// Multi select
const Option = (props) => {
  return (
    <components.Option {...props}>
      <Checkbox color='primary' checked={props.isSelected} onChange={() => null} />
      {" "}
      <label>{props.label}</label>
    </components.Option>
  );
};

const CustomDropdown = () => {
  // Single select
  const [singleAge, setSingleAge] = React.useState('');

  const singleHandleChange = (event) => {
    setSingleAge(event.target.value);
  };

  // Multi select
  const [personName, setPersonName] = React.useState([]);

  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      typeof value === 'string' ? value.split(',') : value,
    );
  };

  // Single select with search
  const isClearable = true;
  const isSearchable = true;

  return <>
    <div className='form-row'>
      <div className='form-col col-6'>
        <Typography variant="h2" className='sub-title'>Single select with small size</Typography>
        <FormControl fullWidth size="small">
          <InputLabel id="demo-simple-select-label">Age</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            value={singleAge}
            label="Age"
            onChange={singleHandleChange}
          >
            <MenuItem value={10}>Ten</MenuItem>
            <MenuItem value={20}>Twenty</MenuItem>
            <MenuItem value={30}>Thirty</MenuItem>
          </Select>
        </FormControl>
      </div>
      <div className='form-col col-6'>
        <Typography variant="h2" className='sub-title'>Multi select with helper text</Typography>
        <FormControl fullWidth>
          <InputLabel id="demo-multiple-checkbox-label">Tag</InputLabel>
          <Select
            labelId="demo-multiple-checkbox-label"
            id="demo-multiple-checkbox"
            multiple
            value={personName}
            onChange={handleChange}
            input={<OutlinedInput label="Chip" />}
            renderValue={(selected) => (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {selected.map((value) => (
                  <Chip key={value} label={value} />
                ))}
              </Box>
            )}
            MenuProps={MenuProps}
          >
            {names.map((name) => (
              <MenuItem key={name} value={name}>
                <Checkbox checked={personName.includes(name)} />
                <ListItemText primary={name} />
              </MenuItem>
            ))}
          </Select>
          <FormHelperText>With label + helper text</FormHelperText>
        </FormControl>
      </div>
      <div className='form-col col-6'>
        <Typography variant="h2" className='sub-title'>Single select with search</Typography>
        <ReactSelect
          className="basic-single"
          classNamePrefix="select"
          defaultValue={colourOptions[0]}
          isClearable={isClearable}
          isSearchable={isSearchable}
          name="color"
          options={colourOptions}
          menuIsOpen
        />
      </div>
      <div className='form-col col-6'>
        <Typography variant="h2" className='sub-title'>Multi select with search</Typography>
        <ReactSelect
          menuIsOpen
          defaultValue={[colourOptions[2], colourOptions[3]]}
          isMulti
          name="colors"
          options={colourOptions}
          className="basic-multi-select"
          classNamePrefix="select"
          components={{
            Option
          }}
        />
      </div>
    </div>
  </>;
};

export default CustomDropdown;