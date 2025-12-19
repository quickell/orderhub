import { useIntl } from 'react-intl';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { createUseStyles } from 'react-jss';
import Typography from 'components/Typography';
import Button from 'components/Button';
import useTheme from 'misc/hooks/useTheme';
import pagesURLs from 'constants/pagesURLs';
import * as pages from 'constants/pages';

const getClasses = createUseStyles((theme) => ({
  container: {
    alignItems: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(3)}px`,
    justifyContent: 'center',
    padding: `${theme.spacing(4)}px`,
  },
}));

function Default() {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });
  const navigate = useNavigate();

  const handleGoToOrders = () => {
    navigate(pagesURLs[pages.ordersList]);
  };

  return (
    <div className={classes.container}>
      <Typography variant="h4">
        {formatMessage({ id: 'page.default.title' })}
      </Typography>
      <Typography>
        {formatMessage({ id: 'page.default.description' })}
      </Typography>
      <Button
        onClick={handleGoToOrders}
        variant="primary"
      >
        <Typography color="inherit">
          <strong>
            {formatMessage({ id: 'default.goToOrders' })}
          </strong>
        </Typography>
      </Button>
    </div>
  );
}

export default Default;
