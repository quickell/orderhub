import * as pages from './pages';
import config from 'config';

const result = {
  [pages.defaultPage]: `${config.UI_URL_PREFIX}/${pages.defaultPage}`,
  [pages.login]: `${config.UI_URL_PREFIX}/${pages.login}`,
  [pages.secretPage]: `${config.UI_URL_PREFIX}/${pages.secretPage}`,
  [pages.ordersList]: `${config.UI_URL_PREFIX}/orders`,
  [pages.orderDetail]: `${config.UI_URL_PREFIX}/orders`,
  [pages.clientsList]: `${config.UI_URL_PREFIX}/clients`,
  [pages.clientDetail]: `${config.UI_URL_PREFIX}/clients`,
};

export default result;
