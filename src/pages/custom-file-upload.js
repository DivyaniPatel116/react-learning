import * as React from 'react';
import { Typography, Button, styled, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import ClearIcon from '@mui/icons-material/Clear';

const VisuallyHiddenInput = styled('input')({
  height: '100%',
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: '100%',
  opacity: 0,
})

const CustomFileUpload = () => {
  // Multiple file Upload
  const [multipleFileName, setMultipleFileName] = React.useState([]);

  const handleMultipleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setMultipleFileName(files);
  }

  const handleRemoveMultiple = (index) => {
    setMultipleFileName((prevFiles) => [
      ...prevFiles.slice(0, index),
      ...prevFiles.slice(index + 1),
    ]);
  };

  // Single file Upload
  const [singleFileName, setSingleFileName] = React.useState([]);

  const handleSingleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setSingleFileName(files);
  }

  const handleRemoveSingle = (index) => {
    setSingleFileName((prevFiles) => [
      ...prevFiles.slice(0, index),
      ...prevFiles.slice(index + 1),
    ]);
  };

  // Drag & drop file Upload
  const [fileDragDrop, setFileDragDrop] = React.useState([]);

  const handleFileDragDropChange = (event) => {
    const files = Array.from(event.target.files);
    setFileDragDrop(files);
  }

  const handleRemovFileDragDrop = (index) => {
    setFileDragDrop((prevFiles) => [
      ...prevFiles.slice(0, index),
      ...prevFiles.slice(index + 1),
    ]);
  };

  return <>
    <div className='form-row'>
      <div className='form-col col-6'>
        <Typography variant="h2" className='sub-title'>Multiple file Upload</Typography>
        <Button
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          startIcon={<CloudUploadIcon />}
        >
          Upload files
          <VisuallyHiddenInput
            type="file"
            onChange={handleMultipleFileChange}
            multiple
          />
        </Button>
        {multipleFileName.length > 0 && (
          <List>
            {multipleFileName.map((file, index) => (
              <ListItem disablePadding key={index}>
                <ListItemButton>
                  <ListItemText primary={file.name} />
                  <ListItemIcon onClick={() => handleRemoveMultiple(index)}>
                    <ClearIcon color='secondary' />
                  </ListItemIcon>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}
      </div>
      <div className='form-col col-6'>
        <Typography variant="h2" className='sub-title'>Single file Upload</Typography>
        <Button
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          startIcon={<CloudUploadIcon />}
        >
          Upload files
          <VisuallyHiddenInput
            type="file"
            onChange={handleSingleFileChange}
          />
        </Button>
        {singleFileName.length > 0 && (
          <List>
            {singleFileName.map((file, index) => (
              <ListItem disablePadding key={index}>
                <ListItemButton>
                  <ListItemText primary={file.name} />
                  <ListItemIcon onClick={() => handleRemoveSingle(index)}>
                    <ClearIcon color='secondary' />
                  </ListItemIcon>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}
      </div>
    </div>
    <div className='form-row'>
      <div className='form-col col-6'>
        <Typography variant="h2" className='sub-title'>Drag & Drop</Typography>
        <Button
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          startIcon={<CloudUploadIcon />}
        >
          Upload files
          <VisuallyHiddenInput
            type="file"
            onChange={handleFileDragDropChange}
            multiple
          />
        </Button>
        {fileDragDrop.length > 0 && (
          <List>
            {fileDragDrop.map((file, index) => (
              <ListItem disablePadding key={index}>
                <ListItemButton>
                  <ListItemText primary={file.name} />
                  <ListItemIcon onClick={() => handleRemovFileDragDrop(index)}>
                    <ClearIcon color='secondary' />
                  </ListItemIcon>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        )}
      </div>
    </div>
  </>;
};

export default CustomFileUpload;