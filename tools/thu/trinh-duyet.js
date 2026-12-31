/* Mở app trong trình duyệt ẩn để thử, giả lập điện thoại, S Pen và cảm ứng. Không cần cài thêm gói nào, chỉ cần Node 22 trở lên
   và Chrome hoặc Edge. Trình duyệt nằm chỗ khác thì đặt biến môi trường TRINH_DUYET. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), { spawn } = require('child_process'), os = require('os');
const REPO = path.join(__dirname, '../..');
const TIM = [process.env.TRINH_DUYET, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
const ngu = ms => new Promise(r => setTimeout(r, ms));
/* phucVu(đường dẫn) → { kieu, noi, ma } hoặc null: phép thử tự trả lời thay cho máy chủ mặc định (mọi đường dẫn đều ra index.html) */
module.exports = async ({ phucVu } = {}) => {
  const sv = http.createServer((q, s) => { const u = q.url.split('?')[0], rieng = phucVu && phucVu(u); if (rieng) { s.writeHead(rieng.ma || 200, { 'content-type': rieng.kieu, 'cache-control': 'no-store' }); s.end(rieng.noi); return; } const f = u === '/trang.html' ? null : path.join(REPO, 'index.html'); s.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); s.end(f ? fs.readFileSync(f) : '<p>trang khác</p>'); }).listen(0, '127.0.0.1');
  await ngu(100); const goc = `http://127.0.0.1:${sv.address().port}`;
  const exe = TIM.find(f => f && fs.existsSync(f)); if (!exe) throw new Error('Không tìm thấy Chrome hay Edge; đặt biến TRINH_DUYET');
  /* Máy của GitHub đôi khi mở Chrome rất chậm hoặc kẹt: chờ tới 30 giây, không được thì tắt đi mở lại, tối đa 3 lần */
  let hs, edge, cong;
  for (let lan = 0; lan < 3 && !cong; lan++) {
    hs = fs.mkdtempSync(path.join(os.tmpdir(), 'tap-viet-thu-'));
    edge = spawn(exe, ['--headless=new', ...(process.env.CI ? ['--no-sandbox'] : []), '--remote-debugging-port=0', '--user-data-dir=' + hs, '--no-first-run', '--disable-extensions', 'about:blank'], { stdio: 'ignore' });
    for (let i = 0; i < 200 && !cong; i++) { await ngu(150); try { cong = fs.readFileSync(path.join(hs, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch (e) {} }
    if (!cong) { edge.kill(); await ngu(500); }
  }
  if (!cong) throw new Error('Trình duyệt không khởi động được');
  const ds = await (await fetch(`http://127.0.0.1:${cong}/json`)).json(), ws = new WebSocket(ds.find(x => x.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r); let id = 0; const cho = new Map(), loi = [];
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) { const f = cho.get(d.id); cho.delete(d.id); f && f(d); } else if (d.method === 'Runtime.exceptionThrown') loi.push((d.params.exceptionDetails.exception || {}).description || d.params.exceptionDetails.text); else if (d.method === 'Page.javascriptDialogOpening') M.gui('Page.handleJavaScriptDialog', { accept: true }); };
  const M = { loi, goc, ngu };
  const congSv = sv.address().port;
  M.tatMang = () => new Promise(r => { sv.close(r); sv.closeAllConnections(); });
  M.moMang = () => new Promise(r => sv.listen(congSv, '127.0.0.1', r));
  M.gui = (method, params = {}) => new Promise(r => { const i = ++id; cho.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  M.js = async t => { const r = await M.gui('Runtime.evaluate', { expression: `(async()=>{${t}})()`, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) { loi.push('[js] ' + (r.result.exceptionDetails.exception || {}).description + ' <- ' + t.slice(0, 80)); return null; } return r.result.result.value; };
  M.kho = async (w, h, dpr = 2.625) => { await M.gui('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dpr, mobile: true, screenWidth: w, screenHeight: h, screenOrientation: w > h ? { type: 'landscapePrimary', angle: 90 } : { type: 'portraitPrimary', angle: 0 } }); await ngu(900); };
  M.mo = async (u = '/index.html') => { await M.gui('Page.navigate', { url: goc + u }); await ngu(1500); };
  M.chup = async (f, w, h, s = 1) => { const r = await M.gui('Page.captureScreenshot', { format: 'jpeg', quality: 70, clip: { x: 0, y: 0, width: w, height: h, scale: s / 2 } }); fs.writeFileSync(f, Buffer.from(r.result.data, 'base64')); };
  M.viet = async (x, y, dx = 60) => { const p = { pointerType: 'pen', button: 'left', force: .4 }; await M.gui('Input.dispatchMouseEvent', { ...p, type: 'mousePressed', buttons: 1, x, y, clickCount: 1 }); for (let i = 1; i <= 8; i++) await M.gui('Input.dispatchMouseEvent', { ...p, type: 'mouseMoved', buttons: 1, x: x + dx * i / 8, y: y + 10 * Math.sin(i) }); await M.gui('Input.dispatchMouseEvent', { ...p, type: 'mouseReleased', buttons: 0, x: x + dx, y, clickCount: 1 }); await ngu(350); };
  M.cham = (type, pts) => M.gui('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p, i) => ({ x: p[0], y: p[1], id: p[2] ?? i, radiusX: 5, radiusY: 5 })) });
  M.bam = async sel => { const p = await M.js(`const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;{const q=e.getBoundingClientRect();if(q.top<0||q.bottom>innerHeight)e.scrollIntoView({block:"center"})}const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]`); if (!p) { loi.push('không có nút ' + sel); return; } await M.cham('touchStart', [p]); await M.cham('touchEnd', []); await ngu(450); };
  M.lui = async () => { const h = (await M.gui('Page.getNavigationHistory')).result; if (h.currentIndex > 0) await M.gui('Page.navigateToHistoryEntry', { entryId: h.entries[h.currentIndex - 1].id }); await ngu(700); return (await M.gui('Page.getNavigationHistory')).result.currentIndex; };
  M.dong = async () => { ws.close(); edge.kill(); sv.close(); await ngu(600); try { fs.rmSync(hs, { recursive: true, force: true, maxRetries: 3 }); } catch (e) {} };
  M.donDep = async (u = '/index.html') => { await M.mo(u); await M.js(`localStorage.clear();await new Promise(r=>{const t=idb&&[...idb.objectStoreNames];if(!t||!t.length)return r();const x=idb.transaction(t,'readwrite');t.forEach(n=>x.objectStore(n).clear());x.oncomplete=r;x.onerror=r});inkDirty=false;strokes=[]`); await M.mo(u); await M.js(`store.set('seenGuide3',true);GS.set('v45Tip',true);GS.set('v42Init',true);GS.set('chao',true);S.penOnly=true;saveS();closeSheets()`); await M.mo(u); };
  await M.gui('Page.enable'); await M.gui('Runtime.enable'); await M.gui('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  return M;
};
