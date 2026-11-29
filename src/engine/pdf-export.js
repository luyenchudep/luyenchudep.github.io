/* ================== XUẤT VỞ PDF CHUẨN REMARKABLE & IN A4/A5 (100% OFFLINE) ================== */
/* Khổ trang lấy từ src/data/presets.js (tính bằng mm); đổi ra pt cho file PDF: 1 mm = 72/25,4 pt */
const MM_SANG_PT = 72 / 25.4;
function khoPdf(k) {
  return { name: k.ten, ptW: k.wMm * MM_SANG_PT, ptH: k.hMm * MM_SANG_PT, pxW: k.pxW, pxH: k.pxH, bar: k.barPx, mono: k.mono, links: k.links, giay: !!k.giay, ngan: k.ngan || k.ten, desc: k.moTa, wMm: k.wMm, hMm: k.hMm };
}
/* Nhóm khổ trang trong ô chọn. Trong mỗi nhóm: xếp theo chữ cái của hãng, cùng hãng thì theo cỡ màn (7" trước 10,3").
   Khổ chưa xếp nhóm thì vào nhóm cuối. */
const NHOM_KHO = [["Giấy in", ["a4", "a5", "b5", "letter"]], ["Máy đọc sách", ["boox7", "boox78", "boox103", "boox133", "scribe102", "scribe11", "rm2", "rmpp", "rmppm", "nomad", "manta"]], ["Máy tính bảng", ["tab11", "tab146", "ipad11", "ipad13"]], ["Điện thoại", ["sn"]]];
function nhomKho() {
  const da = new Set(), kq = NHOM_KHO.map(([ten, ds]) => [ten, ds.filter(v => KHO_TRANG[v] && !da.has(v) && da.add(v))]);
  kq[kq.length - 1][1].push(...Object.keys(KHO_TRANG).filter(v => !da.has(v)));
  return kq.filter(([, ds]) => ds.length);
}
const PDF_PRESETS = Object.fromEntries(Object.entries(KHO_TRANG).map(([ma, k]) => [ma, khoPdf(k)]));
/* Khổ tự nhập: rộng × cao (mm), vẽ theo PX_MOI_MM */
function khoTuNhap(wMm, hMm) {
  const w = Number(wMm), h = Number(hMm);
  if (!(w >= 40 && w <= 500 && h >= 40 && h <= 500)) throw new Error("Khổ tự nhập phải từ 40 tới 500 mm mỗi chiều");
  return khoPdf({ ten: `Khổ ${w}×${h} mm`, wMm: w, hMm: h, pxW: Math.round(w * PX_MOI_MM), pxH: Math.round(h * PX_MOI_MM), barPx: 68, mono: false, links: true, moTa: `${w}×${h} mm · khổ tự nhập` });
}
const pdfOpt={preset:"boox7",wMm:null,hMm:null,scope:"cur",lessons:[],text:"",mode:"to",grid:null,barSide:"left",arrows:true,busy:false,trang:"dong",buoc:{dong:7,cham:5,cornell:7},soTrang:20,dauTrang:true,a5x2:false,mau:"tudong",dam:"vua",bia:null,mauChu:null,ten:""};
/* Bìa và mẫu chữ: chưa chọn (null) thì Cả giáo trình có sẵn, tập khác thì không */
function soBaiPhan(){const p=COURSE.find(x=>x.part===LESSONS[cur.li].part);return p?p.lessons.length:1}
function laTapNhieuBai(){return (pdfOpt.scope==="part"&&soBaiPhan()>1)||pdfOpt.scope==="all"||(pdfOpt.scope==="pick"&&pdfOpt.lessons.length>1)}
const coBiaPdf=()=>laTapNhieuBai()&&(pdfOpt.bia??pdfOpt.scope==="all"),coMauChuPdf=()=>laTapNhieuBai()&&(pdfOpt.mauChu??pdfOpt.scope==="all");
/* Khổ đang chọn ở màn Tạo tập viết PDF (kể cả khổ tự nhập) */
function khoDangChon(){return pdfOpt.preset==="tunhap"?khoTuNhap(pdfOpt.wMm,pdfOpt.hMm):PDF_PRESETS[pdfOpt.preset]}

/* ================== MÀN TẠO TẬP VIẾT PDF ==================
   Chọn mọi mục của cấu hình vở (docs/KIEN_TRUC.md mục 5.3), rồi tạo PDF hoặc chép đường link.
   Mỗi lần đổi một lựa chọn, màn được vẽ lại từ pdfOpt; ô gõ chữ và ô nhập số ghi thẳng vào pdfOpt khi gõ. */
function nutChon(ds,dangChon,hanhDong){return ds.map(([v,t])=>`<button class="${dangChon===v?"on":""}" data-action="${escHtml(hanhDong)}" data-gt="${typeof v==="boolean"?(v?"1":"0"):escHtml(v)}">${t}</button>`).join("")}
function chonKhoTuNhap(){pdfOpt.preset="tunhap";if(!pdfOpt.wMm)pdfOpt.wMm=100;if(!pdfOpt.hMm)pdfOpt.hMm=150}
function datKhoTuNhap(truong,gt){pdfOpt[truong]=Number(gt);const o=document.getElementById("pdfKhoMoTa");if(o){try{const k=khoTuNhap(pdfOpt.wMm,pdfOpt.hMm);o.innerHTML=`<b>${escHtml(k.name)}:</b> ${escHtml(k.desc)}`}catch(e){o.textContent=e.message}}veXemTruocPdf()}
function chonBaiPdfUi(id,co){const truoc=laTapNhieuBai(),s=new Set(pdfOpt.lessons);co?s.add(id):s.delete(id);pdfOpt.lessons=LESSONS.slice(0,NREAL).map(l=>l.id).filter(x=>s.has(x));const o=document.getElementById("pdfSoBai");if(o)o.textContent=`Đã chọn ${pdfOpt.lessons.length} bài`;if(laTapNhieuBai()!==truoc){openPdfModal(true);return}veXemTruocPdf()}   /* qua mốc 2 bài thì hiện hoặc ẩn các mục Trang bìa, Mẫu chữ */
function datChuTuGo(gt){pdfOpt.text=gt.slice(0,TU_GO_TOI_DA);const o=document.getElementById("pdfSoChu");if(o)o.textContent=`${pdfOpt.text.length}/${TU_GO_TOI_DA} ký tự`;veXemTruocPdf()}

function openPdfModal(keepScroll=false){
  if(pdfOpt.busy){toast("Đang tạo PDF — chờ xong rồi đổi tùy chọn");return}
  if(pdfOpt.grid===null)pdfOpt.grid=S.gridStyle||"french";
  const curL=LESSONS[cur.li];
  if(!pdfOpt.lessons.length&&cur.li<NREAL)pdfOpt.lessons=[curL.id];
  let pr=null,loiKho="";try{pr=khoDangChon()}catch(e){loiKho=e.message}
  const nd=pdfOpt.scope;
  const moTaNd=nd==="cur"?`Bài đang mở: <b>${escHtml(curL.t)}</b>`
    :nd==="pick"?`<span id="pdfSoBai">Đã chọn ${pdfOpt.lessons.length} bài</span>. Nhiều bài thì có trang mục lục.`
    :nd==="part"?`Cả <b>${escHtml(curL.part)}</b>${soBaiPhan()>1?", kèm trang mục lục":""}.`
    :nd==="all"?`Cả giáo trình <b>${escHtml(SC.name)}</b>, kèm trang mục lục (nhiều trang, chờ lâu hơn).`
    :nd==="weak"?`Các chữ trong Luyện thêm (${WEAK.length||"chưa có, sẽ lấy Bài ôn"}).`
    :nd==="free"?"Nội dung Bài tự do hoặc Tên riêng đã lưu."
    :nd==="note"?"Trang trống để ghi chép, kẻ theo mm thật: in ra hay mở trên máy đọc sách đều đúng cỡ."
    :nd==="test"?"Một trang có thước 50 mm, 5 mức xám, chữ có dấu khó và mẫu 4 ô li, để kiểm máy in và màn hình trước khi in cả tập."
    :"Gõ hoặc dán nội dung cần tập, mỗi dòng một dòng tập.";
  const laBai=nd!=="note"&&nd!=="test";
  /* Trang ghi chép: kiểu trang, khoảng cách, số trang, đầu trang */
  const BUOC={dong:[6,7,8,10],cham:[4,5,6],cornell:[6,7,8,10]};
  const oGhiChep=nd!=="note"?"":`<div class="row"><span>Kiểu trang</span><div class="seg">${nutChon([["dong","Kẻ dòng"],["cham","Kẻ chấm"],["cornell","Cornell"],["oly4","4 ô li trống"]],pdfOpt.trang,"pdfKieuTrang")}</div></div>`+
    (pdfOpt.trang==="oly4"?"":`<div class="row"><span>${pdfOpt.trang==="cham"?"Khoảng cách giữa hai chấm":"Khoảng cách giữa hai dòng"}</span><div class="seg">${nutChon(BUOC[pdfOpt.trang].map(v=>[String(v),v+" mm"]),String(pdfOpt.buoc[pdfOpt.trang]),"pdfBuoc")}</div></div>`)+
    `<div class="row"><span>Số trang</span><input type="number" min="1" max="${GHI_CHEP_TOI_DA}" step="1" value="${pdfOpt.soTrang}" data-nhap="pdfSoTrang" aria-label="Số trang" style="width:90px;padding:8px 10px;border-radius:10px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit"></div>`+
    `<div class="row"><span>Dòng ngày và số trang ở đầu trang</span><div class="seg">${nutChon([[true,"Bật"],[false,"Tắt"]],pdfOpt.dauTrang,"pdfDauTrang")}</div></div>`;
  const oA5=pdfOpt.preset!=="a5"?"":`<div class="row"><span>In 2 trang trên 1 tờ A4</span><div class="seg">${nutChon([[true,"Bật"],[false,"Tắt"]],pdfOpt.a5x2,"pdfA5x2")}</div></div><div class="prog" style="margin:4px 0 8px">${pdfOpt.a5x2?"File ra là A4 nằm ngang, 2 trang A5 đặt cạnh nhau theo thứ tự. In ở tỷ lệ 100% rồi cắt theo đường nét đứt ở giữa. Mục lục không bấm chuyển trang được.":"Bật để in trên giấy A4 rồi cắt đôi thành trang A5."}</div>`;
  const dsBai=nd!=="pick"?"":`<div class="pdfDsBai">${COURSE.map(p=>`<details${p.lessons.some(l=>pdfOpt.lessons.includes(l.id))?" open":""}><summary>${escHtml(p.part)}</summary>${p.lessons.map(l=>`<label class="pdfBai"><input type="checkbox" ${pdfOpt.lessons.includes(l.id)?"checked":""} data-doi="pdfChonBai" data-id="${escHtml(l.id)}"> ${escHtml(l.t)}</label>`).join("")}</details>`).join("")}</div>`;
  const oTuGo=nd!=="type"?"":`<textarea id="pdfText" class="pdfText" maxlength="${TU_GO_TOI_DA}" placeholder="VD: Học ăn, học nói, học gói, học mở." data-nhap="pdfTuGo">${escHtml(pdfOpt.text)}</textarea><div class="prog" id="pdfSoChu" style="text-align:right">${pdfOpt.text.length}/${TU_GO_TOI_DA} ký tự</div>`;
  const oKho=pdfOpt.preset!=="tunhap"?"":`<div class="row"><span>Khổ tự nhập (mm)</span><div class="pdfKhoNhap"><input type="number" min="40" max="500" step="0.1" value="${pdfOpt.wMm}" data-nhap="pdfKhoTuNhap" data-truong="wMm" aria-label="Rộng (mm)"> × <input type="number" min="40" max="500" step="0.1" value="${pdfOpt.hMm}" data-nhap="pdfKhoTuNhap" data-truong="hMm" aria-label="Cao (mm)"></div></div>`;
  document.getElementById("genBox").innerHTML=`${dauBang(ic("download")+" Tạo tập viết PDF")}
  <div class="prog">Tạo tập viết PDF ngay trên máy, không cần mạng. Chọn nội dung và khổ giấy, rồi tạo file hoặc chép đường link để gửi cho người khác.</div>
  <aside class="pdfXem" aria-label="Xem trước trang đầu"><div class="pdfXemKhung"><canvas id="pdfXemCv"></canvas></div><div class="prog" id="pdfXemTxt">Đang dựng trang xem trước…</div></aside>
  <div class="row"><span>Nội dung</span><div class="seg">${nutChon([["cur","Bài này"],["pick","Chọn bài"],["part","Cả phần"],["all","Cả giáo trình"],["weak","Luyện thêm"],["free","Bài tự do"],["type","Tự gõ"],["note","Trang ghi chép"],["test","Trang kiểm tra"]],nd,"pdfNoiDung")}</div></div>
  <div class="prog" style="margin:4px 0 8px">${moTaNd}</div>${dsBai}${oTuGo}${oGhiChep}
  <div class="row"><span>Khổ giấy hoặc máy</span><select aria-label="Khổ giấy hoặc máy" style="flex:1;min-width:0;max-width:100%;padding:10px 12px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit" data-doi="pdfKhoGiay">${nhomKho().map(([ten,ds])=>`<optgroup label="${ten}">${ds.map(v=>`<option value="${v}"${pdfOpt.preset===v?" selected":""}>${escHtml(KHO_TRANG[v].ten)}</option>`).join("")}</optgroup>`).join("")}<optgroup label="Khác"><option value="tunhap"${pdfOpt.preset==="tunhap"?" selected":""}>Tự nhập kích thước (mm)</option></optgroup></select></div>
  ${oKho}<div class="prog" id="pdfKhoMoTa" style="margin:4px 0 8px">${pr?`<b>${escHtml(pr.name)}:</b> ${escHtml(pr.desc)}`:escHtml(loiKho)}</div>${oA5}
  ${!laBai?"":`<div class="row"><span>Cách tập trên dòng</span><div class="seg">${nutChon([["to","② Tô"],["nho","③ Chép"]],pdfOpt.mode,"pdfCachTap")}</div></div>`}
  ${SCRIPT==="th"||!laBai?"":`<div class="row"><span>Kiểu dòng kẻ</span><div class="seg">${nutChon([["french","Lưới xiên Pháp"],["oly4","4 ô li Việt Nam"]],pdfOpt.grid,"pdfDongKe")}</div></div>`}
  ${!laTapNhieuBai()?"":`<div class="row"><span>Trang bìa</span><div class="seg">${nutChon([[true,"Bật"],[false,"Tắt"]],coBiaPdf(),"pdfBia")}</div></div>${coBiaPdf()?`<div class="row"><span>Tên người tập</span><input type="text" maxlength="40" value="${escHtml(pdfOpt.ten)}" placeholder="Để trống thì tự ghi tay" data-nhap="pdfTen" aria-label="Tên người tập" style="flex:1;min-width:0;max-width:100%;padding:10px 12px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:inherit"></div>`:""}<div class="row"><span>Trang mẫu chữ tra nhanh</span><div class="seg">${nutChon([[true,"Bật"],[false,"Tắt"]],coMauChuPdf(),"pdfMauChu")}</div></div>`}
  ${!laBai?"":`<div class="row"><span>Màu</span><div class="seg">${nutChon([["tudong","Theo máy"],["mau","Màu"],["den","Trắng đen"]],pdfOpt.mau,"pdfMau")}</div></div><div class="row"><span>Độ đậm chữ tô</span><div class="seg">${nutChon([["nhat","Nhạt"],["vua","Vừa"],["dam","Đậm"]],pdfOpt.dam,"pdfDam")}</div></div>`}
  ${pr&&pr.giay?"":`<div class="row"><span>Chừa lề thanh công cụ</span><div class="seg">${nutChon([["left","Lề trái (tay phải)"],["right","Lề phải (tay trái)"]],pdfOpt.barSide,"pdfLeCongCu")}</div></div>`}
  ${!laBai?"":`<div class="row"><span>Mũi tên thứ tự nét ở chữ mẫu</span><div class="seg">${nutChon([[true,"Bật"],[false,"Tắt"]],pdfOpt.arrows,"pdfMuiTen")}</div></div>`}
  <div id="pdfProg" class="prog" style="display:none;color:var(--accent);font-weight:700;margin-top:8px"></div>
  <button class="btn primary" id="pdfGoBtn" data-action="taoPdf">${ic("download")}Tạo và tải file PDF</button>
  <button class="btn ghost" data-action="chepLinkPdf">Chép đường link cấu hình này</button>
  <button class="btn ghost" data-action="dongBang">Đóng</button>`;
  openSheet("gen",keepScroll);
  veXemTruocPdf();
}
/* Hành động cho màn tạo tập viết PDF */
HANH_DONG.pdfNoiDung=el=>{pdfOpt.scope=el.dataset.gt;openPdfModal(true)};
HANH_DONG.pdfCachTap=el=>{pdfOpt.mode=el.dataset.gt;openPdfModal(true)};
HANH_DONG.pdfDongKe=el=>{pdfOpt.grid=el.dataset.gt;openPdfModal(true)};
HANH_DONG.pdfLeCongCu=el=>{pdfOpt.barSide=el.dataset.gt;openPdfModal(true)};
HANH_DONG.pdfMuiTen=el=>{pdfOpt.arrows=el.dataset.gt==="1";openPdfModal(true)};
HANH_DONG.pdfBia=el=>{pdfOpt.bia=el.dataset.gt==="1";openPdfModal(true)};
HANH_DONG.pdfMauChu=el=>{pdfOpt.mauChu=el.dataset.gt==="1";openPdfModal(true)};
HANH_DONG.pdfTen=el=>{pdfOpt.ten=el.value.slice(0,40)};   /* không lưu vào máy, không đưa vào đường link */
HANH_DONG.pdfMau=el=>{pdfOpt.mau=el.dataset.gt;openPdfModal(true)};
HANH_DONG.pdfDam=el=>{pdfOpt.dam=el.dataset.gt;openPdfModal(true)};
HANH_DONG.pdfChonBai=el=>chonBaiPdfUi(el.dataset.id,el.checked);
/* Trang ghi chép và in 2 trang A5 trên 1 tờ A4 */
HANH_DONG.pdfKieuTrang=el=>{pdfOpt.trang=el.dataset.gt;openPdfModal(true)};
HANH_DONG.pdfBuoc=el=>{pdfOpt.buoc[pdfOpt.trang]=Number(el.dataset.gt);openPdfModal(true)};
HANH_DONG.pdfSoTrang=el=>{const n=Math.round(Number(el.value));if(n>=1&&n<=GHI_CHEP_TOI_DA){pdfOpt.soTrang=n;veXemTruocPdf()}};
HANH_DONG.pdfDauTrang=el=>{pdfOpt.dauTrang=el.dataset.gt==="1";openPdfModal(true)};
HANH_DONG.pdfA5x2=el=>{pdfOpt.a5x2=el.dataset.gt==="1";openPdfModal(true)};
HANH_DONG.pdfTuGo=el=>datChuTuGo(el.value);
HANH_DONG.pdfKhoTuNhap=el=>datKhoTuNhap(el.dataset.truong,el.value);
HANH_DONG.pdfKhoGiay=el=>{if(el.value==="tunhap")chonKhoTuNhap();else pdfOpt.preset=el.value;openPdfModal(true)};
HANH_DONG.taoPdf=()=>generateWorkbookPdf();
HANH_DONG.chepLinkPdf=()=>chepLinkCfg();
/* Xem trước trang nội dung đầu tiên (không tạo file) */
let _xemPdfLan=0;
async function veXemTruocPdf(){
  const lan=++_xemPdfLan,cv=document.getElementById("pdfXemCv"),txt=document.getElementById("pdfXemTxt");if(!cv)return;
  await new Promise(r=>setTimeout(r,220));if(lan!==_xemPdfLan||!document.getElementById("gen").classList.contains("open"))return;   /* chờ ngừng gõ; đang tạo PDF thì exportPdf tự xếp hàng chạy sau */
  try{const r=await exportPdf(pdfCfgTuManHinh(),{xemTruoc:(w,h)=>{cv.width=w;cv.height=h;return cv.getContext("2d")}});
    if(lan===_xemPdfLan&&txt)txt.textContent=!r||!r.xemTruoc?"":r.soBai>1?`${r.tenKho} · trang đầu của bài 1 trong ${r.soBai} bài (có mục lục)`:`${r.tenKho} · trang đầu trong ${r.soTrang} trang${r.soTo?`, in trên ${r.soTo} tờ A4`:""}`;}
  catch(e){if(lan===_xemPdfLan&&txt)txt.textContent="Chưa xem trước được: "+e.message}
}
