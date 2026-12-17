import { Box, Container, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { motion } from "motion/react";

const MotionBox = motion.create(Box);
const MotionTypography = motion.create(Typography);
const MotionButton = motion.create(Button);
const MotionIcon = motion.create(AutoAwesomeIcon);

const colors = {
  light: "#DFE2FF",
  primary: "#8025da",
  secondary: "#7c74b3",
  text: "#334155",
  lavender: "#E0C2FF",
  dark: "#47008F",
};

const containerVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const CTASection = () => {
  return (
    <MotionBox
      sx={{
        py: 10,
        backgroundColor: "#ffffff",
      }}
    >
      <Container maxWidth="lg">
        <MotionBox
          sx={{
            position: "relative",
            overflow: "hidden",
            textAlign: "center",
            py: { xs: 5, sm: 6, md: 8 },
            px: { xs: 2.5, sm: 4, md: 6 },
            borderRadius: "24px",
            background: `linear-gradient(120deg, ${colors.dark}, ${colors.primary})`,
          }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <MotionBox
            animate={{ y: [0, -30] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            sx={{
              position: "absolute",
              width: 220,
              height: 220,
              borderRadius: "50%",
              backgroundColor: colors.lavender,
              opacity: 0.12,
              top: -100,
              left: -60,
            }}
          />

          <MotionBox
            animate={{ y: [0, 30] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            sx={{
              position: "absolute",
              width: 250,
              height: 250,
              borderRadius: "50%",
              backgroundColor: colors.light,
              opacity: 0.12,
              bottom: -150,
              right: -50,
            }}
          />

          <MotionBox
            sx={{ position: "relative", zIndex: 1 }}
          >
            <MotionIcon
              variants={itemVariants}
              sx={{
                fontSize: 38,
                color: colors.lavender,
                mb: 2,
              }}
            />

            <MotionTypography
              variants={itemVariants}
              sx={{
                fontSize: { xs: "28px", sm: "36px", md: "42px" },
                fontWeight: 800,
                color: "#ffffff",
                mb: 2,
              }}
            >
              Ready to manage your projects?
            </MotionTypography>

            <MotionTypography
              variants={itemVariants}
              sx={{
                fontSize: { xs: "15px", sm: "16px", md: "17px" },
                color: colors.light,
                maxWidth: "600px",
                mx: "auto",
                lineHeight: 1.8,
                mb: 4,
              }}
            >
              Start organizing your work, connecting your team, and achieving your goals with Other Technologies. Make every project a success.
            </MotionTypography>

            <MotionButton
              variants={itemVariants}
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                bgcolor: "#ffffff",
                color: colors.dark,
                "&:hover": {
                  bgcolor: colors.light,
                },
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
            </MotionButton>
          </MotionBox>
        </MotionBox>
      </Container>
    </MotionBox>
  );
};

export default CTASection;