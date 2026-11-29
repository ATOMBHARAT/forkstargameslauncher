import { app, BrowserWindow } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 1100,
    height: 750,
    show: true,
    frame: true,
    backgroundColor: '#111214',
    icon: path.join(here, 'assets', 'forkstar-games-logo.png'),
    webPreferences: {
      preload: path.join(here, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.webContents.on('did-finish-load', () => {
    console.log('UI TEST: HTML loaded successfully');
  });

  win.webContents.on('render-process-gone', (_, details) => {
    console.log('RENDERER EXITED:', details);
  });

  await win.loadFile(path.join(here, 'index.html'));
});
