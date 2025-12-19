import { Box, Container, Typography, Button, Card, CardContent, Grid } from '@mui/material';

/**
 * Home 페이지 컴포넌트
 *
 * 5개 섹션으로 구성된 포트폴리오 메인 페이지
 */
function Home() {
  return (
    <Box sx={{ width: '100%', minHeight: '100vh' }}>
      {/* Hero 섹션 */}
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              textAlign: 'center',
              px: { xs: 2, md: 4 },
            }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', md: '4rem' },
                fontWeight: 700,
                mb: 3,
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
              }}
            >
              여기는 Hero 섹션입니다
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontSize: { xs: '1.1rem', md: '1.5rem' },
                mb: 4,
                color: 'text.secondary',
                maxWidth: '800px',
                mx: 'auto',
              }}
            >
              메인 비주얼, 이름, 간단 소개가 들어갈 예정입니다.
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                fontSize: '1.1rem',
                px: 4,
                py: 1.5,
              }}
            >
              더 알아보기
            </Button>
          </Box>
        </Container>
      </Box>

      {/* About Me 섹션 */}
      <Box
        sx={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Card
            sx={{
              p: { xs: 3, md: 6 },
              textAlign: 'center',
            }}
          >
            <CardContent>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2rem', md: '3rem' },
                  fontWeight: 700,
                  mb: 3,
                }}
              >
                About Me
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontSize: { xs: '1rem', md: '1.3rem' },
                  mb: 4,
                  color: 'text.secondary',
                  maxWidth: '700px',
                  mx: 'auto',
                  lineHeight: 1.8,
                }}
              >
                여기는 About Me 섹션입니다. 간단한 자기소개와 '더 알아보기' 버튼이 들어갈 예정입니다.
              </Typography>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  fontSize: '1rem',
                  px: 4,
                  py: 1.5,
                }}
              >
                더 알아보기
              </Button>
            </CardContent>
          </Card>
        </Container>
      </Box>

      {/* Skill Tree 섹션 */}
      <Box
        sx={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              mb: 6,
              textAlign: 'center',
            }}
          >
            Skill Tree
          </Typography>
          <Grid container spacing={3}>
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item}>
                <Card
                  sx={{
                    p: 3,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    textAlign: 'center',
                  }}
                >
                  <CardContent>
                    <Typography
                      variant="h5"
                      sx={{
                        fontSize: { xs: '1.25rem', md: '1.5rem' },
                        fontWeight: 600,
                        mb: 2,
                      }}
                    >
                      스킬 {item}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        color: 'text.secondary',
                      }}
                    >
                      여기는 Skill Tree 섹션입니다. 보유 기술과 숙련도가 표시될 예정입니다.
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Projects Preview 섹션 */}
      <Box
        sx={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              mb: 6,
              textAlign: 'center',
            }}
          >
            Projects Preview
          </Typography>
          <Grid container spacing={4}>
            {[1, 2, 3].map((item) => (
              <Grid item xs={12} md={4} key={item}>
                <Card
                  sx={{
                    p: 4,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    textAlign: 'center',
                  }}
                >
                  <CardContent>
                    <Typography
                      variant="h5"
                      sx={{
                        fontSize: { xs: '1.25rem', md: '1.5rem' },
                        fontWeight: 600,
                        mb: 2,
                      }}
                    >
                      프로젝트 {item}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        color: 'text.secondary',
                        mb: 3,
                        lineHeight: 1.6,
                      }}
                    >
                      여기는 Projects Preview 섹션입니다. 주요 프로젝트 3개가 미리보기로 표시될 예정입니다.
                    </Typography>
                    <Button
                      variant="outlined"
                      sx={{
                        mt: 'auto',
                      }}
                    >
                      자세히 보기
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: 'center', mt: 6 }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                fontSize: '1rem',
                px: 4,
                py: 1.5,
              }}
            >
              모든 프로젝트 보기
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Contact 섹션 */}
      <Box
        sx={{
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          py: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="md">
          <Card
            sx={{
              p: { xs: 4, md: 6 },
              textAlign: 'center',
            }}
          >
            <CardContent>
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2rem', md: '3rem' },
                  fontWeight: 700,
                  mb: 3,
                }}
              >
                Contact
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontSize: { xs: '1rem', md: '1.3rem' },
                  mb: 4,
                  color: 'text.secondary',
                  lineHeight: 1.8,
                }}
              >
                여기는 Contact 섹션입니다. 이메일, SNS 링크 등 연락처 정보가 표시될 예정입니다.
              </Typography>
              <Button
                variant="contained"
                size="large"
                sx={{
                  fontSize: '1rem',
                  px: 4,
                  py: 1.5,
                }}
              >
                연락하기
              </Button>
            </CardContent>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}

export default Home;
