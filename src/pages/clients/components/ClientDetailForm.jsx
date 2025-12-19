import React from 'react';
import { createUseStyles } from 'react-jss';
import useTheme from 'misc/hooks/useTheme';
import Card from 'components/Card';
import CardContent from 'components/CardContent';
import FormField from 'components/FormField';

const getClasses = createUseStyles((theme) => ({
  formCard: {
    maxWidth: '900px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(2)}px`,
  },
  fieldRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: `${theme.spacing(1)}px`,
  },
}));

const ClientDetailForm = ({
  clientData,
  isEditMode,
  validationErrors,
  onFieldChange,
}) => {
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  return (
    <div className={classes.formCard}>
      <Card>
        <CardContent style={{ padding: `${theme.spacing(2)}px` }}>
          <div className={classes.form}>
            {!isEditMode && (
              <FormField
                isEditMode={false}
                labelId="clients.detail.id"
                value={clientData.id || ''}
                className={classes.fieldRow}
              />
            )}

            <FormField
              isEditMode={isEditMode}
              labelId="clients.detail.name"
              value={clientData.name || ''}
              onChange={(e) => onFieldChange('name', e.target.value)}
              validationError={validationErrors.name}
              required
              className={classes.fieldRow}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClientDetailForm;

