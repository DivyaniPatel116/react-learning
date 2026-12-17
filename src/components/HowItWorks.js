import { Box, Container, Typography, Grid, Stack, Paper, Button } from "@mui/material";
import { motion, useAnimation } from "motion/react";

import CreateNewFolderOutlinedIcon from "@mui/icons-material/CreateNewFolderOutlined";
import GroupAddOutlinedIcon from "@mui/icons-material/GroupAddOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";

const colors = {
  light: "#DFE2FF",
  primary: "#8025da",
  secondary: "#7c74b3",
  text: "#334155",
  lavender: "#E0C2FF",
  dark: "#47008F",
};

const MotionPaper = motion.create(Paper);

const steps = [
  {
    number: "01",
    icon: <CreateNewFolderOutlinedIcon />,
    title: "Create Your Project",
    description:
      "Start by creating your project and organizing all your tasks in one place.",
  },
  {
    number: "02",
    icon: <GroupAddOutlinedIcon />,
    title: "Invite Your Team",
    description:
      "Bring your team together, assign responsibilities, and collaborate seamlessly.",
  },
  {
    number: "03",
    icon: <TrendingUpOutlinedIcon />,
    title: "Track Your Progress",
    description:
      "Monitor project performance, track milestones, and achieve your goals.",
  },
];

const HowItWorks = () => {
  const controls = useAnimation();
  return (
    <Box
      id="how-it-works"
      sx={{
        py: 10,
        backgroundColor: "#F9F7FF",
      }}
    >
      <Container maxWidth="lg">

        <Box
          sx={{
            textAlign: "center",
            mb: 8,
          }}
        >
          <Typography
            sx={{
              color: colors.primary,
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "1px",
              textTransform: "uppercase",
              mb: 2,
            }}
          >
            How It Works
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontSize: "42px",
              fontWeight: 800,
              color: colors.text,
              mb: 2,
            }}
          >
            Get Started in{" "}
            <Box
              component="span"
              sx={{ color: colors.primary }}
            >
              Three Simple Steps
            </Box>
          </Typography>

          <Typography
            sx={{
              fontSize: "17px",
              color: colors.secondary,
              maxWidth: "600px",
              mx: "auto",
              lineHeight: 1.8,
            }}
          >
            Managing your projects has never been easier. Follow these simple steps to get your team working together.
          </Typography>
          <Stack direction="row" justifyContent="center" spacing={2} sx={{ mt: 5 }}>
            <Button
              variant="contained"
              color="secondary"
              onClick={() =>
                controls.start({
                  opacity: 0,
                  y: 40,
                  scale: 0.8,
                  transition: { duration: 0.5 },
                })
              }
            >
              Reset Steps
            </Button>
            <Button
              variant="contained"
              onClick={() =>
                controls.start({
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.5 },
                })
              }
            >
              Animate Steps
            </Button>
          </Stack>
        </Box>

        <div>
          <Grid container spacing={4}>
            {steps.map((step, index) => (
              <Grid item xs={4} key={step.number}>
                <MotionPaper
                  elevation={0}
                  sx={{
                    position: "relative",
                    p: 4,
                    minHeight: "280px",
                    borderRadius: "18px",
                    border: "1px solid #E8E2F2",
                    backgroundColor: "#ffffff",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow:
                        "0 15px 35px rgba(128, 37, 218, 0.12)",
                      borderColor: colors.primary,
                    },
                  }}
                  animate={controls}
                >
                  <Typography
                    sx={{
                      position: "absolute",
                      top: 20,
                      right: 24,
                      fontSize: "36px",
                      fontWeight: 800,
                      color: colors.light,
                    }}
                  >
                    {step.number}
                  </Typography>

                  <Box
                    sx={{
                      width: "65px",
                      height: "65px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "16px",
                      backgroundColor: colors.lavender,
                      color: colors.primary,
                      mb: 3,
                      "& svg": {
                        fontSize: "34px",
                      },
                    }}
                  >
                    {step.icon}
                  </Box>

                  <Typography
                    sx={{
                      fontSize: "21px",
                      fontWeight: 700,
                      color: colors.text,
                      mb: 1.5,
                    }}
                  >
                    {step.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "16px",
                      color: colors.secondary,
                      lineHeight: 1.8,
                    }}
                  >
                    {step.description}
                  </Typography>
                </MotionPaper>
              </Grid>
            ))}
          </Grid>
        </div>
      </Container>
    </Box>
  );
};

export default HowItWorks;