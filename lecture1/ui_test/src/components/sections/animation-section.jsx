import { useState } from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

/**
 * Animation 섹션 컴포넌트
 *
 * CSS 트랜지션 애니메이션을 보여줍니다.
 * - 재생 버튼으로 제어
 * - 페이드인/아웃, 크기 변화, 회전 효과
 * - 버튼 클릭 시 애니메이션 실행
 *
 * Example usage:
 * <AnimationSection />
 */
function AnimationSection() {
  const [animations, setAnimations] = useState({
    fade: false,
    scale: false,
    rotate: false,
  });

  const playAnimation = (type) => {
    setAnimations({ ...animations, [type]: true });
    setTimeout(() => {
      setAnimations({ ...animations, [type]: false });
    }, 2000);
  };

  const animationTypes = [
    {
      type: 'fade',
      title: 'Fade In/Out',
      description: '투명도 변화',
      icon: '✨',
    },
    {
      type: 'scale',
      title: 'Scale',
      description: '크기 변화',
      icon: '📐',
    },
    {
      type: 'rotate',
      title: 'Rotate',
      description: '회전 효과',
      icon: '🔄',
    },
  ];

  const getAnimationStyles = (type, isActive) => {
    if (!isActive) return {};

    const animationMap = {
      fade: {
        animation: 'fadeInOut 2s ease-in-out',
        '@keyframes fadeInOut': {
          '0%': { opacity: 0 },
          '50%': { opacity: 1 },
          '100%': { opacity: 0 },
        },
      },
      scale: {
        animation: 'scaleUp 2s ease-in-out',
        '@keyframes scaleUp': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.5)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      rotate: {
        animation: 'rotate360 2s ease-in-out',
        '@keyframes rotate360': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    };

    return animationMap[type];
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
        Animation 컴포넌트
      </Typography>

      {/* 애니메이션 그리드 */}
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={3}>
          {animationTypes.map(({ type, title, description, icon }) => (
            <Grid size={{ xs: 12, md: 4 }} key={type}>
              <Box
                sx={{
                  p: 3,
                  background: 'linear-gradient(135deg, #F8F6FF 0%, #FFF5FA 100%)',
                  borderRadius: 2,
                  border: '2px solid',
                  borderColor: 'rgba(180, 167, 255, 0.25)',
                  textAlign: 'center',
                  minHeight: 280,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                {/* 제목 */}
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: { xs: '1.1rem', md: '1.25rem' },
                    fontWeight: 600,
                    mb: 1,
                    color: 'primary.main',
                  }}
                >
                  {title}
                </Typography>

                {/* 설명 */}
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: { xs: '0.875rem', md: '1rem' },
                    color: 'text.secondary',
                    mb: 3,
                  }}
                >
                  {description}
                </Typography>

                {/* 애니메이션 박스 */}
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    mx: 'auto',
                    mb: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '3rem',
                    background: 'linear-gradient(135deg, #B4A7FF 0%, #FFB4D5 100%)',
                    borderRadius: 2,
                    boxShadow: '0 4px 15px rgba(180, 167, 255, 0.3)',
                    ...getAnimationStyles(type, animations[type]),
                  }}
                >
                  {icon}
                </Box>

                {/* 재생 버튼 */}
                <Button
                  variant="contained"
                  startIcon={<PlayArrowIcon />}
                  onClick={() => playAnimation(type)}
                  disabled={animations[type]}
                  sx={{
                    py: 1.5,
                    fontSize: { xs: '0.9rem', md: '1rem' },
                    fontWeight: 600,
                    borderRadius: 2,
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
                    },
                    '&:disabled': {
                      background: 'rgba(0, 0, 0, 0.12)',
                    },
                  }}
                >
                  재생
                </Button>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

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
          🎬 재생 버튼을 클릭하여 다양한 CSS 애니메이션 효과를 확인해보세요! 각 애니메이션은 2초 동안 실행됩니다.
        </Typography>
      </Box>
    </Paper>
  );
}

export default AnimationSection;
