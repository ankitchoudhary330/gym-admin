import { branchConstants } from '../_constants';

export function branch(state = {}, action) {
  switch (action.type) {
    case branchConstants.GETALL_BRANCH_REQUEST:
      return {
        loading: true
      };
    case branchConstants.GETALL_BRANCH_SUCCESS:
      return {
        ...state,
        items: action.branch.listOfbranch
      };
    case branchConstants.GETALL_BRANCH_FAILURE:
      return {
        error: action.error
      };

    case branchConstants.GETNEAR_BRANCH_REQUEST:
      return {
        loading: true
      };
    case branchConstants.GETNEAR_BRANCH_SUCCESS:
      return {
        ...state,
        searchBranches: action.branch.listOfSearchbranch
      };
    case branchConstants.GETNEAR_BRANCH_FAILURE:
      return {
        error: action.error
      };

    case branchConstants.GET_BRANCH_MENU_REQUEST:
      return {
        loading: true
      };
    case branchConstants.GET_BRANCH_MENU_SUCCESS:
      return {
        ...state,
        branchMenus: action.branch.branchMenus
      };
    case branchConstants.GET_BRANCH_MENU_FAILURE:
      return {
        error: action.error
      };

    case branchConstants.GET_BRANCH_DETAILS_REQUEST:
      return {
        loading: true
      };
    case branchConstants.GET_BRANCH_DETAILS_SUCCESS:
      return {
        ...state,
        branchDetails: action.branch.branchDetails
      };
    case branchConstants.GET_BRANCH_DETAILS_FAILURE:
      return {
        error: action.error
      };


      case branchConstants.GET_MENU_DETAILS_REQUEST:
        return {
          ...state,
          loading: true
        };
      case branchConstants.GET_MENU_DETAILS_SUCCESS:
        return {
          ...state,
          menuDetails: action.branch.menuDetails
        };
      case branchConstants.GET_MENU_DETAILS_FAILURE:
        return {
          ...state,
          error: action.error
        };

        case branchConstants.MAKE_BRANCH_FAV_REQUEST:
          return {
            ...state,
            loading: true
          };
        case branchConstants.MAKE_BRANCH_FAV_SUCCESS:
          return {
            ...state,
            //menuDetails: action.branch.menuDetails
          };
        case branchConstants.MAKE_BRANCH_FAV_FAILURE:
          return {
            ...state,
            error: action.error
          };


    case branchConstants.GET_BRANCH_FAV_REQUEST:
      return {
        loading: true
      };
    case branchConstants.GET_BRANCH_FAV_SUCCESS:
      return {
        ...state,
        favBranch: action.branch.favBranch
      };
    case branchConstants.GET_BRANCH_FAV_FAILURE:
      return {
        error: action.error
      };

    default:
      return state
  }
}