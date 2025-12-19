import OrdersListPage from 'pages/orders';
import PageContainer from './components/PageContainer';

const OrdersList = (props) => (
  <PageContainer>
    <OrdersListPage {...props} />
  </PageContainer>
);

export default OrdersList;

