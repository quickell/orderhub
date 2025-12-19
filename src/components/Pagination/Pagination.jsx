import React from 'react';
import { createUseStyles } from 'react-jss';
import PaginationMUI from '@mui/material/Pagination';
import useTheme from 'misc/hooks/useTheme';

const getClasses = createUseStyles((theme) => ({
  container: {
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'center',
    padding: `${theme.spacing(2)}px 0`,
  },
}));

const Pagination = ({
  page = 1,
  total = 0,
  size = 10,
  onChange,
}) => {
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  const totalPages = Math.ceil(total / size);

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className={classes.container}>
      <PaginationMUI
        count={totalPages}
        onChange={(event, value) => {
          if (onChange) {
            onChange(value);
          }
        }}
        page={page}
        shape="rounded"
      />
    </div>
  );
};

export default Pagination;

