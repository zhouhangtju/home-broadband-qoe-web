const TOKEN_KEY = 'ii_token';

export function getToken() {
    return sessionStorage.getItem(TOKEN_KEY);
}

export function setToken(token = "xanS9Phxw+agEo9LVniQEg==") {
    return sessionStorage.setItem(TOKEN_KEY,token);
}

export function removeToken() {

    return sessionStorage.removeItem(TOKEN_KEY);

}

