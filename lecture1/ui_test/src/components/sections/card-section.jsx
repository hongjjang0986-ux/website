import { Box, Card, CardContent, CardActions, Button, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import InfoIcon from '@mui/icons-material/Info';

/**
 * Card 섹션 컴포넌트
 *
 * MUI Card 컴포넌트를 사용한 카드 레이아웃을 보여줍니다.
 * - CardContent와 CardActions 구조
 * - 3개 예시 카드
 * - 호버 효과 및 그림자
 *
 * Example usage:
 * <CardSection />
 */
function CardSection() {
  const handleCardAction = (cardTitle, action) => {
    alert(`${cardTitle} - ${action} 버튼이 클릭되었습니다!`);
  };

  const cards = [
    {
      id: 1,
      title: '카드 1',
      subtitle: '첫 번째 예시',
      description: '이것은 첫 번째 카드입니다. MUI Card 컴포넌트의 기본 구조를 보여줍니다.',
      gradient: 'linear-gradient(135deg, #B4A7FF 0%, #9B8EFF 100%)',
      icon: '🌟',
    },
    {
      id: 2,
      title: '카드 2',
      subtitle: '두 번째 예시',
      description: '이것은 두 번째 카드입니다. CardContent와 CardActions의 조합을 확인하세요.',
      gradient: 'linear-gradient(135deg, #FFB4D5 0%, #FF9EC4 100%)',
      icon: '💎',
    },
    {
      id: 3,
      title: '카드 3',
      subtitle: '세 번째 예시',
      description: '이것은 세 번째 카드입니다. 호버 효과와 다양한 액션 버튼을 제공합니다.',
      gradient: 'linear-gradient(135deg, #B4E7FF 0%, #9ED7FF 100%)',
      icon: '🎨',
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
        Card 컴포넌트
      </Typography>

      {/* 카드 그리드 */}
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={3}>
          {cards.map((card) => (
            <Grid size={{ xs: 12, md: 4 }} key={card.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 3,
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                  '&:hover': {
                    transform: 'translateY(-12px) scale(1.02)',
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.2)',
                  },
                }}
              >
                {/* 카드 헤더 (아이콘 영역) */}
                <Box
                  sx={{
                    height: 140,
                    background: card.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '4rem',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: '-50%',
                      right: '-50%',
                      width: '200%',
                      height: '200%',
                      background: 'rgba(255, 255, 255, 0.1)',
                      transform: 'rotate(45deg)',
                      transition: 'all 0.6s ease',
                    },
                    '&:hover::before': {
                      right: '100%',
                    },
                  }}
                >
                  {card.icon}
                </Box>

                {/* 카드 내용 */}
                <CardContent
                  sx={{
                    flexGrow: 1,
                    p: 3,
                  }}
                >
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      fontSize: { xs: '1.25rem', md: '1.5rem' },
                      fontWeight: 700,
                      mb: 1,
                      color: 'primary.main',
                    }}
                  >
                    {card.title}
                  </Typography>

                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontSize: { xs: '0.9rem', md: '1rem' },
                      color: 'text.secondary',
                      fontWeight: 600,
                      mb: 2,
                    }}
                  >
                    {card.subtitle}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: { xs: '0.875rem', md: '1rem' },
                      color: 'text.secondary',
                      lineHeight: 1.6,
                    }}
                  >
                    {card.description}
                  </Typography>
                </CardContent>

                {/* 카드 액션 */}
                <CardActions
                  sx={{
                    p: 2,
                    pt: 0,
                    gap: 1,
                    flexWrap: 'wrap',
                  }}
                >
                  <Button
                    size="small"
                    startIcon={<FavoriteIcon />}
                    onClick={() => handleCardAction(card.title, '좋아요')}
                    sx={{
                      fontWeight: 600,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.1)',
                        color: 'error.main',
                      },
                    }}
                  >
                    좋아요
                  </Button>
                  <Button
                    size="small"
                    startIcon={<ShareIcon />}
                    onClick={() => handleCardAction(card.title, '공유')}
                    sx={{
                      fontWeight: 600,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.1)',
                        color: 'primary.main',
                      },
                    }}
                  >
                    공유
                  </Button>
                  <Button
                    size="small"
                    startIcon={<InfoIcon />}
                    onClick={() => handleCardAction(card.title, '자세히')}
                    sx={{
                      fontWeight: 600,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.1)',
                        color: 'secondary.main',
                      },
                    }}
                  >
                    자세히
                  </Button>
                </CardActions>
              </Card>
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
          🎴 각 카드에 마우스를 올려보세요! 호버 효과와 함께 버튼 클릭 시 알림창이 표시됩니다.
        </Typography>
      </Box>
    </Paper>
  );
}

export default CardSection;
