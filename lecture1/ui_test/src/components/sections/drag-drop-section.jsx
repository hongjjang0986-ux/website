import { useState } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid';

/**
 * Drag & Drop 섹션 컴포넌트
 *
 * HTML5 드래그 API를 사용한 드래그 앤 드롭 기능을 보여줍니다.
 * - 드래그 가능한 아이템 3개
 * - 드롭 영역 1개
 * - 드래그 시 시각적 피드백
 *
 * Example usage:
 * <DragDropSection />
 */
function DragDropSection() {
  const [droppedItems, setDroppedItems] = useState([]);
  const [dragOver, setDragOver] = useState(false);

  const items = [
    { id: 1, name: '아이템 1', color: '#B4A7FF', icon: '📦' },
    { id: 2, name: '아이템 2', color: '#FFB4D5', icon: '🎁' },
    { id: 3, name: '아이템 3', color: '#B4E7FF', icon: '📮' },
  ];

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData('item', JSON.stringify(item));
    e.currentTarget.style.opacity = '0.5';
  };

  const handleDragEnd = (e) => {
    e.currentTarget.style.opacity = '1';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);

    const itemData = e.dataTransfer.getData('item');
    if (itemData) {
      const item = JSON.parse(itemData);
      if (!droppedItems.find(i => i.id === item.id)) {
        setDroppedItems([...droppedItems, item]);
      }
    }
  };

  const handleRemoveItem = (id) => {
    setDroppedItems(droppedItems.filter(item => item.id !== id));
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
        Drag & Drop 컴포넌트
      </Typography>

      <Grid container spacing={3}>
        {/* 드래그 가능한 아이템 영역 */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: '1.1rem', md: '1.25rem' },
              fontWeight: 600,
              mb: 2,
              color: 'primary.main',
            }}
          >
            드래그 가능한 아이템
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {items.map((item) => {
              const isDropped = droppedItems.find(i => i.id === item.id);
              return (
                <Box
                  key={item.id}
                  draggable={!isDropped}
                  onDragStart={(e) => handleDragStart(e, item)}
                  onDragEnd={handleDragEnd}
                  sx={{
                    p: 2.5,
                    background: isDropped
                      ? 'linear-gradient(135deg, #E0E0E0 0%, #F5F5F5 100%)'
                      : `linear-gradient(135deg, ${item.color} 0%, ${item.color}CC 100%)`,
                    borderRadius: 2,
                    border: '2px solid',
                    borderColor: isDropped ? 'rgba(0, 0, 0, 0.12)' : 'rgba(255, 255, 255, 0.5)',
                    cursor: isDropped ? 'not-allowed' : 'move',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    opacity: isDropped ? 0.5 : 1,
                    '&:hover': !isDropped && {
                      transform: 'translateY(-4px) scale(1.02)',
                      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  <Box sx={{ fontSize: '2rem' }}>{item.icon}</Box>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      fontWeight: 600,
                      color: isDropped ? 'text.disabled' : 'white',
                    }}
                  >
                    {item.name}
                  </Typography>
                  {isDropped && (
                    <Typography
                      variant="caption"
                      sx={{
                        ml: 'auto',
                        color: 'text.secondary',
                        fontWeight: 500,
                      }}
                    >
                      (드롭됨)
                    </Typography>
                  )}
                </Box>
              );
            })}
          </Box>
        </Grid>

        {/* 드롭 영역 */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: '1.1rem', md: '1.25rem' },
              fontWeight: 600,
              mb: 2,
              color: 'primary.main',
            }}
          >
            드롭 영역
          </Typography>

          <Box
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            sx={{
              minHeight: 300,
              p: 3,
              background: dragOver
                ? 'linear-gradient(135deg, #B4A7FF 0%, #FFB4D5 100%)'
                : 'linear-gradient(135deg, #F8F6FF 0%, #FFF5FA 100%)',
              borderRadius: 2,
              border: '3px dashed',
              borderColor: dragOver ? 'primary.main' : 'rgba(180, 167, 255, 0.5)',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              position: 'relative',
            }}
          >
            {droppedItems.length === 0 ? (
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                  width: '80%',
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: '1rem', md: '1.1rem' },
                    color: dragOver ? 'white' : 'text.secondary',
                    fontWeight: 500,
                  }}
                >
                  {dragOver ? '여기에 놓으세요!' : '아이템을 여기로 드래그하세요'}
                </Typography>
              </Box>
            ) : (
              droppedItems.map((item) => (
                <Box
                  key={item.id}
                  onClick={() => handleRemoveItem(item.id)}
                  sx={{
                    p: 2.5,
                    background: `linear-gradient(135deg, ${item.color} 0%, ${item.color}CC 100%)`,
                    borderRadius: 2,
                    border: '2px solid rgba(255, 255, 255, 0.5)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    '&:hover': {
                      transform: 'translateX(10px)',
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  <Box sx={{ fontSize: '2rem' }}>{item.icon}</Box>
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      fontWeight: 600,
                      color: 'white',
                    }}
                  >
                    {item.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      ml: 'auto',
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontWeight: 500,
                    }}
                  >
                    (클릭하여 제거)
                  </Typography>
                </Box>
              ))
            )}
          </Box>
        </Grid>
      </Grid>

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
          🎯 왼쪽 아이템을 드래그하여 오른쪽 드롭 영역에 놓아보세요! 드롭된 아이템을 클릭하면 다시 드래그할 수 있습니다.
        </Typography>
      </Box>
    </Paper>
  );
}

export default DragDropSection;
