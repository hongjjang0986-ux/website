import { useState } from 'react';
import { Box, Typography, Paper, IconButton, useMediaQuery, useTheme } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

/**
 * Flex Navigation 섹션 컴포넌트
 *
 * Flexbox를 사용한 네비게이션 바를 보여줍니다.
 * - 로고와 메뉴를 양 끝 정렬
 * - 반응형: 800px 이하에서 햄버거 메뉴
 * - 호버 효과 적용
 *
 * Example usage:
 * <FlexNavigationSection />
 */
function FlexNavigationSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery('(max-width:800px)');

  const menuItems = ['홈', '소개', '상품', '연락처', '설정', '회원 마당'];

  const handleMenuClick = (item) => {
    alert(`${item} 메뉴가 클릭되었습니다!`);
    if (isMobile) {
      setMobileMenuOpen(false);
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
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
        Flex Navigation 컴포넌트
      </Typography>

      {/* 네비게이션 데모 */}
      <Box
        sx={{
          mb: 3,
          borderRadius: 2,
          overflow: 'hidden',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
        }}
      >
        {/* 네비게이션 바 */}
        <Box
          sx={{
            width: '100%',
            height: '60px',
            backgroundColor: '#2d3748',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: { xs: 2, md: 4 },
            position: 'relative',
          }}
        >
          {/* 로고 박스 */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Typography
              sx={{
                color: 'white',
                fontSize: '20px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: '#90CAF9',
                  transform: 'scale(1.05)',
                },
              }}
              onClick={() => alert('로고 클릭!')}
            >
              MyWebsite
            </Typography>
          </Box>

          {/* 데스크톱 메뉴 박스 (800px 이상) */}
          {!isMobile && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
              }}
            >
              {menuItems.map((item, index) => (
                <Typography
                  key={index}
                  onClick={() => handleMenuClick(item)}
                  sx={{
                    color: '#cbd5e0',
                    fontSize: '16px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    padding: '8px 12px',
                    borderRadius: '6px',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      color: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Box>
          )}

          {/* 햄버거 버튼 (800px 이하) */}
          {isMobile && (
            <IconButton
              onClick={toggleMobileMenu}
              sx={{
                color: 'white',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </IconButton>
          )}
        </Box>

        {/* 모바일 메뉴 (800px 이하, 열렸을 때만 표시) */}
        {isMobile && (
          <Box
            sx={{
              maxHeight: mobileMenuOpen ? '400px' : '0',
              overflow: 'hidden',
              transition: 'max-height 0.4s ease-in-out',
              backgroundColor: '#1a202c',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                py: 2,
              }}
            >
              {menuItems.map((item, index) => (
                <Box
                  key={index}
                  onClick={() => handleMenuClick(item)}
                  sx={{
                    color: '#cbd5e0',
                    fontSize: '16px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    padding: '12px 24px',
                    transition: 'all 0.3s ease',
                    borderLeft: '3px solid transparent',
                    '&:hover': {
                      color: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      borderLeftColor: '#90CAF9',
                      paddingLeft: '32px',
                    },
                  }}
                >
                  {item}
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Box>

      {/* 코드 설명 */}
      <Box
        sx={{
          p: 3,
          background: 'linear-gradient(135deg, #F8F6FF 0%, #FFF5FA 100%)',
          borderRadius: 2,
          border: '2px solid',
          borderColor: 'rgba(180, 167, 255, 0.25)',
          mb: 3,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontSize: { xs: '1rem', md: '1.1rem' },
            fontWeight: 600,
            mb: 2,
            color: 'primary.main',
          }}
        >
          💡 Flexbox 구조
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              fontSize: { xs: '0.875rem', md: '1rem' },
              color: 'text.primary',
              lineHeight: 1.6,
            }}
          >
            <Typography component="span" sx={{ fontWeight: 700, color: 'secondary.main' }}>
              ▸ 네비게이션 박스:
            </Typography>{' '}
            <Typography component="span" sx={{ fontFamily: 'monospace', fontSize: '0.9em' }}>
              display: flex, justify-content: space-between
            </Typography>
          </Box>

          <Box
            sx={{
              fontSize: { xs: '0.875rem', md: '1rem' },
              color: 'text.primary',
              lineHeight: 1.6,
            }}
          >
            <Typography component="span" sx={{ fontWeight: 700, color: 'secondary.main' }}>
              ▸ 로고 박스:
            </Typography>{' '}
            <Typography component="span">왼쪽 정렬 (기본)</Typography>
          </Box>

          <Box
            sx={{
              fontSize: { xs: '0.875rem', md: '1rem' },
              color: 'text.primary',
              lineHeight: 1.6,
            }}
          >
            <Typography component="span" sx={{ fontWeight: 700, color: 'secondary.main' }}>
              ▸ 메뉴 박스:
            </Typography>{' '}
            <Typography component="span" sx={{ fontFamily: 'monospace', fontSize: '0.9em' }}>
              display: flex, gap: 15px
            </Typography>
          </Box>

          <Box
            sx={{
              fontSize: { xs: '0.875rem', md: '1rem' },
              color: 'text.primary',
              lineHeight: 1.6,
            }}
          >
            <Typography component="span" sx={{ fontWeight: 700, color: 'secondary.main' }}>
              ▸ 반응형:
            </Typography>{' '}
            <Typography component="span">800px 이하에서 햄버거 메뉴로 전환</Typography>
          </Box>
        </Box>
      </Box>

      {/* 설명 */}
      <Box
        sx={{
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
          🧭 메뉴 항목을 클릭해보세요! 화면 크기를 조절하면 햄버거 메뉴로 전환되는 것을 확인할 수 있습니다.
          (브라우저 창 크기를 800px 이하로 줄여보세요)
        </Typography>
      </Box>
    </Paper>
  );
}

export default FlexNavigationSection;
