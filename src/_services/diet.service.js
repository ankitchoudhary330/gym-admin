
import { authHeader } from '../_helpers';
import { CONST } from '../_config';

export const dietService = {
    logout,
    addDiet,
    uploadImage,
    getDietList,
    disableDiet,
    updateDiet,
    deleteDiet,
};
function logout() {
    localStorage.removeItem('diet');
}

function getDietList(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/getDietList`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let dietObj = {
                getDietList: data.data
            }
            console.log();
            
            return dietObj;
        });
}
function addDiet(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/createDiet`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let dietObj = {
                addDiet: data.data
            }
            console.log();
            
            return dietObj;
        });
}
function updateDiet(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateDiet`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let dietObj = {
                addDiet: data.data
            }
            return dietObj;
        });
}
function disableDiet(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateDietStatus`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let dietObj = {
                addDiet: data.data
            }
            console.log();
            
            return dietObj;
        });
}
function deleteDiet(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/deleteDiet`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let dietObj = {
                addDiet: data.data
            }
            console.log();
            
            return dietObj;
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
            let dietObj = {
                filesDetails: res.data
            }
            return dietObj;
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