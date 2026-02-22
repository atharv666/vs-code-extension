import * as vscode from 'vscode';
import { askFocusSession } from './ui';
import { setupFocusSession } from './focusSession';
import { checkFile } from './fileRules';
import { setFocusMode, isFocusMode } from './state';

export async function activate(context: vscode.ExtensionContext) {

    const start = await askFocusSession();

    if(start){
    	setFocusMode(true);
    	await setupFocusSession();
	}

    // Detect normal text editor changes
vscode.window.onDidChangeActiveTextEditor(async editor => {

    if(!editor) {return;}
    if(!isFocusMode()) {return;}

    await checkFile(editor);
});

// Detect ANY opened document (PDF, etc.)
vscode.workspace.onDidOpenTextDocument(async doc => {

    if(!isFocusMode()) {return;}

    const editor = vscode.window.activeTextEditor;
    if(!editor) {return;}

    await checkFile(editor);
});

    console.log("Focus Session Extension Active");
}

export function deactivate(){}