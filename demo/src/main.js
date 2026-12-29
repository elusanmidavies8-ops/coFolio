import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import { EditorView, basicSetup } from 'codemirror';
import { yCollab } from 'y-codemirror.next';

// 1. Create the shared Yjs document
const ydoc = new Y.Doc();

// 2. Connect to your local WebSocket sync server
const provider = new WebsocketProvider(
  'ws://localhost:1234',
  'my-roomname',
  ydoc
);

// 3. Set up a random name & color for this browser tab (for Awareness)
const colors = ['#e11d48', '#2563eb', '#16a34a', '#d97706', '#7c3aed'];
const userColor = colors[Math.floor(Math.random() * colors.length)];
const userName = 'User-' + Math.floor(Math.random() * 100);

provider.awareness.setLocalStateField('user', {
  name: userName,
  color: userColor,
});

// 4. Grab the shared text channel inside ydoc
const ytext = ydoc.getText('codemirror');

// 5. Mount the editor ONLY after the initial sync finishes
let editorCreated = false;

function mountEditor() {
  if (editorCreated) return;
  editorCreated = true;

  new EditorView({
    extensions: [basicSetup, yCollab(ytext, provider.awareness)],
    parent: document.body,
  });
}

if (provider.synced) {
  mountEditor();
} else {
  provider.on('sync', (isSynced) => {
    if (isSynced) mountEditor();
  });
}
