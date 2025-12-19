import OrderDetail from 'pages/orders/containers/OrderDetail';
import PageContainer from './components/PageContainer';

const OrderDetailPage = (props) => (
  <PageContainer>
    <OrderDetail {...props} />
  </PageContainer>
);

export default OrderDetailPage;

