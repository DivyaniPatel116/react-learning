import { Box, Button, Container, Typography, Stack, Chip } from "@mui/material";
import { motion } from "motion/react";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

const colors = {
  light: "#DFE2FF",
  primary: "#8025da",
  secondary: "#7c74b3",
  text: "#334155",
  lavender: "#E0C2FF",
  dark: "#47008F",
};

const MotionBox = motion.create(Box);
const MotionTypography = motion.create(Typography);
const MotionButton = motion.create(Button);
const MotionChip = motion.create(Chip);

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const HeroSection = () => {
  return (
    <Box
      id="home"
      sx={{
        py: { xs: 8, md: 12 },
        background: `linear-gradient(120deg, #ffffff 0%, ${colors.light} 100%)`,
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            alignItems: "center",
            gap: 5,
          }}
        >
          <MotionBox variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
            <MotionChip
              icon={<AutoAwesomeIcon />}
              label="Manage Projects Smarter"
              sx={{
                mb: 3,
                px: 1.5,
                py: 2.5,
                borderRadius: "30px",
                bgcolor: colors.lavender,
                color: colors.dark,
                fontSize: "14px",
                fontWeight: 600,
                "& .MuiChip-icon": {
                  color: colors.primary,
                },
              }}
              variants={fadeUp}
              whileHover={{ rotate: 5, scale: 1.05 }}
              transition={{ duration: 0.2 }}
            />

            <MotionTypography
              variant="h1"
              sx={{
                fontSize: { xs: "36px", sm: "48px", md: "64px" },
                lineHeight: 1.12,
                letterSpacing: { xs: "-1px", md: "-2px" },
                color: colors.text,
                mb: 3,
              }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
            >
              Build Better{" "}
              <Box
                component="span"
                sx={{ color: colors.primary }}
              >
                Projects Together
              </Box>
            </MotionTypography>

            <MotionTypography
              sx={{
                fontSize: { xs: "16px", md: "19px" },
                lineHeight: 1.8,
                color: colors.secondary,
                maxWidth: "520px",
                mb: 4,
              }}
              variants={fadeUp}
              transition={{ delay: 0.4 }}
            >
              Plan, collaborate, and track your work with ease. Turn ideas into achievements with Other Technologies, the smarter way to manage projects and empower your team.
            </MotionTypography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              <MotionButton
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                sx={{ width: { xs: "100%", sm: "auto" } }}
              >
                Get Started
              </MotionButton>

              <MotionButton
                variant="contained"
                color="secondary"
                startIcon={<PlayCircleOutlineIcon />}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                sx={{ width: { xs: "100%", sm: "auto" } }}
              >
                Watch Demo
              </MotionButton>
            </Stack>
          </MotionBox>

          <MotionBox
            sx={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: { xs: 280, md: 440 },
              borderRadius: "24px",
              background: `linear-gradient(135deg, ${colors.light}, ${colors.lavender})`,
              p: 3,
            }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Box
              component="img"
              src="/images/hero-img.png"
              alt="Other Technologies Dashboard Preview"
              sx={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
                borderRadius: "14px",
                boxShadow: "0 20px 50px rgba(71, 0, 143, 0.12)",
              }}
            />
          </MotionBox>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;