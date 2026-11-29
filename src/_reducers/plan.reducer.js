import {
  planConstants
} from '../_constants';

export function plan(state = {}, action) {

  switch (action.type) {
    case planConstants.GETALL_PLAN_REQUEST:
      return {
        ...state,
        loading: true
      };
    case planConstants.GETALL_PLAN_SUCCESS:
      return {
        ...state,
        addPlanSuccess: false,
        items: action.plan.getPlanList.list,
        total: action.plan.getPlanList.total
      };
    case planConstants.GETALL_PLAN_FAILURE:
      return {
        ...state,
        error: action.error
      };
    case planConstants.GETALL_OPT_PLAN_REQUEST:
      return {
        ...state,
        loading: true
      };
    case planConstants.GETALL_OPT_PLAN_SUCCESS:
      return {
        ...state,
        getAllPlan: action.plan.getAllPlan
      };
    case planConstants.GETALL_OPT_PLAN_FAILURE:
      return {
        ...state,
        error: action.error
      };

      case planConstants.ADD_PLAN_REQUEST:
      return {
        ...state
      };
    case planConstants.ADD_PLAN_SUCCESS:
      return {
        ...state,
        addPlanSuccess: true
      };
    case planConstants.ADD_PLAN_FAILURE:
      return {
        ...state,
        error: action.error
      };

    case planConstants.DISABLE_PLAN_REQUEST:
      return {
        ...state
      };
    case planConstants.DISABLE_PLAN_SUCCESS:
      return {
        ...state,
        addPlanSuccess: true
      };
    case planConstants.DISABLE_PLAN_FAILURE:
      return {
        ...state,
        error: action.error
      };
  
      case planConstants.DELETE_PLAN_REQUEST:
        return {
          ...state
        };
      case planConstants.DELETE_PLAN_SUCCESS:
        return {
          ...state,
          addPlanSuccess: true
        };
      case planConstants.DELETE_PLAN_FAILURE:
        return {
          ...state,
          error: action.error
        };

        case planConstants.UPDATE_PLAN_REQUEST:
          return {
            ...state
          };
        case planConstants.UPDATE_PLAN_SUCCESS:
          return {
            ...state,
            addPlanSuccess: true
          };
        case planConstants.UPDATE_PLAN_FAILURE:
          return {
            ...state,
            error: action.error
          };
    default:
      return state
  }
}