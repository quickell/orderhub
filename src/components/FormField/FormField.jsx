import React from 'react';
import { useIntl } from 'react-intl';
import useTheme from 'misc/hooks/useTheme';
import Typography from '../Typography';
import TextField from '../TextField';
import Select from '../Select';
import MenuItem from '../MenuItem';

const FormField = ({
  isEditMode,
  labelId,
  value,
  onChange,
  validationError,
  inputType = 'text',
  required = false,
  multiline = false,
  step,
  selectOptions = null,
  formatValue = null,
  className,
}) => {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();

  if (isEditMode) {
    if (selectOptions) {
      return (
        <div className={className}>
          <div
            style={{
              fontWeight: 500,
              fontSize: '14px',
              color: theme.input.color.primary.placeholder || '#888888',
              marginBottom: '8px',
              fontFamily: theme.typography.variants.default.fontFamily || 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            {required ? `*${formatMessage({ id: labelId })}` : formatMessage({ id: labelId })}
          </div>
          <Select
            fullWidth
            isError={!!validationError}
            onChange={onChange}
            value={value}
          >
            {selectOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                <Typography>{formatMessage({ id: option.label })}</Typography>
              </MenuItem>
            ))}
          </Select>
          {validationError && (
            <Typography color="error" style={{ fontSize: '12px', marginTop: '4px' }}>
              {validationError}
            </Typography>
          )}
        </div>
      );
    }

    return (
      <TextField
        helperText={validationError}
        inputType={inputType}
        isError={!!validationError}
        label={formatMessage({ id: labelId })}
        multiline={multiline}
        onChange={onChange}
        required={required}
        step={step}
        value={value}
      />
    );
  }

  const displayValue = formatValue ? formatValue(value) : (value || '-');
  return (
    <div className={className}>
      <div
        style={{
          fontWeight: 500,
          fontSize: '14px',
          color: theme.input.color.primary.placeholder || '#888888',
          marginBottom: '8px',
          fontFamily: theme.typography.variants.default.fontFamily || 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {formatMessage({ id: labelId })}
      </div>
      <Typography color="secondary" style={{ padding: '4px 0' }}>{displayValue}</Typography>
    </div>
  );
};

export default FormField;

