import { AppBar, Toolbar, Typography, Button, Box, Container, IconButton, Drawer, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useMediaQuery, useTheme } from '@mui/material';

/**
 * Navigation 컴포넌트
 *
 * 포트폴리오 네비게이션 바
 * - Home, About Me, Projects 3개 탭
 * - 반응형 디자인 (모바일에서 햄버거 메뉴)
 * - 글래스모피즘 스타일
 */
function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const menuItems = [
    { title: 'Home', path: '/' },
    { title: 'About Me', path: '/about' },
    { title: 'Projects', path: '/projects' },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            sx={{
              justifyContent: 'space-between',
              py: 1,
            }}
          >
            {/* 로고 */}
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '1.25rem', md: '1.5rem' },
                color: 'text.primary',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: 'error.main',
                  transform: 'scale(1.05)',
                },
              }}
            >
              Portfolio
            </Typography>

            {/* 데스크톱 메뉴 */}
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 2 }}>
                {menuItems.map((item) => (
                  <Button
                    key={item.path}
                    component={Link}
                    to={item.path}
                    sx={{
                      color: isActive(item.path) ? 'error.main' : 'text.primary',
                      fontWeight: isActive(item.path) ? 700 : 500,
                      fontSize: '1rem',
                      px: 3,
                      py: 1,
                      borderRadius: 10,
                      transition: 'all 0.3s ease',
                      background: isActive(item.path)
                        ? 'rgba(255, 155, 155, 0.2)'
                        : 'transparent',
                      '&:hover': {
                        background: 'rgba(255, 255, 255, 0.15)',
                        transform: 'translateY(-2px)',
                      },
                    }}
                  >
                    {item.title}
                  </Button>
                ))}
              </Box>
            )}

            {/* 모바일 햄버거 버튼 */}
            {isMobile && (
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="end"
                onClick={handleDrawerToggle}
                sx={{
                  color: 'text.primary',
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* 모바일 드로어 */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: 250,
            background: 'rgba(200, 213, 245, 0.95)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            p: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
            }}
          >
            Menu
          </Typography>
          <IconButton
            onClick={handleDrawerToggle}
            sx={{
              color: 'text.primary',
            }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <List>
          {menuItems.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                onClick={handleDrawerToggle}
                sx={{
                  py: 2,
                  px: 3,
                  background: isActive(item.path)
                    ? 'rgba(255, 155, 155, 0.2)'
                    : 'transparent',
                  borderLeft: '3px solid',
                  borderLeftColor: isActive(item.path) ? 'error.main' : 'transparent',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderLeftColor: 'error.main',
                  },
                }}
              >
                <ListItemText
                  primary={item.title}
                  primaryTypographyProps={{
                    fontWeight: isActive(item.path) ? 700 : 500,
                    color: isActive(item.path) ? 'error.main' : 'text.primary',
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}

export default Navigation;
