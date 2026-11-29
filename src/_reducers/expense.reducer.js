import {
  expenseConstants
} from '../_constants';

export function expense(state = {}, action) {

  switch (action.type) {
    case expenseConstants.GETALL_EXPENSE_REQUEST:
      return {
        ...state,
        loading: true
      };
    case expenseConstants.GETALL_EXPENSE_SUCCESS:
      return {
        ...state,
        addExpenseSuccess: false,
        items: action.expense.getExpenseList.list,
        total: action.expense.getExpenseList.total
      };
    case expenseConstants.GETALL_EXPENSE_FAILURE:
      return {
        ...state,
        error: action.error
      };

      case expenseConstants.ADD_EXPENSE_REQUEST:
      return {
        ...state
      };
    case expenseConstants.ADD_EXPENSE_SUCCESS:
      return {
        ...state,
        addExpenseSuccess: true
      };
    case expenseConstants.ADD_EXPENSE_FAILURE:
      return {
        ...state,
        error: action.error
      };

    case expenseConstants.DISABLE_EXPENSE_REQUEST:
      return {
        ...state
      };
    case expenseConstants.DISABLE_EXPENSE_SUCCESS:
      return {
        ...state,
        addExpenseSuccess: true
      };
    case expenseConstants.DISABLE_EXPENSE_FAILURE:
      return {
        ...state,
        error: action.error
      };
  
      case expenseConstants.DELETE_EXPENSE_REQUEST:
        return {
          ...state
        };
      case expenseConstants.DELETE_EXPENSE_SUCCESS:
        return {
          ...state,
          addExpenseSuccess: true
        };
      case expenseConstants.DELETE_EXPENSE_FAILURE:
        return {
          ...state,
          error: action.error
        };

        case expenseConstants.UPDATE_EXPENSE_REQUEST:
          return {
            ...state
          };
        case expenseConstants.UPDATE_EXPENSE_SUCCESS:
          return {
            ...state,
            addExpenseSuccess: true
          };
        case expenseConstants.UPDATE_EXPENSE_FAILURE:
          return {
            ...state,
            error: action.error
          };
    default:
      return state
  }
}