import { Typography } from '@mui/material';
import { useState } from "react";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

const CustomFileDropZone = () => {
  // for Dropzone
  const [dragfiles, setDragFiles] = useState([]);
  const onDrop = useCallback((acceptedFiles) => {
    // Do something with the files
    console.log(acceptedFiles);

    if (acceptedFiles?.length) {
      setDragFiles((previousFiles) => [
        ...previousFiles,
        ...acceptedFiles.map((file) =>
          Object.assign(file, { preview: URL.createObjectURL(file) })
        ),
      ]);
    }
  }, []);

  const removeFile = (name) => {
    setDragFiles((dragfiles) => dragfiles.filter((file) => file.name !== name));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return <>
    <div className='wrapper'>
      <div className='header'></div>
      <div className="main">
        <div className="container">
          <div className='section-block dropzone-wrapper'>
            <Typography variant="h1" className='section-title'>Drag & Drop using dropzone</Typography>
            <div className='section-inner'>
              <div className='form-row'>
                <div className='form-col'>
                  <div {...getRootProps()} className="drag-files-box">
                    <input {...getInputProps()} />
                    {isDragActive ? (
                      <Typography variant="p">Drop the files here ...</Typography>
                    ) : (
                      <Typography variant="p">
                        Drag 'n' drop some files here, or click to select files
                      </Typography>
                    )}
                  </div>

                  <ul id="filewrapper">
                    {dragfiles.map((file) => (
                      <li key={file.name}>
                        {file.name}
                        <div
                          className="close-icon"
                          onClick={() => removeFile(file.name)}
                        ></div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className='footer'></div>
  </>;
};

export default CustomFileDropZone;