import React from 'react';
import Card from '../Card';
import CardContent from '../CardContent';
import Typography from '../Typography';

const ServerErrors = ({ errors, className }) => {
  if (!errors || errors.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      <Card variant="error">
        <CardContent>
          {errors.map((error, index) => (
            <Typography key={index} color="error">
              {error.description || error.code}
            </Typography>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default ServerErrors;

