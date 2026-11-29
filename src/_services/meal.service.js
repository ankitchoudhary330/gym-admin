
import { authHeader } from '../_helpers';
import { CONST } from '../_config';

export const mealService = {
    logout,
    addMeal,
    uploadImage,
    getMealList,
    disableMeal,
    updateMeal,
    deleteMeal,
    getAllMeal,
};
function logout() {
    localStorage.removeItem('meal');
}

function getMealList(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/getMealList`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let mealObj = {
                getMealList: data.data
            }
            console.log();
            
            return mealObj;
        });
}
function getAllMeal() {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header
    }
    return fetch(CONST.BACKEND_URL + `/getAllMeal`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let mealObj = {
                getAllMeal: data.data
            }
            console.log();
            
            return mealObj;
        });
}
function addMeal(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/createMeal`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let mealObj = {
                addMeal: data.data
            }
            console.log();
            
            return mealObj;
        });
}
function updateMeal(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateMeal`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let mealObj = {
                addMeal: data.data
            }
            return mealObj;
        });
}
function disableMeal(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateMealStatus`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let mealObj = {
                addMeal: data.data
            }
            console.log();
            
            return mealObj;
        });
}
function deleteMeal(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/deleteMeal`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let mealObj = {
                addMeal: data.data
            }
            console.log();
            
            return mealObj;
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
            let mealObj = {
                filesDetails: res.data
            }
            return mealObj;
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