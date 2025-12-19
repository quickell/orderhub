import { createUseStyles } from 'react-jss';
import React from 'react';
import useTheme from 'misc/hooks/useTheme';

const getClasses = createUseStyles(theme => ({
  container: {
    alignItems: 'center',
    display: 'flex',
    gap: `${theme.spacing(1.5)}px`,
    justifyContent: 'flex-end',
    padding: `${theme.spacing(2.5)}px ${theme.spacing(3)}px`,
    borderTop: `1px solid ${theme.card.color.border}`,
    background: `linear-gradient(180deg, ${theme.colors.background.secondary} 0%, ${theme.card.color.background.paper} 100%)`,
    minHeight: '64px',
    boxSizing: 'border-box',
    width: '100%',
    gap: `${theme.spacing(1)}px`,
    justifyContent: 'flex-end',
    padding: `${theme.spacing(0)}px ${theme.spacing(2)}px`,
  },
  // DUPLICATE?????
}));
function CardActions({
  children,
}) {
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  return (
    <div className={classes.container}>
      {children}
    </div>
  );
}

export default CardActions;
