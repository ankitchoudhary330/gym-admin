import React, { Component } from 'react';
import {
  Grid,
  Button,
  Typography,
} from "@material-ui/core";
import { connect } from 'react-redux';
import PageTitle from "../../components/PageTitle/PageTitle";
import Widget from "../../components/Widget/Widget";
import { settingsActions } from '../../_actions';
import { withStyles } from "@material-ui/core/styles";
import { withRouter } from "react-router";
import { ValidatorForm, TextValidator } from 'react-material-ui-form-validator';

import styles from './styles';


class SmsManagement extends Component {

  constructor(props) {
    super(props);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.state = {
      formData: {
        "name": "",
        "details": "",
        "months": "",
        "rate": ""
      },
    }
  }
  componentDidMount() {
    this.props.dispatch(settingsActions.getSmsSettings());
  }
  handleChange = (event) => {
    const email = event.target.value;
    this.setState({ email });
  }
  handleSmsChangeInput = (event) => {
    let {name,value}=event.target;
    let { settings } = this.props;
    let { getSmsMgmt } = settings;
    this.props.dispatch(settingsActions.handleSmsChangeInput(getSmsMgmt,name,value));
  }
  handleSubmit = () => {

    let { settings } = this.props;
    let { getSmsMgmt } = settings;

    this.props.dispatch(settingsActions.updateSmsSettings(getSmsMgmt));
  }
  render() {

    let { settings, classes } = this.props;
    let { getSmsMgmt } = settings;
    console.log(getSmsMgmt);

    return (
      <>
        <PageTitle title="Settings" />
        <Grid container >
          <Grid item xs={12}>
            <Widget >
              {getSmsMgmt?<div className={classes.paper}>
                <Typography component="h1" variant="h5">
                  Update Sms Settings
                </Typography>

                <ValidatorForm
                  onSubmit={this.handleSubmit}
                >
                  <Grid container spacing={2}>
                    <Grid item xs={6} sm={12}>

                      <TextValidator
                        label="senderId*"
                        fullWidth
                        onChange={this.handleSmsChangeInput}
                        name="senderId"
                        id="senderId"
                        value={getSmsMgmt.senderId}
                        validators={['required']}
                        errorMessages={['this field is required']}
                      />
                    </Grid>
                    <Grid item xs={6} sm={12}>
                      <TextValidator
                        label="username*"
                        id="username"
                        fullWidth
                        onChange={this.handleSmsChangeInput}
                        name="username"
                        value={getSmsMgmt.username}
                        validators={['required']}
                        errorMessages={['this field is required']}
                      />
                    </Grid>
                    <Grid item xs={6} sm={12}>
                      <TextValidator
                        label="password*"
                        id="password"
                        fullWidth
                        onChange={this.handleSmsChangeInput}
                        name="password"
                        value={getSmsMgmt.password}
                        validators={['required']}
                        errorMessages={['this field is required']}
                      />
                    </Grid>
                    <Grid item xs={6} sm={12}>
                      <TextValidator
                        label="authKey*"
                        id="authKey"
                        fullWidth
                        onChange={this.handleSmsChangeInput}
                        name="authKey"
                        value={getSmsMgmt.authKey}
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
              </div>:null}



            </Widget>
          </Grid>
        </Grid>
      </>
    );

  }
}
function mapStateToProps(state) {
  const { settings } = state;
  return {
    settings
  };
}
export default connect(mapStateToProps)(withStyles(styles)(withRouter(SmsManagement)));
