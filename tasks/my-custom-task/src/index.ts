import tl = require('azure-pipelines-task-lib/task');

 async function run() {
    try{
        const textInput: string = tl.getInput('textInput', true) ?? '';
        const serviceConnectionId: string = tl.getInput('serviceConnection', true) ?? '';
        const customString: string = tl.getEndpointAuthorizationParameter(serviceConnectionId, 'customString', true) ?? '';
        const customBool: boolean = tl.getEndpointAuthorizationParameter(serviceConnectionId, 'customBoolean', true) === 'true';
        const customMultiLine: string = tl.getEndpointAuthorizationParameter(serviceConnectionId, 'customMultiLine', true) ?? '';
        const customSecureString: string = tl.getEndpointAuthorizationParameter(serviceConnectionId, 'customSecureString', true) ?? '';
        
        console.log('##[info]textInput: ' + textInput);
        console.log('##[info]serviceConnectionId: ' + serviceConnectionId);
        console.log('##[info]customString: ' + customString);
        console.log('##[info]customBool: ' + customBool);
        console.log('##[info]customMultiLine: ' + customMultiLine);
        console.log('##[info]customSecureString: ' + customSecureString);

        if(textInput === 'Hello World'){
            tl.setResult(tl.TaskResult.Succeeded, 'Hello World');
        } else {
            tl.setResult(tl.TaskResult.Failed, 'Input is not Hello World');
        }
    }
    catch(err){
        if (err instanceof Error) {
            tl.setResult(tl.TaskResult.Failed, err.message);
        } else {
            tl.setResult(tl.TaskResult.Failed, 'Unknown error');
        }
    }
 }

 run();