import React, { useState, useMemo } from 'react';
import InputAdornmentMui from '@mui/material/InputAdornment';
import TextFieldMui from '@mui/material/TextField';
import Typography from '../Typography';
import useTheme from 'misc/hooks/useTheme';

const colorVariants = {
  header: 'header',
  primary: 'primary',
};

const inputTypes = {
  password: 'password',
  text: 'text',
};

const REQUIRED_CHAR = '*';

const TextField = ({
  AdornmentStart,
  AdornmentEnd,
  autoFocus = false,
  colorVariant = colorVariants.primary,
  disabled = false,
  helperText,
  inputType = inputTypes.text,
  isError = false,
  label,
  multiline = false,
  onBlur,
  onChange,
  onSelect,
  required = false,
  value,
}) => {
  const { theme } = useTheme();
  const [ state, setState ] = useState({
    isFocused: false,
  });
  const isEmptyValue = !value.length;
  const labelColor = useMemo(() => {
    let color;
    if (isError && !isEmptyValue) {
      color = theme.colors.text.error;
    } else if (state.isFocused || !isEmptyValue) {
      color = theme.input.color[colorVariant].text.secondary;
    } else {
      color = theme.input.color[colorVariant].placeholder;
    }
    return color;
  }, [isError, isEmptyValue, theme, state.isFocused, colorVariant]);

  return (
    <TextFieldMui
      autoFocus={autoFocus}
      disabled={disabled}
      error={isError}
      fullWidth
      helperText={helperText}
      InputProps={{
        endAdornment: AdornmentEnd && (
          <InputAdornmentMui position="end">
            {AdornmentEnd}
          </InputAdornmentMui>
        ),
        startAdornment: AdornmentStart && (
          <InputAdornmentMui position="start">
            {AdornmentStart}
          </InputAdornmentMui>
        ),
      }}
      label={(
        <Typography color={labelColor}>
          {required ? `${REQUIRED_CHAR}${label}` : label}
        </Typography>
      )}
      multiline={multiline}
      onBlur={() => setState({
        ...state,
        isFocused: false,
      })}
      onChange={onChange}
      onFocus={() => setState({
        ...state,
        isFocused: true,
      })}
      onSelect={onSelect}
      sx={{
        '& .MuiInputLabel-root': {
          position: 'static',
          transform: 'none',
          marginBottom: `${theme.spacing(0.5)}px`,
          fontSize: '14px',
          fontWeight: 500,
        },
        '& .MuiInputLabel-root.Mui-focused': {
          transform: 'none',
          color: theme.input.color[colorVariant].text.secondary,
        },
        '& .MuiInputBase-root:before': {
          display: 'none',
        },
        '& .MuiInputBase-root:after': {
          display: 'none',
        },
        '& .MuiInputBase-root': {
          background: disabled ? (theme.colors.background.primary === '#1a1a1a' ? 'rgba(255, 255, 255, 0.03) !important' : 'rgba(0, 0, 0, 0.03) !important') : 'transparent',
          border: `1px solid ${isError
            ? theme.colors.text.error
            : (theme.input.color[colorVariant].border || '#e0e0e0')}`,
          borderRadius: '8px',
          color: theme.input.color[colorVariant].text.primary,
          opacity: disabled && '0.6',
          marginTop: '0',
          padding: '8px 12px',
          transition: 'all 0.2s ease-out',
          '&:hover': !disabled
            ? {
              borderColor: isError
                ? theme.colors.text.error
                : theme.input.color[colorVariant].border,
              boxShadow: `0 0 0 3px ${isError
                ? 'rgba(239, 68, 68, 0.1)'
                : 'rgba(59, 130, 246, 0.1)'}`,
            }
            : {},
          '&.Mui-focused': {
            borderColor: isError
              ? theme.colors.text.error
              : theme.input.color[colorVariant].border,
            boxShadow: `0 0 0 3px ${isError
              ? 'rgba(239, 68, 68, 0.15)'
              : 'rgba(59, 130, 246, 0.15)'}`,
          },
        },
        '& .MuiFormHelperText-root': {
          color: `${isError ? theme.colors.text.error : 'inherit'} !important`,
          fontSize: '12px',
          marginTop: '4px',
          marginLeft: '0',
        },
        '& .MuiFormHelperText-root.Mui-error': {
          color: `${theme.colors.text.error} !important`,
        },
        '&.Mui-error .MuiFormHelperText-root': {
          color: `${theme.colors.text.error} !important`,
        },
        ...(inputType === 'date' && {
          '& .MuiInputBase-input': {
            color: theme.input.color[colorVariant].text.primary,
            '&::-webkit-datetime-edit': {
              opacity: value ? 1 : 0,
            },
            '&::-webkit-datetime-edit-fields-wrapper': {
              opacity: value ? 1 : 0,
            },
            '&::-webkit-datetime-edit-text': {
              opacity: value ? 1 : 0,
            },
            '&::-webkit-datetime-edit-month-field': {
              opacity: value ? 1 : 0,
            },
            '&::-webkit-datetime-edit-day-field': {
              opacity: value ? 1 : 0,
            },
            '&::-webkit-datetime-edit-year-field': {
              opacity: value ? 1 : 0,
            },
            '&::-webkit-calendar-picker-indicator': {
              cursor: 'pointer',
              opacity: 1,
            },
            '&:focus::-webkit-datetime-edit': {
              opacity: 1,
            },
            '&:focus::-webkit-datetime-edit-fields-wrapper': {
              opacity: 1,
            },
            '&:focus::-webkit-datetime-edit-text': {
              opacity: 1,
            },
            '&:focus::-webkit-datetime-edit-month-field': {
              opacity: 1,
            },
            '&:focus::-webkit-datetime-edit-day-field': {
              opacity: 1,
            },
            '&:focus::-webkit-datetime-edit-year-field': {
              opacity: 1,
            },
          },
        }),
      }}
      type={inputType}
      value={value}
      variant="standard"
    />
  );
};

export default TextField;
