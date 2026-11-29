
import { authHeader } from '../_helpers';
import { CONST } from '../_config';

export const expenseService = {
    logout,
    addExpense,
    uploadImage,
    getExpenseList,
    disableExpense,
    updateExpense,
    deleteExpense,
};
function logout() {
    localStorage.removeItem('expense');
}

function getExpenseList(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/getExpenseList`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let expenseObj = {
                getExpenseList: data.data
            }
            console.log();
            
            return expenseObj;
        });
}
function addExpense(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/createExpense`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let expenseObj = {
                addExpense: data.data
            }
            console.log();
            
            return expenseObj;
        });
}
function updateExpense(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/updateExpense`, requestOptions)
        .then(handleResponse)
        .then(data => {
            let expenseObj = {
                addExpense: data.data
            }
            return expenseObj;
        });
}
function disableExpense(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/disableExpense`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let expenseObj = {
                addExpense: data.data
            }
            console.log();
            
            return expenseObj;
        });
}
function deleteExpense(data) {
    let header = new Headers({
        'Content-Type': 'application/json',
        "Authorization": authHeader().Authorization
    });
    const requestOptions = {
        method: "POST",
        headers: header,
        body: JSON.stringify(data)
    }
    return fetch(CONST.BACKEND_URL + `/deleteExpense`, requestOptions)
        .then(handleResponse)
        .then(data => {

            let expenseObj = {
                addExpense: data.data
            }
            console.log();
            
            return expenseObj;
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
            let expenseObj = {
                filesDetails: res.data
            }
            return expenseObj;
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