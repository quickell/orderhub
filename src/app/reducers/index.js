import { combineReducers } from 'redux';
import user from './user';
import orders from './orders';
import clients from './clients';
export default combineReducers({
  user,
  orders,
  clients,
});
