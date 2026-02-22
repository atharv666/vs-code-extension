import * as vscode from 'vscode';
import { addAllowedExtension } from './state';

export async function askFocusSession(): Promise<boolean> {

    const choice = await vscode.window.showInformationMessage(
        "Start Focus Session?",
        "Yes",
        "No"
    );

    return choice === "Yes";
}

export async function askPermissionMode(): Promise<string | undefined> {

    return vscode.window.showQuickPick(
        ["Permit specific files", "Permit all coding files"]
    );
}

export async function askSpecificExtensions(){

    const input = await vscode.window.showInputBox({
        prompt: "Enter allowed extensions (comma separated)"
    });

    if(input){
        input.split(",").forEach(ext=>{
            addAllowedExtension(ext.trim());
        });
    }
}

export async function askStudyConfirmation(ext:string){

    return vscode.window.showWarningMessage(
        `${ext} is not allowed. Is this part of study?`,
        "Yes",
        "No"
    );
}