import { planConstants } from '../_constants';
import { planService } from '../_services';
import { alertActions } from '.';
export const planActions = {
    addPlan,
    disablePlan,
    deletePlan,
    updatePlan,
    getAllPlan,
    getPlanList
};
function getPlanList(data) {
    return dispatch => {
        dispatch(request());
        planService.getPlanList(data)
            .then(
                plan => dispatch(success(plan)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: planConstants.GETALL_PLAN_REQUEST } }
    function success(plan) { return { type: planConstants.GETALL_PLAN_SUCCESS, plan } }
    function failure(error) { return { type: planConstants.GETALL_PLAN_FAILURE, error } }
}
function getAllPlan(data) {
    return dispatch => {
        dispatch(request());
        planService.getAllPlan(data)
            .then(
                plan => {
                    let returnResppnse=
                    plan.getAllPlan?plan.getAllPlan.map(user => ({ value: user.id, label: user.name})):[];
                    let newRespnse={...plan,getAllPlan:returnResppnse}
                    dispatch(success(newRespnse))
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: planConstants.GETALL_OPT_PLAN_REQUEST } }
    function success(plan) { return { type: planConstants.GETALL_OPT_PLAN_SUCCESS, plan } }
    function failure(error) { return { type: planConstants.GETALL_OPT_PLAN_FAILURE, error } }
}
function addPlan(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        planService.addPlan(data)
            .then(
                plan => {
                    dispatch(success(plan));
                    dispatch(this.getPlanList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: planConstants.ADD_PLAN_REQUEST } }
    function success(plan) { return { type: planConstants.ADD_PLAN_SUCCESS, plan } }
    function failure(error) { return { type: planConstants.ADD_PLAN_FAILURE, error } }
}
function updatePlan(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        planService.updatePlan(data)
            .then(
                plan => {
                    dispatch(success(plan));
                    dispatch(this.getPlanList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: planConstants.UPDATE_PLAN_REQUEST } }
    function success(plan) { return { type: planConstants.UPDATE_PLAN_SUCCESS, plan } }
    function failure(error) { return { type: planConstants.UPDATE_PLAN_FAILURE, error } }
}
function disablePlan(data) {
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
        planService.disablePlan(maintempdata)
            .then(
                plan => {
                    dispatch(success(plan));
                    dispatch(this.getPlanList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: planConstants.DISABLE_PLAN_REQUEST } }
    function success(plan) { return { type: planConstants.DISABLE_PLAN_SUCCESS, plan } }
    function failure(error) { return { type: planConstants.DISABLE_PLAN_FAILURE, error } }
}
function deletePlan(data) {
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
        planService.deletePlan(maintempdata)
            .then(
                plan => {
                    dispatch(success(plan));
                    dispatch(this.getPlanList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: planConstants.DELETE_PLAN_REQUEST } }
    function success(plan) { return { type: planConstants.DELETE_PLAN_SUCCESS, plan } }
    function failure(error) { return { type: planConstants.DELETE_PLAN_FAILURE, error } }
}
