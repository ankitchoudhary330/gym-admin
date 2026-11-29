
import { authHeader } from '../_helpers';
import { CONST } from '../_config';

export const planService = {
    logout,
    addPlan,
    uploadImage,
    getPlanList,
    disablePlan,
    updatePlan,
    deletePlan,
    getAllPlan,
};
function logout() {
    localStorage.removeItem('plan');
}

function getPlanList(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/getPlanList`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let planObj = {
                getPlanList: data.data
            }
            console.log();
            
            return planObj;
        });
}
function getAllPlan() {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header
    }
    return fetch(CONST.BACKEND_URL + `/getAllPlan`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let planObj = {
                getAllPlan: data.data
            }
            console.log();
            
            return planObj;
        });
}
function addPlan(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/createPlan`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let planObj = {
                addPlan: data.data
            }
            console.log();
            
            return planObj;
        });
}
function updatePlan(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updatePlan`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let planObj = {
                addPlan: data.data
            }
            return planObj;
        });
}
function disablePlan(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updatePlanStatus`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let planObj = {
                addPlan: data.data
            }
            console.log();
            
            return planObj;
        });
}
function deletePlan(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/deletePlan`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let planObj = {
                addPlan: data.data
            }
            console.log();
            
            return planObj;
        });
}
function uploadImage(filedata) {

    let header = new Headers({
        "Authorization": authHeader().Authorization
    });
    var data = new FormData();
    data.append('image', filedata);

    const requestOptions = {
        method: "POST",
        headers: header,
        body: data
    }
    return fetch(CONST.BACKEND_URL + `/uploadFile`, requestOptions)
        .then(handleResponse)
        .then(res => {
            let planObj = {
                filesDetails: res.data
            }
            return planObj;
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