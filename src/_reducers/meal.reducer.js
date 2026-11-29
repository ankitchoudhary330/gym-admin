import {
  mealConstants
} from '../_constants';

export function meal(state = {}, action) {

  switch (action.type) {
    case mealConstants.GETALL_MEAL_REQUEST:
      return {
        ...state,
        loading: true
      };
    case mealConstants.GETALL_MEAL_SUCCESS:
      return {
        ...state,
        addMealSuccess: false,
        items: action.meal.getMealList.list,
        total: action.meal.getMealList.total
      };
    case mealConstants.GETALL_MEAL_FAILURE:
      return {
        ...state,
        error: action.error
      };
    case mealConstants.GETALL_OPT_MEAL_REQUEST:
      return {
        ...state,
        loading: true
      };
    case mealConstants.GETALL_OPT_MEAL_SUCCESS:
      return {
        ...state,
        getAllMeal: action.meal.getAllMeal
      };
    case mealConstants.GETALL_OPT_MEAL_FAILURE:
      return {
        ...state,
        error: action.error
      };

      case mealConstants.ADD_MEAL_REQUEST:
      return {
        ...state
      };
    case mealConstants.ADD_MEAL_SUCCESS:
      return {
        ...state,
        addMealSuccess: true
      };
    case mealConstants.ADD_MEAL_FAILURE:
      return {
        ...state,
        error: action.error
      };

    case mealConstants.DISABLE_MEAL_REQUEST:
      return {
        ...state
      };
    case mealConstants.DISABLE_MEAL_SUCCESS:
      return {
        ...state,
        addMealSuccess: true
      };
    case mealConstants.DISABLE_MEAL_FAILURE:
      return {
        ...state,
        error: action.error
      };
  
      case mealConstants.DELETE_MEAL_REQUEST:
        return {
          ...state
        };
      case mealConstants.DELETE_MEAL_SUCCESS:
        return {
          ...state,
          addMealSuccess: true
        };
      case mealConstants.DELETE_MEAL_FAILURE:
        return {
          ...state,
          error: action.error
        };

        case mealConstants.UPDATE_MEAL_REQUEST:
          return {
            ...state
          };
        case mealConstants.UPDATE_MEAL_SUCCESS:
          return {
            ...state,
            addMealSuccess: true
          };
        case mealConstants.UPDATE_MEAL_FAILURE:
          return {
            ...state,
            error: action.error
          };
    default:
      return state
  }
}