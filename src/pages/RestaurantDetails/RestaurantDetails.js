
import React, { Component } from 'react';

import { connect } from 'react-redux';
import PageTitle from "../../components/PageTitle/PageTitle";

import { userActions } from '../../_actions';
import { withRouter } from "react-router";


import { Grid } from "@material-ui/core";
import Button from '@material-ui/core/Button';
import CssBaseline from "@material-ui/core/CssBaseline";
import { withStyles } from "@material-ui/core/styles";
import TextField from '@material-ui/core/TextField';
import Typography from '@material-ui/core/Typography';

import Dialog from '@material-ui/core/Dialog';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import IconButton from '@material-ui/core/IconButton';
import CloseIcon from '@material-ui/icons/Close';
import Slide from '@material-ui/core/Slide';
import Container from '@material-ui/core/Container';
import ExpansionPanel from '@material-ui/core/ExpansionPanel';
import ExpansionPanelSummary from '@material-ui/core/ExpansionPanelSummary';
import ExpansionPanelDetails from '@material-ui/core/ExpansionPanelDetails';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import Card from '@material-ui/core/Card';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import CardMedia from '@material-ui/core/CardMedia';
import CardContent from '@material-ui/core/CardContent';
import CardActions from '@material-ui/core/CardActions';
import CardActionArea from '@material-ui/core/CardActionArea';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});
const styles = theme => ({
  textField: {
    marginLeft: theme.spacing(0),
    marginRight: theme.spacing(0),
    width: 300,
  },
  button: {
    margin: theme.spacing(3),
  },
  appBar: {
    position: 'relative',
  },
  title: {
    marginLeft: theme.spacing(2),
    flex: 1,
  },
  paper: {
    marginTop: theme.spacing(8),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  paperform: {
    margin: theme.spacing(0),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  card: {
    margin: theme.spacing(2)
  },
  heading: {
    fontSize: theme.typography.pxToRem(15),
    flexBasis: '33.33%',
    flexShrink: 0,
  },
  secondaryHeading: {
    fontSize: theme.typography.pxToRem(15),
    color: theme.palette.text.secondary,
    position: 'absolute',
    marginRight: '100px',
    right: '0',
  },
  media: {
    height: 140,
  }
});
class RestaurantDetails extends Component {

  constructor(props) {
    super(props);
    this.onChangeFile = this.onChangeFile.bind(this);
    this.handleClick = this.handleClick.bind(this);
    this.handleSearch = this.handleSearch.bind(this);
    this.handleClickOpen = this.handleClickOpen.bind(this);
    this.handleClose = this.handleClose.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.updateRestaurant = this.updateRestaurant.bind(this);
    this.handleItemClose = this.handleItemClose.bind(this);
    this.handleClickItemOpen = this.handleClickItemOpen.bind(this);
    this.handleItemSubmit = this.handleItemSubmit.bind(this);
    this.handleItemCloseUpdate = this.handleItemCloseUpdate.bind(this);
    this.handleClickItemOpenUpdate = this.handleClickItemOpenUpdate.bind(this);
    this.handleItemSubmitUpdate = this.handleItemSubmitUpdate.bind(this);
    this.onChangeImageFile = this.onChangeImageFile.bind(this);
    this.updateDayAvailibility = this.updateDayAvailibility.bind(this);
    this.handleChangeInputForm = this.handleChangeInputForm.bind(this);
    this.handleUpdateCategoryOpen = this.handleUpdateCategoryOpen.bind(this);
    this.handleUpdateCategoryClose = this.handleUpdateCategoryClose.bind(this);
    this.handleChangeCategoryUpdate = this.handleChangeCategoryUpdate.bind(this);
    this.handleSubmitUpdateCategory = this.handleSubmitUpdateCategory.bind(this);
    this.handleChangeItemUpdate = this.handleChangeItemUpdate.bind(this);
    this.onChangeImageFileLogo = this.onChangeImageFileLogo.bind(this);
    this.state = {
      markers: [],
      places: [],
      days: [
        {
          daynumber: 1,
          dayname: 'SUN',
          isCheck: true,
        },
        {
          daynumber: 2,
          dayname: 'MON',
          isCheck: true,
        },
        {
          daynumber: 3,
          dayname: 'TUE',
          isCheck: true,
        },
        {
          daynumber: 4,
          dayname: 'WED',
          isCheck: true,
        },
        {
          daynumber: 5,
          dayname: 'THU',
          isCheck: true,
        },
        {
          daynumber: 6,
          dayname: 'FRI',
          isCheck: true,
        },
        {
          daynumber: 7,
          dayname: 'SAT',
          isCheck: true,
        },
      ],
      offset: 0,
      size: 10,
      page: 0,
      email: '',
      restaurantModal: false,
      categoryUpdateModal: false,
      itemModal: false,
      itemModalUpdate: false,
      menuData: {},
      updateitemData: {},
      temprestaurantDetails: {
        name: "asdf"
      },
      updateCatogryData: {},
      isChangeInput: false,
      keyWord: ''
    }
  }
  componentDidMount() {
    let data = {
      restaurantId: this.props.match.params.id
    }
    this.props.dispatch(userActions.getRestaurant(data));
  }
  static getDerivedStateFromProps(nextProps, prevState) {
    console.log("prevState  ", prevState);

    if (nextProps.users.addMenuSuccess) {
      return {
        ...nextProps,
        restaurantModal: false
      }
    }
    if (nextProps.users.updateitem) {
      return {
        ...nextProps,
        itemModalUpdate: false
      }
    }
    if (nextProps.users.updateCategory) {
      return {
        ...nextProps,
        categoryUpdateModal: false
      }
    } else if (nextProps.users.addItemSuccess) {
      return {
        ...nextProps,
        itemModal: false,
        days: [
          {
            daynumber: 1,
            dayname: 'SUN',
            isCheck: true,
          },
          {
            daynumber: 2,
            dayname: 'MON',
            isCheck: true,
          },
          {
            daynumber: 3,
            dayname: 'TUE',
            isCheck: true,
          },
          {
            daynumber: 4,
            dayname: 'WED',
            isCheck: true,
          },
          {
            daynumber: 5,
            dayname: 'THU',
            isCheck: true,
          },
          {
            daynumber: 6,
            dayname: 'FRI',
            isCheck: true,
          },
          {
            daynumber: 7,
            dayname: 'SAT',
            isCheck: true,
          },
        ]
      }
    } else if (prevState.isChangeInput === false) {
      return {
        ...nextProps,
        temprestaurantDetails: JSON.parse(JSON.stringify(nextProps.users.restaurantDetails ? nextProps.users.restaurantDetails : '{}'))
      }
    } else {
      return {
        ...nextProps
      }
    }

  }
  handleClick = (offset, page) => {
    this.setState({ offset, page });
    let data = {
      "keyWord": this.state.keyWord,
      "pageNo": page,
      "size": this.state.size
    }
    this.props.dispatch(userActions.getAllRestaurant(data));
  }
  handleSearch(event) {
    event.preventDefault();
    let { value } = event.target;
    this.setState({ keyWord: value, offset: 0 });
    let data = {
      "keyWord": value,
      "pageNo": 1,
      "size": this.state.size
    }
    this.props.dispatch(userActions.getAllRestaurant(data));
  }
  updateDayAvailibility(event) {
    event.preventDefault();
    let { value } = event.target;
    let index = this.state.days.findIndex(x => x.daynumber + "" === value);
    if (index >= 0) {
      let currentDays = this.state.days[index];
      currentDays.isCheck = !currentDays.isCheck;
      console.log("currentDays  ", currentDays);

      this.setState({
        days: [
          ...this.state.days.slice(0, index),
          Object.assign({}, this.state.days[index], currentDays),
          ...this.state.days.slice(index + 1)
        ]
      });
    }
  }
  handleClickOpen() {
    this.setState({ restaurantModal: true });
  }
  handleClose() {
    this.setState({ restaurantModal: false });
  }

  handleUpdateCategoryOpen(e,data) {
    e.stopPropagation();
    //let {data}=e.target;
    //console.log("sdf a : ",data);
    
    this.setState({ categoryUpdateModal: true, updateCatogryData: JSON.parse(JSON.stringify(data)) });
  }
  handleUpdateCategoryClose() {
    this.setState({ categoryUpdateModal: false });
  }
  handleClickItemOpen(data) {
    this.setState({ menuData: data })
    this.setState({ itemModal: true });
  }
  handleItemClose() {
    this.setState({ itemModal: false });
  }

  handleClickItemOpenUpdate(data) {
    this.setState({ updateitemData: data })
    this.setState({ itemModalUpdate: true });
  }
  handleItemCloseUpdate() {
    this.setState({ itemModalUpdate: false });
  }

  handleChange = (event) => {
    const email = event.target.value;
    this.setState({ email });
  }
  handleChangeInput = (event) => {
    this.setState({ isChangeInput: true })
    const { value, name } = event.target;
    this.setState({ [name]: value });
  }

  handleChangeInputForm = (event) => {
    const { value, name } = event.target;
    this.setState({ isChangeInput: true })
    let temprestaurantDetails = { ...this.state.temprestaurantDetails }
    temprestaurantDetails[name] = value;
    this.setState({ temprestaurantDetails })
  }
  handleChangeCategoryUpdate = (event) => {
    const { value, name } = event.target;
    let updateCatogryData = { ...this.state.updateCatogryData }
    updateCatogryData[name] = value;
    this.setState({ updateCatogryData })
  }

  handleChangeItemUpdate = (event) => {
    const { value, name } = event.target;
    let updateitemData = { ...this.state.updateitemData }
    updateitemData[name] = value;
    this.setState({ updateitemData })
  }
  handleSubmit = () => {
    let reqData = {
      "name": this.state.name,
      "restaurantId": this.props.match.params.id
    }
    this.props.dispatch(userActions.addMenu(reqData));
  }

  handleSubmitUpdateCategory = () => {
    let reqData = {
      "name": this.state.updateCatogryData.name,
      "menuId": this.state.updateCatogryData.id,
      "restaurantId": this.props.match.params.id
    }
    this.props.dispatch(userActions.updateCategory(reqData));
  }
  updateRestaurant = () => {
    let reqData = {
      "restaurantId": this.props.match.params.id,
      "name": this.state.temprestaurantDetails.name,
      "desc": this.state.temprestaurantDetails.desc,
      "mobile": this.state.temprestaurantDetails.mobile,
      "address": this.state.temprestaurantDetails.address,
      "lat": this.state.temprestaurantDetails.lat,
      "long": this.state.temprestaurantDetails.long,
      "rating": "NA",
      "openTime": this.state.temprestaurantDetails.openTime,
      "closeTime": this.state.temprestaurantDetails.closeTime,
    }
    console.log("req :: ", reqData);

    this.props.dispatch(userActions.updateRestaurant(reqData));
  }

  handleItemSubmit = () => {

    const daysAvailable = this.state.days.filter(obj => obj.isCheck)
      .map(obj => obj.daynumber);
    let reqData = {
      "title": this.state.itemtitle ? this.state.itemtitle : "NA",
      "desc": this.state.itemdesc ? this.state.itemdesc : "NA",
      "price": this.state.itemprice ? this.state.itemprice : "NA",
      "logo": "NA",
      "availibility": daysAvailable,
      "menuId": this.state.menuData.id
    }
    this.props.dispatch(userActions.addItem(reqData, this.props.match.params.id));
  }
  handleItemSubmitUpdate = () => {

    const daysAvailable = this.state.updateitemData.availibility.filter(obj => obj.isCheck)
      .map(obj => obj.daynumber);
    let reqData = {
      "id": this.state.updateitemData.id,
      "title": this.state.updateitemData.title,
      "desc": this.state.updateitemData.desc,
      "price": this.state.updateitemData.price,
      "logo": "NA",
      "availibility": daysAvailable,
      "menuId": this.state.updateitemData.menuId
    }
    console.log(reqData);

    this.props.dispatch(userActions.updateItem(reqData, this.props.match.params.id));
  }
  onChangeFile(event) {
    this.props.dispatch(userActions.uploadImage(event.target.files[event.target.files.length - 1]));
  }
  onChangeImageFile(event) {
    let { name } = event.target;
    this.props.dispatch(userActions.onChangeImageFile(event.target.files[event.target.files.length - 1], name));
  }

  onChangeImageFileLogo(event) {
    let { name } = event.target;
    this.props.dispatch(userActions.onChangeImageFileLogo(event.target.files[event.target.files.length - 1], name));
  }
  deleteImage = (image) => {
    let reqData = {
      "imageName": image,
      "isAdd": false,
      "id": this.props.match.params.id
    }
    this.props.dispatch(userActions.addOrRemoveImageInRestaurant(reqData));
  }
  deleteItem = (id) => {
    let reqData = {
      "id": id,
      "restaurantId": this.props.match.params.id
    }
    this.props.dispatch(userActions.deleteItem(reqData));
  }
  disableItem = (id) => {
    let reqData = {
      "id": id,
      "restaurantId": this.props.match.params.id
    }
    this.props.dispatch(userActions.disableItem(reqData));
  }

  deleteCategory = (e,data) => {
    e.stopPropagation();
    let reqData = {
      "id": data.id,
      "restaurantId": this.props.match.params.id
    }
    this.props.dispatch(userActions.deleteCategory(reqData));
  }
  disableCategory = (e,data) => {
    e.stopPropagation();
    let reqData = {
      "id": data.id,
      "restaurantId": this.props.match.params.id
    }
    this.props.dispatch(userActions.disableCategory(reqData));
  }
  render() {
    let { classes, users } = this.props;
    let { restaurantDetails } = users;
    //console.log('asdf ::: ', this.state.temprestaurantDetails);
    return (
      <>
        <PageTitle title="Restaurants Details" />
        <Grid container >
          <div className={classes.paperform}>
            <Grid item xs={12}>
              <ExpansionPanel>
                <ExpansionPanelSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls="panel1a-content"
                  id="panel1a-header"
                >
                  <Typography className={classes.heading}>
                    Restaurant Details
                    </Typography>

                </ExpansionPanelSummary>
                <ExpansionPanelDetails>
                  {
                    this.state.temprestaurantDetails ?
                      <form className={classes.form} style={{ height: '271px' }}>
                        <Grid container spacing={2}>
                          <Grid item xs={4} sm={4}>

                            {this.state.temprestaurantDetails.name || this.state.temprestaurantDetails.name === '' ? <TextField
                              name="name"
                              required
                              fullWidth
                              id="name"
                              value={this.state.temprestaurantDetails.name}
                              onChange={this.handleChangeInputForm}
                              label="Name"
                              autoFocus
                            /> : null}
                          </Grid>
                          <Grid item xs={4} sm={4}>
                            {this.state.temprestaurantDetails.desc || this.state.temprestaurantDetails.desc === '' ? <TextField
                              autoComplete="desc"
                              name="desc"
                              //variant="outlined"
                              required
                              fullWidth
                              value={this.state.temprestaurantDetails.desc}
                              id="desc"
                              onChange={this.handleChangeInputForm}
                              label="Description"
                              autoFocus
                            /> : null}
                          </Grid>
                          <Grid item xs={4} sm={4}>
                            {this.state.temprestaurantDetails.address || this.state.temprestaurantDetails.address === '' ? <TextField
                              autoComplete="address"
                              name="address"
                              value={this.state.temprestaurantDetails.address}
                              //variant="outlined"
                              required
                              fullWidth
                              id="address"

                              onChange={this.handleChangeInputForm}
                              label="Address"
                              autoFocus
                            /> : null}
                          </Grid>
                          <Grid item xs={4} sm={4}>
                            {this.state.temprestaurantDetails.lat || this.state.temprestaurantDetails.lat === '' ? <TextField
                              autoComplete="lat"
                              value={this.state.temprestaurantDetails.lat}
                              name="lat"
                              //variant="outlined"
                              required
                              fullWidth
                              id="lat"
                              onChange={this.handleChangeInputForm}
                              label="Latitude"
                              autoFocus
                            /> : null}
                          </Grid>
                          <Grid item xs={4} sm={4}>
                            {this.state.temprestaurantDetails.long || this.state.temprestaurantDetails.long === '' ? <TextField
                              autoComplete="long"
                              name="long"
                              //variant="outlined"
                              value={this.state.temprestaurantDetails.long}
                              required
                              fullWidth
                              id="long"
                              onChange={this.handleChangeInputForm}
                              label="Longitude"
                              autoFocus
                            /> : null}
                          </Grid>
                          <Grid item xs={4} sm={4}>
                            {this.state.temprestaurantDetails.mobile || this.state.temprestaurantDetails.mobile === '' ? <TextField
                              autoComplete="mobile"
                              name="mobile"
                              //variant="outlined"
                              required
                              fullWidth
                              value={this.state.temprestaurantDetails.mobile}
                              id="mobile"
                              onChange={this.handleChangeInputForm}
                              label="Mobile"
                              autoFocus
                            /> : null}
                          </Grid>
                          {/* <Grid item xs={4} sm={4}>
                            {this.state.temprestaurantDetails.rating || this.state.temprestaurantDetails.rating === '' ? <TextField
                              autoComplete="rating"
                              name="rating"
                              //variant="outlined"
                              required
                              fullWidth
                              value={this.state.temprestaurantDetails.rating}
                              id="rating"
                              onChange={this.handleChangeInputForm}
                              label="Rating"
                              autoFocus
                            /> : null}
                          </Grid> */}

                          <Grid item xs={4} sm={4}>
                            {this.state.temprestaurantDetails.openTime || this.state.temprestaurantDetails.openTime === '' ? <TextField
                              autoComplete="openTime"
                              name="openTime"
                              //variant="outlined"
                              required
                              fullWidth
                              value={this.state.temprestaurantDetails.openTime}
                              id="openTime"
                              onChange={this.handleChangeInputForm}
                              label="OpenTime"
                              autoFocus
                            /> : null}
                          </Grid>

                          <Grid item xs={4} sm={4}>
                            {this.state.temprestaurantDetails.closeTime || this.state.temprestaurantDetails.closeTime === '' ? <TextField
                              autoComplete="closeTime"
                              name="closeTime"
                              //variant="outlined"
                              required
                              fullWidth
                              value={this.state.temprestaurantDetails.closeTime}
                              id="closeTime"
                              onChange={this.handleChangeInputForm}
                              label="CloseTime"
                              autoFocus
                            /> : null}
                          </Grid>

                          <Grid item xs={12} sm={12}></Grid>
                          <Grid item xs={4} sm={4}></Grid>
                          <Grid item xs={4} sm={4}>
                            <Button
                              type="button"
                              fullWidth
                              variant="contained"
                              color="primary"
                              onClick={() => this.updateRestaurant()}
                              className={classes.submit}
                            >
                              Update
                            </Button>
                          </Grid>
                          <Grid item xs={4} sm={4}></Grid>
                        </Grid>


                      </form>
                      : null
                  }

                </ExpansionPanelDetails>
              </ExpansionPanel>
            </Grid>
          </div>

          <Grid item xs={3}>
          </Grid>
          <Grid item xs={7}></Grid>
          <Grid item xs={2}>
            <Button variant="contained" color="primary" className={classes.button} onClick={() => this.handleClickOpen()} >
              Add Category
            </Button>

          </Grid>
          <Grid item xs={12}>

            {
              restaurantDetails && restaurantDetails.menuList ? restaurantDetails.menuList.map((data, index) => (
                <ExpansionPanel key={index}>
                  <ExpansionPanelSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                  >
                    <Typography className={classes.heading}>{data.name}

                    </Typography>
                    <Typography className={classes.secondaryHeading}>
                      <Button size="small" color="primary" styles={{ fload: 'right' }} data={data} onClick={(e) => this.handleUpdateCategoryOpen(e,data)}>
                        Update
                      </Button>
                      <Button size="small" color="primary" styles={{ fload: 'right' }} onClick={(e) => this.disableCategory(e,data)}>
                        {data.status ? 'Disable' : 'Enable'}
                      </Button>
                      <Button size="small" color="primary" styles={{ fload: 'right' }} onClick={(e) => this.deleteCategory(e,data)}>
                        Delete
                      </Button>
                    </Typography>
                  </ExpansionPanelSummary>
                  <ExpansionPanelDetails>

                    <Grid container >
                      <Grid item xs={10} />
                      <Grid item xs={2}>
                        <Button variant="contained"
                          color="primary"
                          onClick={() => this.handleClickItemOpen(data)}
                          className={classes.button} >
                          Add Item
                    </Button>
                      </Grid>
                      {
                        data.itemList ? data.itemList.map((tempdata, tempindex) => (
                          <Grid item xs={3} key={tempindex} >
                            <Card className={classes.card}>
                              <CardActionArea>

                                <CardContent>
                                  <Typography gutterBottom variant="h5" component="h2">
                                    {tempdata.title+"       "} {`               $${tempdata.price}`}
                                  </Typography>
                                  <Typography variant="body2" color="textSecondary" component="p">
                                    {tempdata.desc ? tempdata.desc : 'NA'}
                                  </Typography>
                                </CardContent>
                              </CardActionArea>
                              <CardActions>
                                <Button size="small" color="primary" onClick={() => this.deleteItem(tempdata.id)}>
                                  Delete
                                </Button>
                                <Button size="small" color="primary" onClick={() => this.disableItem(tempdata.id)}>
                                  {tempdata.status ? "Disable" : "Enable"}
                                </Button>
                                <Button size="small" color="primary" onClick={() => this.handleClickItemOpenUpdate(tempdata)}>
                                  update
                                </Button>
                              </CardActions>
                            </Card>
                          </Grid>
                        )) : null
                      }
                    </Grid>
                  </ExpansionPanelDetails>
                </ExpansionPanel>
              )) : null
            }

          </Grid>
        </Grid>
        <div style={{ 'marginTop': '40px' }}></div>
        <Grid container >

          <Grid item xs={12}>
            <ExpansionPanel >
              <ExpansionPanelSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
              >
                <Typography className={classes.heading}>Slider Images
                    </Typography>
              </ExpansionPanelSummary>
              <ExpansionPanelDetails>
                <Grid container >
                  <Grid item xs={10}></Grid>
                  <Grid item xs={2}>
                    <input
                      accept="image/*"
                      className={classes.input}
                      style={{ display: 'none' }}
                      id="raised-button-file"
                      name={restaurantDetails && restaurantDetails.id ? restaurantDetails.id : "lasdkjflasdkjf"}
                      onChange={this.onChangeImageFile}
                      type="file"
                    />
                    <label htmlFor="raised-button-file">
                      <Button variant="contained" color="primary" component="span" className={classes.button}>
                        Upload
                      </Button>
                    </label>
                  </Grid>
                  {
                    restaurantDetails && restaurantDetails.imageList ? restaurantDetails.imageList.map((tempdata, tempindex1) => (
                      <Grid item xs={3} key={tempindex1} >
                        <Card className={classes.card}>
                          <CardMedia
                            className={classes.media}
                            image={restaurantDetails.imageUrl + tempdata}
                            title="Contemplative Reptile"
                          />
                          <CardActions>
                            <Button size="small" color="primary"
                              onClick={() => this.deleteImage(tempdata)}
                            >
                              Delete
                          </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    )) : null
                  }
                </Grid>
              </ExpansionPanelDetails>
            </ExpansionPanel>
          </Grid>
        </Grid>

        <div style={{ 'marginTop': '40px' }}></div>
        <Grid container >

          <Grid item xs={12}>
            <ExpansionPanel >
              <ExpansionPanelSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1a-content"
                id="panel1a-header"
              >
                <Typography className={classes.heading}>Restaurant Logo
                </Typography>
              </ExpansionPanelSummary>
              <ExpansionPanelDetails>
                <Grid container >
                  <Grid item xs={10}></Grid>
                  <Grid item xs={2}>
                    <input
                      accept="image/*"
                      className={classes.input}
                      style={{ display: 'none' }}
                      id="raised-button-file1"
                      name={restaurantDetails && restaurantDetails.id ? restaurantDetails.id : ""}
                      onChange={this.onChangeImageFileLogo}
                      type="file"
                    />
                    <label htmlFor="raised-button-file1">
                      <Button variant="contained" color="primary" component="span" className={classes.button}>
                        Update new logo1111
                      </Button>
                    </label>
                  </Grid>
                  {
                    restaurantDetails ?
                      <Grid item xs={3}  >
                        <Card className={classes.card}>
                          <CardMedia
                            className={classes.media}
                            image={restaurantDetails.imageUrl + restaurantDetails.logo}
                            title="Contemplative Reptile"
                          />
                        </Card>
                      </Grid>
                     : null
                  }
                </Grid>
              </ExpansionPanelDetails>
            </ExpansionPanel>
          </Grid>
        </Grid>
        <Dialog open={this.state.restaurantModal} onClose={this.handleClose} TransitionComponent={Transition}>
          <AppBar className={classes.appBar}>
            <Toolbar>
              <IconButton edge="start" color="inherit" onClick={this.handleClose} aria-label="close">
                <CloseIcon />
              </IconButton>
              <Typography variant="h6" className={classes.title}>
                Add New Category
            </Typography>
              {/* <Button color="inherit" onClick={this.handleClose}>
                Cancel
            </Button> */}
            </Toolbar>
          </AppBar>
          <Container component="main" maxWidth="xs">
            <CssBaseline />
            <div className={classes.paper}>
              <form className={classes.form} style={{ height: '171px' }}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      autoComplete="name"
                      name="name"
                      //variant="outlined"
                      required
                      fullWidth
                      id="name"
                      onChange={this.handleChangeInput}
                      label="Name"
                      autoFocus
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}></Grid>
                  <Grid item xs={12} sm={12}></Grid>
                </Grid>
                <Button
                  type="button"
                  fullWidth
                  variant="contained"
                  color="primary"
                  onClick={() => this.handleSubmit()}
                  className={classes.submit}
                >
                  Save
                </Button>

              </form>
            </div>
          </Container>
        </Dialog>
        <Dialog open={this.state.categoryUpdateModal} onClose={this.handleUpdateCategoryClose} TransitionComponent={Transition}>
          <AppBar className={classes.appBar}>
            <Toolbar>
              <IconButton edge="start" color="inherit" onClick={this.handleUpdateCategoryClose} aria-label="close">
                <CloseIcon />
              </IconButton>
              <Typography variant="h6" className={classes.title}>
                Update New Category
            </Typography>
              {/* <Button color="inherit" onClick={this.handleClose}>
                Cancel
            </Button> */}
            </Toolbar>
          </AppBar>
          <Container component="main" maxWidth="xs">
            <CssBaseline />
            <div className={classes.paper}>
              <form className={classes.form} style={{ height: '171px' }}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      autoComplete="name"
                      name="name"
                      //variant="outlined"
                      required
                      fullWidth
                      id="name"
                      value={this.state.updateCatogryData.name}
                      onChange={this.handleChangeCategoryUpdate}
                      label="Name"
                      autoFocus
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}></Grid>
                  <Grid item xs={12} sm={12}></Grid>
                </Grid>
                <Button
                  type="button"
                  fullWidth
                  variant="contained"
                  color="primary"
                  onClick={() => this.handleSubmitUpdateCategory()}
                  className={classes.submit}
                >
                  Save
                </Button>

              </form>
            </div>
          </Container>
        </Dialog>
        <Dialog fullScreen open={this.state.itemModal} onClose={this.handleItemClose} TransitionComponent={Transition}>
          <AppBar className={classes.appBar}>
            <Toolbar>
              <IconButton edge="start" color="inherit" onClick={this.handleItemClose} aria-label="close">
                <CloseIcon />
              </IconButton>
              <Typography variant="h6" className={classes.title}>
                Add New Item
            </Typography>
              <Button color="inherit" onClick={this.handleItemClose}>
                Cancel
            </Button>
            </Toolbar>
          </AppBar>
          <Container component="main" maxWidth="xs">
            <CssBaseline />
            <div className={classes.paper}>
              <Typography component="h1" variant="h5">
                Add Item
              </Typography>
              <form className={classes.form}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      autoComplete=""
                      name="itemtitle"
                      required
                      fullWidth
                      id="itemtitle"
                      onChange={this.handleChangeInput}
                      label="Title"
                      autoFocus
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      required
                      fullWidth
                      id="itemdesc"
                      name="itemdesc"
                      label="Description"
                      autoComplete=""
                      onChange={this.handleChangeInput}
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      required
                      fullWidth
                      id="itemprice"
                      name="itemprice"
                      label="Price"
                      autoComplete=""
                      onChange={this.handleChangeInput}
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    Item Availability
                  </Grid>
                  <Grid item xs={12} sm={12}>

                    {
                      this.state.days ? this.state.days.map((tempdays, index) => (
                        <FormControlLabel key={index}
                          control={
                            <Checkbox
                              checked={tempdays.isCheck}
                              index={index}
                              onChange={this.updateDayAvailibility}
                              value={tempdays.daynumber}
                              color="primary"
                            />
                          }
                          label={tempdays.dayname}
                        />
                      )) : null
                    }
                  </Grid>


                  <Grid item xs={12}></Grid>
                </Grid>
                <Button
                  type="button"
                  fullWidth
                  variant="contained"
                  color="primary"
                  onClick={() => this.handleItemSubmit()}
                  className={classes.submit}
                >
                  Save
                </Button>
              </form>
            </div>
          </Container>
        </Dialog>
        <Dialog fullScreen open={this.state.itemModalUpdate} onClose={this.handleItemCloseUpdate} TransitionComponent={Transition}>
          <AppBar className={classes.appBar}>
            <Toolbar>
              <IconButton edge="start" color="inherit" onClick={this.handleItemCloseUpdate} aria-label="close">
                <CloseIcon />
              </IconButton>
              <Typography variant="h6" className={classes.title}>
                Update New Item
            </Typography>
              <Button color="inherit" onClick={this.handleItemCloseUpdate}>
                Cancel
            </Button>
            </Toolbar>
          </AppBar>
          <Container component="main" maxWidth="xs">
            <CssBaseline />
            <div className={classes.paper}>
              <Typography component="h1" variant="h5">
                Update Item
              </Typography>
              <form className={classes.form}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      autoComplete=""
                      name="title"
                      required
                      fullWidth
                      id="title"
                      value={this.state.updateitemData.title}
                      onChange={this.handleChangeItemUpdate}
                      label="Title"
                      autoFocus
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      required
                      fullWidth
                      id="desc"
                      name="desc"
                      label="Description"
                      value={this.state.updateitemData.desc}
                      autoComplete=""
                      onChange={this.handleChangeItemUpdate}
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      required
                      fullWidth
                      id="price"
                      name="price"
                      label="Price"
                      autoComplete=""
                      value={this.state.updateitemData.price}
                      onChange={this.handleChangeItemUpdate}
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    Item Availability
                  </Grid>
                  <Grid item xs={12} sm={12}>

                    {
                      this.state.days ? this.state.days.map((tempdays, index) => (
                        <FormControlLabel key={index}
                          control={
                            <Checkbox
                              checked={tempdays.isCheck}
                              index={index}
                              onChange={this.updateDayAvailibility}
                              value={tempdays.daynumber}
                              color="primary"
                            />
                          }
                          label={tempdays.dayname}
                        />
                      )) : null
                    }
                  </Grid>


                  <Grid item xs={12}></Grid>
                </Grid>
                <Button
                  type="button"
                  fullWidth
                  variant="contained"
                  color="primary"
                  onClick={() => this.handleItemSubmitUpdate()}
                  className={classes.submit}
                >
                  Save
                </Button>
              </form>
            </div>
          </Container>
        </Dialog>
      </>
    );

  }
}
function mapStateToProps(state) {
  console.log("state  ", state);

  const { users } = state;
  return {
    users
  };
}
export default connect(mapStateToProps)(withStyles(styles)(withRouter(RestaurantDetails)));
