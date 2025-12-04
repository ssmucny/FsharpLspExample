/* --------------------------------------------------------------------------------------------
based off of lsp-sample: https://github.com/microsoft/vscode-extension-samples/tree/bb7fc981628a99f149adf7745d60ce488f81d8cc/lsp-sample/client

MIT License

Copyright (c) 2015 - present Microsoft Corporation

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
 * ------------------------------------------------------------------------------------------ */

// Run `npm install` to download dependencies before launching
const vscode = require("vscode");
const workspace = vscode.workspace
const ExtensionContext = vscode.ExtensionContext

const node = require("vscode-languageclient/node");
const LanguageClient = node.LanguageClient;
const LanguageClientOptions = node.LanguageClientOptions;
const ServerOptions = node.ServerOptions;

module.exports = {
    activate,
    deactivate,
};

let client = null;

function activate(context) {

    console.info("Starting Extension Language Server...");

    // These should match point to the dotnet CLI and the built Language Server DLL
    const command = "dotnet";
    const arguments = ["../../LspExample/bin/Debug/net10.0/LspExample.dll"];

    // If the extension is launched in debug mode then the debug server options are used
    // Otherwise the run options are used
    const serverOptions = {
        run: {command: command, args: arguments},
        debug: {
            command: command,
            args: arguments,
        }
    };

    // Options to control the language client
    const clientOptions = {
        // Register the server for ProtoGraph files
        documentSelector: [{scheme: 'file', language: 'demolang'}],
        synchronize: {
            // Notify the server about file changes to '.pg' files
            fileEvents: workspace.createFileSystemWatcher('**/*.demo')
        }
    };

    // Create the language client and start the client.
    client = new LanguageClient(
        'FSharpLspDemo',
        'Demo Language Server',
        serverOptions,
        clientOptions
    );

    // Start the client. This will also launch the server
    const disposable = client.start();

    context.subscriptions.push({dispose: async () => await disposable});
}

function deactivate() {
    if (!client) {
        return undefined;
    }
    return client.stop();
}
