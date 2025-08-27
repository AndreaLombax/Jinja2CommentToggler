import * as assert from 'assert';
import * as vscode from 'vscode';

suite('Jinja2 Comment Toggler Extension Test Suite', () => {
  vscode.window.showInformationMessage('Start all tests.');

  test('Toggle command is registered', async () => {
    const commandId = 'jinja2-comment-toggler.toggleComments';
    const commands = await vscode.commands.getCommands(true);
    assert.ok(commands.includes(commandId), `Command ${commandId} is not registered`);
  });

  test('Activate and toggle comments', async () => {
    const document = await vscode.workspace.openTextDocument({ content: 'Text before {#comment#} text after' });
    await vscode.window.showTextDocument(document);

    const editor = vscode.window.activeTextEditor;
    assert.ok(editor, 'No active editor');

    // Before toggling
    const originalDecorations = editor.visibleRanges.map(range => editor.visibleRanges);

    // Toggle comments
    await vscode.commands.executeCommand('jinja2-comment-toggler.toggleComments');

    // After toggling - Cannot directly assert decorations, so rely on visible change checks
    const toggledDecorations = editor.visibleRanges.map(range => editor.visibleRanges);
    assert.notDeepStrictEqual(originalDecorations, toggledDecorations, 'Decoration state did not change');
  });
});