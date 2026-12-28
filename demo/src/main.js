import * as Y from 'yjs' // Load all of yjs under the name Y (so you can write Y.Doc)
import { WebsocketProvider } from 'y-websocket' // Pull out the WebsocketProvider class by name
import { EditorView, basicSetup } from 'codemirror' // EditorView = box, basicSetup = default editor features
import { yCollab } from 'y-codemirror.next' // Glue that connects Y.Text to CodeMirror

const ydoc = new Y.Doc() // Create a Yjs document
const provider = new WebsocketProvider('ws://localhost:1234', 'my-roomname', ydoc) // Connect to the websocket server

provider.on('status', e => console.log('status:', e.status))
provider.on('sync', s => console.log('synced:', s))
ydoc.on('update', (u, origin) => console.log('update, origin:', origin))

const ytext = ydoc.getText('codemirror') // Create a shared Y.Text type that will hold the editor contents
ydoc.on('update', () => console.log('ydoc text is now:', ytext.toString()))

new EditorView({
  extensions: [
    basicSetup,
    yCollab(ytext, provider.awareness)
  ],
  parent: document.body
})
