'use strict';
const {contextBridge, ipcRenderer} = require('electron');
contextBridge.exposeInMainWorld('shell', {
  call: (op, args) => ipcRenderer.invoke('shell', op, args),
  onState: cb => ipcRenderer.on('shell:state', (_e, s) => cb(s)),
  onPickRepo: cb => ipcRenderer.on('shell:pick-repo', () => cb())
});
