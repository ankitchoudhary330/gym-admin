import React, { Component } from 'react';
import {
  Grid,
  Button,
  Typography,
  CssBaseline,
  TextField,
 } from "@material-ui/core";
import { connect } from 'react-redux';
import PageTitle from "../../components/PageTitle/PageTitle";
import AddPaymentDialog from "./components/AddPaymentDialog/AddPaymentDialog";
import UpdatePaymentDialog from "./components/UpdatePaymentDialog/UpdatePaymentDialog";
import Widget from "../../components/Widget/Widget";
import Table from "./components/Table/Table";
import { paymentActions,userActions,planActions } from '../../_actions';
import { createMuiTheme, MuiThemeProvider, withStyles } from "@material-ui/core/styles";
import Pagination from "material-ui-flat-pagination";
import { withRouter } from "react-router";
import styles from './styles';

const theme = createMuiTheme();

class PaymentManagement extends Component {
  _isMounted = false;
  constructor(props) {
    super(props);
    this.onChangeFile = this.onChangeFile.bind(this);
    this.handleClick = this.handleClick.bind(this);
    this.handleSearch = this.handleSearch.bind(this);
    this.handleOpenCreateModal = this.handleOpenCreateModal.bind(this);
    this.handleClose = this.handleClose.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.onRowClick = this.onRowClick.bind(this);
    this.onDeleteClick = this.onDeleteClick.bind(this);
    this.onDisable = this.onDisable.bind(this);
    this.updatehandleChangeInput = this.updatehandleChangeInput.bind(this);
    this.updatehandleSubmit = this.updatehandleSubmit.bind(this);
    this.updatehandleClose = this.updatehandleClose.bind(this);
    this.updatehandleOpenCreateModal = this.updatehandleOpenCreateModal.bind(this);
    this.state = {
      markers: [],
      places: [],
      offset: 0,
      size: 10,
      page: 1,
      email: '',
      paymentCreateModal: false,
      updatepaymentCreateModal: false,
      submitted: false,
      keyWord: '',
      formData: {
        "name": "",
        "userId": "",
        "planId": ""
      },
      updateformData: {
        "name": "",
        "userId": "",
        "planId": ""
      }
    }
  }
  componentDidMount() {
    this._isMounted = true;
    let data = {
      "keyWord": "",
      "pageNo": 1,
      "size": this.state.size
    }
    this.props.dispatch(paymentActions.getPaymentList(data));
    this.props.dispatch(planActions.getAllPlan(data));
    this.props.dispatch(userActions.getAllUser(data));
  }
  componentWillUnmount() {
    this._isMounted = false;
  }
  static getDerivedStateFromProps(nextProps, prevState) {

    if(nextProps.payment.addPaymentSuccess){
      return {
        ...nextProps,
        formData:{
          "name": "",
          "userId": "",
          "planId": ""
        },
        paymentCreateModal:false,
        updatepaymentCreateModal:false,
      }
    }else{
      return{
        ...nextProps
      }
    }
    
  }
  handleClick = (offset, page)=> {
    console.log(offset, page);
    
    this.setState({ offset, page });
    
    let data = {
      "keyWord": this.state.keyWord,
      "pageNo": page,
      "size": this.state.size
    }
    this.props.dispatch(paymentActions.getAllPayment(data));
  }
  handleSearch(event) {
    event.preventDefault();
    let { value } = event.target;
    this.setState({ keyWord: value,offset:0 });
    let data = {
      "keyWord": value,
      "pageNo": 1,
      "size": this.state.size
    }
    this.props.dispatch(paymentActions.getAllPayment(data));
  }
  handleOpenCreateModal() {
    this.setState({ paymentCreateModal: true });
  }
  updatehandleOpenCreateModal(data) {
    this.setState({ updatepaymentCreateModal: true,updateformData: data });
  }
  handleClose() {
    this.setState({ paymentCreateModal: false });
  }
  updatehandleClose() {
    this.setState({ updatepaymentCreateModal: false });

  }
  handleChange = (event) => {
    const email = event.target.value;
    this.setState({ email });
  }
  handleChangeInput= (event) => {
    const { formData } = this.state;
        formData[event.target.name] = event.target.value;
        this.setState({ formData });
  }
  updatehandleChangeInput= (event) => {
    const { updateformData } = this.state;
        updateformData[event.target.name] = event.target.value;
        this.setState({ updateformData });
  }
  handleSubmit = () => {

    let reqData={
      "name": this.state.formData.name,
      "userId": this.state.formData.userId,
      "planId": this.state.formData.planId,
    }

    console.log("reqData  ",reqData);
    
    this.props.dispatch(paymentActions.addPayment(reqData));
  }
  updatehandleSubmit = () => {

    let reqData={
      "id": this.state.updateformData.id,
      "name": this.state.updateformData.name,
      "userId": this.state.updateformData.userId,
      "planId": this.state.updateformData.planId,
    }
    this.props.dispatch(paymentActions.updatePayment(reqData));
  }
  onChangeFile(event) {
    this.props.dispatch(paymentActions.uploadImage(event.target.files[event.target.files.length-1]));
  }
  onRowClick(data) {
      this.props.history.push(`/app/restaurants/${data.id}`)  
  }
  onDeleteClick(data) {
    console.log(data);
    let tempdata={
      "id": data.id,
      "keyWord": this.state.keyWord,
      "pageNo": this.state.page,
      "size": this.state.size

    }
    console.log("asdf :: ",tempdata);
    this.props.dispatch(paymentActions.deletePayment(tempdata));
  }
  onDisable(data) {
    console.log(data);
    let tempdata={
      "id": data.id,
      "keyWord": this.state.keyWord,
      "pageNo": this.state.page,
      "size": this.state.size
    }
    //console.log("asdf :: ",tempdata);
    this.props.dispatch(paymentActions.disablePayment(tempdata));
  }

  handleAddPlanId = selectedOption => {
    const { formData } = this.state;
        formData['planId'] = selectedOption.value;
        this.setState({ formData });
  };
  handleAddUserId = selectedOption => {
    const { formData } = this.state;
        formData['userId'] = selectedOption.value;
        this.setState({ formData });
  };
  render() {
    
    let { payment, classes,users,plan } = this.props;
    let { items, total } = payment;
    // let { getAllUser } = users;
    // let { getAllPlan } = plan;

    return (
      <>
        <PageTitle title="Payments" />
        <Grid container >
          <Grid item xs={12}>
            <Widget >
              <Grid container >
                <Grid item xs={8} />
                <Grid item xs={3}>
                  <TextField
                    id="standard-search"
                    label="Search field"
                    type="search"
                    name="keyWord"
                    onChange={this.handleSearch}
                    className={classes.textField}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={1}>
                  <Button variant="contained" color="primary" onClick={() => this.handleOpenCreateModal()} className={classes.button}>
                    Add
                  </Button>
                </Grid>
              </Grid>

              {
                items && items.length > 0 ?
                  <>
                    <Table data={items} offset={this.state.offset} onRowClick={this.onRowClick} updatehandleOpenCreateModal={this.updatehandleOpenCreateModal} onDeleteClick={this.onDeleteClick} onDisable={this.onDisable}  />
                  </>
                  : <Typography >Data not found.</Typography>
              }
              {
                total && total > 10 ?
                  <MuiThemeProvider theme={theme}>
                    <CssBaseline />
                    <Pagination
                      limit={this.state.size}
                      offset={this.state.offset}
                      total={total}
                      onClick={(e, offset, page) => this.handleClick(offset, page)}
                    />
                  </MuiThemeProvider>
                  : null}
            </Widget>
          </Grid>
        </Grid>
       
        <AddPaymentDialog  
            paymentCreateModal={this.state.paymentCreateModal} 
            classes={classes} 
            formData={this.state.formData} 
            getAllPlan={plan.getAllPlan} 
            getAllUser={users.getAllUser} 
            handleSubmit={this.handleSubmit} 
            handleChangeInput={this.handleChangeInput} 
            handleAddUserId={this.handleAddUserId} 
            handleAddPlanId={this.handleAddPlanId} 
            handleClose={this.handleClose} 
            {...this.props}
        /> 
        <UpdatePaymentDialog 
            updatepaymentCreateModal={this.state.updatepaymentCreateModal} 
            classes={classes} 
            getAllPlan={ plan.getAllPlan} 
            getAllUser={users.getAllUser} 
            updateformData={this.state.updateformData} 
            updatehandleSubmit={this.updatehandleSubmit} 
            updatehandleChangeInput={this.updatehandleChangeInput} 
            updatehandleClose={this.updatehandleClose} 
        /> 
      </>
    );

  }
}
function mapStateToProps(state) {
  const { payment,plan,users } = state;
  return {
    payment,
    users,
    plan,
  };
}
export default connect(mapStateToProps)(withStyles(styles)(withRouter(PaymentManagement)));
