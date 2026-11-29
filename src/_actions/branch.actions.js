import { branchConstants } from '../_constants';
import { branchService } from '../_services';
import { store } from '../_helpers';
import { alertActions } from './';

export const branchActions = {
    getAllBranch,
    getBranchMenu,
    getNearBranch,
    getBranchDetails,
    getMenuDetails,
    checkExtra,
    checkAttribute,
    makeFav,
    getFavBranch
};
function getAllBranch(data) {
    return dispatch => {
        dispatch(request());
        branchService.getAllBranch(data)
            .then(
                branch => dispatch(success(branch)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
              }
            );
    };
    function request() { return { type: branchConstants.GETALL_BRANCH_REQUEST } }
    function success(branch) { return { type: branchConstants.GETALL_BRANCH_SUCCESS, branch } }
    function failure(error) { return { type: branchConstants.GETALL_BRANCH_FAILURE, error } }
}

function getNearBranch(data) {
    return dispatch => {
        dispatch(request());
        branchService.getNearBranch(data)
            .then(
                branch => dispatch(success(branch)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
              }
            );
    };
    function request() { return { type: branchConstants.GETNEAR_BRANCH_REQUEST } }
    function success(branch) { return { type: branchConstants.GETNEAR_BRANCH_SUCCESS, branch } }
    function failure(error) { return { type: branchConstants.GETNEAR_BRANCH_FAILURE, error } }
}

function getBranchMenu(data) {
    return dispatch => {
        dispatch(request());
        branchService.getBranchMenu(data)
            .then(
                branch => dispatch(success(branch)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
              }
            );
    };
    function request() { return { type: branchConstants.GET_BRANCH_MENU_REQUEST } }
    function success(branch) { return { type: branchConstants.GET_BRANCH_MENU_SUCCESS, branch } }
    function failure(error) { return { type: branchConstants.GET_BRANCH_MENU_FAILURE, error } }
}

function makeFav(data) {
    let reqdata={
        branch_id:data.branch_id
    }
    return dispatch => {
        dispatch(request());
        branchService.makeFav(data)
            .then(
                branch =>{ 
                    dispatch(success(branch));
                    dispatch(this.getBranchMenu(reqdata));
                },
                error => {
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: branchConstants.MAKE_BRANCH_FAV_REQUEST } }
    function success(branch) { return { type: branchConstants.MAKE_BRANCH_FAV_SUCCESS, branch } }
    function failure(error) { return { type: branchConstants.MAKE_BRANCH_FAV_FAILURE, error } }
}


function getMenuDetails(data) {
    return dispatch => {
        dispatch(request());
        branchService.getMenuDetails(data)
            .then(
                branch => dispatch(success(branch)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
              }
            );
    };
    function request() { return { type: branchConstants.GET_MENU_DETAILS_REQUEST } }
    function success(branch) { return { type: branchConstants.GET_MENU_DETAILS_SUCCESS, branch } }
    function failure(error) { return { type: branchConstants.GET_MENU_DETAILS_FAILURE, error } }
}

function getBranchDetails(data) {
    return dispatch => {
        dispatch(request());
        branchService.getBranchDetails(data)
            .then(
                branch => dispatch(success(branch)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
              }
            );
    };
    function request() { return { type: branchConstants.GET_BRANCH_DETAILS_REQUEST } }
    function success(branch) { return { type: branchConstants.GET_BRANCH_DETAILS_SUCCESS, branch } }
    function failure(error) { return { type: branchConstants.GET_BRANCH_DETAILS_FAILURE, error } }
}

function getFavBranch(data) {
    return dispatch => {
        dispatch(request());
        branchService.getFavBranch(data)
            .then(
                branch => dispatch(success(branch)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
              }
            );
    };
    function request() { return { type: branchConstants.GET_BRANCH_FAV_REQUEST } }
    function success(branch) { return { type: branchConstants.GET_BRANCH_FAV_SUCCESS, branch } }
    function failure(error) { return { type: branchConstants.GET_BRANCH_FAV_FAILURE, error } }
}
function checkExtra(data) {
    return dispatch => {
        let branch=store.getState().branch;
        let menuDetails=store.getState().branch.menuDetails;
        let extras=menuDetails.extras;
        let getExtra=extras.find((temp)=>temp.id===data.id);
        getExtra['isCheck']= (getExtra.isCheck===false || getExtra.isCheck===undefined)? true:false;
        dispatch(success(branch));
    };
    function success(branch) { return { type: branchConstants.GET_MENU_DETAILS_SUCCESS, branch } }
}

function checkAttribute(data) {
    return dispatch => {
        let attributesAction =data.attributes;
        let optionsAction =data.options;
        let branch=store.getState().branch;
        let menuDetails=store.getState().branch.menuDetails;
        let attributes=menuDetails.attributes;
        let getAttribute=attributes.find((attributestemp)=>attributestemp.menu_attribute_id===attributesAction.menu_attribute_id);
        let getOption=getAttribute.options.find((temp)=>temp.id===optionsAction.id);

        if(getAttribute.type==="S"){
            getAttribute.options.map(function(opeption){
              return  opeption['isCheck']=false;
            })
            getOption['isCheck']= true;

        }else{
            getOption['isCheck']= (getOption.isCheck===false || getOption.isCheck===undefined)? true:false;
        }
        dispatch(success(branch));
    };
    function success(branch) { return { type: branchConstants.GET_MENU_DETAILS_SUCCESS, branch } }
}