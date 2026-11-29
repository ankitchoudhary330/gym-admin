import {
  attendenceConstants
} from '../_constants';

export function attendence(state = {}, action) {

  switch (action.type) {
    case attendenceConstants.GETALL_ATTENDENCE_REQUEST:
      return {
        ...state,
        loading: true
      };
    case attendenceConstants.GETALL_ATTENDENCE_SUCCESS:
      return {
        ...state,
        addAttendenceSuccess: false,
        items: action.attendence.getAttendenceList.list,
        total: action.attendence.getAttendenceList.total
      };
    case attendenceConstants.GETALL_ATTENDENCE_FAILURE:
      return {
        ...state,
        error: action.error
      };
    case attendenceConstants.GETALL_OPT_ATTENDENCE_REQUEST:
      return {
        ...state,
        loading: true
      };
    case attendenceConstants.GETALL_OPT_ATTENDENCE_SUCCESS:
      return {
        ...state,
        getAllAttendence: action.attendence.getAllAttendence
      };
    case attendenceConstants.GETALL_OPT_ATTENDENCE_FAILURE:
      return {
        ...state,
        error: action.error
      };

      case attendenceConstants.ADD_ATTENDENCE_REQUEST:
      return {
        ...state
      };
    case attendenceConstants.ADD_ATTENDENCE_SUCCESS:
      return {
        ...state,
        addAttendenceSuccess: true
      };
    case attendenceConstants.ADD_ATTENDENCE_FAILURE:
      return {
        ...state,
        error: action.error
      };

    case attendenceConstants.DISABLE_ATTENDENCE_REQUEST:
      return {
        ...state
      };
    case attendenceConstants.DISABLE_ATTENDENCE_SUCCESS:
      return {
        ...state,
        addAttendenceSuccess: true
      };
    case attendenceConstants.DISABLE_ATTENDENCE_FAILURE:
      return {
        ...state,
        error: action.error
      };
  
      case attendenceConstants.DELETE_ATTENDENCE_REQUEST:
        return {
          ...state
        };
      case attendenceConstants.DELETE_ATTENDENCE_SUCCESS:
        return {
          ...state,
          addAttendenceSuccess: true
        };
      case attendenceConstants.DELETE_ATTENDENCE_FAILURE:
        return {
          ...state,
          error: action.error
        };

        case attendenceConstants.UPDATE_ATTENDENCE_REQUEST:
          return {
            ...state
          };
        case attendenceConstants.UPDATE_ATTENDENCE_SUCCESS:
          return {
            ...state,
            addAttendenceSuccess: true
          };
        case attendenceConstants.UPDATE_ATTENDENCE_FAILURE:
          return {
            ...state,
            error: action.error
          };
    default:
      return state
  }
}