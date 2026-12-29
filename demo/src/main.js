import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import Quill from 'quill';
import QuillCursors from 'quill-cursors';
import { QuillBinding } from 'y-quill';
import 'quill/dist/quill.snow.css';
import './style.css';

// Register cursor plugin once
Quill.register('modules/cursors', QuillCursors);

// Validate document name from ?doc= (a-z, 0-9, -, length 1-64)
const rawDoc = new URLSearchParams(window.location.search).get('doc') || 'general';
const docName = /^[a-z0-9-]{1,64}$/.test(rawDoc) ? rawDoc : 'general';
document.getElementById('doc-badge').textContent = docName;

// Set up Yjs doc & WebSocket sync
const ydoc = new Y.Doc();
const provider = new WebsocketProvider('ws://localhost:1234', docName, ydoc);

// Set up local writer presence
const colors = ['#e11d48', '#2563eb', '#16a34a', '#d97706', '#7c3aed'];
const userColor = colors[Math.floor(Math.random() * colors.length)];
const userName = 'Author-' + Math.floor(Math.random() * 100);

provider.awareness.setLocalStateField('user', {
  name: userName,
  color: userColor,
});

// Connection status badge
const statusBadge = document.getElementById('status-badge');
function updateStatus() {
  statusBadge.classList.remove('status-connected', 'status-connecting', 'status-offline');
  if (provider.wsconnected) {
    statusBadge.textContent = 'Connected';
    statusBadge.classList.add('status-connected');
  } else if (provider.shouldConnect) {
    statusBadge.textContent = 'Connecting';
    statusBadge.classList.add('status-connecting');
  } else {
    statusBadge.textContent = 'Offline';
    statusBadge.classList.add('status-offline');
  }
}
provider.on('status', updateStatus);
provider.on('connection-close', updateStatus);
updateStatus();

// Online collaborators list
const usersList = document.getElementById('users-list');
function renderUsers() {
  usersList.innerHTML = '';
  const states = Array.from(provider.awareness.getStates().values());
  for (const state of states) {
    if (!state?.user) continue;
    const pill = document.createElement('span');
    pill.className = 'user-pill';

    const dot = document.createElement('span');
    dot.className = 'user-dot';
    dot.style.background = state.user.color || '#2563eb';

    const label = document.createElement('span');
    label.textContent = state.user.name || 'Writer';

    pill.append(dot, label);
    usersList.appendChild(pill);
  }
}
provider.awareness.on('change', renderUsers);
renderUsers();

// Create Quill editor
const quill = new Quill('#editor-container', {
  theme: 'snow',
  placeholder: 'Start writing your chapter...',
  modules: {
    cursors: true,
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'blockquote'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['image', 'clean'],
    ],
  },
});

// Bind Yjs text + awareness cursors to Quill
const ytext = ydoc.getText('quill');
new QuillBinding(ytext, quill, provider.awareness);
