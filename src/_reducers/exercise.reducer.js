import {
  exerciseConstants
} from '../_constants';

export function exercise(state = {}, action) {

  switch (action.type) {
    case exerciseConstants.GETALL_EXERCISE_REQUEST:
      return {
        ...state,
        loading: true
      };
    case exerciseConstants.GETALL_EXERCISE_SUCCESS:
      return {
        ...state,
        addExerciseSuccess: false,
        items: action.exercise.getExerciseList.list,
        total: action.exercise.getExerciseList.total
      };
    case exerciseConstants.GETALL_EXERCISE_FAILURE:
      return {
        ...state,
        error: action.error
      };
    case exerciseConstants.GETALL_OPT_EXERCISE_REQUEST:
      return {
        ...state,
        loading: true
      };
    case exerciseConstants.GETALL_OPT_EXERCISE_SUCCESS:
      return {
        ...state,
        getAllExercise: action.exercise.getAllExercise
      };
    case exerciseConstants.GETALL_OPT_EXERCISE_FAILURE:
      return {
        ...state,
        error: action.error
      };

      case exerciseConstants.ADD_EXERCISE_REQUEST:
      return {
        ...state
      };
    case exerciseConstants.ADD_EXERCISE_SUCCESS:
      return {
        ...state,
        addExerciseSuccess: true
      };
    case exerciseConstants.ADD_EXERCISE_FAILURE:
      return {
        ...state,
        error: action.error
      };

    case exerciseConstants.DISABLE_EXERCISE_REQUEST:
      return {
        ...state
      };
    case exerciseConstants.DISABLE_EXERCISE_SUCCESS:
      return {
        ...state,
        addExerciseSuccess: true
      };
    case exerciseConstants.DISABLE_EXERCISE_FAILURE:
      return {
        ...state,
        error: action.error
      };
  
      case exerciseConstants.DELETE_EXERCISE_REQUEST:
        return {
          ...state
        };
      case exerciseConstants.DELETE_EXERCISE_SUCCESS:
        return {
          ...state,
          addExerciseSuccess: true
        };
      case exerciseConstants.DELETE_EXERCISE_FAILURE:
        return {
          ...state,
          error: action.error
        };

        case exerciseConstants.UPDATE_EXERCISE_REQUEST:
          return {
            ...state
          };
        case exerciseConstants.UPDATE_EXERCISE_SUCCESS:
          return {
            ...state,
            addExerciseSuccess: true
          };
        case exerciseConstants.UPDATE_EXERCISE_FAILURE:
          return {
            ...state,
            error: action.error
          };
    default:
      return state
  }
}