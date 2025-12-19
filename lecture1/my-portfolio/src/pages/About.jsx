import { Box, Container, Typography, Card, CardContent } from '@mui/material';
import Grid from '@mui/material/Grid';

/**
 * About Me 페이지 컴포넌트
 *
 * 상세한 자기소개와 경력 정보를 표시
 */
function About() {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="lg">
        {/* 페이지 타이틀 */}
        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '2.5rem', md: '4rem' },
            fontWeight: 700,
            mb: 6,
            textAlign: 'center',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
          }}
        >
          About Me
        </Typography>

        {/* 소개 카드 */}
        <Card
          sx={{
            p: { xs: 3, md: 6 },
            mb: 6,
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              sx={{
                fontSize: { xs: '1.5rem', md: '2rem' },
                fontWeight: 600,
                mb: 3,
                textAlign: 'center',
              }}
            >
              안녕하세요!
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '1rem', md: '1.2rem' },
                color: 'text.secondary',
                lineHeight: 1.8,
                textAlign: 'center',
                maxWidth: '800px',
                mx: 'auto',
              }}
            >
              여기는 About Me 페이지입니다. 상세한 자기소개, 학력, 경력, 관심사 등 개인 정보가 표시될 예정입니다.
              포트폴리오의 핵심이 되는 자기소개 페이지로, 방문자들에게 자신을 더 깊이 있게 소개할 수 있는 공간입니다.
            </Typography>
          </CardContent>
        </Card>

        {/* 상세 정보 그리드 */}
        <Grid container spacing={4}>
          {/* 교육 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              sx={{
                p: 4,
                height: '100%',
              }}
            >
              <CardContent>
                <Typography
                  variant="h5"
                  sx={{
                    fontSize: { xs: '1.25rem', md: '1.5rem' },
                    fontWeight: 600,
                    mb: 3,
                  }}
                >
                  🎓 교육
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.8,
                  }}
                >
                  학력 및 교육 이력이 표시될 예정입니다. 전공, 졸업 연도, 관련 교육 과정 등이 포함됩니다.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* 경력 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              sx={{
                p: 4,
                height: '100%',
              }}
            >
              <CardContent>
                <Typography
                  variant="h5"
                  sx={{
                    fontSize: { xs: '1.25rem', md: '1.5rem' },
                    fontWeight: 600,
                    mb: 3,
                  }}
                >
                  💼 경력
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.8,
                  }}
                >
                  직무 경험 및 경력 사항이 표시될 예정입니다. 회사명, 재직 기간, 담당 업무 등이 포함됩니다.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* 관심사 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              sx={{
                p: 4,
                height: '100%',
              }}
            >
              <CardContent>
                <Typography
                  variant="h5"
                  sx={{
                    fontSize: { xs: '1.25rem', md: '1.5rem' },
                    fontWeight: 600,
                    mb: 3,
                  }}
                >
                  ❤️ 관심사
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.8,
                  }}
                >
                  개인적인 관심사와 취미가 표시될 예정입니다. 기술적 관심 분야, 업무 외 활동 등이 포함됩니다.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* 가치관 */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Card
              sx={{
                p: 4,
                height: '100%',
              }}
            >
              <CardContent>
                <Typography
                  variant="h5"
                  sx={{
                    fontSize: { xs: '1.25rem', md: '1.5rem' },
                    fontWeight: 600,
                    mb: 3,
                  }}
                >
                  🎯 가치관
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.8,
                  }}
                >
                  업무 철학 및 개인 가치관이 표시될 예정입니다. 개발자로서의 마인드셋, 협업 방식 등이 포함됩니다.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default About;
