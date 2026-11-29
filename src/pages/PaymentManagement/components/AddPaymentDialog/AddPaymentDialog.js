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
import Select from 'react-select';

const selectStyles = {
  input: base => ({
    ...base,
    //color: theme.palette.text.primary,
    '& input': {
      font: 'inherit',
    },
  })
};


export default function AddPaymentDialog(props) {

  console.log("props  ",props);
  
  let {classes,formData,paymentCreateModal,handleClose,handleChangeInput,handleSubmit,getAllUser,getAllPlan,handleAddPlanId,handleAddUserId}=props;
  console.log("getAllUser  ",getAllUser);
  
  return (
    <Dialog fullScreen open={paymentCreateModal} onClose={handleClose} >
    <AppBar className={classes.appBar}>
      <Toolbar>
        <IconButton edge="start" color="inherit" onClick={handleClose} aria-label="close">
          <CloseIcon />
        </IconButton>
        <Typography variant="h6" className={classes.title}>
          Add New Payment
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
          Add Payment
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
            <Select
                classes={classes}
                styles={selectStyles}
                inputId="react-select-single"
                TextFieldProps={{
                  label: 'User',
                  InputLabelProps: {
                    htmlFor: 'react-select-single',
                    shrink: true,
                  },
                }}
                placeholder="Search a user"
                options={getAllUser}
                //components={components}
                //value={single}
                onChange={handleAddUserId}
              />
            </Grid>
            <Grid item xs={12} sm={12}>
            <Select
                classes={classes}
                styles={selectStyles}
                inputId="react-select-single"
                TextFieldProps={{
                  label: 'Plan',
                  InputLabelProps: {
                    htmlFor: 'react-select-single',
                    shrink: true,
                  },
                }}
                placeholder="Search a plan"
                options={getAllPlan}
                //components={components}
                //value={single}
                onChange={handleAddPlanId}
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
