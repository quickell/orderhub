import React from 'react';
import SelectMui from '@mui/material/Select';
import useTheme from 'misc/hooks/useTheme';

const variants = {
  standard: 'standard',
  outlined: 'outlined',
};

const sizes = {
  medium: 'medium',
  small: 'small',
};

const Select = ({
  disabled = false,
  disableUnderline = false,
  children,
  fullHeight = true,
  fullWidth = false,
  multiple = false,
  onChange,
  renderValue,
  size = sizes.medium,
  value,
  variant = variants.outlined,
  isError = false,
}) => {
  const { theme } = useTheme();

  return (
    <SelectMui
      disabled={disabled}
      disableUnderline={disableUnderline}
      fullWidth={fullWidth}
      MenuProps={{
        PaperProps: {
          sx: { maxHeight: fullHeight ? '100%' : '300px' },
        },
      }}
      multiple={multiple}
      onChange={onChange}
      renderValue={renderValue}
      sx={{
        '& .MuiInputBase-root:before': {
          display: 'none !important',
        },
        '& .MuiInputBase-root:after': {
          display: 'none !important',
        },
        '&.MuiOutlinedInput-root': {
          borderRadius: '8px !important',
          background: disabled ? (theme.colors.background.primary === '#1a1a1a' ? 'rgba(255, 255, 255, 0.03) !important' : 'rgba(0, 0, 0, 0.03) !important') : 'transparent',
          border: `1px solid ${isError
            ? theme.colors.text.error
            : (theme.input.color.primary.border || '#e0e0e0')} !important`,
          color: theme.input.color.primary.text.primary,
          opacity: disabled && '0.6',
          padding: '0 !important',
          transition: 'all 0.2s ease-out',
          '& .MuiOutlinedInput-notchedOutline': {
            border: 'none !important',
            display: 'none !important',
          },
          '&:hover': !disabled
            ? {
              borderColor: `${isError
                ? theme.colors.text.error
                : theme.input.color.primary.border} !important`,
              boxShadow: `0 0 0 3px ${isError
                ? 'rgba(211, 0, 12, 0.1)'
                : 'rgba(37, 99, 235, 0.1)'}`,
              '& .MuiOutlinedInput-notchedOutline': {
                border: 'none !important',
                display: 'none !important',
              },
            }
            : {},
          '&.Mui-focused': {
            borderColor: `${isError
              ? theme.colors.text.error
              : theme.input.color.primary.border} !important`,
            boxShadow: `0 0 0 3px ${isError
              ? 'rgba(211, 0, 12, 0.1)'
              : 'rgba(45, 184, 74, 0.1)'}`,
            '& .MuiOutlinedInput-notchedOutline': {
              border: 'none !important',
              display: 'none !important',
            },
          },
        },
        '& .MuiInputBase-root': {
          background: disabled ? (theme.colors.background.primary === '#1a1a1a' ? 'rgba(255, 255, 255, 0.03) !important' : 'rgba(0, 0, 0, 0.03) !important') : 'transparent',
          border: `1px solid ${isError
            ? theme.colors.text.error
            : (theme.input.color.primary.border || '#e0e0e0')} !important`,
          borderRadius: '8px !important',
          color: theme.input.color.primary.text.primary,
          opacity: disabled && '0.6',
          padding: '0 !important',
          transition: 'all 0.2s ease-out',
          '&:hover': !disabled
            ? {
              borderColor: `${isError
                ? theme.colors.text.error
                : theme.input.color.primary.border} !important`,
              boxShadow: `0 0 0 3px ${isError
                ? 'rgba(211, 0, 12, 0.1)'
                : 'rgba(37, 99, 235, 0.1)'}`,
            }
            : {},
          '&.Mui-focused': {
            borderColor: `${isError
              ? theme.colors.text.error
              : theme.input.color.primary.border} !important`,
            boxShadow: `0 0 0 3px ${isError
              ? 'rgba(211, 0, 12, 0.1)'
              : 'rgba(45, 184, 74, 0.1)'}`,
          },
        },
        '.MuiSelect-select': {
          alignItems: 'center',
          display: 'flex',
          borderRadius: '8px',
          padding: '8px 12px',
          transition: 'all 0.2s ease-out',
        },
      }}
      size={size}
      value={value}
      variant={variant}
    >
      {children}
    </SelectMui>
  );
};

export default Select;
