import { combineReducers } from 'redux';

import { authentication } from './authentication.reducer';
import { users } from './users.reducer';
import { alert } from './alert.reducer';
//import { branch } from './branch.reducer';
import { dashboard } from './dashboard.reducer';
import { plan } from './plan.reducer';
import { exercise } from './exercise.reducer';
import { enquiry } from './enquiry.reducer';
import { payment } from './payment.reducer';
import { expense } from './expense.reducer';
import { diet } from './diet.reducer';
import { meal } from './meal.reducer';
import { settings } from './settings.reducer';
import { attendence } from './attendence.reducer';


const rootReducer = combineReducers({
  //branch,
  authentication,
  users,
  alert,
  dashboard,
  diet,
  plan,
  meal,
  enquiry,
  payment,
  expense,
  settings,
  attendence,
  exercise,
});

export default rootReducer;
