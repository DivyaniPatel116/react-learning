import * as React from 'react';
import { Button, Snackbar, IconButton, Typography, Alert } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Fade from '@mui/material/Fade';
import Slide from '@mui/material/Slide';
import Grow from '@mui/material/Grow';

function SlideTransition(props) {
  return <Slide {...props} direction="up" />;
}

function GrowTransition(props) {
  return <Grow {...props} />;
}

const CustomSnackbar = () => {
  // open snackbar
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  }

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  }

  const action = (
    <React.Fragment>
      <Button color="customColor" size="small" onClick={handleClose}>
        UNDO
      </Button>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  // position snackbar
  const [positionOpen, setPositionOpen] = React.useState(false);

  const handlePositionClick = () => {
    setPositionOpen(true);
  }

  const handlePositionClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setPositionOpen(false);
  }

  // transition snackbar
  const [state, setState] = React.useState({
    open: false,
    Transition: Fade,
  });

  const handleTransitionsClick = (Transition) => () => {
    setState({
      open: true,
      Transition,
    });
  };

  const handleTransitionsClose = () => {
    setState({
      ...state,
      open: false,
    });
  };

  //Alert snackbar
  const [openAlert, setAlertOpen] = React.useState(false);

  const handleAlertClick = () => {
    setAlertOpen(true);
  };

  const handleAlertClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }

    setAlertOpen(false);
  };

  return <>
    <div className='form-row'>
      <div className='form-col col-4'>
        <Button onClick={handleClick}>Open Snackbar</Button>
        <Snackbar
          color='primary'
          open={open}
          autoHideDuration={6000}
          onClose={handleClose}
          message="Note archived"
          action={action}
          TransitionComponent={Grow}
        />
      </div>

      <div className='form-col col-4'>
        <Button onClick={handlePositionClick}>Position Snackbar</Button>
        <Snackbar
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          // top-left, top-right, top-center, bottom-left, bottom-right, bottom-center
          open={positionOpen}
          onClose={handlePositionClose}
          message="I love snacks"
          key={'top-center'}
          autoHideDuration={6000}
        />
      </div>
    </div>

    <div className='form-row'>
      <div className='form-col'>
        <Typography variant="h2" className='sub-title'>Transitions</Typography>
        <Button onClick={handleTransitionsClick(GrowTransition)} sx={{ mr: 4 }}>Grow Transition</Button>
        <Button onClick={handleTransitionsClick(Fade)} sx={{ mr: 4 }}>Fade Transition</Button>
        <Button onClick={handleTransitionsClick(SlideTransition)} sx={{ mr: 4 }}>Slide Transition</Button>
        <Snackbar
          open={state.open}
          onClose={handleTransitionsClose}
          TransitionComponent={state.Transition}
          message="I love snacks"
          key={state.Transition.name}
          autoHideDuration={1200}
        />
      </div>
    </div>

    <div className='form-row'>
      <div className='form-col'>
        <Typography variant="h2" className='sub-title'>Alerts</Typography>
        <Button onClick={handleAlertClick}>Open Snackbar</Button>
        <Snackbar open={openAlert} autoHideDuration={6000} onClose={handleAlertClose}>
          <Alert
            onClose={handleAlertClose}
            severity="success"
            variant="filled"
            sx={{ width: '100%' }}
          >
            This is a success Alert inside a Snackbar!
          </Alert>
        </Snackbar>
      </div>
    </div>
  </>;
};

export default CustomSnackbar;