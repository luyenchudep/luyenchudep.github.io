/* Người mới mở app, tự nhận ngón tay hay viết cảm ứng, bàn phím, trình đọc màn hình, màu giấy Tối: node tools/thu/thu-nguoi-moi.js */
'use strict';
(async () => {
  const M = await require('./trinh-duyet.js')(), { js, ngu } = M; let dat = 0, tong = 0;
  const la = (t, ok, x) => { tong++; if (ok) dat++; console.log((ok ? 'ĐẠT  ' : 'HỎNG ') + t, ok ? '' : JSON.stringify(x)); };
  const trong = async () => { await M.mo(); await js(`localStorage.clear();await new Promise(r=>{const t=idb&&[...idb.objectStoreNames];if(!t||!t.length)return r();const x=idb.transaction(t,'readwrite');t.forEach(n=>x.objectStore(n).clear());x.oncomplete=r;x.onerror=r});inkDirty=false;strokes=[]`); await M.mo('/trang.html'); await js('localStorage.clear()'); await M.mo(); await ngu(500); };
  const mo = () => js(`const s=document.querySelector('.sheet.open');return s?(s.querySelector('h3')||{}).textContent:''`);
  const keo = async (y = 400) => { await M.cham('touchStart', [[150, y]]); for (let i = 1; i <= 6; i++) await M.cham('touchMove', [[150 + i * 10, y + i * 3]]); await M.cham('touchEnd', []); await ngu(300); };
  const phim = async (key, code, vk, modifiers = 0) => { for (const type of ['keyDown', 'keyUp']) await M.gui('Input.dispatchKeyEvent', { type, key, code, windowsVirtualKeyCode: vk, modifiers, ...(type === 'keyDown' && key === 'Enter' ? { text: '\r' } : {}) }); await ngu(250); };
  await M.kho(412, 891);

  /* 1. Bé tiểu học, viết bằng ngón tay: 2 lần chạm rồi viết được */
  await trong(); la('lần đầu mở app: màn chào', /tập viết cho ai/.test(await mo()), await mo());
  await M.bam('[data-kieu=th].chaoNut'); la('câu 2: viết bằng gì', /viết bằng gì/.test(await mo()), await mo());
  await M.bam('.chaoNut[data-gt=tay]'); await ngu(2200);
  la('chọn bé tiểu học: qua Sao Mai, không còn bảng nào che trang', await js('return SCRIPT') === 'th' && await mo() === '', [await js('return SCRIPT'), await mo()]);
  await keo(); la('ngón tay viết ra nét ngay', await js('return strokes.length') === 1, await js('return strokes.length'));
  /* viết cảm ứng xuất hiện: từ đó ngón tay không ra nét */
  await M.viet(150, 470); la('gặp viết cảm ứng: viết ra nét', await js('return strokes.length') === 2, await js('return strokes.length'));
  await keo(540); la('sau đó ngón tay không ra nét nữa', await js('return strokes.length') === 2 && await js('return chiNhanViet()'), await js('return strokes.length'));
  await M.mo(); await ngu(500); la('mở lại app: không chào lại', await mo() === '', await mo());
  await js(`setScript('qs')`); await ngu(2200); la('qua kiểu chữ khác: không có bảng chen vào', await mo() === '', await mo());

  /* 2. Người lớn, viết cảm ứng */
  await trong(); await M.bam('[data-kieu=nl].chaoNut'); la('người lớn: hỏi thêm kiểu chữ', /kiểu chữ nào/.test(await mo()), await mo());
  await M.bam('[data-kieu=qs].chaoNut'); await M.bam('[data-action=chaoQuayLai]'); la('quay lại đúng câu trước', /kiểu chữ nào/.test(await mo()), await mo());
  await M.bam('[data-action=chaoQuayLai]'); la('quay lại câu 1', /tập viết cho ai/.test(await mo()), await mo());
  await M.bam('[data-kieu=nl].chaoNut'); await M.bam('[data-kieu=td].chaoNut'); await M.bam('.chaoNut[data-gt=viet]'); await ngu(400);
  la('người lớn: Thanh đậm kiểu Pháp, chỉ nhận viết cảm ứng', await js(`return SCRIPT==='td'&&S.penOnly===true`) && await mo() === '', await mo());
  await keo(); la('ngón tay không ra nét', await js('return strokes.length') === 0); await M.viet(150, 470); la('viết cảm ứng ra nét', await js('return strokes.length') === 1);

  await trong(); await M.bam('[data-kieu=nl].chaoNut'); await M.bam('[data-kieu=qs].chaoNut'); await M.bam('.chaoNut[data-gt=tay]'); await ngu(2200); await keo();
  la('người lớn: chọn Nét đều, 3 lần chạm là viết được', await js(`return SCRIPT==='qs'&&strokes.length===1`) && await mo() === '', [await js('return SCRIPT'), await mo()]);

  /* 3. Bỏ qua; người dùng cũ; link cấu hình */
  await trong(); await M.bam('[data-action=chaoBoQua]'); await keo(); la('bỏ qua màn chào: ngón tay vẫn viết được', await js('return strokes.length') === 1);
  await trong(); await js(`localStorage.clear();store.set('seenGuide3',true);GS.set('settings',{penOnly:true});inkDirty=false`); await M.mo(); await ngu(500);
  la('người dùng cũ: không có màn chào, giữ cài đặt Chỉ nhận S Pen', await mo() === '' && await js('return S.penOnly===true'), await mo());

  /* 4. Bàn phím */
  await M.donDep(); await js(`HANH_DONG.moKhu({dataset:{khu:'giaotrinh'}})`); await ngu(300);
  la('mở bảng: tiêu điểm vào bảng, phần sau không Tab tới được', await js(`return document.querySelector('.sheet.open').contains(document.activeElement)&&document.getElementById('app').inert`));
  await phim('Escape', 'Escape', 27); la('Esc đóng bảng', await mo() === '' && await js(`return !document.getElementById('app').inert`), await mo());
  await js(`document.getElementById('bAa').focus()`); await phim('Enter', 'Enter', 13); const p1 = await js(`return document.getElementById('popLayer').classList.contains('open')`); await phim('Escape', 'Escape', 27);
  la('Enter mở bảng nổi, Esc đóng', p1 && !(await js(`return document.getElementById('popLayer').classList.contains('open')`)));
  await js(`HANH_DONG.tapTrung()`); await ngu(300); await phim('Escape', 'Escape', 27); la('Esc thoát Toàn trang viết', !(await js(`return document.body.classList.contains('tapTrung')`)));
  await js(`HANH_DONG.moKhu({dataset:{khu:'giaotrinh'}})`); await ngu(300); await js(`const b=[...document.querySelectorAll('#menuBox .liMo')].find(x=>+x.dataset.i===1);b.closest('details').open=true;b.focus()`); await phim('Enter', 'Enter', 13); await ngu(300);
  la('Enter trên dòng bài học mở đúng bài', await js('return cur.li') === 1 && await mo() === '', [await js('return cur.li'), await mo()]);
  await js(`HANH_DONG.moKhu({dataset:{khu:'hoso'}})`); await ngu(300); await js(`document.querySelector('#menuBox [data-khoa=trace][data-gt=normal]').focus()`); await phim('Enter', 'Enter', 13);
  la('đổi cài đặt bằng phím: tiêu điểm ở lại nút vừa bấm, có báo đang chọn', await js(`const a=document.activeElement;return a.dataset.khoa==='trace'&&a.dataset.gt==='normal'&&a.getAttribute('aria-pressed')==='true'&&document.querySelector('#menuBox [data-khoa=trace][data-gt=dark]').getAttribute('aria-pressed')==='false'`), await js(`return document.activeElement.outerHTML.slice(0,200)`));

  /* 5. Cỡ chữ giao diện: không tràn ngang trên điện thoại hẹp */
  await M.kho(360, 740); await js(`setS('coChu','ratlon')`); await ngu(300);
  const tr = await js(`const o=[];for(const k of ['hoso','giaotrinh','pdf']){HANH_DONG.moKhu({dataset:{khu:k}});await new Promise(r=>setTimeout(r,300));document.querySelectorAll('.sheet.open details').forEach(d=>d.open=true);const b=document.querySelector('.sheet.open .box');if(b.scrollWidth>b.clientWidth+1)o.push([k,b.scrollWidth,b.clientWidth])}closeSheets();setS('coChu','vua');closeSheets();return o`); la('cỡ chữ Rất lớn không làm bảng tràn ngang', !tr.length, tr);
  /* 6. Tương phản chữ trên nền ở bốn màu giấy */
  const tp = await js(`const L=c=>{const v=c.match(/[\\d.]+/g).slice(0,3).map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]},o=[];
    for(const t of ['sepia','light','dark','eink']){setTheme(t);const g=getComputedStyle(document.body),d=document.createElement('i');document.body.append(d);const mau=v=>{d.style.color=g.getPropertyValue(v);return getComputedStyle(d).color};
    for(const [a,b] of [['--ok-ink','--ok'],['--danger-ink','--danger'],['--accent-ink','--accent'],['--ink','--paper'],['--muted','--paper'],['--muted','--soft'],['--accent','--paper'],['--accent','--hl']]){const x=L(mau(a)),y=L(mau(b)),r=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);if(r<4.5)o.push([t,a,b,Math.round(r*100)/100])}d.remove()}setTheme('sepia');return o`);
  la('chữ trên nút và trên nền đạt từ 4,5:1 ở cả bốn màu giấy', !tp.length, tp);
  /* 7. Mọi nút đều có tên cho trình đọc màn hình */
  const ten = await js(`const o=new Set();const soat=()=>document.querySelectorAll('button,[role=button],input:not([type=file]),textarea,select').forEach(b=>{if(!(b.textContent.trim()||b.getAttribute('aria-label')||b.title||(b.labels&&b.labels.length)))o.add(b.outerHTML.slice(0,120))});soat();for(const f of [()=>HANH_DONG.moKhu({dataset:{khu:'hoso'}}),()=>HANH_DONG.moKhu({dataset:{khu:'pdf'}}),()=>{closeSheets();penTap(true)},()=>{closeSheets();eraserTap(true)},()=>openCard(),()=>{closeSheets();openAa()}]){f();await new Promise(r=>setTimeout(r,250));soat()}closePop();closeSheets();return [...o]`);
  la('mọi nút và ô nhập đều có tên', !ten.length, ten);
  la('không lỗi JavaScript', !M.loi.length, M.loi.slice(0, 3)); console.log(dat + '/' + tong); await M.dong(); process.exit(dat === tong ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
