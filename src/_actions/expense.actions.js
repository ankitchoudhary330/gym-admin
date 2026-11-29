import { expenseConstants } from '../_constants';
import { expenseService } from '../_services';
import { alertActions } from '.';
export const expenseActions = {
    addExpense,
    disableExpense,
    deleteExpense,
    updateExpense,
    getExpenseList
};
function getExpenseList(data) {
    return dispatch => {
        dispatch(request());
        expenseService.getExpenseList(data)
            .then(
                expense => dispatch(success(expense)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: expenseConstants.GETALL_EXPENSE_REQUEST } }
    function success(expense) { return { type: expenseConstants.GETALL_EXPENSE_SUCCESS, expense } }
    function failure(error) { return { type: expenseConstants.GETALL_EXPENSE_FAILURE, error } }
}
function addExpense(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        expenseService.addExpense(data)
            .then(
                expense => {
                    dispatch(success(expense));
                    dispatch(this.getExpenseList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: expenseConstants.ADD_EXPENSE_REQUEST } }
    function success(expense) { return { type: expenseConstants.ADD_EXPENSE_SUCCESS, expense } }
    function failure(error) { return { type: expenseConstants.ADD_EXPENSE_FAILURE, error } }
}
function updateExpense(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        expenseService.updateExpense(data)
            .then(
                expense => {
                    dispatch(success(expense));
                    dispatch(this.getExpenseList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: expenseConstants.UPDATE_EXPENSE_REQUEST } }
    function success(expense) { return { type: expenseConstants.UPDATE_EXPENSE_SUCCESS, expense } }
    function failure(error) { return { type: expenseConstants.UPDATE_EXPENSE_FAILURE, error } }
}
function disableExpense(data) {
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
        expenseService.disableExpense(maintempdata)
            .then(
                expense => {
                    dispatch(success(expense));
                    dispatch(this.getExpenseList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: expenseConstants.DISABLE_EXPENSE_REQUEST } }
    function success(expense) { return { type: expenseConstants.DISABLE_EXPENSE_SUCCESS, expense } }
    function failure(error) { return { type: expenseConstants.DISABLE_EXPENSE_FAILURE, error } }
}
function deleteExpense(data) {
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
        expenseService.deleteExpense(maintempdata)
            .then(
                expense => {
                    dispatch(success(expense));
                    dispatch(this.getExpenseList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: expenseConstants.DELETE_EXPENSE_REQUEST } }
    function success(expense) { return { type: expenseConstants.DELETE_EXPENSE_SUCCESS, expense } }
    function failure(error) { return { type: expenseConstants.DELETE_EXPENSE_FAILURE, error } }
}
