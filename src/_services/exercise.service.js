
import { authHeader } from '../_helpers';
import { CONST } from '../_config';

export const exerciseService = {
    logout,
    addExercise,
    uploadImage,
    getExerciseList,
    disableExercise,
    updateExercise,
    deleteExercise,
    getAllExercise,
};
function logout() {
    localStorage.removeItem('exercise');
}

function getExerciseList(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/getExerciseList`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let exerciseObj = {
                getExerciseList: data.data
            }
            console.log();
            
            return exerciseObj;
        });
}
function getAllExercise() {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header
    }
    return fetch(CONST.BACKEND_URL + `/getAllExercise`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let exerciseObj = {
                getAllExercise: data.data
            }
            console.log();
            
            return exerciseObj;
        });
}
function addExercise(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/createExercise`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let exerciseObj = {
                addExercise: data.data
            }
            console.log();
            
            return exerciseObj;
        });
}
function updateExercise(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateExercise`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let exerciseObj = {
                addExercise: data.data
            }
            return exerciseObj;
        });
}
function disableExercise(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateExerciseStatus`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let exerciseObj = {
                addExercise: data.data
            }
            console.log();
            
            return exerciseObj;
        });
}
function deleteExercise(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/deleteExercise`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let exerciseObj = {
                addExercise: data.data
            }
            console.log();
            
            return exerciseObj;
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
            let exerciseObj = {
                filesDetails: res.data
            }
            return exerciseObj;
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