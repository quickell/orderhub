import { createUseStyles } from 'react-jss';
import React from 'react';
import useTheme from 'misc/hooks/useTheme';

const getClasses = createUseStyles(theme => ({
  container: {
    alignItems: 'center',
    display: 'flex',
    gap: `${theme.spacing(2)}px`,
    justifyContent: 'space-between',
    padding: `${theme.spacing(2.5)}px ${theme.spacing(3)}px`,
    borderBottom: `1px solid ${theme.card.color.border}`,
    background: `linear-gradient(180deg, ${theme.card.color.background.paper} 0%, ${theme.colors.background.secondary} 100%)`,
    minHeight: '56px',
    boxSizing: 'border-box',
    width: '100%',
    padding: `0px ${theme.spacing(2)}px`,
  },
}));

function CardTitle({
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

export default CardTitle;
