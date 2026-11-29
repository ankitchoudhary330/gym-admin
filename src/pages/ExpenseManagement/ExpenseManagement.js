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
import AddExpenseDialog from "./components/AddExpenseDialog/AddExpenseDialog";
import UpdateExpenseDialog from "./components/UpdateExpenseDialog/UpdateExpenseDialog";
import Widget from "../../components/Widget/Widget";
import Table from "./components/Table/Table";
import { expenseActions } from '../../_actions';
import { createMuiTheme, MuiThemeProvider, withStyles } from "@material-ui/core/styles";
import Pagination from "material-ui-flat-pagination";
import { withRouter } from "react-router";
import styles from './styles';

const theme = createMuiTheme();

class ExpenseManagement extends Component {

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
      expenseCreateModal: false,
      updateexpenseCreateModal: false,
      submitted: false,
      keyWord: '',
      formData: {
        "name": "",
        "purchaseFrom": "",
        "purchaseDate": "",
        "billImage": "",
        "price": ""
      },
      updateformData: {
        "name": "",
        "purchaseFrom": "",
        "purchaseDate": "",
        "billImage": "",
        "price": ""
      }
    }
  }
  componentDidMount() {
    let data = {
      "keyWord": "",
      "pageNo": 1,
      "size": this.state.size
    }
    this.props.dispatch(expenseActions.getExpenseList(data));
  }
  static getDerivedStateFromProps(nextProps, prevState) {

    if(nextProps.expense.addExpenseSuccess){
      return {
        ...nextProps,
        formData:{
          "name": "",
          "purchaseFrom": "",
          "purchaseDate": "",
          "billImage": "",
          "price": ""
        },
        expenseCreateModal:false,
        updateexpenseCreateModal:false,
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
    this.props.dispatch(expenseActions.getAllExpense(data));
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
    this.props.dispatch(expenseActions.getAllExpense(data));
  }
  handleOpenCreateModal() {
    this.setState({ expenseCreateModal: true });
  }
  updatehandleOpenCreateModal(data) {
    this.setState({ updateexpenseCreateModal: true,updateformData: data });
  }
  handleClose() {
    this.setState({ expenseCreateModal: false });
  }
  updatehandleClose() {
    this.setState({ updateexpenseCreateModal: false });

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
      "purchaseFrom": this.state.formData.purchaseFrom,
      "billImage": this.state.formData.billImage,
      "purchaseDate": this.state.formData.purchaseDate,
      "price": this.state.formData.price
    }
    this.props.dispatch(expenseActions.addExpense(reqData));
  }
  updatehandleSubmit = () => {

    let reqData={
      "id": this.state.updateformData.id,
      "name": this.state.updateformData.name,
      "purchaseFrom": this.state.updateformData.purchaseFrom,
      "purchaseDate": this.state.updateformData.purchaseDate,
      "billImage": this.state.updateformData.billImage,
      "price": this.state.updateformData.price
    }
    console.log("reqData  ",reqData);
    
    this.props.dispatch(expenseActions.updateExpense(reqData));
  }
  onChangeFile(event) {
    this.props.dispatch(expenseActions.uploadImage(event.target.files[event.target.files.length-1]));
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
    this.props.dispatch(expenseActions.deleteExpense(tempdata));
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
    this.props.dispatch(expenseActions.disableExpense(tempdata));
  }
  render() {
    
    let { expense, classes } = this.props;
    let { items, total } = expense;

    return (
      <>
        <PageTitle title="Expenses" />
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
        <AddExpenseDialog 
            expenseCreateModal={this.state.expenseCreateModal} 
            classes={classes} 
            formData={this.state.formData} 
            handleSubmit={this.handleSubmit} 
            handleChangeInput={this.handleChangeInput} 
            handleClose={this.handleClose} 
        /> 
        <UpdateExpenseDialog 
            updateexpenseCreateModal={this.state.updateexpenseCreateModal} 
            classes={classes} 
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
  const { expense } = state;
  return {
    expense
  };
}
export default connect(mapStateToProps)(withStyles(styles)(withRouter(ExpenseManagement)));
