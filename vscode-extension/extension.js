const vscode = require('vscode');
const fetch = require('node-fetch');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  let disposable = vscode.commands.registerCommand('baselineLinter.lintActiveCode', async function () {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showInformationMessage('No active editor found.');
      return;
    }
    const code = editor.document.getText(editor.selection.isEmpty ? undefined : editor.selection);
    if (!code) {
      vscode.window.showInformationMessage('No code selected or available.');
      return;
    }
    try {
      // Change the URL to your backend API endpoint
      const response = await fetch('http://localhost:3001/api/lint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });
      const result = await response.json();
      if (Array.isArray(result) && result.length > 0) {
        const msg = result.map(r => `${r.feature}: ${r.status}`).join('\n');
        vscode.window.showInformationMessage(`Baseline Linter Results:\n${msg}`);
      } else {
        vscode.window.showInformationMessage('No Baseline features detected.');
      }
    } catch (err) {
      vscode.window.showErrorMessage('Error calling Baseline Linter API: ' + err.message);
    }
  });

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
