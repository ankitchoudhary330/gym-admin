import React from "react";
import {
  Dialog,
  AppBar,
  Toolbar,
  IconButton,
  Container,
  CssBaseline,
  Grid,
  Typography
} from "@material-ui/core";
import CloseIcon from '@material-ui/icons/Close';
import { ValidatorForm, TextValidator } from 'react-material-ui-form-validator';
import { Button } from "../../../../components/Wrappers/Wrappers";



export default function UpdateExerciseDialog(props) {

  let {classes,updateformData,updateexerciseCreateModal,updatehandleClose,updatehandleChangeInput,updatehandleSubmit}=props;
  
  return (
    <Dialog fullScreen open={updateexerciseCreateModal} onClose={updatehandleClose} >
    <AppBar className={classes.appBar}>
      <Toolbar>
        <IconButton edge="start" color="inherit" onClick={updatehandleClose} aria-label="close">
          <CloseIcon />
        </IconButton>
        <Typography variant="h6" className={classes.title}>
          Update Exercise
      </Typography>
        <Button color="inherit" onClick={updatehandleClose}>
          Cancel
      </Button>
      </Toolbar>
    </AppBar>
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <div className={classes.paper}>
        <Typography component="h1" variant="h5">
          Update Exercise
        </Typography>
       
        <ValidatorForm
          onSubmit={updatehandleSubmit}
          >
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12}>
             
              <TextValidator
                label="name*"
                fullWidth
                onChange={updatehandleChangeInput}
                name="name"
                id="name"
                value={updateformData.name}
                validators={['required']}
                errorMessages={['this field is required']}
                />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextValidator
                label="times*"
                id="times"
                fullWidth
                onChange={updatehandleChangeInput}
                name="times"
                value={updateformData.times}
                validators={['required']}
                errorMessages={['this field is required']}
                />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextValidator
                label="staps*"
                id="staps"
                fullWidth
                onChange={updatehandleChangeInput}
                name="staps"
                value={updateformData.staps}
                validators={['required']}
                errorMessages={['this field is required']}
                />
            </Grid>
            <Grid item xs={12}></Grid>
          </Grid>
          <Button
            fullWidth
            variant="contained"
            color="primary"
              type="submit"
            className={classes.submit}
          >
            Save
          </Button>
        </ValidatorForm>
      </div>
    </Container>
  </Dialog>
  );
}
