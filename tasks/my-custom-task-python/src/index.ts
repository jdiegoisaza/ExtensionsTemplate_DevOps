import tl = require('azure-pipelines-task-lib/task');
import path = require('path');

async function run() {
    try {
        const textInput: string = tl.getInput('textInput', true) ?? '';
        const pythonScriptPath = path.join(__dirname, 'python', 'dummy.py');
        const command = process.platform === 'win32' ? 'python' : 'python3'
        const toolPath = tl.which(command, true);
        const pythonTool = tl.tool(toolPath) 
            .arg(pythonScriptPath) 
            .arg(textInput); 

        const exitCode = await pythonTool.execAsync();

        if (exitCode === 0) {
            tl.setResult(tl.TaskResult.Succeeded, 'Python script executed successfully.');
        } else {
            tl.setResult(tl.TaskResult.Failed, `Python script failed with exit code ${exitCode}.`);
        }
    } catch (err) {
        if (err instanceof Error) {
            tl.setResult(tl.TaskResult.Failed, err.message);
        } else {
            tl.setResult(tl.TaskResult.Failed, 'Unknown error');
        }
    }
}

run();