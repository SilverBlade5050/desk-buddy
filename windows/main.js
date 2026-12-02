const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({ width: 480, height: 900, minWidth: 380, backgroundColor: '#0e0a22', title: 'Desk Buddy', autoHideMenuBar: true, icon: path.join(__dirname, 'app', 'icon-512.png') });
  const ses = win.webContents.session;
  // Allow USB serial, Bluetooth and Wi-Fi requests from the app page
  ses.setPermissionRequestHandler((wc, permission, cb) => cb(true));
  ses.setPermissionCheckHandler(() => true);
  ses.setDevicePermissionHandler(() => true);
  // USB: pick the Espressif board if there is one, otherwise the first serial port
  ses.on('select-serial-port', (event, portList, wc, callback) => {
    event.preventDefault();
    const p = portList.find(x => ['12346', '303a', '303A'].includes(String(x.vendorId))) || portList[0];
    callback(p ? p.portId : '');
  });
  // Bluetooth: pick the device called DeskBuddy; give up after 20 seconds
  let timer = null;
  win.webContents.on('select-bluetooth-device', (event, devices, callback) => {
    event.preventDefault();
    const d = devices.find(x => /DeskBuddy/i.test(x.deviceName || ''));
    if (d) { clearTimeout(timer); timer = null; callback(d.deviceId); }
    else if (!timer) timer = setTimeout(() => { timer = null; callback(''); }, 20000);
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
