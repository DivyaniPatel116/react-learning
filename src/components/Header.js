import { useState } from "react";
import { AppBar, Toolbar, Button, Stack, Container, Box, Drawer, IconButton, List, ListItem, ListItemButton, ListItemText } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const Header = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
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
            height: "64px",
            minHeight: "64px",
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
              width: { xs: "40px", md: "48px" },
              height: { xs: "40px", md: "48px" },
              borderRadius: "14px",
              background: "linear-gradient(135deg, #8025da 0%, #47008F 100%)",
              color: "#ffffff",
              textDecoration: "none",
              fontSize: { xs: "16px", md: "18px" },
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

          <IconButton
            aria-label="Open navigation menu"
            aria-controls="mobile-navigation"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { xs: "flex", md: "none" }, color: "#8025da" }}
          >
            <MenuIcon
              sx={{
                fontSize: 31,
              }} />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{ display: { xs: "block", md: "none" } }}
      >
        <Box
          id="mobile-navigation"
          component="nav"
          aria-label="Mobile navigation"
          sx={{ width: 280, height: "100%", bgcolor: "#ffffff", px: 2, pb: 5, pt: 16, display: "flex", flexDirection: "column", position: "relative" }}
          role="presentation"
        >
          <IconButton
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
            sx={{ color: "#8025da", position: "absolute", right: 17, top: 17, width: 30, height: 30 }}
          >
            <CloseIcon
              sx={{
                fontSize: 30,
              }} />
          </IconButton>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.label} disablePadding>
                <ListItemButton
                  component="a"
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                >
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Stack spacing={1.5} sx={{ px: 2, mt: "auto" }}>
            <Button
              variant="text"
              fullWidth
              onClick={() => setDrawerOpen(false)}
            >
              Login
            </Button>

            <Button
              variant="contained"
              fullWidth
              onClick={() => setDrawerOpen(false)}
            >
              Get Started
            </Button>
          </Stack>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Header;