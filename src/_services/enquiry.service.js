
import { authHeader } from '../_helpers';
import { CONST } from '../_config';

export const enquiryService = {
    logout,
    addEnquiry,
    uploadImage,
    getEnquiryList,
    disableEnquiry,
    updateEnquiry,
    deleteEnquiry,
};
function logout() {
    localStorage.removeItem('enquiry');
}

function getEnquiryList(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/getEnquiryList`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let enquiryObj = {
                getEnquiryList: data.data
            }
            console.log();
            
            return enquiryObj;
        });
}
function addEnquiry(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/createEnquiry`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let enquiryObj = {
                addEnquiry: data.data
            }
            console.log();
            
            return enquiryObj;
        });
}
function updateEnquiry(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateEnquiry`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let enquiryObj = {
                addEnquiry: data.data
            }
            return enquiryObj;
        });
}
function disableEnquiry(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateEnquiryStatus`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let enquiryObj = {
                addEnquiry: data.data
            }
            console.log();
            
            return enquiryObj;
        });
}
function deleteEnquiry(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/deleteEnquiry`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let enquiryObj = {
                addEnquiry: data.data
            }
            console.log();
            
            return enquiryObj;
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
            let enquiryObj = {
                filesDetails: res.data
            }
            return enquiryObj;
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