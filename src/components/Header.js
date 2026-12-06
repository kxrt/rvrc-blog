import React from "react";
import {
  AppBar,
  Container,
  Toolbar,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Button,
  Stack,
  ListItemText,
} from "@mui/material";
import { ExpandMore } from "@mui/icons-material";
import { Link, Outlet } from "react-router-dom";

import menuIcon from "../assets/bars-solid.svg";
import defaultLogo from "../assets/logo-2027.png";
import { COLOURS } from "../constants/Colours";
import AccordionMenuItem from "./header/AccordionMenuItem";

const Header = ({ headerLinks = [], logo = defaultLogo, logoLink = "/" }) => {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElDesktopSubNav, setAnchorElDesktopSubNav] = React.useState(null);
  const [desktopSubLinks, setDesktopSubLinks] = React.useState([]);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleOpenDesktopSubMenu = (event, sublinks) => {
    setAnchorElDesktopSubNav(event.currentTarget);
    setDesktopSubLinks(sublinks);
  };

  const handleCloseDesktopSubMenu = () => {
    setAnchorElDesktopSubNav(null);
    setDesktopSubLinks([]);
  };

  return (
    <>
      <AppBar position="static" elevation={0} sx={{ bgcolor: COLOURS.brandPurple }}>
        <Container maxwidth="xl">
          <Toolbar 
            disableGutters
            sx={{ py: { xs: 0.5, md: 1 } }}
          >
            <Stack
              direction="row"
              spacing={0}
              sx={{
                width: "100%",
                display: { md: "none" },
                justifyContent: "space-between",
              }}
            >
              <a href={logoLink}>
                <img
                  src={logo}
                  alt="logo"
                  style={{
                    height: "clamp(64px, 18vw, 88px)",
                    maxWidth: "min(72vw, 360px)",
                    objectFit: "contain",
                    padding: "0px",
                  }}
                />
              </a>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <img src={menuIcon} alt="menu" />
              </IconButton>
            </Stack>

            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "center",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "center",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: "block", md: "none" },
                "& .MuiPaper-root": {
                  bgcolor: COLOURS.brandPurple,
                  color: COLOURS.white,
                  minWidth: 220,
                },
              }}
              slotProps={{
                list: {
                  sx: {
                    py: 0.5,
                  },
                },
              }}
            >
              {headerLinks.map((headerLink) =>
                headerLink.sublinks ? (
                  <AccordionMenuItem
                    key={headerLink.key}
                    label={headerLink.label}
                    sublinks={headerLink.sublinks}
                  />
                ) : (
                  <MenuItem
                    key={headerLink.key}
                    onClick={handleCloseNavMenu}
                    component={Link}
                    to={headerLink.link}
                    sx={{
                      justifyContent: "center",
                      textAlign: "center",
                      color: COLOURS.white,
                    }}
                  >
                    <Typography textAlign="center">{headerLink.label}</Typography>
                  </MenuItem>
                )
              )}
            </Menu>

            <Stack
              direction="row"
              sx={{
                width: "100%",
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                justifyContent: "space-between",
                px: 2,
                gap: 3,
              }}
            >
              <a href={logoLink}>
                <img
                  src={logo}
                  alt="logo"
                  style={{
                    height: "100px",
                    padding: "0px",
                  }}
                />
              </a>

              <Stack
                direction="row"
                spacing={1}
                sx={{
                  flex: 1,
                  justifyContent: "space-evenly",
                  flexWrap: "wrap",
                  maxWidth: "960px",
                  mx: "auto",
                }}
              >
                {headerLinks.map((headerLink) =>
                  headerLink.sublinks ? (
                    <Button
                      key={headerLink.key}
                      onClick={(event) => handleOpenDesktopSubMenu(event, headerLink.sublinks)}
                      endIcon={<ExpandMore />}
                      sx={{
                        color: COLOURS.white,
                        fontFamily: "Jost",
                        fontSize: "13pt",
                        whiteSpace: "nowrap",
                        minWidth: "auto",
                        px: 1,
                      }}
                    >
                      {headerLink.label}
                    </Button>
                  ) : (
                    <Button
                      key={headerLink.key}
                      component={Link}
                      to={headerLink.link}
                      onClick={handleCloseNavMenu}
                      sx={{
                        color: COLOURS.white,
                        fontFamily: "Jost",
                        fontSize: "13pt",
                        whiteSpace: "nowrap",
                        minWidth: "auto",
                        px: 1,
                      }}
                    >
                      {headerLink.label}
                    </Button>
                  )
                )}
              </Stack>
              <Menu
                anchorEl={anchorElDesktopSubNav}
                open={Boolean(anchorElDesktopSubNav)}
                onClose={handleCloseDesktopSubMenu}
                sx={{
                  "& .MuiPaper-root": {
                    bgcolor: COLOURS.brandPurple,
                    color: COLOURS.white,
                    minWidth: 220,
                  },
                }}
                slotProps={{
                  list: {
                    sx: {
                      py: 0.5,
                    },
                  },
                }}
              >
                {desktopSubLinks.map((sublink) => (
                  <MenuItem
                    key={sublink.key}
                    component={Link}
                    to={sublink.link}
                    onClick={handleCloseDesktopSubMenu}
                    sx={{
                      justifyContent: "center",
                      textAlign: "center",
                      color: COLOURS.white,
                    }}
                  >
                    <ListItemText
                      primaryTypographyProps={{
                        textAlign: "center",
                        color: COLOURS.white,
                      }}
                    >
                      {sublink.label}
                    </ListItemText>
                  </MenuItem>
                ))}
              </Menu>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
      <Outlet />
    </>
  );
};

export default Header;
