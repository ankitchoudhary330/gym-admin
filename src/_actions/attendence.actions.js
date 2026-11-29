import { attendenceConstants } from '../_constants';
import { attendenceService } from '../_services';
import { alertActions } from '.';
export const attendenceActions = {
    addAttendence,
    disableAttendence,
    deleteAttendence,
    updateAttendence,
    getAllAttendence,
    getAttendenceList
};
function getAttendenceList(data) {
    return dispatch => {
        dispatch(request());
        attendenceService.getAttendenceList(data)
            .then(
                
                attendence => dispatch(success(attendence)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: attendenceConstants.GETALL_ATTENDENCE_REQUEST } }
    function success(attendence) { return { type: attendenceConstants.GETALL_ATTENDENCE_SUCCESS, attendence } }
    function failure(error) { return { type: attendenceConstants.GETALL_ATTENDENCE_FAILURE, error } }
}
function getAllAttendence(data) {
    return dispatch => {
        dispatch(request());
        attendenceService.getAllAttendence(data)
            .then(
                attendence => {
                    let returnResppnse=
                    attendence.getAllAttendence?attendence.getAllAttendence.map(user => ({ value: user.id, label: user.name})):[];
                    let newRespnse={...attendence,getAllAttendence:returnResppnse}
                    dispatch(success(newRespnse))
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: attendenceConstants.GETALL_OPT_ATTENDENCE_REQUEST } }
    function success(attendence) { return { type: attendenceConstants.GETALL_OPT_ATTENDENCE_SUCCESS, attendence } }
    function failure(error) { return { type: attendenceConstants.GETALL_OPT_ATTENDENCE_FAILURE, error } }
}
function addAttendence(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        attendenceService.addAttendence(data)
            .then(
                attendence => {
                    dispatch(success(attendence));
                    dispatch(this.getAttendenceList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: attendenceConstants.ADD_ATTENDENCE_REQUEST } }
    function success(attendence) { return { type: attendenceConstants.ADD_ATTENDENCE_SUCCESS, attendence } }
    function failure(error) { return { type: attendenceConstants.ADD_ATTENDENCE_FAILURE, error } }
}
function updateAttendence(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        attendenceService.updateAttendence(data)
            .then(
                attendence => {
                    dispatch(success(attendence));
                    dispatch(this.getAttendenceList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: attendenceConstants.UPDATE_ATTENDENCE_REQUEST } }
    function success(attendence) { return { type: attendenceConstants.UPDATE_ATTENDENCE_SUCCESS, attendence } }
    function failure(error) { return { type: attendenceConstants.UPDATE_ATTENDENCE_FAILURE, error } }
}
function disableAttendence(data) {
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
        attendenceService.disableAttendence(maintempdata)
            .then(
                attendence => {
                    dispatch(success(attendence));
                    dispatch(this.getAttendenceList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: attendenceConstants.DISABLE_ATTENDENCE_REQUEST } }
    function success(attendence) { return { type: attendenceConstants.DISABLE_ATTENDENCE_SUCCESS, attendence } }
    function failure(error) { return { type: attendenceConstants.DISABLE_ATTENDENCE_FAILURE, error } }
}
function deleteAttendence(data) {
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
        attendenceService.deleteAttendence(maintempdata)
            .then(
                attendence => {
                    dispatch(success(attendence));
                    dispatch(this.getAttendenceList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: attendenceConstants.DELETE_ATTENDENCE_REQUEST } }
    function success(attendence) { return { type: attendenceConstants.DELETE_ATTENDENCE_SUCCESS, attendence } }
    function failure(error) { return { type: attendenceConstants.DELETE_ATTENDENCE_FAILURE, error } }
}
