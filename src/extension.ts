import * as vscode from 'vscode';

let commentsHidden = false; // Stato toggle
let decorationType: vscode.TextEditorDecorationType;
let statusBarItem: vscode.StatusBarItem;

export function activate(context: vscode.ExtensionContext) {
  // Crea un item nella status bar a sinistra con priorità 100
  statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left, 100);
  statusBarItem.command = 'jinja2-comment-toggler.toggleComments'; // comando al click
  updateStatusBar();
  statusBarItem.show();

  const disposable = vscode.commands.registerCommand('jinja2-comment-toggler.toggleComments', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showInformationMessage('No active editor');
      return;
    }

    const document = editor.document;
    const text = document.getText();
    const commentRegex = /{#.*?#}/gs;

    const comments: vscode.DecorationOptions[] = [];

    let match;
    while ((match = commentRegex.exec(text))) {
      const start = document.positionAt(match.index);
      const end = document.positionAt(match.index + match[0].length);
      comments.push({ range: new vscode.Range(start, end) });
    }

    if (!decorationType) {
      decorationType = vscode.window.createTextEditorDecorationType({
        opacity: '0.1',
        fontStyle: 'italic',
      });
    }

    if (!commentsHidden) {
      editor.setDecorations(decorationType, comments);
      commentsHidden = true;
    } else {
      editor.setDecorations(decorationType, []);
      commentsHidden = false;
    }

    updateStatusBar();
  });

  context.subscriptions.push(disposable);
  context.subscriptions.push(statusBarItem);
}

function updateStatusBar() {
  if (commentsHidden) {
    statusBarItem.text = `$(eye-closed) Click to show comments`;
    statusBarItem.tooltip = 'Click to show comments';
    statusBarItem.color = 'lightgreen'; // colore verde quando commenti nascosti
  } else {
    statusBarItem.text = `$(eye) Click to hide comments`;
    statusBarItem.tooltip = 'Click to hide comments';
    statusBarItem.color = undefined; // colore default quando commenti visibili
  }
}

export function deactivate() {
  if (decorationType) {
    decorationType.dispose();
  }
  if (statusBarItem) {
    statusBarItem.dispose();
  }
}
