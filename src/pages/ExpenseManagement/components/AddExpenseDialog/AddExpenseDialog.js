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



export default function AddExpenseDialog(props) {

  let {classes,formData,expenseCreateModal,handleClose,handleChangeInput,handleSubmit}=props;
  //console.log("expenseCreateModal  ",expenseCreateModal);
  
  return (
    <Dialog fullScreen open={expenseCreateModal} onClose={handleClose} >
    <AppBar className={classes.appBar}>
      <Toolbar>
        <IconButton edge="start" color="inherit" onClick={handleClose} aria-label="close">
          <CloseIcon />
        </IconButton>
        <Typography variant="h6" className={classes.title}>
          Add New Expense
      </Typography>
        <Button color="inherit" onClick={handleClose}>
          Cancel
      </Button>
      </Toolbar>
    </AppBar>
    <Container component="main" maxWidth="xs">
      <CssBaseline />
      <div className={classes.paper}>
        <Typography component="h1" variant="h5">
          Add Expense
        </Typography>
       
        <ValidatorForm
          
          onSubmit={handleSubmit}
      >
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12}>
             
              <TextValidator
                label="name*"
                fullWidth
                onChange={handleChangeInput}
                name="name"
                id="name"
                value={formData.name}
                validators={['required']}
                errorMessages={['this field is required']}
                />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextValidator
                label="purchaseFrom*"
                id="purchaseFrom"
                fullWidth
                onChange={handleChangeInput}
                name="purchaseFrom"
                value={formData.purchaseFrom}
                validators={['required']}
                errorMessages={['this field is required']}
                />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextValidator
                label="purchaseDate*"
                id="purchaseDate"
                fullWidth
                onChange={handleChangeInput}
                name="purchaseDate"
                value={formData.purchaseDate}
                validators={['required']}
                errorMessages={['this field is required']}
                />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextValidator
                label="price*"
                id="price"
                fullWidth
                onChange={handleChangeInput}
                name="price"
                value={formData.price}
                validators={['required']}
                errorMessages={['this field is required']}
                />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextValidator
                label="billImage*"
                id="billImage"
                fullWidth
                onChange={handleChangeInput}
                name="billImage"
                value={formData.billImage}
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
