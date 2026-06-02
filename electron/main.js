//desktop application 
import { app, BrowserWindow, screen } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow () {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize; //automatically extract device screen size
    const win = new BrowserWindow({
      //fullscreen: true,
      //kiosk: true,
        width,
        height,
         webPreferences: {
            preload: path.join(__dirname, 'preload.js')
    },
    });


  win.loadURL("http://localhost:5173");

}


app.whenReady().then(() => {
    createWindow()

    app.on('activate', () => {
        if(BrowserWindow.getAllWindows().length === 0){
            createWindow()
        }
    })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {//if desktop is not MacOS quit app when window closes
    app.quit()
  }
})