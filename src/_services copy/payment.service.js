
import { authHeader } from '../_helpers';
import { CONST } from '../_config';

export const paymentService = {
    logout,
    addPayment,
    uploadImage,
    getPaymentList,
    disablePayment,
    updatePayment,
    deletePayment,
};
function logout() {
    localStorage.removeItem('payment');
}

function getPaymentList(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/getPaymentList`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let paymentObj = {
                getPaymentList: data.data
            }
            console.log();
            
            return paymentObj;
        });
}
function addPayment(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/createPayment`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let paymentObj = {
                addPayment: data.data
            }
            console.log();
            
            return paymentObj;
        });
}
function updatePayment(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updatePayment`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let paymentObj = {
                addPayment: data.data
            }
            return paymentObj;
        });
}
function disablePayment(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updatePaymentStatus`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let paymentObj = {
                addPayment: data.data
            }
            console.log();
            
            return paymentObj;
        });
}
function deletePayment(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/deletePayment`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let paymentObj = {
                addPayment: data.data
            }
            return paymentObj;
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
            let paymentObj = {
                filesDetails: res.data
            }
            return paymentObj;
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