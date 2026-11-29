import {
  dietConstants
} from '../_constants';

export function diet(state = {}, action) {

  switch (action.type) {
    case dietConstants.GETALL_DIET_REQUEST:
      return {
        ...state,
        loading: true
      };
    case dietConstants.GETALL_DIET_SUCCESS:
      return {
        ...state,
        addDietSuccess: false,
        items: action.diet.getDietList.list,
        total: action.diet.getDietList.total
      };
    case dietConstants.GETALL_DIET_FAILURE:
      return {
        ...state,
        error: action.error
      };

      case dietConstants.ADD_DIET_REQUEST:
      return {
        ...state
      };
    case dietConstants.ADD_DIET_SUCCESS:
      return {
        ...state,
        addDietSuccess: true
      };
    case dietConstants.ADD_DIET_FAILURE:
      return {
        ...state,
        error: action.error
      };

    case dietConstants.DISABLE_DIET_REQUEST:
      return {
        ...state
      };
    case dietConstants.DISABLE_DIET_SUCCESS:
      return {
        ...state,
        addDietSuccess: true
      };
    case dietConstants.DISABLE_DIET_FAILURE:
      return {
        ...state,
        error: action.error
      };
  
      case dietConstants.DELETE_DIET_REQUEST:
        return {
          ...state
        };
      case dietConstants.DELETE_DIET_SUCCESS:
        return {
          ...state,
          addDietSuccess: true
        };
      case dietConstants.DELETE_DIET_FAILURE:
        return {
          ...state,
          error: action.error
        };

        case dietConstants.UPDATE_DIET_REQUEST:
          return {
            ...state
          };
        case dietConstants.UPDATE_DIET_SUCCESS:
          return {
            ...state,
            addDietSuccess: true
          };
        case dietConstants.UPDATE_DIET_FAILURE:
          return {
            ...state,
            error: action.error
          };
    default:
      return state
  }
}