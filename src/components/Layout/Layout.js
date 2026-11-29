import React from "react";
import {
  Route,
  Switch,
  withRouter,
} from "react-router-dom";
import classnames from "classnames";
import useStyles from "./styles";
import Header from "../Header";
import Sidebar from "../Sidebar";

import Dashboard from "../../pages/dashboard";
import RestaurantDetails from "../../pages/RestaurantDetails";
import Notifications from "../../pages/notifications";
import UserManagement from "../../pages/UserManagement";
import PlanManagement from "../../pages/PlanManagement";
import ExerciseManagement from "../../pages/ExerciseManagement";
import PaymentManagement from "../../pages/PaymentManagement";
import ExpenseManagement from "../../pages/ExpenseManagement";
import EnquiryManagement from "../../pages/EnquiryManagement";
import DietManagement from "../../pages/DietManagement";
import MealManagement from "../../pages/MealManagement";
import WebManagement from "../../pages/WebManagement";
import SmsManagement from "../../pages/SmsManagement";
import AttendenceManagement from "../../pages/AttendenceManagement";
import { useLayoutState } from "../../context/LayoutContext";
import { store } from '../../_helpers';

function Layout(props) {
  let users=store.getState().users;
  console.log("users :: ",users);
  
  var classes = useStyles();
  var layoutState = useLayoutState();
  return (

      <div className={classes.root}>
        <>

          <Header history={props.history} />
          <Sidebar />
          <div
            className={classnames(classes.content, {
              [classes.contentShift]: layoutState.isSidebarOpened,
            })}
          >
            <div className={classes.fakeToolbar} />

            <Switch>
              <Route path="/app/dashboard" component={withRouter(Dashboard)} />
              <Route path="/app/users" exact component={withRouter(UserManagement)} />
              <Route path="/app/plan" exact component={withRouter(PlanManagement)} />
              <Route path="/app/exercise" exact component={withRouter(ExerciseManagement)} />
              <Route path="/app/web" exact component={withRouter(WebManagement)} />
              <Route path="/app/sms" exact component={withRouter(SmsManagement)} />
              <Route path="/app/meal" exact component={withRouter(MealManagement)} />
              <Route path="/app/diet" exact component={withRouter(DietManagement)} />
              <Route path="/app/enquiry" exact component={withRouter(EnquiryManagement)} />
              <Route path="/app/expense" exact component={withRouter(ExpenseManagement)} />
              <Route path="/app/payment" exact component={withRouter(PaymentManagement)} />
              <Route path="/app/users/:id" exact component={withRouter(RestaurantDetails)} />
              <Route path="/app/notifications" component={withRouter(Notifications)} />
              <Route path="/app/attendence" component={withRouter(AttendenceManagement)} />
            </Switch>

          </div>

        </>
      </div>
  );
}
export default withRouter(Layout);
