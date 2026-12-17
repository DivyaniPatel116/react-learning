import { Box, Container, Typography, Stack, Grid, Link, Divider } from "@mui/material";

const colors = {
  light: "#DFE2FF",
  primary: "#8025da",
  secondary: "#7c74b3",
  text: "#334155",
  lavender: "#E0C2FF",
  dark: "#47008F",
};

const Footer = () => {
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#F9F7FF",
        pt: 7,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={5}>
            <Typography
              sx={{
                fontSize: "30px",
                fontWeight: 800,
                color: colors.primary,
                mb: 2,
                letterSpacing: "-1px",
              }}
            >
              OT
            </Typography>

            <Typography
              sx={{
                fontSize: "15px",
                color: colors.secondary,
                lineHeight: 1.8,
                maxWidth: "380px",
              }}
            >
              Simplify your workflow, empower your team, and manage every project with confidence. Other Technologies makes teamwork smarter and easier.
            </Typography>
          </Grid>

          <Grid item xs={4}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: 700,
                color: colors.text,
                mb: 2.5,
              }}
            >
              Quick Links
            </Typography>

            <Stack spacing={1.5}>
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  underline="none"
                  sx={{
                    width: "fit-content",
                    color: colors.secondary,
                    fontSize: "15px",
                    transition: "color 0.2s ease",
                    "&:hover": {
                      color: colors.primary,
                    },
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={3}>
            <Typography
              sx={{
                fontSize: "17px",
                fontWeight: 700,
                color: colors.text,
                mb: 2.5,
              }}
            >
              Get Started
            </Typography>

            <Typography
              sx={{
                fontSize: "15px",
                color: colors.secondary,
                lineHeight: 1.8,
                mb: 2,
              }}
            >
              Ready to make your projects more productive?
            </Typography>

            <Link
              href="#pricing"
              underline="none"
              sx={{
                color: colors.primary,
                fontSize: "15px",
                fontWeight: 700,
                "&:hover": {
                  color: colors.dark,
                },
              }}
            >
              Explore Plans →
            </Link>
          </Grid>
        </Grid>

        <Divider
          sx={{
            my: 5,
            borderColor: "#E0C2FF",
          }}
        />

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography
            sx={{
              fontSize: "14px",
              color: colors.secondary,
            }}
          >
            © {new Date().getFullYear()} Other Technologies. All rights reserved.
          </Typography>

          <Typography
            sx={{
              fontSize: "14px",
              color: colors.secondary,
            }}
          >
            Built for better teamwork.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;