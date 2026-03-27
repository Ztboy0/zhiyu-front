import {UserType} from "../models/user";

let currentUser: UserType;

const setCurrentUserState = (user: UserType) => {
    console.log(user)
    currentUser = user;
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
        localStorage.removeItem('currentUser');
    }
}

const getCurrentUserState = (): UserType => {
    console.log(currentUser)
    return currentUser;
}

const initCurrentUserState = () => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
    }
}

export {
    setCurrentUserState,
    getCurrentUserState,
    initCurrentUserState,
}