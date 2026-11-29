import {
  enquiryConstants
} from '../_constants';

export function enquiry(state = {}, action) {

  switch (action.type) {
    case enquiryConstants.GETALL_ENQUIRY_REQUEST:
      return {
        ...state,
        loading: true
      };
    case enquiryConstants.GETALL_ENQUIRY_SUCCESS:
      return {
        ...state,
        addEnquirySuccess: false,
        items: action.enquiry.getEnquiryList.list,
        total: action.enquiry.getEnquiryList.total
      };
    case enquiryConstants.GETALL_ENQUIRY_FAILURE:
      return {
        ...state,
        error: action.error
      };

      case enquiryConstants.ADD_ENQUIRY_REQUEST:
      return {
        ...state
      };
    case enquiryConstants.ADD_ENQUIRY_SUCCESS:
      return {
        ...state,
        addEnquirySuccess: true
      };
    case enquiryConstants.ADD_ENQUIRY_FAILURE:
      return {
        ...state,
        error: action.error
      };

    case enquiryConstants.DISABLE_ENQUIRY_REQUEST:
      return {
        ...state
      };
    case enquiryConstants.DISABLE_ENQUIRY_SUCCESS:
      return {
        ...state,
        addEnquirySuccess: true
      };
    case enquiryConstants.DISABLE_ENQUIRY_FAILURE:
      return {
        ...state,
        error: action.error
      };
  
      case enquiryConstants.DELETE_ENQUIRY_REQUEST:
        return {
          ...state
        };
      case enquiryConstants.DELETE_ENQUIRY_SUCCESS:
        return {
          ...state,
          addEnquirySuccess: true
        };
      case enquiryConstants.DELETE_ENQUIRY_FAILURE:
        return {
          ...state,
          error: action.error
        };

        case enquiryConstants.UPDATE_ENQUIRY_REQUEST:
          return {
            ...state
          };
        case enquiryConstants.UPDATE_ENQUIRY_SUCCESS:
          return {
            ...state,
            addEnquirySuccess: true
          };
        case enquiryConstants.UPDATE_ENQUIRY_FAILURE:
          return {
            ...state,
            error: action.error
          };
    default:
      return state
  }
}