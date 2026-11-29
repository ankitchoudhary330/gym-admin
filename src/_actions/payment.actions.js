import { paymentConstants } from '../_constants';
import { paymentService } from '../_services';
import { alertActions } from '.';
export const paymentActions = {
    addPayment,
    disablePayement,
    deletePayment,
    updatePayement,
    getPaymentList
};
function getPaymentList(data) {
    return dispatch => {
        dispatch(request());
        paymentService.getPaymentList(data)
            .then(
                payment => dispatch(success(payment)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: paymentConstants.GETALL_PAYMENT_REQUEST } }
    function success(payment) { return { type: paymentConstants.GETALL_PAYMENT_SUCCESS, payment } }
    function failure(error) { return { type: paymentConstants.GETALL_PAYMENT_FAILURE, error } }
}
function addPayment(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        paymentService.addPayment(data)
            .then(
                payment => {
                    dispatch(success(payment));
                    dispatch(this.getPaymentList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: paymentConstants.ADD_PAYMENT_REQUEST } }
    function success(payment) { return { type: paymentConstants.ADD_PAYMENT_SUCCESS, payment } }
    function failure(error) { return { type: paymentConstants.ADD_PAYMENT_FAILURE, error } }
}
function updatePayement(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        paymentService.updatePayement(data)
            .then(
                payment => {
                    dispatch(success(payment));
                    dispatch(this.getPaymentList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: paymentConstants.UPDATE_PAYMENT_REQUEST } }
    function success(payment) { return { type: paymentConstants.UPDATE_PAYMENT_SUCCESS, payment } }
    function failure(error) { return { type: paymentConstants.UPDATE_PAYMENT_FAILURE, error } }
}
function disablePayement(data) {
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
        paymentService.disablePayement(maintempdata)
            .then(
                payment => {
                    dispatch(success(payment));
                    dispatch(this.getPaymentList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: paymentConstants.DISABLE_PAYMENT_REQUEST } }
    function success(payment) { return { type: paymentConstants.DISABLE_PAYMENT_SUCCESS, payment } }
    function failure(error) { return { type: paymentConstants.DISABLE_PAYMENT_FAILURE, error } }
}
function deletePayment(data) {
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
        paymentService.deletePayment(maintempdata)
            .then(
                payment => {
                    dispatch(success(payment));
                    dispatch(this.getPaymentList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: paymentConstants.DELETE_PAYMENT_REQUEST } }
    function success(payment) { return { type: paymentConstants.DELETE_PAYMENT_SUCCESS, payment } }
    function failure(error) { return { type: paymentConstants.DELETE_PAYMENT_FAILURE, error } }
}
