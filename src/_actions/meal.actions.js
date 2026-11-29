import { mealConstants } from '../_constants';
import { mealService } from '../_services';
import { alertActions } from '.';
export const mealActions = {
    addMeal,
    disableMeal,
    deleteMeal,
    updateMeal,
    getAllMeal,
    getMealList
};
function getMealList(data) {
    return dispatch => {
        dispatch(request());
        mealService.getMealList(data)
            .then(
                meal => dispatch(success(meal)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: mealConstants.GETALL_MEAL_REQUEST } }
    function success(meal) { return { type: mealConstants.GETALL_MEAL_SUCCESS, meal } }
    function failure(error) { return { type: mealConstants.GETALL_MEAL_FAILURE, error } }
}
function getAllMeal(data) {
    return dispatch => {
        dispatch(request());
        mealService.getAllMeal(data)
            .then(
                meal => {
                    let returnResppnse=
                    meal.getAllMeal?meal.getAllMeal.map(user => ({ value: user.id, label: user.name})):[];
                    let newRespnse={...meal,getAllMeal:returnResppnse}
                    dispatch(success(newRespnse))
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: mealConstants.GETALL_OPT_MEAL_REQUEST } }
    function success(meal) { return { type: mealConstants.GETALL_OPT_MEAL_SUCCESS, meal } }
    function failure(error) { return { type: mealConstants.GETALL_OPT_MEAL_FAILURE, error } }
}
function addMeal(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        mealService.addMeal(data)
            .then(
                meal => {
                    dispatch(success(meal));
                    dispatch(this.getMealList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: mealConstants.ADD_MEAL_REQUEST } }
    function success(meal) { return { type: mealConstants.ADD_MEAL_SUCCESS, meal } }
    function failure(error) { return { type: mealConstants.ADD_MEAL_FAILURE, error } }
}
function updateMeal(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        mealService.updateMeal(data)
            .then(
                meal => {
                    dispatch(success(meal));
                    dispatch(this.getMealList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: mealConstants.UPDATE_MEAL_REQUEST } }
    function success(meal) { return { type: mealConstants.UPDATE_MEAL_SUCCESS, meal } }
    function failure(error) { return { type: mealConstants.UPDATE_MEAL_FAILURE, error } }
}
function disableMeal(data) {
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
        mealService.disableMeal(maintempdata)
            .then(
                meal => {
                    dispatch(success(meal));
                    dispatch(this.getMealList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: mealConstants.DISABLE_MEAL_REQUEST } }
    function success(meal) { return { type: mealConstants.DISABLE_MEAL_SUCCESS, meal } }
    function failure(error) { return { type: mealConstants.DISABLE_MEAL_FAILURE, error } }
}
function deleteMeal(data) {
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
        mealService.deleteMeal(maintempdata)
            .then(
                meal => {
                    dispatch(success(meal));
                    dispatch(this.getMealList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: mealConstants.DELETE_MEAL_REQUEST } }
    function success(meal) { return { type: mealConstants.DELETE_MEAL_SUCCESS, meal } }
    function failure(error) { return { type: mealConstants.DELETE_MEAL_FAILURE, error } }
}
