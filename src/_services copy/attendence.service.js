
import { authHeader } from '../_helpers';
import { CONST } from '../_config';

export const attendenceService = {
    logout,
    addAttendence,
    uploadImage,
    getAttendenceList,
    disableAttendence,
    updateAttendence,
    deleteAttendence,
    getAllAttendence,
};
function logout() {
    localStorage.removeItem('attendence');
}

function getAttendenceList(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/getAttendenceList`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let attendenceObj = {
                getAttendenceList: data.data
            }
            console.log();
            
            return attendenceObj;
        });
}
function getAllAttendence() {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header
    }
    return fetch(CONST.BACKEND_URL + `/getAllAttendence`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let attendenceObj = {
                getAllAttendence: data.data
            }
            console.log();
            
            return attendenceObj;
        });
}
function addAttendence(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/createAttendence`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let attendenceObj = {
                addAttendence: data.data
            }
            console.log();
            
            return attendenceObj;
        });
}
function updateAttendence(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateAttendence`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let attendenceObj = {
                addAttendence: data.data
            }
            return attendenceObj;
        });
}
function disableAttendence(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateAttendenceStatus`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let attendenceObj = {
                addAttendence: data.data
            }
            console.log();
            
            return attendenceObj;
        });
}
function deleteAttendence(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/deleteAttendence`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let attendenceObj = {
                addAttendence: data.data
            }
            console.log();
            
            return attendenceObj;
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
            let attendenceObj = {
                filesDetails: res.data
            }
            return attendenceObj;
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