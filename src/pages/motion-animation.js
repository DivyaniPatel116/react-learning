import { useTheme } from '@mui/material/styles';
import { Button, Typography } from '@mui/material';
import { motion, useScroll, useTransform } from "motion/react";

const MotionButton = motion.create(Button);

const buttonVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
}

const childVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  }
}

const MotionAnimation = () => {
  const theme = useTheme();

  const { scrollYProgress } = useScroll();

  const scaleX = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 1]
  );
  return <>
    <div className='wrapper'>
      <div className='header'></div>
      <div className="main">
        <div className="container">
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Motion Animation</Typography>
            <div className='section-inner'>
              <MotionButton
                variant="contained"
                sx={{ ml: 2, mr: 4 }}
                whileHover={{ scale: 1.1 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 15,
                }}
              >
                Scale on hover
              </MotionButton>

              <MotionButton
                variant="contained"
                color="secondary"
                sx={{ ml: 2, mr: 4 }}
                whileHover={{ rotate: 50 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 15,
                }}
              >
                Rotate on hover
              </MotionButton>

              <MotionButton
                variant="contained"
                color="customColor"
                sx={{ ml: 2, mr: 4 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 15,
                }}
              >
                Scale on hover and tap
              </MotionButton>
            </div>
          </div>
          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Motion concept: initial and animate</Typography>
            <div className='section-inner'>
              <MotionButton
                sx={{ ml: 2, mr: 4 }}
                variant="contained"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Fade in
              </MotionButton>

              <MotionButton
                sx={{ ml: 2, mr: 4 }}
                variant="contained"
                color="secondary"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                Slide in
              </MotionButton>

              <MotionButton
                sx={{ ml: 2, mr: 4 }}
                variant="contained"
                color="customColor"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Slide in bottom + Fade
              </MotionButton>
            </div>
          </div>

          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Use variant names</Typography>
            <div className='section-inner'>
              <MotionButton
                sx={{ ml: 2, mr: 4 }}
                variants={buttonVariants}
                initial="hidden"
                animate="visible"
                variant='contained'
              >
                Fade in + Move up
              </MotionButton>
              <MotionButton
                sx={{ ml: 2, mr: 4 }}
                variants={buttonVariants}
                initial="hidden"
                animate="visible"
                variant='contained'
              >
                Fade in + Move up
              </MotionButton>
            </div>
          </div>

          <div className='section-block'>
            <Typography variant="h1" className='section-title'>Stagger animations</Typography>
            <div className='section-inner'>
              <motion.div
                className="parent-block"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <MotionButton
                  sx={{ ml: 2, mr: 4 }}
                  variant="contained"
                  variants={childVariants}
                >
                  Fade in
                </MotionButton>

                <MotionButton
                  sx={{ ml: 2, mr: 4 }}
                  variant="contained"
                  color="secondary"
                  variants={childVariants}
                >
                  Slide in
                </MotionButton>

                <MotionButton
                  sx={{ ml: 2, mr: 4 }}
                  variant="contained"
                  color="customColor"
                  variants={childVariants}
                >
                  Slide in bottom + Fade
                </MotionButton>
              </motion.div>
            </div>
          </div>

          <div className='section-block'>
            <Typography variant="h1" className='section-title'>whileInView</Typography>
            <div className='section-inner'>
              <MotionButton
                variant="contained"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                Animate on Scroll
              </MotionButton>
            </div>
            
          </div>
        </div>
      </div>
    </div>
    <div className='footer'></div>
  </>;
};

export default MotionAnimation;