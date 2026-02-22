import { askPermissionMode, askSpecificExtensions } from "./ui";
import { allowCodingFiles } from "./fileRules";

export async function setupFocusSession(){

    const mode = await askPermissionMode();

    if(mode === "Permit all coding files"){
        allowCodingFiles();
    } else {
        await askSpecificExtensions();
    }
}