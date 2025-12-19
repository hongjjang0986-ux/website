import { useState } from 'react';
import {
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Paper,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import InfoIcon from '@mui/icons-material/Info';
import MailIcon from '@mui/icons-material/Mail';

/**
 * Sidebar 섹션 컴포넌트
 *
 * MUI Drawer 컴포넌트를 사용한 사이드바 기능을 보여줍니다.
 * - 토글 버튼으로 열기/닫기
 * - List와 ListItem으로 메뉴 구성
 * - 사이드바 메뉴 클릭 기능
 *
 * Example usage:
 * <SidebarSection />
 */
function SidebarSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState('');

  const menuItems = [
    { text: '홈', icon: <HomeIcon />, color: '#B4A7FF' },
    { text: '프로필', icon: <PersonIcon />, color: '#FFB4D5' },
    { text: '설정', icon: <SettingsIcon />, color: '#B4E7FF' },
    { text: '정보', icon: <InfoIcon />, color: '#FFD7B4' },
    { text: '메시지', icon: <MailIcon />, color: '#B4FFD7' },
  ];

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setIsOpen(open);
  };

  const handleMenuClick = (menuText) => {
    setSelectedMenu(menuText);
    setIsOpen(false);
  };

  return (
    <Paper
      elevation={4}
      sx={{
        p: { xs: 3, md: 4 },
        borderRadius: 3,
        background: 'linear-gradient(135deg, #FFFFFF 0%, #FAFBFF 100%)',
        boxShadow: '0 8px 32px rgba(180, 167, 255, 0.12)',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 12px 48px rgba(180, 167, 255, 0.2)',
          transform: 'translateY(-4px)',
        },
      }}
    >
      {/* 섹션 제목 */}
      <Typography
        variant="h4"
        component="h2"
        sx={{
          fontSize: { xs: '1.5rem', md: '2rem' },
          fontWeight: 700,
          mb: 3,
          background: 'linear-gradient(135deg, #B4A7FF 0%, #FFB4D5 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        Sidebar 컴포넌트
      </Typography>

      {/* 컨트롤 영역 */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          alignItems: 'center',
        }}
      >
        {/* 사이드바 토글 버튼 */}
        <Button
          variant="contained"
          startIcon={<MenuIcon />}
          onClick={toggleDrawer(true)}
          sx={{
            py: 1.5,
            px: 4,
            fontSize: { xs: '1rem', md: '1.1rem' },
            fontWeight: 600,
            borderRadius: 2,
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)',
            },
          }}
        >
          사이드바 열기
        </Button>

        {/* 선택된 메뉴 표시 */}
        <Box
          sx={{
            width: '100%',
            p: 3,
            background: 'linear-gradient(135deg, #F8F6FF 0%, #FFF5FA 100%)',
            borderRadius: 2,
            border: '2px solid',
            borderColor: 'rgba(180, 167, 255, 0.25)',
            minHeight: 100,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: { xs: '0.875rem', md: '1rem' },
              color: 'text.secondary',
              fontWeight: 500,
              mb: 1,
            }}
          >
            선택된 메뉴:
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: '1.25rem', md: '1.5rem' },
              fontWeight: 700,
              color: 'primary.main',
            }}
          >
            {selectedMenu || '(선택된 메뉴 없음)'}
          </Typography>
        </Box>
      </Box>

      {/* Drawer (사이드바) */}
      <Drawer
        anchor="left"
        open={isOpen}
        onClose={toggleDrawer(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: { xs: 250, sm: 300 },
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F8F6FF 100%)',
          },
        }}
      >
        <Box
          sx={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
        >
          {/* 사이드바 헤더 */}
          <Box
            sx={{
              p: 3,
              background: 'linear-gradient(135deg, #B4A7FF 0%, #FFB4D5 100%)',
              color: 'white',
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontSize: { xs: '1.25rem', md: '1.5rem' },
                fontWeight: 700,
              }}
            >
              메뉴
            </Typography>
            <Typography
              variant="body2"
              sx={{
                fontSize: { xs: '0.875rem', md: '1rem' },
                opacity: 0.9,
                mt: 0.5,
              }}
            >
              원하는 메뉴를 선택하세요
            </Typography>
          </Box>

          <Divider />

          {/* 메뉴 리스트 */}
          <List sx={{ flexGrow: 1, py: 2 }}>
            {menuItems.map((item, index) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  onClick={() => handleMenuClick(item.text)}
                  sx={{
                    py: 2,
                    px: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: `${item.color}20`,
                      transform: 'translateX(8px)',
                      '& .MuiListItemIcon-root': {
                        color: item.color,
                        transform: 'scale(1.2)',
                      },
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 48,
                      color: 'text.secondary',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      fontWeight: 500,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider />

          {/* 사이드바 푸터 */}
          <Box
            sx={{
              p: 2,
              textAlign: 'center',
              background: 'rgba(180, 167, 255, 0.05)',
            }}
          >
            <Typography
              variant="caption"
              sx={{
                fontSize: { xs: '0.75rem', md: '0.85rem' },
                color: 'text.secondary',
              }}
            >
              MUI Drawer 컴포넌트
            </Typography>
          </Box>
        </Box>
      </Drawer>

      {/* 설명 */}
      <Box
        sx={{
          mt: 4,
          p: 2.5,
          background: 'linear-gradient(135deg, #F8F6FF 0%, #FFF5FA 100%)',
          borderRadius: 2,
          border: '2px solid',
          borderColor: 'rgba(180, 167, 255, 0.25)',
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontSize: { xs: '0.875rem', md: '1rem' },
            color: 'text.primary',
            fontWeight: 500,
            lineHeight: 1.6,
          }}
        >
          📱 버튼을 클릭하여 사이드바를 열고, 메뉴를 선택해보세요! 선택된 메뉴가 위에 표시됩니다.
        </Typography>
      </Box>
    </Paper>
  );
}

export default SidebarSection;
