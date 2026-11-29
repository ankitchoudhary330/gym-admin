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
import AddExerciseDialog from "./components/AddExerciseDialog/AddExerciseDialog";
import UpdateExerciseDialog from "./components/UpdateExerciseDialog/UpdateExerciseDialog";
import Widget from "../../components/Widget/Widget";
import Table from "./components/Table/Table";
import { exerciseActions } from '../../_actions';
import { createMuiTheme, MuiThemeProvider, withStyles } from "@material-ui/core/styles";
import Pagination from "material-ui-flat-pagination";
import { withRouter } from "react-router";
import styles from './styles';

const theme = createMuiTheme();

class ExerciseManagement extends Component {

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
      exerciseCreateModal: false,
      updateexerciseCreateModal: false,
      submitted: false,
      keyWord: '',
      formData: {
        "name": "",
        "details": "",
        "months": "",
        "rate": ""
      },
      updateformData: {
        "name": "",
        "details": "",
        "months": "",
        "rate": ""
      }
    }
  }
  componentDidMount() {
    let data = {
      "keyWord": "",
      "pageNo": 1,
      "size": this.state.size
    }
    this.props.dispatch(exerciseActions.getExerciseList(data));
  }
  static getDerivedStateFromProps(nextProps, prevState) {

    if(nextProps.exercise.addExerciseSuccess){
      return {
        ...nextProps,
        formData:{
          "name": "",
          "details": "",
          "months": "",
          "rate": ""
        },
        exerciseCreateModal:false,
        updateexerciseCreateModal:false,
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
    this.props.dispatch(exerciseActions.getAllExercise(data));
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
    this.props.dispatch(exerciseActions.getAllExercise(data));
  }
  handleOpenCreateModal() {
    console.log('lllllllll');
    
    this.setState({ exerciseCreateModal: true });
  }
  updatehandleOpenCreateModal(data) {
    this.setState({ updateexerciseCreateModal: true,updateformData: data });
  }
  handleClose() {
    this.setState({ exerciseCreateModal: false });
  }
  updatehandleClose() {
    this.setState({ updateexerciseCreateModal: false });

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
      "times": this.state.formData.times,
      "staps": this.state.formData.staps,
    }
    this.props.dispatch(exerciseActions.addExercise(reqData));
  }
  updatehandleSubmit = () => {

    let reqData={
      "id": this.state.updateformData.id,
      "name": this.state.updateformData.name,
      "times": this.state.updateformData.times,
      "staps": this.state.updateformData.staps,
    }
    console.log("reqData  ",reqData);
    
    this.props.dispatch(exerciseActions.updateExercise(reqData));
  }
  onChangeFile(event) {
    this.props.dispatch(exerciseActions.uploadImage(event.target.files[event.target.files.length-1]));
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
    this.props.dispatch(exerciseActions.deleteExercise(tempdata));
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
    this.props.dispatch(exerciseActions.disableExercise(tempdata));
  }
  render() {
    
    let { exercise, classes } = this.props;
    let { items, total } = exercise;

    return (
      <>
        <PageTitle title="Exercises" />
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
        <AddExerciseDialog 
            exerciseCreateModal={this.state.exerciseCreateModal} 
            classes={classes} 
            formData={this.state.formData} 
            handleSubmit={this.handleSubmit} 
            handleChangeInput={this.handleChangeInput} 
            handleClose={this.handleClose} 
        /> 
        <UpdateExerciseDialog 
            updateexerciseCreateModal={this.state.updateexerciseCreateModal} 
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
  const { exercise } = state;
  return {
    exercise
  };
}
export default connect(mapStateToProps)(withStyles(styles)(withRouter(ExerciseManagement)));
