import { dietConstants } from '../_constants';
import { dietService } from '../_services';
import { alertActions } from '.';
export const dietActions = {
    addDiet,
    disableDiet,
    deleteDiet,
    updateDiet,
    getDietList
};
function getDietList(data) {
    return dispatch => {
        dispatch(request());
        dietService.getDietList(data)
            .then(
                diet => dispatch(success(diet)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: dietConstants.GETALL_DIET_REQUEST } }
    function success(diet) { return { type: dietConstants.GETALL_DIET_SUCCESS, diet } }
    function failure(error) { return { type: dietConstants.GETALL_DIET_FAILURE, error } }
}
function addDiet(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        dietService.addDiet(data)
            .then(
                diet => {
                    dispatch(success(diet));
                    dispatch(this.getDietList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: dietConstants.ADD_DIET_REQUEST } }
    function success(diet) { return { type: dietConstants.ADD_DIET_SUCCESS, diet } }
    function failure(error) { return { type: dietConstants.ADD_DIET_FAILURE, error } }
}
function updateDiet(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        dietService.updateDiet(data)
            .then(
                diet => {
                    dispatch(success(diet));
                    dispatch(this.getDietList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: dietConstants.UPDATE_DIET_REQUEST } }
    function success(diet) { return { type: dietConstants.UPDATE_DIET_SUCCESS, diet } }
    function failure(error) { return { type: dietConstants.UPDATE_DIET_FAILURE, error } }
}
function disableDiet(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    let maintempdata = {
        id:data.id
    }
    return dispatch => {
        dispatch(request());
        dietService.disableDiet(maintempdata)
            .then(
                diet => {
                    dispatch(success(diet));
                    dispatch(this.getDietList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: dietConstants.DISABLE_DIET_REQUEST } }
    function success(diet) { return { type: dietConstants.DISABLE_DIET_SUCCESS, diet } }
    function failure(error) { return { type: dietConstants.DISABLE_DIET_FAILURE, error } }
}
function deleteDiet(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    let maintempdata = {
        id:data.id
    }
    return dispatch => {
        dispatch(request());
        dietService.deleteDiet(maintempdata)
            .then(
                diet => {
                    dispatch(success(diet));
                    dispatch(this.getDietList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: dietConstants.DELETE_DIET_REQUEST } }
    function success(diet) { return { type: dietConstants.DELETE_DIET_SUCCESS, diet } }
    function failure(error) { return { type: dietConstants.DELETE_DIET_FAILURE, error } }
}
