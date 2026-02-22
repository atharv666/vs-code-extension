import * as vscode from 'vscode';
import {
    getAllowedExtensions,
    getAskedExtensions,
    addAllowedExtension
} from './state';
import { askStudyConfirmation } from './ui';

export const codingExtensions = [
    ".cpp",".c",".py",".js",".ts",
    ".java",".go",".rs",".html",
    ".css",".json"
];

const allowedExtensions = getAllowedExtensions();
const askedExtensions = getAskedExtensions();

export function allowCodingFiles(){
    allowedExtensions.push(...codingExtensions);
}

export async function checkFile(editor:vscode.TextEditor){

    const fileName = editor.document.fileName;
    const ext = fileName.substring(fileName.lastIndexOf("."));

    if(allowedExtensions.includes(ext))
        {return;}

    if(askedExtensions.has(ext))
        {return;}

    askedExtensions.add(ext);

    const choice = await askStudyConfirmation(ext);

    if(choice === "Yes"){
        allowedExtensions.push(ext);
    } else {
        vscode.commands.executeCommand(
            'workbench.action.closeActiveEditor'
        );
    }
}