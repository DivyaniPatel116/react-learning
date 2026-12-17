import { useState } from "react";
import { Box, Container, Typography, Grid, Paper, Button } from "@mui/material";
import { motion, AnimatePresence } from "motion/react";

import AnalyticsOutlinedIcon from "@mui/icons-material/AnalyticsOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";

const colors = {
  light: "#DFE2FF",
  primary: "#8025da",
  secondary: "#7c74b3",
  text: "#334155",
  lavender: "#E0C2FF",
  dark: "#47008F",
};

const MotionPaper = motion.create(Paper);
const MotionBox = motion.create(Box);
const MotionButton = motion.create(Button);

const features = [
  {
    icon: <AnalyticsOutlinedIcon />,
    title: "Analytics",
    description: "Track your project performance",
    btn: "Learn More"
  },
  {
    icon: <GroupsOutlinedIcon />,
    title: "Team Collaboration",
    description: "Work together with your team",
  },
  {
    icon: <BoltOutlinedIcon />,
    title: "Fast Workflow",
    description: "Complete tasks more efficiently",
  },
];

const cardVariants = {
  rest: {
    scale: 1,
  },
  hover: {
    scale: 1.05,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 15
    }
  }
}

const FeaturesSection = () => {
  const [showAnalyticsDetails, setShowAnalyticsDetails] = useState(false);

  return (
    <Box
      id="features"
      sx={{
        py: 10,
        backgroundColor: "#ffffff",
      }}
    >
      <Container maxWidth="lg">
        <MotionBox
          sx={{
            textAlign: "center",
            mb: 7,
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            sx={{
              color: colors.primary,
              fontSize: "15px",
              fontWeight: 700,
              mb: 2,
              letterSpacing: "1px",
              textTransform: "uppercase",
            }}
          >
            Our Features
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
            Everything You Need to{" "}
            <Box
              component="span"
              sx={{ color: colors.primary }}
            >
              Succeed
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
            Powerful tools designed to simplify your workflow, improve teamwork, and help you achieve more.
          </Typography>
        </MotionBox>

        <MotionBox
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={4} key={feature.title}>
                <MotionPaper
                  layout
                  elevation={0}
                  sx={{
                    p: 4,
                    minHeight: "230px",
                    borderRadius: "18px",
                    border: "1px solid #E8E2F2",
                    backgroundColor: "#ffffff",
                  }}
                  variants={cardVariants}
                  initial="rest"
                  whileHover="hover"
                >
                  <Box
                    sx={{
                      width: "60px",
                      height: "60px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "14px",
                      backgroundColor: index === 1 ? colors.light : colors.lavender,
                      color: colors.primary,
                      mb: 3,
                      "& svg": { fontSize: "32px" },
                    }}
                  >
                    {feature.icon}
                  </Box>

                  <Typography
                    sx={{
                      fontSize: "21px",
                      fontWeight: 700,
                      color: colors.text,
                      mb: 1.5,
                    }}
                  >
                    {feature.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "16px",
                      color: colors.secondary,
                      lineHeight: 1.7,
                    }}
                  >
                    {feature.description}
                  </Typography>

                  {feature.btn && (
                    <MotionButton
                      sx={{ mt: 2 }}
                      variant="contained"
                      color="secondary"
                      aria-expanded={showAnalyticsDetails}
                      aria-controls="analytics-feature-details"
                      onClick={() =>
                        setShowAnalyticsDetails((visible) => !visible)
                      }
                    >
                      {showAnalyticsDetails ? "Show Less" : feature.btn}
                    </MotionButton>
                  )}

                  {feature.title === "Analytics" && (
                    <AnimatePresence>
                      {showAnalyticsDetails && (
                        <MotionBox
                          id="analytics-feature-details"
                          initial={{ opacity: 0, y: -12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -12 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <Typography
                            sx={{
                              mt: 2,
                              fontSize: "15px",
                              color: colors.secondary,
                              lineHeight: 1.7,
                            }}
                          >
                            Monitor project progress, identify trends, and use clear performance insights to make informed decisions.
                          </Typography>
                        </MotionBox>
                      )}
                    </AnimatePresence>
                  )}
                </MotionPaper>
              </Grid>
            ))}
          </Grid>
        </MotionBox>
      </Container>
    </Box>
  );
};

export default FeaturesSection;