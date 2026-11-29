import {
  paymentConstants
} from '../_constants';

export function payment(state = {}, action) {

  switch (action.type) {
    case paymentConstants.GETALL_PAYMENT_REQUEST:
      return {
        ...state,
        loading: true
      };
    case paymentConstants.GETALL_PAYMENT_SUCCESS:
      return {
        ...state,
        addPaymentSuccess: false,
        items: action.payment.getPaymentList.list,
        total: action.payment.getPaymentList.total
      };
    case paymentConstants.GETALL_PAYMENT_FAILURE:
      return {
        ...state,
        error: action.error
      };

      case paymentConstants.ADD_PAYMENT_REQUEST:
      return {
        ...state
      };
    case paymentConstants.ADD_PAYMENT_SUCCESS:
      return {
        ...state,
        addPaymentSuccess: true
      };
    case paymentConstants.ADD_PAYMENT_FAILURE:
      return {
        ...state,
        error: action.error
      };

    case paymentConstants.DISABLE_PAYMENT_REQUEST:
      return {
        ...state
      };
    case paymentConstants.DISABLE_PAYMENT_SUCCESS:
      return {
        ...state,
        addPaymentSuccess: true
      };
    case paymentConstants.DISABLE_PAYMENT_FAILURE:
      return {
        ...state,
        error: action.error
      };
  
      case paymentConstants.DELETE_PAYMENT_REQUEST:
        return {
          ...state
        };
      case paymentConstants.DELETE_PAYMENT_SUCCESS:
        return {
          ...state,
          addPaymentSuccess: true
        };
      case paymentConstants.DELETE_PAYMENT_FAILURE:
        return {
          ...state,
          error: action.error
        };

        case paymentConstants.UPDATE_PAYMENT_REQUEST:
          return {
            ...state
          };
        case paymentConstants.UPDATE_PAYMENT_SUCCESS:
          return {
            ...state,
            addPaymentSuccess: true
          };
        case paymentConstants.UPDATE_PAYMENT_FAILURE:
          return {
            ...state,
            error: action.error
          };
    default:
      return state
  }
}