import { Box, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid';

/**
 * Hover 섹션 컴포넌트
 *
 * CSS 호버 효과를 보여줍니다.
 * - 색상 변경, 그림자, 크기 변화, 회전
 * - MUI Box 컴포넌트 활용
 * - 다양한 호버 패턴 데모
 *
 * Example usage:
 * <HoverSection />
 */
function HoverSection() {
  const hoverEffects = [
    {
      id: 1,
      title: '색상 변경',
      description: '호버 시 배경색과 텍스트 색상이 변경됩니다',
      icon: '🎨',
      baseColor: '#B4A7FF',
      hoverSx: {
        background: 'linear-gradient(135deg, #FFB4D5 0%, #FF9EC4 100%)',
        color: 'white',
      },
    },
    {
      id: 2,
      title: '그림자 효과',
      description: '호버 시 그림자가 확장됩니다',
      icon: '💫',
      baseColor: '#FFB4D5',
      hoverSx: {
        boxShadow: '0 20px 60px rgba(255, 180, 213, 0.6)',
        transform: 'translateY(-8px)',
      },
    },
    {
      id: 3,
      title: '크기 변화',
      description: '호버 시 크기가 확대됩니다',
      icon: '📐',
      baseColor: '#B4E7FF',
      hoverSx: {
        transform: 'scale(1.15)',
      },
    },
    {
      id: 4,
      title: '회전 효과',
      description: '호버 시 회전 애니메이션이 적용됩니다',
      icon: '🔄',
      baseColor: '#FFD7B4',
      hoverSx: {
        transform: 'rotate(5deg) scale(1.05)',
      },
    },
  ];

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
        Hover 효과 컴포넌트
      </Typography>

      {/* 호버 효과 그리드 */}
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={3}>
          {hoverEffects.map((effect) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={effect.id}>
              <Box
                sx={{
                  p: 3,
                  minHeight: 280,
                  background: `linear-gradient(135deg, ${effect.baseColor} 0%, ${effect.baseColor}CC 100%)`,
                  borderRadius: 3,
                  border: '2px solid rgba(255, 255, 255, 0.5)',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(45deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%)',
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                  },
                  '&:hover::before': {
                    opacity: 1,
                  },
                  '&:hover': effect.hoverSx,
                }}
              >
                {/* 아이콘 */}
                <Box
                  sx={{
                    fontSize: '4rem',
                    mb: 2,
                    transition: 'transform 0.3s ease',
                  }}
                >
                  {effect.icon}
                </Box>

                {/* 제목 */}
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: { xs: '1.1rem', md: '1.25rem' },
                    fontWeight: 700,
                    mb: 1,
                    color: 'white',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  }}
                >
                  {effect.title}
                </Typography>

                {/* 설명 */}
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: { xs: '0.875rem', md: '0.95rem' },
                    color: 'rgba(255, 255, 255, 0.95)',
                    lineHeight: 1.5,
                    fontWeight: 500,
                  }}
                >
                  {effect.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* 추가 호버 효과 예시 */}
      <Box sx={{ mt: 4 }}>
        <Typography
          variant="h6"
          sx={{
            fontSize: { xs: '1.1rem', md: '1.25rem' },
            fontWeight: 600,
            mb: 2,
            color: 'primary.main',
          }}
        >
          복합 호버 효과
        </Typography>

        <Grid container spacing={3}>
          {/* 복합 효과 1: 색상 + 그림자 + 크기 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                p: 4,
                background: 'linear-gradient(135deg, #B4FFD7 0%, #9EFFC4 100%)',
                borderRadius: 3,
                border: '2px solid rgba(255, 255, 255, 0.5)',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #FFD7B4 0%, #FFC49E 100%)',
                  transform: 'scale(1.05) translateY(-8px)',
                  boxShadow: '0 20px 60px rgba(255, 215, 180, 0.5)',
                },
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  fontWeight: 700,
                  mb: 1,
                  color: 'white',
                }}
              >
                🌈 색상 + 그림자 + 크기
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontSize: { xs: '0.875rem', md: '1rem' },
                  color: 'rgba(255, 255, 255, 0.95)',
                }}
              >
                여러 효과를 동시에 적용
              </Typography>
            </Box>
          </Grid>

          {/* 복합 효과 2: 회전 + 크기 + 그림자 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                p: 4,
                background: 'linear-gradient(135deg, #FFE6B4 0%, #FFD79E 100%)',
                borderRadius: 3,
                border: '2px solid rgba(255, 255, 255, 0.5)',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  transform: 'rotate(-3deg) scale(1.08)',
                  boxShadow: '0 25px 70px rgba(255, 230, 180, 0.6)',
                  background: 'linear-gradient(135deg, #E6B4FF 0%, #D79EFF 100%)',
                },
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                  fontWeight: 700,
                  mb: 1,
                  color: 'white',
                }}
              >
                ✨ 회전 + 크기 + 그림자
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontSize: { xs: '0.875rem', md: '1rem' },
                  color: 'rgba(255, 255, 255, 0.95)',
                }}
              >
                역동적인 변환 효과
              </Typography>
            </Box>
          </Grid>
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
          🖱️ 각 박스에 마우스를 올려보세요! 다양한 CSS 호버 효과를 확인할 수 있습니다.
        </Typography>
      </Box>
    </Paper>
  );
}

export default HoverSection;
