import { exerciseConstants } from '../_constants';
import { exerciseService } from '../_services';
import { alertActions } from '.';
export const exerciseActions = {
    addExercise,
    disableExercise,
    deleteExercise,
    updateExercise,
    getAllExercise,
    getExerciseList
};
function getExerciseList(data) {
    return dispatch => {
        dispatch(request());
        exerciseService.getExerciseList(data)
            .then(
                exercise => dispatch(success(exercise)),
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: exerciseConstants.GETALL_EXERCISE_REQUEST } }
    function success(exercise) { return { type: exerciseConstants.GETALL_EXERCISE_SUCCESS, exercise } }
    function failure(error) { return { type: exerciseConstants.GETALL_EXERCISE_FAILURE, error } }
}
function getAllExercise(data) {
    return dispatch => {
        dispatch(request());
        exerciseService.getAllExercise(data)
            .then(
                exercise => {
                    let returnResppnse=
                    exercise.getAllExercise?exercise.getAllExercise.map(user => ({ value: user.id, label: user.name})):[];
                    let newRespnse={...exercise,getAllExercise:returnResppnse}
                    dispatch(success(newRespnse))
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: exerciseConstants.GETALL_OPT_EXERCISE_REQUEST } }
    function success(exercise) { return { type: exerciseConstants.GETALL_OPT_EXERCISE_SUCCESS, exercise } }
    function failure(error) { return { type: exerciseConstants.GETALL_OPT_EXERCISE_FAILURE, error } }
}
function addExercise(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        exerciseService.addExercise(data)
            .then(
                exercise => {
                    dispatch(success(exercise));
                    dispatch(this.getExerciseList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: exerciseConstants.ADD_EXERCISE_REQUEST } }
    function success(exercise) { return { type: exerciseConstants.ADD_EXERCISE_SUCCESS, exercise } }
    function failure(error) { return { type: exerciseConstants.ADD_EXERCISE_FAILURE, error } }
}
function updateExercise(data) {
    let tempdata = {
        "keyWord": "",
        "pageNo": 1,
        "size": 10
    }
    return dispatch => {
        dispatch(request());
        exerciseService.updateExercise(data)
            .then(
                exercise => {
                    dispatch(success(exercise));
                    dispatch(this.getExerciseList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: exerciseConstants.UPDATE_EXERCISE_REQUEST } }
    function success(exercise) { return { type: exerciseConstants.UPDATE_EXERCISE_SUCCESS, exercise } }
    function failure(error) { return { type: exerciseConstants.UPDATE_EXERCISE_FAILURE, error } }
}
function disableExercise(data) {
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
        exerciseService.disableExercise(maintempdata)
            .then(
                exercise => {
                    dispatch(success(exercise));
                    dispatch(this.getExerciseList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: exerciseConstants.DISABLE_EXERCISE_REQUEST } }
    function success(exercise) { return { type: exerciseConstants.DISABLE_EXERCISE_SUCCESS, exercise } }
    function failure(error) { return { type: exerciseConstants.DISABLE_EXERCISE_FAILURE, error } }
}
function deleteExercise(data) {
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
        exerciseService.deleteExercise(maintempdata)
            .then(
                exercise => {
                    dispatch(success(exercise));
                    dispatch(this.getExerciseList(tempdata));
                },
                error => {
                    dispatch(alertActions.error(error));
                    dispatch(failure(error))
                }
            );
    };
    function request() { return { type: exerciseConstants.DELETE_EXERCISE_REQUEST } }
    function success(exercise) { return { type: exerciseConstants.DELETE_EXERCISE_SUCCESS, exercise } }
    function failure(error) { return { type: exerciseConstants.DELETE_EXERCISE_FAILURE, error } }
}
