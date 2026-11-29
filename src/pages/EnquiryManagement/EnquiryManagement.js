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
import AddEnquiryDialog from "./components/AddEnquiryDialog/AddEnquiryDialog";
import UpdateEnquiryDialog from "./components/UpdateEnquiryDialog/UpdateEnquiryDialog";
import Widget from "../../components/Widget/Widget";
import Table from "./components/Table/Table";
import { enquiryActions } from '../../_actions';
import { createMuiTheme, MuiThemeProvider, withStyles } from "@material-ui/core/styles";
import Pagination from "material-ui-flat-pagination";
import { withRouter } from "react-router";
import styles from './styles';

const theme = createMuiTheme();

class EnquiryManagement extends Component {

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
      enquiryCreateModal: false,
      updateenquiryCreateModal: false,
      submitted: false,
      keyWord: '',
      formData: {
        "firstName": "",
        "lastName": "",
        "mobile": "",
        "gender": "",
        "email": ""
      },
      updateformData: {
        "firstName": "",
        "lastName": "",
        "mobile": "",
        "gender": "",
        "email": ""
      }
    }
  }
  componentDidMount() {
    let data = {
      "keyWord": "",
      "pageNo": 1,
      "size": this.state.size
    }
    this.props.dispatch(enquiryActions.getEnquiryList(data));
  }
  static getDerivedStateFromProps(nextProps, prevState) {

    if(nextProps.enquiry.addEnquirySuccess){
      return {
        ...nextProps,
        formData:{
          "firstName": "",
          "lastName": "",
          "mobile": "",
          "gender": "",
          "email": ""
        },
        enquiryCreateModal:false,
        updateenquiryCreateModal:false,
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
    this.props.dispatch(enquiryActions.getAllEnquiry(data));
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
    this.props.dispatch(enquiryActions.getAllEnquiry(data));
  }
  handleOpenCreateModal() {
    this.setState({ enquiryCreateModal: true });
  }
  updatehandleOpenCreateModal(data) {
    this.setState({ updateenquiryCreateModal: true,updateformData: data });
  }
  handleClose() {
    this.setState({ enquiryCreateModal: false });
  }
  updatehandleClose() {
    this.setState({ updateenquiryCreateModal: false });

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
      "firstName": this.state.formData.firstName,
      "lastName": this.state.formData.lastName,
      "mobile": this.state.formData.mobile,
      "gender": this.state.formData.gender,
      "email": this.state.formData.email
    }
    this.props.dispatch(enquiryActions.addEnquiry(reqData));
  }
  updatehandleSubmit = () => {

    let reqData={
      "id": this.state.updateformData.id,
      "firstName": this.state.updateformData.firstName,
      "lastName": this.state.updateformData.lastName,
      "mobile": this.state.updateformData.mobile,
      "gender": this.state.updateformData.gender,
      "email": this.state.updateformData.email
    }
    console.log("reqData  ",reqData);
    
    this.props.dispatch(enquiryActions.updateEnquiry(reqData));
  }
  onChangeFile(event) {
    this.props.dispatch(enquiryActions.uploadImage(event.target.files[event.target.files.length-1]));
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
    this.props.dispatch(enquiryActions.deleteEnquiry(tempdata));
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
    this.props.dispatch(enquiryActions.disableEnquiry(tempdata));
  }
  render() {
    
    let { enquiry, classes } = this.props;
    let { items, total } = enquiry;

    return (
      <>
        <PageTitle title="Enquirys" />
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
        <AddEnquiryDialog 
            enquiryCreateModal={this.state.enquiryCreateModal} 
            classes={classes} 
            formData={this.state.formData} 
            handleSubmit={this.handleSubmit} 
            handleChangeInput={this.handleChangeInput} 
            handleClose={this.handleClose} 
        /> 
        <UpdateEnquiryDialog 
            updateenquiryCreateModal={this.state.updateenquiryCreateModal} 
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
  const { enquiry } = state;
  return {
    enquiry
  };
}
export default connect(mapStateToProps)(withStyles(styles)(withRouter(EnquiryManagement)));
