// src/state.ts

let focusMode = false;

let allowedExtensions: string[] = [];

const askedExtensions = new Set<string>();

// ---------- GETTERS ----------
export function isFocusMode(){
    return focusMode;
}

export function getAllowedExtensions(){
    return allowedExtensions;
}

export function getAskedExtensions(){
    return askedExtensions;
}

// ---------- SETTERS ----------
export function setFocusMode(value:boolean){
    focusMode = value;
}

export function addAllowedExtension(ext:string){
    if(!allowedExtensions.includes(ext)){
        allowedExtensions.push(ext);
    }
}

export function resetSession(){
    focusMode = false;
    allowedExtensions = [];
    askedExtensions.clear();
}