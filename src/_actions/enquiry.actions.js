import { enquiryConstants } from '../_constants';
import { enquiryService } from '../_services';
import { alertActions } from '.';
export const enquiryActions = {
    addEnquiry,
    disableEnquiry,
    deleteEnquiry,
    updateEnquiry,
    getEnquiryList
};
function getEnquiryList(data) {
    return dispatch => {
        dispatch(request());
        enquiryService.getEnquiryList(data)
            .then(
                enquiry => dispatch(success(enquiry)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: enquiryConstants.GETALL_ENQUIRY_REQUEST } }
    function success(enquiry) { return { type: enquiryConstants.GETALL_ENQUIRY_SUCCESS, enquiry } }
    function failure(error) { return { type: enquiryConstants.GETALL_ENQUIRY_FAILURE, error } }
}
function addEnquiry(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        enquiryService.addEnquiry(data)
            .then(
                enquiry => {
                    dispatch(success(enquiry));
                    dispatch(this.getEnquiryList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: enquiryConstants.ADD_ENQUIRY_REQUEST } }
    function success(enquiry) { return { type: enquiryConstants.ADD_ENQUIRY_SUCCESS, enquiry } }
    function failure(error) { return { type: enquiryConstants.ADD_ENQUIRY_FAILURE, error } }
}
function updateEnquiry(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        enquiryService.updateEnquiry(data)
            .then(
                enquiry => {
                    dispatch(success(enquiry));
                    dispatch(this.getEnquiryList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: enquiryConstants.UPDATE_ENQUIRY_REQUEST } }
    function success(enquiry) { return { type: enquiryConstants.UPDATE_ENQUIRY_SUCCESS, enquiry } }
    function failure(error) { return { type: enquiryConstants.UPDATE_ENQUIRY_FAILURE, error } }
}
function disableEnquiry(data) {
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
        enquiryService.disableEnquiry(maintempdata)
            .then(
                enquiry => {
                    dispatch(success(enquiry));
                    dispatch(this.getEnquiryList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: enquiryConstants.DISABLE_ENQUIRY_REQUEST } }
    function success(enquiry) { return { type: enquiryConstants.DISABLE_ENQUIRY_SUCCESS, enquiry } }
    function failure(error) { return { type: enquiryConstants.DISABLE_ENQUIRY_FAILURE, error } }
}
function deleteEnquiry(data) {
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
        enquiryService.deleteEnquiry(maintempdata)
            .then(
                enquiry => {
                    dispatch(success(enquiry));
                    dispatch(this.getEnquiryList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: enquiryConstants.DELETE_ENQUIRY_REQUEST } }
    function success(enquiry) { return { type: enquiryConstants.DELETE_ENQUIRY_SUCCESS, enquiry } }
    function failure(error) { return { type: enquiryConstants.DELETE_ENQUIRY_FAILURE, error } }
}
