
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Stack,
} from "@mui/material";
import { useState } from "react";
import { motion, useAnimation } from "motion/react";

import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

const MotionPaper = motion.create(Paper);
const MotionBox = motion.create(Box);
const MotionButton = motion.create(Button);

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.5,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

const colors = {
  light: "#DFE2FF",
  primary: "#8025da",
  secondary: "#7c74b3",
  text: "#334155",
  lavender: "#E0C2FF",
  dark: "#47008F",
};

const plans = [
  {
    name: "Basic",
    price: "9",
    description: "Perfect for individuals and small projects.",
    features: [
      "Up to 5 projects",
      "Basic project analytics",
      "Task management",
      "Email support",
      "Basic team collaboration",
    ],
    recommended: false,
  },
  {
    name: "Professional",
    price: "19",
    description: "Everything you need to manage your team.",
    features: [
      "Unlimited projects",
      "Advanced project analytics",
      "Advanced task management",
      "Priority support",
      "Team collaboration",
      "Custom project reports",
    ],
    recommended: true,
  },
];

const PricingSection = () => {
  const controls = useAnimation();
  const [activePlan, setActivePlan] = useState("Basic");

  return (
    <Box
      id="pricing"
      sx={{
        py: { xs: 6, sm: 8, md: 10 },
        backgroundColor: "#ffffff",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            textAlign: "center",
            mb: 7,
          }}
        >
          <Typography
            sx={{
              color: colors.primary,
              fontSize: { xs: "15px", md: "17px" },
              fontWeight: 700,
              letterSpacing: "1px",
              textTransform: "uppercase",
              mb: 2,
            }}
          >
            Pricing Plans
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "30px", sm: "36px", md: "42px" },
              fontWeight: 800,
              color: colors.text,
              mb: 2,
            }}
          >
            Simple & Transparent{" "}
            <Box component="span" sx={{ color: colors.primary }}>
              Pricing
            </Box>
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: "15px", md: "17px" },
              color: colors.secondary,
              maxWidth: "600px",
              mx: "auto",
              lineHeight: 1.8,
            }}
          >
            Choose the perfect plan for your needs. Get all the tools you need
            to manage projects and grow your team's productivity.
          </Typography>

          {/* Reset and Animate buttons */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="center"
            spacing={2}
            sx={{ mt: 5 }}
          >
            <Button
              variant="contained"
              color="secondary"
              onClick={() => controls.start("hidden")}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              Reset Pricing
            </Button>

            <Button
              variant="contained"
              onClick={() => controls.start("visible")}
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              Animate Pricing
            </Button>
          </Stack>

          {/* Basic and Professional selector */}
          <Stack
            direction="row"
            justifyContent="center"
            spacing={2}
            sx={{
              mt: 5,
              width: { xs: "100%", sm: "auto" },
            }}
          >
            <MotionButton
              variant="contained"
              onClick={() => setActivePlan("Basic")}
              sx={{
                position: "relative",
                overflow: "hidden",
                backgroundColor:
                  activePlan === "Basic" ? "transparent" : "#EDE5F7",
                color: activePlan === "Basic" ? "#FFFFFF" : colors.primary,
                "&:hover": {
                  backgroundColor:
                    activePlan === "Basic" ? "transparent" : "#EDE5F7",
                },
                flex: { xs: 1, sm: "0 0 auto" },
                minWidth: 0,
              }}
            >
              <Box
                component="span"
                sx={{ position: "relative", zIndex: 1 }}
              >
                Basic
              </Box>

              {activePlan === "Basic" && (
                <MotionBox
                  layoutId="active-indicator"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                  sx={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: colors.primary,
                    borderRadius: "4px",
                    zIndex: 0,
                  }}
                />
              )}
            </MotionButton>

            <MotionButton
              variant="contained"
              onClick={() => setActivePlan("Professional")}
              sx={{
                position: "relative",
                overflow: "hidden",
                backgroundColor:
                  activePlan === "Professional" ? "transparent" : "#EDE5F7",
                color:
                  activePlan === "Professional" ? "#FFFFFF" : colors.primary,
                "&:hover": {
                  backgroundColor:
                    activePlan === "Professional"
                      ? "transparent"
                      : "#EDE5F7",
                },
                flex: { xs: 1, sm: "0 0 auto" },
                minWidth: 0,
              }}
            >
              <Box
                component="span"
                sx={{ position: "relative", zIndex: 1 }}
              >
                Professional
              </Box>

              {activePlan === "Professional" && (
                <MotionBox
                  layoutId="active-indicator"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                  sx={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: colors.primary,
                    borderRadius: "4px",
                    zIndex: 0,
                  }}
                />
              )}
            </MotionButton>
          </Stack>
        </Box>

        {/* Pricing cards */}
        <MotionBox
          animate={controls}
          initial="visible"
          variants={containerVariants}
        >
          <Grid container spacing={4} justifyContent="center">
            {plans.map((plan) => (
              <Grid item xs={12} sm={6} md={5} key={plan.name}>
                <MotionPaper
                  variants={cardVariants}
                  elevation={0}
                  whileHover={{ y: -8 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  sx={{
                    position: "relative",
                    p: { xs: 2.5, sm: 3, md: 4 },
                    minHeight: { xs: "auto", md: "500px" },
                    borderRadius: "20px",
                    border:
                      activePlan === plan.name
                        ? `2px solid ${colors.primary}`
                        : "1px solid #E8E2F2",
                    backgroundColor: plan.recommended
                      ? "#FCF9FF"
                      : "#ffffff",
                    boxShadow:
                      activePlan === plan.name
                        ? "0 15px 40px rgba(128, 37, 218, 0.12)"
                        : "0 5px 20px rgba(71, 0, 143, 0.04)",
                    transition: "box-shadow 0.3s ease",
                    "&:hover": {
                      boxShadow: "0 18px 40px rgba(128, 37, 218, 0.14)",
                    },
                  }}
                >
                  {plan.recommended && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: -15,
                        right: { xs: 12, sm: 25 },
                        backgroundColor: colors.primary,
                        color: "#ffffff",
                        px: { xs: 1.5, sm: 2.5 },
                        py: 0.8,
                        borderRadius: "20px",
                        fontSize: { xs: "10px", sm: "12px" },
                        fontWeight: 700,
                      }}
                    >
                      MOST POPULAR
                    </Box>
                  )}

                  <Typography
                    sx={{
                      fontSize: { xs: "20px", md: "23px" },
                      fontWeight: 700,
                      color: colors.text,
                      mb: 1,
                    }}
                  >
                    {plan.name}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: { xs: "14px", md: "15px" },
                      color: colors.secondary,
                      mb: 3,
                    }}
                  >
                    {plan.description}
                  </Typography>

                  <Stack
                    direction="row"
                    alignItems="baseline"
                    spacing={0.5}
                    sx={{ mb: 1 }}
                  >
                    <Typography
                      sx={{
                        fontSize: "22px",
                        fontWeight: 600,
                        color: colors.dark,
                      }}
                    >
                      $
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: { xs: "42px", sm: "48px", md: "52px" },
                        fontWeight: 800,
                        color: colors.primary,
                        lineHeight: 1,
                      }}
                    >
                      {plan.price}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: { xs: "14px", md: "15px" },
                        color: colors.secondary,
                      }}
                    >
                      /month
                    </Typography>
                  </Stack>

                  <Box
                    sx={{
                      borderBottom: "1px solid #E8E2F2",
                      my: 3,
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: { xs: "14px", md: "15px" },
                      fontWeight: 700,
                      color: colors.text,
                      mb: 2.5,
                    }}
                  >
                    What's included:
                  </Typography>

                  <Stack spacing={2} sx={{ mb: 4 }}>
                    {plan.features.map((feature) => (
                      <Stack
                        key={feature}
                        direction="row"
                        alignItems="center"
                        spacing={1.5}
                      >
                        <CheckCircleOutlineIcon
                          sx={{
                            color: colors.primary,
                            fontSize: "20px",
                            flexShrink: 0,
                          }}
                        />

                        <Typography
                          sx={{
                            fontSize: { xs: "14px", md: "15px" },
                            color: colors.secondary,
                          }}
                        >
                          {feature}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>

                  <Button
                    fullWidth
                    variant={plan.recommended ? "contained" : "outlined"}
                  >
                    Choose Plan
                  </Button>
                </MotionPaper>
              </Grid>
            ))}
          </Grid>
        </MotionBox>
      </Container>
    </Box>
  );
};

export default PricingSection;
