import { Box, Container, Typography } from '@mui/material';
import ButtonSection from './components/sections/button-section';
import InputSection from './components/sections/input-section';
import AnimationSection from './components/sections/animation-section';
import DragDropSection from './components/sections/drag-drop-section';
import CardSection from './components/sections/card-section';
import SidebarSection from './components/sections/sidebar-section';
import HoverSection from './components/sections/hover-section';
import FlexNavigationSection from './components/sections/flex-navigation-section';

/**
 * UI Test 메인 애플리케이션
 *
 * 16개 UI 요소를 섹션별로 순차적으로 추가하는 구조
 * 각 섹션은 components/sections/ 디렉토리에서 관리
 */
function App() {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        py: { xs: 2, md: 4 },
        background: 'linear-gradient(135deg, #F5F3FF 0%, #FFF0F8 50%, #F0F8FF 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 15s ease infinite',
        '@keyframes gradientShift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      }}
    >
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* 헤더 */}
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              mb: 2,
              background: 'linear-gradient(135deg, #B4A7FF 0%, #FFB4D5 50%, #B4A7FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              backgroundSize: '200% auto',
              animation: 'textShine 3s ease-in-out infinite',
              '@keyframes textShine': {
                '0%, 100%': { backgroundPosition: '0% center' },
                '50%': { backgroundPosition: '100% center' },
              },
            }}
          >
            UI 테스트 프로젝트
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              fontSize: { xs: '1rem', md: '1.2rem' },
              color: 'primary.dark',
              fontWeight: 500,
            }}
          >
            16개 UI 요소를 순차적으로 추가합니다
          </Typography>
        </Box>

        {/* 섹션 영역 - 여기에 UI 섹션들이 순차적으로 추가됩니다 */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Section 1: Button */}
          <ButtonSection />

          {/* Section 2: Input */}
          <InputSection />

          {/* Section 3: Animation */}
          <AnimationSection />

          {/* Section 4: Drag & Drop */}
          <DragDropSection />

          {/* Section 5: Card */}
          <CardSection />

          {/* Section 6: Sidebar */}
          <SidebarSection />

          {/* Section 7: Hover */}
          <HoverSection />

          {/* Section 8: Flex Navigation */}
          <FlexNavigationSection />

          {/* ... 더 많은 섹션을 추가할 수 있습니다 */}
        </Box>
      </Container>
    </Box>
  );
}

export default App;
