// MyBlasting · JRamos — escritorio (Electron): una ventana, diálogos nativos de guardar/abrir, informe en PDF. Sin acceso a la red.
const { app, BrowserWindow, ipcMain, dialog, Menu, shell } = require('electron');
const path = require('path'), fs = require('fs');

const FILTERS = {
  json: [{ name: 'Proyecto MyBlasting', extensions: ['json'] }], csv: [{ name: 'CSV', extensions: ['csv'] }],
  dxf: [{ name: 'Dibujo DXF', extensions: ['dxf'] }], pdf: [{ name: 'PDF', extensions: ['pdf'] }],
  html: [{ name: 'HTML', extensions: ['html'] }], zip: [{ name: 'ZIP', extensions: ['zip'] }]
};
let win, lastDir = app.getPath('documents');

function createWindow() {
  win = new BrowserWindow({
    width: 1600, height: 980, minWidth: 1100, minHeight: 700, title: 'MyBlasting · JRamos', backgroundColor: '#0A0A0D', show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); if (/^https?:/.test(url)) shell.openExternal(url); } });
}

ipcMain.handle('save-file', async (_e, name, data) => {
  const ext = path.extname(name).slice(1).toLowerCase();
  const r = await dialog.showSaveDialog(win, { defaultPath: path.join(lastDir, name), filters: FILTERS[ext] || [] });
  if (r.canceled || !r.filePath) return { saved: false };
  fs.writeFileSync(r.filePath, typeof data === 'string' ? data : Buffer.from(data));
  lastDir = path.dirname(r.filePath);
  return { saved: true, path: r.filePath };
});

ipcMain.handle('save-report-pdf', async (_e, name, html) => {
  const r = await dialog.showSaveDialog(win, { defaultPath: path.join(lastDir, name), filters: FILTERS.pdf });
  if (r.canceled || !r.filePath) return { saved: false };
  const tmp = path.join(app.getPath('temp'), 'myblasting-informe-' + Date.now() + '.html');
  fs.writeFileSync(tmp, html);
  const pw = new BrowserWindow({ show: false, webPreferences: { sandbox: true } });
  try {
    await pw.loadFile(tmp);
    const pdf = await pw.webContents.printToPDF({ pageSize: 'A4', landscape: false, printBackground: true, margins: { marginType: 'default' } });
    fs.writeFileSync(r.filePath, pdf);
  } finally { pw.destroy(); fs.rmSync(tmp, { force: true }); }
  lastDir = path.dirname(r.filePath);
  shell.openPath(r.filePath);
  return { saved: true, path: r.filePath };
});

function menu() {
  const send = js => () => win && win.webContents.executeJavaScript(js).catch(() => {});
  const t = [
    { label: 'Archivo', submenu: [
      { label: 'Abrir proyecto…', accelerator: 'CmdOrCtrl+O', click: send("document.getElementById('load').click()") },
      { label: 'Guardar proyecto…', accelerator: 'CmdOrCtrl+S', click: send("document.getElementById('save').click()") },
      { type: 'separator' },
      { label: 'Exportar lista de taladros (CSV)…', click: send("document.getElementById('csv').click()") },
      { label: 'Exportar dibujo (DXF)…', accelerator: 'CmdOrCtrl+E', click: send("document.getElementById('dxf').click()") },
      { label: 'Informe (PDF)…', accelerator: 'CmdOrCtrl+P', click: send("document.getElementById('print').click()") },
      { type: 'separator' }, { role: 'quit' }] },
    { label: 'Edición', submenu: [{ role: 'undo' }, { role: 'redo' }, { type: 'separator' }, { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }] },
    { label: 'Ver', submenu: [
      { label: 'Ajustar el plano', accelerator: 'F', registerAccelerator: false, click: send("document.getElementById('zfit').click()") },
      { label: 'Mostrar u ocultar el panel de resultados', accelerator: 'CmdOrCtrl+R', click: send("document.getElementById('panelBtn').click()") },
      { label: 'Cambiar oscuro / claro', accelerator: 'CmdOrCtrl+T', click: send("document.getElementById('themeBtn').click()") },
      { type: 'separator' }, { role: 'resetZoom', label: 'Zoom de la interfaz 100 %' }, { role: 'zoomIn', label: 'Acercar la interfaz' }, { role: 'zoomOut', label: 'Alejar la interfaz' },
      { type: 'separator' }, { role: 'togglefullscreen' }] },
    { label: 'Ayuda', submenu: [
      { label: 'Método y referencias', click: send("document.getElementById('helpBtn').click()") },
      { label: 'Informe base de NIOSH DRIFT', click: () => shell.openExternal('https://doi.org/10.26616/NIOSHPUB2019129') },
      { type: 'separator' },
      { label: 'Acerca de MyBlasting', click: () => dialog.showMessageBox(win, { type: 'info', title: 'MyBlasting', message: 'MyBlasting · JRamos ' + app.getVersion(),
          detail: 'Diseño de voladura de galerías y análisis de daño del contorno.\nAdaptación en español de OpenRound (MIT, autoría original: furkankasa). Implementación independiente de métodos publicados en NIOSH Pub. 2019-129 (dominio público) y Persson, Holmberg y Lee (1994). No es un producto de NIOSH.\nHerramienta de diseño conceptual: verifique con pruebas de campo.' }) }] }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(t));
}

app.whenReady().then(() => { menu(); createWindow(); });
app.on('window-all-closed', () => app.quit());
