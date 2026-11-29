
//import { authHeader } from '../_helpers';
import { CONST } from '../_config';

export const branchService = {
    getAllBranch,
    getNearBranch,
    getBranchMenu,
    getBranchDetails,
    makeFav,
    getMenuDetails,
    getFavBranch
};
function logout() {
    localStorage.removeItem('user');
    // window.location.href = "#/login";
    // window.location.reload();
}
function getAllBranch(data) {
    let header = new Headers({
        appinfo: '1.0.0 | 1',
        deviceinfo: 'Board=sdm660 | Brand=motorola | Model=motorola one power | Product=chef | PhoneModel=motorola one power | AndroidVersion=9 | PackageName=com.swiggy | buildNumber=1.0.0 (1)',
        devicetype: 'A',
        //withCredentials: true,
        'device-id': 'ffffffff-969a-a4f8-ffff-ffffca01fdf4',
        lang: '1'
    });
    let formData = new FormData();
    formData.append("lat", "26.869175");
    formData.append("lng", "75.775669");

    const requestOptions = {
        method: "POST",
        headers: header,
        body: formData
    }
    return fetch(CONST.BACKEND_URL + `/branches`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let userObj = {
                listOfbranch: data.data
            }
            return userObj;
        });
}

function getNearBranch(data) {
    console.log("getNearBranch  ",data.keyword);
    
    let header = new Headers({
        appinfo: '1.0.0 | 1',
        deviceinfo: 'Board=sdm660 | Brand=motorola | Model=motorola one power | Product=chef | PhoneModel=motorola one power | AndroidVersion=9 | PackageName=com.swiggy | buildNumber=1.0.0 (1)',
        devicetype: 'A',
        //withCredentials: true,
        'device-id': 'ffffffff-969a-a4f8-ffff-ffffca01fdf4',
        lang: '1'
    });
    let formData = new FormData();
    formData.append("lat", "26.869175");
    formData.append("lng", "75.775669");
    formData.append("keyword", data.keyword);

    const requestOptions = {
        method: "POST",
        headers: header,
        body: formData
    }
    return fetch(CONST.BACKEND_URL + `/search_branches`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let userObj = {
                listOfSearchbranch: data.data
            }
            return userObj;
        });
}

function getBranchMenu(data) {
    console.log("data.token  ",data.token);
    
    let header = new Headers({
        appinfo: '1.0.0 | 1',
        deviceinfo: 'Board=sdm660 | Brand=motorola | Model=motorola one power | Product=chef | PhoneModel=motorola one power | AndroidVersion=9 | PackageName=com.swiggy | buildNumber=1.0.0 (1)',
        devicetype: 'A',
        //withCredentials: true,
        token:data.token?data.token:'',
        'device-id': 'ffffffff-969a-a4f8-ffff-ffffca01fdf4',
        lang: '1'
    });
    let formData = new FormData();
    formData.append("lat", "26.869175");
    formData.append("lng", "75.775669");
    formData.append("branch_id",data.branch_id);

    const requestOptions = {
        method: "POST",
        headers: header,
        body: formData
    }
    return fetch(CONST.BACKEND_URL + `/branch_menus`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let userObj = {
                branchMenus: data.data
            }
            return userObj;
        });
}
function getMenuDetails(data) {
    //console.log("getMenuDetails  ",data.keyword);
    let header = new Headers({
        appinfo: '1.0.0 | 1',
        deviceinfo: 'Board=sdm660 | Brand=motorola | Model=motorola one power | Product=chef | PhoneModel=motorola one power | AndroidVersion=9 | PackageName=com.swiggy | buildNumber=1.0.0 (1)',
        devicetype: 'A',
        //withCredentials: true,
        'device-id': 'ffffffff-969a-a4f8-ffff-ffffca01fdf4',
        lang: '1'
    });
    let formData = new FormData();
    formData.append("lat", "26.869175");
    formData.append("lng", "75.775669");
    formData.append("branch_id",data.branch_id);
    formData.append("menu_id",data.menu_id);

    const requestOptions = {
        method: "POST",
        headers: header,
        body: formData
    }
    return fetch(CONST.BACKEND_URL + `/branch_menu_detail`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let userObj = {
                menuDetails: data.data
            }
            return userObj;
        });
}

function getBranchDetails(data) {
    console.log("getBranchMenu  ",data.keyword);
    
    let header = new Headers({
        appinfo: '1.0.0 | 1',
        deviceinfo: 'Board=sdm660 | Brand=motorola | Model=motorola one power | Product=chef | PhoneModel=motorola one power | AndroidVersion=9 | PackageName=com.swiggy | buildNumber=1.0.0 (1)',
        devicetype: 'A',
        //withCredentials: true,
        'device-id': 'ffffffff-969a-a4f8-ffff-ffffca01fdf4',
        lang: '1'
    });
    let formData = new FormData();
    formData.append("lat", "26.869175");
    formData.append("lng", "75.775669");
    formData.append("branch_id", 32);
    //formData.append("menu_id", 1);

    const requestOptions = {
        method: "POST",
        headers: header,
        body: formData
    }
    return fetch(CONST.BACKEND_URL + `/branch_menu_detail`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let userObj = {
                branchDetails: data.data
            }
            return userObj;
        });
}

function makeFav(data) {
    //console.log("getBranchMenu  ",data.keyword);
    
    let header = new Headers({
        appinfo: '1.0.0 | 1',
        deviceinfo: 'Board=sdm660 | Brand=motorola | Model=motorola one power | Product=chef | PhoneModel=motorola one power | AndroidVersion=9 | PackageName=com.swiggy | buildNumber=1.0.0 (1)',
        devicetype: 'A',
        token:data.token,
        //withCredentials: true,
        'device-id': 'ffffffff-969a-a4f8-ffff-ffffca01fdf4',
        lang: '1'
    });
    let formData = new FormData();
    formData.append("branch_id", data.branch_id);
    formData.append("type", data.type);
    //formData.append("menu_id", 1);

    const requestOptions = {
        method: "POST",
        headers: header,
        body: formData
    }
    return fetch(CONST.BACKEND_URL + `/customer_fav_unfav_branch`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let userObj = {
                branchfavDetails: data.data
            }
            return userObj;
        });
}

function getFavBranch(data) {

    let header = new Headers({
        appinfo: '1.0.0 | 1',
        deviceinfo: 'Board=sdm660 | Brand=motorola | Model=motorola one power | Product=chef | PhoneModel=motorola one power | AndroidVersion=9 | PackageName=com.swiggy | buildNumber=1.0.0 (1)',
        devicetype: 'A',
        //withCredentials: true,
        'device-id': 'ffffffff-969a-a4f8-ffff-ffffca01fdf4',
        'token': 'MTU1NTE1NjMwNA==////AA',
        lang: '1'
    });
    let formData = new FormData();
    formData.append("lat", "26.869175");
    formData.append("lng", "75.775669");

    const requestOptions = {
        method: "POST",
        headers: header,
        body: formData
    }
    return fetch(CONST.BACKEND_URL + `/get_customer_fav_branches`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let userObj = {
                favBranch: data.data
            }
            return userObj;
        });
}

function handleResponse(response) {
    return response.text().then(text => {
        const data = text && JSON.parse(text);
        if (!response.ok) {
            if (response.status === 401) {
                logout();
            }
            const error = (data && data.message) || response.statusText;
            return Promise.reject(error);
        }
        if (data.error) {
            const error = (data && data.message) || response.statusText;
            return Promise.reject(error);
        }
        return data;
    });
}