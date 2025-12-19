import { Box, Container, Typography, Card, CardContent, Button } from '@mui/material';
import Grid from '@mui/material/Grid';

/**
 * Projects 페이지 컴포넌트
 *
 * 모든 프로젝트를 표시하는 페이지
 */
function Projects() {
  const projects = [
    {
      id: 1,
      title: '프로젝트 1',
      description: '첫 번째 프로젝트에 대한 상세 설명이 들어갈 예정입니다. 사용 기술, 개발 기간, 주요 기능 등을 포함합니다.',
      tech: 'React, Node.js, MongoDB',
    },
    {
      id: 2,
      title: '프로젝트 2',
      description: '두 번째 프로젝트에 대한 상세 설명이 들어갈 예정입니다. 프로젝트의 목적과 해결한 문제를 설명합니다.',
      tech: 'Vue.js, Express, MySQL',
    },
    {
      id: 3,
      title: '프로젝트 3',
      description: '세 번째 프로젝트에 대한 상세 설명이 들어갈 예정입니다. 성과와 배운 점을 중점적으로 다룹니다.',
      tech: 'Angular, Firebase, TypeScript',
    },
    {
      id: 4,
      title: '프로젝트 4',
      description: '네 번째 프로젝트에 대한 상세 설명이 들어갈 예정입니다. 팀 협업 경험과 역할을 강조합니다.',
      tech: 'React Native, GraphQL',
    },
    {
      id: 5,
      title: '프로젝트 5',
      description: '다섯 번째 프로젝트에 대한 상세 설명이 들어갈 예정입니다. 기술적 도전과 극복 과정을 서술합니다.',
      tech: 'Next.js, Prisma, PostgreSQL',
    },
    {
      id: 6,
      title: '프로젝트 6',
      description: '여섯 번째 프로젝트에 대한 상세 설명이 들어갈 예정입니다. 프로젝트의 영향력과 사용자 피드백을 포함합니다.',
      tech: 'Python, Django, Docker',
    },
  ];

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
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
            mb: 3,
            textAlign: 'center',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
          }}
        >
          Projects
        </Typography>

        <Typography
          variant="h6"
          sx={{
            fontSize: { xs: '1rem', md: '1.3rem' },
            mb: 8,
            color: 'text.secondary',
            textAlign: 'center',
            maxWidth: '700px',
            mx: 'auto',
          }}
        >
          여기는 Projects 페이지입니다. 모든 프로젝트가 카드 형태로 표시되며, 각 프로젝트의 상세 정보를 확인할 수 있습니다.
        </Typography>

        {/* 프로젝트 그리드 */}
        <Grid container spacing={4}>
          {projects.map((project) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={project.id}>
              <Card
                sx={{
                  p: 4,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontSize: { xs: '1.25rem', md: '1.5rem' },
                      fontWeight: 600,
                      mb: 2,
                    }}
                  >
                    {project.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      mb: 3,
                      lineHeight: 1.6,
                    }}
                  >
                    {project.description}
                  </Typography>
                  <Box
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: 2,
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: '0.75rem',
                        color: 'text.secondary',
                        fontWeight: 600,
                        display: 'block',
                        mb: 0.5,
                      }}
                    >
                      사용 기술:
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '0.9rem',
                        color: 'text.primary',
                        fontWeight: 500,
                      }}
                    >
                      {project.tech}
                    </Typography>
                  </Box>
                </CardContent>

                <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{
                      fontSize: '0.9rem',
                    }}
                  >
                    상세보기
                  </Button>
                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{
                      fontSize: '0.9rem',
                    }}
                  >
                    GitHub
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Projects;
