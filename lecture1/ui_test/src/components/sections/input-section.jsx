import { useState } from 'react';
import { Box, TextField, Typography, Paper } from '@mui/material';
import Grid from '@mui/material/Grid';

/**
 * Input 섹션 컴포넌트
 *
 * MUI TextField 컴포넌트의 다양한 variant를 보여줍니다.
 * - 3가지 variant: standard, outlined, filled
 * - placeholder와 label 설정
 * - 입력값 실시간 표시
 * - 다이나믹한 포커스 효과와 화려한 트랜지션 적용
 *
 * Example usage:
 * <InputSection />
 */
function InputSection() {
  const [inputValues, setInputValues] = useState({
    standard: '',
    outlined: '',
    filled: '',
  });

  const handleInputChange = (variant) => (event) => {
    setInputValues({
      ...inputValues,
      [variant]: event.target.value,
    });
  };

  const variants = [
    { type: 'standard', label: 'Standard 입력', placeholder: '표준 형식으로 입력하세요' },
    { type: 'outlined', label: 'Outlined 입력', placeholder: '외곽선 형식으로 입력하세요' },
    { type: 'filled', label: 'Filled 입력', placeholder: '채움 형식으로 입력하세요' },
  ];

  const getTextFieldStyles = (variant) => {
    const baseStyles = {
      '& .MuiInputBase-root': {
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      '& .MuiInputLabel-root': {
        fontWeight: 500,
        transition: 'all 0.3s ease',
      },
      '& .MuiInputLabel-root.Mui-focused': {
        fontWeight: 600,
      },
    };

    const variantStyles = {
      standard: {
        '& .MuiInput-underline:before': {
          borderBottomWidth: 2,
        },
        '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
          borderBottomWidth: 2,
        },
        '& .MuiInput-underline:after': {
          borderBottomWidth: 3,
        },
        '&:hover': {
          '& .MuiInput-underline:before': {
            borderBottomColor: 'primary.light',
          },
        },
      },
      outlined: {
        '& .MuiOutlinedInput-root': {
          '& fieldset': {
            borderWidth: 2,
            transition: 'all 0.3s ease',
          },
          '&:hover fieldset': {
            borderWidth: 2,
            borderColor: 'primary.light',
          },
          '&.Mui-focused fieldset': {
            borderWidth: 3,
          },
          '&:hover': {
            boxShadow: '0 4px 12px rgba(180, 167, 255, 0.15)',
          },
          '&.Mui-focused': {
            boxShadow: '0 6px 20px rgba(180, 167, 255, 0.25)',
          },
        },
      },
      filled: {
        '& .MuiFilledInput-root': {
          backgroundColor: 'rgba(180, 167, 255, 0.08)',
          transition: 'all 0.3s ease',
          '&:hover': {
            backgroundColor: 'rgba(180, 167, 255, 0.12)',
          },
          '&.Mui-focused': {
            backgroundColor: 'rgba(180, 167, 255, 0.15)',
            boxShadow: '0 4px 12px rgba(180, 167, 255, 0.2)',
          },
        },
        '& .MuiFilledInput-underline:before': {
          borderBottomWidth: 2,
        },
        '& .MuiFilledInput-underline:after': {
          borderBottomWidth: 3,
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
        Input 컴포넌트
      </Typography>

      {/* 입력 필드 그리드 */}
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={4}>
          {variants.map(({ type, label, placeholder }) => (
            <Grid size={{ xs: 12, md: 4 }} key={type}>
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
                {type}
              </Typography>

              {/* TextField */}
              <TextField
                variant={type}
                label={label}
                placeholder={placeholder}
                value={inputValues[type]}
                onChange={handleInputChange(type)}
                fullWidth
                sx={getTextFieldStyles(type)}
              />

              {/* 실시간 입력값 표시 */}
              <Box
                sx={{
                  mt: 2,
                  p: 2,
                  minHeight: 60,
                  background: 'linear-gradient(135deg, #F8F6FF 0%, #FFF5FA 100%)',
                  borderRadius: 2,
                  border: '2px solid',
                  borderColor: 'rgba(180, 167, 255, 0.25)',
                  transition: 'all 0.3s ease',
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    fontSize: { xs: '0.75rem', md: '0.85rem' },
                    color: 'text.secondary',
                    fontWeight: 500,
                    display: 'block',
                    mb: 0.5,
                  }}
                >
                  입력된 값:
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: { xs: '0.9rem', md: '1rem' },
                    color: 'primary.main',
                    fontWeight: 600,
                    wordBreak: 'break-all',
                  }}
                >
                  {inputValues[type] || '(입력 대기 중)'}
                </Typography>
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
          ⌨️ 각 입력 필드에 텍스트를 입력하면 아래에 실시간으로 입력값이 표시됩니다. 포커스 시 다이나믹한 효과를 확인해보세요!
        </Typography>
      </Box>
    </Paper>
  );
}

export default InputSection;
