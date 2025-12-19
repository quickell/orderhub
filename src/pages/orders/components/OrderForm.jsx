import React from 'react';
import { useIntl } from 'react-intl';
import { createUseStyles } from 'react-jss';
import Card from 'components/Card';
import CardContent from 'components/CardContent';
import FormField from 'components/FormField';
import useTheme from 'misc/hooks/useTheme';

const getClasses = createUseStyles((theme) => ({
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
  formCard: {
    maxWidth: '900px',
    margin: '0 auto',
    width: '100%',
    boxSizing: 'border-box',
  },
}));

const statusOptions = [
  { value: 'PENDING', label: 'orders.filter.status.pending' },
  { value: 'COMPLETED', label: 'orders.filter.status.completed' },
];

const OrderForm = ({ orderData, isEditMode, isCreateMode, validationErrors, onFieldChange }) => {
  const { formatMessage } = useIntl();
  const { theme } = useTheme();
  const classes = getClasses({ theme });

  return (
    <div className={classes.formCard}>
      <Card>
        <CardContent style={{ padding: `${theme.spacing(2)}px` }}>
          <div className={classes.form}>
            {!isCreateMode && (
              <FormField
                isEditMode={false}
                labelId="orders.detail.clientId"
                value={orderData.clientId}
                className={classes.fieldRow}
              />
            )}

            <FormField
              isEditMode={isEditMode}
              labelId="orders.detail.clientName"
              value={orderData.clientName}
              onChange={(e) => onFieldChange('clientName', e.target.value)}
              validationError={validationErrors.clientName}
              required={isCreateMode}
              className={classes.fieldRow}
            />

            <FormField
              isEditMode={isEditMode}
              labelId="orders.detail.orderDate"
              value={orderData.orderDate}
              onChange={(e) => onFieldChange('orderDate', e.target.value)}
              validationError={validationErrors.orderDate}
              inputType="date"
              required
              className={classes.fieldRow}
            />

            <FormField
              isEditMode={isEditMode}
              labelId="orders.detail.status"
              value={orderData.status}
              onChange={(e) => onFieldChange('status', e.target.value)}
              validationError={validationErrors.status}
              selectOptions={statusOptions}
              required
              formatValue={(val) => val ? formatMessage({ id: `orders.filter.status.${val.toLowerCase()}` }) : '-'}
              className={classes.fieldRow}
            />

            <FormField
              isEditMode={isEditMode}
              labelId="orders.detail.totalAmount"
              value={orderData.totalAmount}
              onChange={(e) => onFieldChange('totalAmount', e.target.value)}
              validationError={validationErrors.totalAmount}
              inputType="number"
              step="0.01"
              required
              className={classes.fieldRow}
            />

            <FormField
              isEditMode={isEditMode}
              labelId="orders.detail.description"
              value={orderData.description}
              onChange={(e) => onFieldChange('description', e.target.value)}
              multiline
              className={classes.fieldRow}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrderForm;

