import { Box, Button, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid';

/**
 * Button 섹션 컴포넌트
 *
 * MUI Button 컴포넌트의 다양한 variant와 color 조합을 보여줍니다.
 * - 3가지 variant: contained, outlined, text
 * - 4가지 color: primary, secondary, error, success
 * - 클릭 시 알림창 표시
 * - 화려한 호버 효과와 네온 글로우 트랜지션 적용
 *
 * Example usage:
 * <ButtonSection />
 */
function ButtonSection() {
  const handleClick = (variant, color) => {
    alert(`${variant} / ${color} 버튼이 클릭되었습니다!`);
  };

  const variants = ['contained', 'outlined', 'text'];
  const colors = ['primary', 'secondary', 'error', 'success'];

  const getButtonStyles = (variant, color) => {
    // 색상별 네온 글로우 색상 정의
    const glowColors = {
      primary: 'rgba(144, 202, 249, 1)',
      secondary: 'rgba(206, 147, 216, 1)',
      error: 'rgba(244, 143, 177, 1)',
      success: 'rgba(129, 199, 132, 1)',
    };

    const baseStyles = {
      py: 1.5,
      px: 3,
      fontSize: { xs: '0.9rem', md: '1rem' },
      textTransform: 'capitalize',
      fontWeight: 700,
      borderRadius: 3,
      borderWidth: 2,
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden',
      background: variant === 'contained'
        ? `linear-gradient(135deg, currentColor 0%, currentColor 100%)`
        : 'transparent',
      backgroundSize: '200% 200%',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: 0,
        height: 0,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${glowColors[color]} 0%, rgba(255, 255, 255, 0.9) 30%, rgba(255, 255, 255, 0) 70%)`,
        transform: 'translate(-50%, -50%)',
        transition: 'width 0.8s ease, height 0.8s ease, opacity 0.5s ease',
        pointerEvents: 'none',
        opacity: 0,
      },
      '&::after': {
        content: '""',
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        background: `linear-gradient(45deg, transparent 30%, ${glowColors[color]} 50%, transparent 70%)`,
        transform: 'rotate(0deg)',
        transition: 'transform 0.6s ease',
        opacity: 0,
        pointerEvents: 'none',
      },
      '&:hover::before': {
        width: '500px',
        height: '500px',
        opacity: 0.4,
      },
      '&:hover::after': {
        opacity: 0.3,
        transform: 'rotate(180deg)',
      },
    };

    const variantStyles = {
      contained: {
        boxShadow: `0 4px 20px ${glowColors[color]}40, inset 0 1px 3px rgba(255, 255, 255, 0.3)`,
        background: `radial-gradient(circle at center, currentColor 0%, currentColor 100%)`,
        '&:hover': {
          transform: 'translateY(-8px) scale(1.08) rotate(2deg)',
          boxShadow: `
            0 12px 40px ${glowColors[color]},
            0 0 30px ${glowColors[color]},
            inset 0 0 60px ${glowColors[color]},
            inset 0 0 30px rgba(255, 255, 255, 0.5)
          `,
          filter: 'brightness(1.3) saturate(1.2)',
          background: `radial-gradient(circle at center, ${glowColors[color]} 0%, currentColor 100%)`,
          animation: 'pulseGlow 1.5s ease-in-out infinite',
          '@keyframes pulseGlow': {
            '0%, 100%': {
              boxShadow: `
                0 12px 40px ${glowColors[color]},
                0 0 30px ${glowColors[color]},
                inset 0 0 60px ${glowColors[color]},
                inset 0 0 30px rgba(255, 255, 255, 0.5)
              `,
            },
            '50%': {
              boxShadow: `
                0 16px 50px ${glowColors[color]},
                0 0 60px ${glowColors[color]},
                inset 0 0 80px ${glowColors[color]},
                inset 0 0 50px rgba(255, 255, 255, 0.7)
              `,
            },
          },
        },
        '&:active': {
          transform: 'translateY(-4px) scale(1.04)',
        },
      },
      outlined: {
        borderWidth: 3,
        borderStyle: 'solid',
        background: 'transparent',
        '&:hover': {
          transform: 'translateY(-8px) scale(1.08) rotate(-2deg)',
          borderWidth: 3,
          boxShadow: `
            0 10px 35px ${glowColors[color]},
            inset 0 0 40px ${glowColors[color]},
            inset 0 0 20px rgba(255, 255, 255, 0.6)
          `,
          backgroundColor: `${glowColors[color]}20`,
          filter: 'brightness(1.4)',
          background: `radial-gradient(circle at center, ${glowColors[color]}30 0%, transparent 70%)`,
        },
        '&:active': {
          transform: 'translateY(-4px) scale(1.04)',
        },
      },
      text: {
        background: 'transparent',
        '&:hover': {
          transform: 'translateY(-6px) scale(1.1)',
          backgroundColor: `${glowColors[color]}30`,
          boxShadow: `
            0 8px 25px ${glowColors[color]}60,
            inset 0 0 30px ${glowColors[color]}40,
            inset 0 0 15px rgba(255, 255, 255, 0.4)
          `,
          borderRadius: 3,
          background: `radial-gradient(circle at center, ${glowColors[color]}40 0%, ${glowColors[color]}20 100%)`,
        },
        '&:active': {
          transform: 'scale(1.05)',
        },
      },
    };

    return { ...baseStyles, ...variantStyles[variant] };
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
        Button 컴포넌트
      </Typography>

      {/* 버튼 그리드 */}
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={3}>
          {variants.map((variant) => (
            <Grid size={{ xs: 12 }} key={variant}>
              {/* Variant 제목 */}
              <Typography
                variant="h6"
                sx={{
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  fontWeight: 600,
                  mb: 2,
                  textTransform: 'capitalize',
                  color: 'primary.main',
                }}
              >
                {variant}
              </Typography>

              {/* 색상별 버튼 */}
              <Grid container spacing={2}>
                {colors.map((color) => (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={`${variant}-${color}`}>
                    <Button
                      variant={variant}
                      color={color}
                      onClick={() => handleClick(variant, color)}
                      fullWidth
                      sx={getButtonStyles(variant, color)}
                    >
                      {color}
                    </Button>
                  </Grid>
                ))}
              </Grid>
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
          ✨ 총 12개의 버튼(3 variants × 4 colors)에 화려한 네온 글로우 효과가 적용되었습니다! 호버 시 회전, 확대, 맥동 애니메이션을 확인해보세요!
        </Typography>
      </Box>
    </Paper>
  );
}

export default ButtonSection;
