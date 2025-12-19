import CardMUI from '@mui/material/Card';
import useTheme from 'misc/hooks/useTheme';

const variants = {
  paper: 'paper',
  edit: 'edit',
  error: 'error',
  info: 'info',
  success: 'success',
  warning: 'warning',
};

function Card({
  customBackground,
  children,
  disablePaddings = false,
  variant = variants.paper,
}) {
  const { theme } = useTheme();
  return (
    <CardMUI
      sx={{
        background: customBackground || theme.card.color.background[variant],
        borderRadius: theme.card.borderRadius || '12px',
        border: `1px solid ${theme.card.color.border || '#e8e8e8'}`,
        boxShadow: theme.card.shadow?.default || '0 2px 8px rgba(0, 0, 0, 0.08)',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: '0',
        padding: disablePaddings
          ? '0'
          : `${theme.spacing(2.5)}px`,
        transition: 'all 0.2s ease-out',
        width: '100%',
        overflow: 'hidden',
        '&:hover': {
          boxShadow: theme.card.shadow?.hover || '0 4px 16px rgba(0, 0, 0, 0.12)',
        },
      }}
    >
      {children}
    </CardMUI>
  );
}

export default Card;
