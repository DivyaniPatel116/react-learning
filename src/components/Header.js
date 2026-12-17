import { AppBar, Toolbar, Button, Stack, Container, Box } from "@mui/material";

const Header = () => {
  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#DFE2FF",
        color: "#8025da",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            minHeight: "76px",
            justifyContent: "space-between",
          }}
        >
          <Box
            component="a"
            href="#home"
            aria-label="Other Technologies home"
            sx={{
              display: "inline-flex !important",
              alignItems: "center",
              justifyContent: "center",
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #8025da 0%, #47008F 100%)",
              color: "#ffffff",
              textDecoration: "none",
              fontSize: "18px",
              fontWeight: 900,
              letterSpacing: "-0.5px",
              boxShadow: "0 8px 20px rgba(128, 37, 218, 0.24)",
              transition: "transform 0.2s ease",
              "&:hover": {
                transform: "translateY(-2px)",
              },
            }}
          >
            OT
          </Box>

          <Stack
            direction="row"
            spacing={4}
            sx={{
              display: { xs: "none", md: "flex" },
            }}
          >
            {navLinks.map((link) => (
              <Button
                key={link.label}
                href={link.href}
              >
                {link.label}
              </Button>
            ))}
          </Stack>

          <Stack
            direction="row"
            spacing={2}
            sx={{
              display: { xs: "none", md: "flex" },
            }}
          >
            <Button variant="text">Login</Button>
            <Button variant="contained" >Get Started</Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;