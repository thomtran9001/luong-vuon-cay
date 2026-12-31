/* ---------- Mẫu biểu in của Bảng lương ---------- */
const KY7=['Nhân viên TC-KH','Đội trưởng','LĐTL','Phòng TC-LĐTL','Kế toán lương','Kế toán trưởng','Tổng Giám đốc'];
const TT99=['(Kèm theo thông tư số 99/2025/TT-BTC','ngày 27/10/2025 của Bộ trưởng Bộ Tài chính)'];
const MAU01={mau:'Mẫu số 01 - LĐTL',ghiChu:TT99};
const thangNam=()=>{const [y,m]=S.month.split('-');return `THÁNG ${m} NĂM ${y}`};
/* s:[màn,tab] lấy đúng bảng đang hiển thị; khổ, lề (mm: trên phải dưới trái), người ký, đầu phiếu */
const MAU=[
 {id:'ht',g:'kt',ten:'Phiếu hạch toán sản lượng',s:['ct','ht'],tieuDe:'PHIẾU HẠCH TOÁN SẢN LƯỢNG MỦ QUY KHÔ',ky:['Nhân viên','Đội trưởng'],kn:1,bo0:1},
 {id:'cc',g:'kt',ten:'Bảng chấm công khai thác',s:['ct','cc'],tieuDe:'BẢNG CHẤM CÔNG',quocHieu:1,mau:'Mẫu số 02-LĐTL',ghiChu:['(Ban hành theo thông tư 200/2014/TT-BTC','ngày 22/12/2014 của Bộ Tài chính)'],ky:['Nhân viên','Đội trưởng','Phòng Tổ chức lao động tiền lương'],kn:1},
 {id:'kx',g:'kt',ten:'Bảng lương khai thác',s:['ct','kx'],tieuDe:'BẢNG THANH TOÁN TIỀN LƯƠNG',...MAU01,ky:['Lập biểu','Đội trưởng','Kế toán lương','Kế toán trưởng','Tổng Giám đốc'],kn:1,bo0:1},
 {id:'a1',g:'kt',ten:'Lương A1 · danh sách đề nghị ứng lương',tieuDe:'DANH SÁCH ĐỀ NGHỊ ỨNG LƯƠNG',doc:1,le:[10,10,10,10],ky:[],build:bangA1In},
 {id:'tuoi',g:'kt',ten:'Tổng hợp sản lượng mủ tươi',s:['th','tuoi'],tieuDe:'TỔNG HỢP SẢN LƯỢNG MỦ TƯƠI',ky:['Lập biểu','Đội trưởng']},
 {id:'quy',g:'kt',ten:'Tổng hợp sản lượng quy khô',s:['th','quy'],tieuDe:'TỔNG HỢP SẢN LƯỢNG MỦ QUY KHÔ',ky:['Lập biểu','Đội trưởng']},
 {id:'thcc',g:'kt',ten:'Tổng hợp chấm công',s:['th','cc'],tieuDe:'TỔNG HỢP CHẤM CÔNG',ky:['Lập biểu','Đội trưởng']},
 {id:'kv',g:'kt',ten:'Tổng hợp sản lượng khu vực',s:['th','kv'],tieuDe:'BẢNG TỔNG HỢP SẢN LƯỢNG KHAI THÁC',ky:['Nhân viên đội','Đội trưởng','Nhà máy CBCS','Phòng QLCL','KCS'],build:bangKvIn},
 {id:'bth',g:'kt',ten:'Tổng hợp thanh toán tiền lương (Bảng TH)',s:['th','tl'],tieuDe:'BẢNG TỔNG HỢP THANH TOÁN TIỀN LƯƠNG',...MAU01,ky:KY7},
 {id:'ktcb',g:'ktcb',ten:'Bảng lương chăm sóc vườn cây KTCB (xen canh, dự toán, ngưng đầu tư)',...MAU01,ky:KY7,build:bangKtcbIn},
 {id:'bk',g:'bx',ten:'Bảng kê khối lượng công việc hoàn thành',s:['bx','bk'],tieuDe:'BẢNG KÊ KHỐI LƯỢNG CÔNG VIỆC HOÀN THÀNH',quocHieu:1,ky:['Lập biểu','Đội trưởng','Thủ kho Công ty'],hang:30},
 {id:'nt',g:'bx',ten:'Bảng hạch toán khối lượng công bốc xếp (Nghiệm thu)',s:['bx','nt'],tieuDe:'BẢNG HẠCH TOÁN KHỐI LƯỢNG CÔNG BỐC XẾP',quocHieu:1,ky:['Nhân viên TC-KH','Đội trưởng đội SX'],kn:1},
 {id:'bxl',g:'bx',ten:'Bảng thanh toán tiền lương bốc xếp',s:['bx','lg'],tieuDe:'BẢNG THANH TOÁN TIỀN LƯƠNG BỐC XẾP',quocHieu:1,ky:KY7,kn:1},
 {id:'gcc',g:'gt',ten:'Bảng chấm công gián tiếp',s:['gt','cc'],tieuDe:'BẢNG CHẤM CÔNG',mau:'Mẫu số 01a-LĐTL',ghiChu:['(Ban hành theo thông tư 133/2016/TT-BTC','ngày 26/8/2016 của Bộ Tài chính)'],ky:['Người chấm công','Đội trưởng'],le:[11,4,7,9]},
 {id:'gtg',g:'gt',ten:'Bảng thanh toán tiền lương làm thêm giờ',s:['gt','tg'],tieuDe:'BẢNG THANH TOÁN TIỀN LƯƠNG LÀM THÊM GIỜ',mau:'Mẫu số: 03 - LĐTL',ghiChu:TT99,tren:'TẬP ĐOÀN CÔNG NGHIỆP CS VIỆT NAM',ky:KY7,kn:1},
 {id:'gtl',g:'gt',ten:'Bảng thanh toán tiền lương gián tiếp và bảo vệ',s:['gt','lg'],tieuDe:'BẢNG THANH TOÁN TIỀN LƯƠNG',...MAU01,ky:KY7,kn:1,le:[8,4,19,7]},
 {id:'pt',g:'th',ten:'Bảng phân toán lương',s:['thop','pt'],tieuDe:'BẢNG PHÂN TOÁN LƯƠNG THÁNG',ky:['Lập biểu','Đội trưởng'],doc:1,le:[7,8,10,15],hang:20},
 {id:'ntl',g:'th',ten:'Bảng tổng hợp tiền lương năm',s:['thop','tl'],tieuDe:'BẢNG TỔNG HỢP TIỀN LƯƠNG NĂM',nam:1,ky:KY7.slice(0,5)},
 {id:'nsl',g:'th',ten:'Bảng tổng hợp sản lượng năm',s:['thop','sl'],tieuDe:'BẢNG TỔNG HỢP SẢN LƯỢNG NĂM',nam:1,ky:KY7.slice(0,6)}];
const NHOM_MAU={kt:'Khai thác',ktcb:'KTCB',bx:'Bốc xếp',gt:'Gián tiếp',th:'Tổng hợp'};

/* Lấy bảng từ đúng hàm vẽ màn hình, đổi ô nhập thành chữ */
function bangTuMan([screen,tab]){
  const keep={screen:S.screen,tab:{...S.tab},q:S.q,exp:S.exp,only:S.only};
  const exp={};TEAMS.forEach(t=>exp[t.id]=1);
  Object.assign(S,{screen,q:'',exp,only:false});S.tab[screen]=tab;
  const fn={th:slScreen,ct:tlScreen,bx:khungScreen,gt:khungScreen,thop:khungScreen}[screen];
  const d=document.createElement('div');
  try{d.innerHTML=fn()}finally{Object.assign(S,keep)}
  d.querySelectorAll('select').forEach(e=>{const o=e.querySelector('option[selected]');e.replaceWith(o&&o.value?o.value:'')});
  d.querySelectorAll('input').forEach(e=>e.replaceWith(e.type==='checkbox'?(e.hasAttribute('checked')?'✓':''):(e.getAttribute('value')||'')));
  d.querySelectorAll('button,.src').forEach(e=>e.remove());
  return [...d.querySelectorAll('section.card')].filter(c=>c.querySelector('table')).map(c=>({ten:(c.querySelector('h2')||{}).textContent||'',table:c.querySelector('table')}));
}
const taoBang=(head,body)=>{const t=document.createElement('table');t.innerHTML=`<thead>${head}</thead><tbody>${body}</tbody>`;return t};
function bangA1In(){
  const tron=r=>Math.round(r.a1net/10000)*10000;let body='',all=0;
  groups(calcAll()).forEach(g=>g.kvs.forEach(k=>{const a=k.rows.filter(r=>r.a1q>0);if(!a.length)return;const tong=a.reduce((x,r)=>x+tron(r),0);all+=tong;
    body+=`<tr class="t1"><td></td><td colspan="3">${g.t.name} · ${k.kv}</td></tr>`+a.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.w.name)}</td><td class="r">${vn(tron(r))}</td><td></td></tr>`).join('')+`<tr class="t2"><td></td><td>TỔNG KHU VỰC</td><td class="r">${vn(tong)}</td><td></td></tr>`}));
  return [{ten:'',table:taoBang('<tr><th>STT</th><th>Họ và tên</th><th>Số tiền</th><th class="kn">Ký nhận tiền</th></tr>',body+`<tr class="tot"><td></td><td>TỔNG CỘNG</td><td class="r">${vn(all)}</td><td></td></tr>`)}];
}
/* Tổng hợp sản lượng khu vực (BM 09K/KCS-QT8.0): mỗi đội 2 bảng, bảng chính (không gồm A1) và bảng A1 */
function kvSo(rows){
  const dc=team(rows[0].w.team).dc,q=k=>rows.reduce((x,r)=>x+r.qk[k],0),qa=sum(rows,'a1q'),a=qa/dc;
  return {n1:sum(rows,'n1')-a,q1:q('n1'),a,qa,n2:sum(rows,'n2'),q2:q('n2'),dt:sum(rows,'dt'),qdt:q('dt'),dn:sum(rows,'dn'),qdn:q('dn')};
}
/* Tháng 11: lấy số đã chốt, cùng cách với màn Tổng hợp */
function kvSoT11(t,k){
  const v=(T11.kv[t]||[]).find(x=>x[0]===k),x=v?v.slice(1):[];
  return Object.fromEntries(Object.entries({n1:0,q1:2,a:3,qa:5,n2:6,q2:8,dt:9,qdt:10,dn:11,qdn:12}).map(([ten,i])=>[ten,x[i]||0]));
}
function bangKvIn(){
  const [y,mm]=S.month.split('-'),cuoiThang=new Date(+y,+mm,0).getDate(),u=user();
  const pc=(q,n)=>vn(n?q/n*100:0,2)+'%',so=v=>vn(v);
  const head='<tr><th rowspan="2">Khu vực</th><th colspan="6">Mủ nước (kg)</th><th colspan="2">Mủ đông, tạp (kg)</th><th colspan="2">Mủ dây (kg)</th><th rowspan="2">Tổng SL QK (kg)</th></tr><tr><th>MN 1</th><th>DRC%</th><th>QK L1</th><th>MN L2</th><th>DRC%</th><th>QK L2</th><th>Nguyên liệu</th><th>QK</th><th>Nguyên liệu</th><th>QK</th></tr>';
  const o=d=>[so(d.n1),pc(d.q1,d.n1),so(d.q1),so(d.n2),pc(d.q2,d.n2),so(d.q2),so(d.dt),so(d.qdt),so(d.dn),so(d.qdn),so(d.q1+d.q2+d.qdt+d.qdn)].map(v=>`<td class="r">${v}</td>`).join('');
  const chiA1=d=>({n1:d.a,q1:d.qa,n2:0,q2:0,dt:0,qdt:0,dn:0,qdn:0});
  return groups(calcAll()).flatMap(g=>{
    const du=!S.inKv&&g.t.kvs.every(k=>u.all||u.kvs.includes(g.t.id+'|'+k));
    const ds=g.kvs.map(k=>({kv:k.kv,d:laT11()?kvSoT11(g.t.id,k.kv):kvSo(k.rows)}));
    const tong=laT11()&&du?kvSoT11(g.t.id,'Tổng'):ds.reduce((a,x)=>{Object.keys(x.d).forEach(k=>a[k]=(a[k]||0)+x.d[k]);return a},{});
    return [false,true].map(a1=>{
      const f=a1?chiA1:d=>d,t=f(tong);
      const body=ds.map(x=>`<tr><td><b>${x.kv.replace('KV','KV ')}</b></td>${o(f(x.d))}</tr>`).join('')+`<tr class="tot"><td>Tổng</td>${o(t)}</tr>`;
      return {html:`<div class="hd"><div class="l">CÔNG TY TNHH MTV CAO SU CHƯ SÊ</div><div class="m"><b>CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập - Tự do - Hạnh phúc</b></div><div class="ri"><b>BM 09K/KCS-QT8.0</b></div></div>
<div class="m tt2"><h4>BẢNG TỔNG HỢP SẢN LƯỢNG KHAI THÁC ĐỘI SX ${esc(g.t.name.toUpperCase())} THÁNG ${mm}/${y}${a1?' A1':''}</h4><b>(Từ ngày 1/${mm} đến ngày ${cuoiThang}/${mm}/${y})</b></div>
<div class="hd"><div>Đội: <b>${esc(g.t.name)}</b></div></div>
<div class="m"><b><i>DRC% Đ,T &nbsp;${pc(t.qdt,t.dt)} &nbsp;&nbsp;&nbsp;&nbsp; DRC% D &nbsp;${pc(t.qdn,t.dn)}</i></b></div>
<div class="bg">${taoBang(head,body).outerHTML}</div>`};
    });
  });
}
function bangKtcbIn(){
  const out=[],mm=S.month.split('-').reverse().join('/'),rows=ktRows();
  const head=`<tr><th rowspan="2">STT</th><th rowspan="2">Họ và tên</th><th rowspan="2">CCCD</th><th rowspan="2">Hệ số lương CB</th><th rowspan="2">STK</th><th colspan="2">Tiền lương</th><th colspan="2">Chăm sóc T${mm}</th><th rowspan="2">Tổng cộng số tiền được thanh toán</th><th rowspan="2">ĐPCĐ 0,5%</th><th rowspan="2">BHXH-YT-TN</th><th colspan="2">Quỹ PCTT</th><th rowspan="2">Tổng số tiền còn nhận</th><th rowspan="2" class="kn">Ký nhận</th></tr><tr><th>Công</th><th>Thành tiền</th><th>Công</th><th>Thành tiền</th><th>2025</th><th>2026</th></tr>`;
  const so=v=>v.toLocaleString('de-DE',{maximumFractionDigits:6});
  groups(rows).forEach(g=>g.kvs.forEach(k=>NGUON.forEach(([ng,tenNg])=>{
    const a=k.rows.map(r=>({...r,...ktNguon(r)[ng]})).filter(r=>r.kc>0);if(!a.length)return;
    const o=(c,tt,dp,net)=>`<td></td><td class="r">${c}</td><td class="r">${tt}</td><td class="r">${c}</td><td class="r">${tt}</td><td class="r">${tt}</td><td class="r">${dp}</td><td></td><td></td><td></td><td class="r">${net}</td><td></td>`;
    const body=a.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.w.name)}</td><td>${r.w.cccd}</td><td class="r">${so(r.q)}</td>${o(so(r.kc),vn(r.ktt),vn(r.ktdp),vn(r.ktnet))}</tr>`).join('')+`<tr class="tot"><td></td><td colspan="3">TỔNG</td>${o(so(Math.round(sum(a,'kc')*1e6)/1e6),vn(sum(a,'ktt')),vn(sum(a,'ktdp')),vn(sum(a,'ktnet')))}</tr>`;
    out.push({ten:'',doi:g.t.name,kv:k.kv,tieuDe:'BẢNG THANH TOÁN TIỀN LƯƠNG',phu:`CHĂM SÓC VƯỜN CÂY KTCB NĂM ${S.month.slice(0,4)} · ${tenNg.toUpperCase()}`,table:taoBang(head,body)});
  })));
  return out;
}
/* Lưới cột (tính cả colspan, rowspan) để bỏ cột toàn 0 */
function luoi(rows){const g=[];rows.forEach((tr,i)=>{g[i]=g[i]||[];let c=0;[...tr.cells].forEach(td=>{while(g[i][c])c++;for(let a=0;a<td.rowSpan;a++)for(let b=0;b<td.colSpan;b++){(g[i+a]=g[i+a]||[])[c+b]=td}c+=td.colSpan})});return g}
const laNguoi=tr=>!/\b(t1|t2|t3|tot)\b/.test(tr.className);
function boCotKhong(t){
  const rows=[...t.rows],g=luoi(rows),n=Math.max(...g.map(r=>r.length)),ds=rows.map((tr,i)=>i).filter(i=>rows[i].parentNode.tagName==='TBODY'&&laNguoi(rows[i]));
  if(!ds.length)return;
  const bo=[];for(let c=2;c<n;c++)if(!/ký nhận/i.test(g[0][c]?.textContent||'')&&ds.every(i=>/^[\s0,.\-–]*$/.test(g[i][c]?.textContent||'')))bo.push(c);
  const giam=new Map();bo.forEach(c=>new Set(g.map(r=>r[c]).filter(Boolean)).forEach(td=>giam.set(td,(giam.get(td)||0)+1)));
  giam.forEach((k,td)=>{if(k>=td.colSpan)td.remove();else td.colSpan-=k});
}
function themKyNhan(t){
  if(/ký nhận/i.test(t.tHead.textContent))return;
  const hr=t.tHead.rows,th=document.createElement('th');th.textContent='Ký nhận';th.className='kn';th.rowSpan=hr.length;hr[0].appendChild(th);
  [...t.tBodies[0].rows].forEach(tr=>tr.insertCell(-1));
}
/* Chia trang: số người đều nhau giữa các trang, dòng tiêu đề khu vực không nằm cuối trang */
function chiaTrang(t,toiDa){
  const rows=[...t.tBodies[0].rows],n=rows.filter(laNguoi).length,so=Math.max(1,Math.ceil(n/toiDa)),moi=Math.ceil(n/so)||1;
  const trang=[[]];let dem=0;
  rows.forEach(tr=>{if(laNguoi(tr)&&dem===moi){const cur=trang[trang.length-1],mang=[];while(cur.length&&/\b(t1|t2|t3)\b/.test(cur[cur.length-1].className))mang.unshift(cur.pop());trang.push(mang);dem=0}
    trang[trang.length-1].push(tr);if(laNguoi(tr))dem++});
  return trang.map(a=>`<table>${t.tHead.outerHTML}<tbody>${a.map(r=>r.outerHTML).join('')}</tbody></table>`);
}
function trangIn(m){
  S.inIn=1;let bang;try{bang=m.build?m.build():bangTuMan(m.s)}finally{S.inIn=0}
  const le=m.le||[8,8,8,8],doiChon=S.team==='all'?'':team(S.team).name;
  const kvChon=S.inKv?S.inKv.split('|')[1]:'',ds=[];
  const chuKy=()=>`<div class="ky"><div class="ngay">Ngày ……… tháng ……… năm ………</div><div class="roles">${m.ky.map(r=>`<div><b>${r.toUpperCase()}</b><i>(Ký, họ tên)</i></div>`).join('')}</div></div>`;
  bang.forEach((b,bi)=>{
    /* Biểu tự dựng cả trang (khu vực): mỗi bảng một trang, đủ chữ ký */
    if(b.html){ds.push({bi,html:b.html+chuKy()});return}
    const t=b.table;if(m.bo0)boCotKhong(t);if(m.kn&&t.tHead&&t.tBodies[0])themKyNhan(t);
    const doi=b.doi||doiChon,tieuDe=b.tieuDe||m.tieuDe;
    const trai=`<div class="l">${m.tren?m.tren+'<br>':''}CÔNG TY TNHH MTV CAO SU CHƯ SÊ<br>${doi?'ĐỘI SẢN XUẤT CAO SU '+esc(doi.replace('Đội ','').toUpperCase()):'TẤT CẢ CÁC ĐỘI'}<br>${b.kv||kvChon?'KHU VỰC '+(b.kv||kvChon).replace('KV',''):'TẤT CẢ KHU VỰC'}</div>`;
    const phai=`<div class="ri">${m.mau?'<b>'+m.mau+'</b><br>':''}${(m.ghiChu||[]).join('<br>')}</div>`;
    const phu=(b.phu?b.phu+'<br>':'')+(m.nam?'NĂM '+S.month.slice(0,4):thangNam())+(b.ten&&bang.length>1?'<br>'+b.ten.split(' · tháng')[0]:'');
    const giua=m.quocHieu?'<div class="m"><b>CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br>Độc lập - Tự do - Hạnh phúc</div>':`<div class="m"><h4>${tieuDe}</h4>${phu}</div>`;
    const duoiHd=m.quocHieu?`<div class="m tt2"><h4>${tieuDe}</h4>${phu}</div>`:'';
    const phan=chiaTrang(t,m.hang||15);
    phan.forEach((tb,i)=>{const cuoi=i===phan.length-1&&(m.build||bi===bang.length-1);
      ds.push({bi,html:`<div class="hd">${trai}${giua}${phai}</div>${duoiHd}<div class="bg">${tb}</div>${cuoi&&(m.id==='cc'||m.id==='gcc')?`<div class="kh"><b>Ký hiệu chấm công:</b> ${(m.id==='cc'?[['SP','Lương sản phẩm']]:CODES.slice(1)).map(([k,l])=>`- ${l}: <b>${k}</b>`).join('; &nbsp;')}</div>`:''}${cuoi&&m.ky.length?chuKy():''}`})});
  });
  const rong=m.doc?210:297,cao=m.doc?297:210;
  return {m,le,rong,cao,ds};
}
const MB_LOAI={ht:'Hạch toán',cc:'Chấm công',kx:'Lương',a1:'Lương A1',tuoi:'Sản lượng',quy:'Sản lượng',thcc:'Chấm công',kv:'Khu vực',bth:'Thanh toán lương',ktcb:'Lương',bk:'Bảng kê',nt:'Nghiệm thu',bxl:'Lương',gcc:'Chấm công',gtg:'Thêm giờ',gtl:'Lương',pt:'Phân toán',ntl:'Cả năm',nsl:'Cả năm'};
const maBieu=x=>({kt:'KT',ktcb:'KTCB',bx:'BX',gt:'GT',th:'TH'}[x.g])+(MAU.filter(y=>y.g===x.g).indexOf(x)+1);
function mblScreen(){
  const cur=MAU.find(x=>x.id===S.mau);
  const doi=S.team==='all'?'tất cả đội':team(S.team).name,[y,mo]=S.month.split('-');
  const tt=isLocked()?'<span class="chip ok">Đã hoàn tất tháng</span>':'<span class="chip warn">Tạm tính · tháng chưa hoàn tất</span>';
  if(!cur){
    S.inKv='';
    return `<section class="card"><div class="bar"><h2>Biểu mẫu in · tháng ${mo}/${y} · ${doi}</h2><span class="ill">SỐ MINH HỌA</span></div>${Object.entries(NHOM_MAU).map(([g,ten])=>`<h3 class="mbnhom">${ten}</h3><div class="mbgrid">${MAU.filter(x=>x.g===g).map(x=>`<article class="mbcard"><div class="mbb">${ten} · ${MB_LOAI[x.id]}</div><h4>Biểu ${maBieu(x)} · ${x.ten}</h4><div>${tt}</div><button type="button" class="btn pri" data-act="mau" data-v="${x.id}"><span aria-hidden="true">🖨</span> Xem &amp; in</button></article>`).join('')}</div>`).join('')}</section>`;
  }
  const kvs=TEAMS.flatMap(t=>t.kvs.map(k=>[t.id+'|'+k,t.name+' · '+k])).filter(([k])=>(S.team==='all'||k.startsWith(S.team+'|'))&&(user().all||user().kvs.includes(k)));
  const theoKv=cur.g==='kt'||cur.g==='ktcb';
  if(!theoKv||(S.inKv&&!kvs.some(x=>x[0]===S.inKv)))S.inKv='';
  const p=trangIn(cur),le=p.le;
  return `<section class="card"><div class="bar"><div class="row"><button type="button" class="btn" data-act="mau" data-v="">← Danh sách biểu mẫu</button><h2>Biểu ${maBieu(cur)} · ${cur.ten}</h2></div><div class="row">${theoKv?`<label class="sub" for="inkv">Khu vực in</label><select class="sel" id="inkv" data-bind="inkv"><option value="">Tất cả khu vực</option>${kvs.map(([k,l])=>`<option value="${k}" ${S.inKv===k?'selected':''}>${l}</option>`).join('')}</select>`:''}<button type="button" class="btn pri" data-act="in">In / Lưu PDF</button></div></div>
<div class="sub">A4 ${cur.doc?'dọc':'ngang'} · lề trên/phải/dưới/trái ${le.join(' / ')} mm · ${p.ds.length} trang · <span class="ill">SỐ MINH HỌA</span></div>
<div id="xemin" data-doc="${cur.doc?1:0}">${p.ds.length?p.ds.map((t,i)=>`<div class="trang" data-bi="${t.bi}" style="width:${p.rong}mm;min-height:${p.cao}mm;padding:${le.map(v=>v+'mm').join(' ')}">${t.html}<div class="so">Trang ${i+1}/${p.ds.length}</div></div>`).join(''):'<div class="ph">Không có dữ liệu để in.</div>'}</div></section>`;
}
/* Cùng một bảng thì mọi trang cùng cỡ chữ; thu trang xem trước vừa khung */
function inVua(){
  const x=document.getElementById('xemin');if(!x)return;
  const trang=[...x.querySelectorAll('.trang')];if(!trang.length)return;
  x.style.zoom='';
  const rong={};trang.forEach(tr=>{const t=tr.querySelector('.bg table');t.style.zoom='';t.style.width='1px';rong[tr.dataset.bi]=Math.max(rong[tr.dataset.bi]||0,t.offsetWidth)});
  trang.forEach(tr=>{const t=tr.querySelector('.bg table'),cs=getComputedStyle(tr),co=tr.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),z=Math.min(1,Math.floor(co/rong[tr.dataset.bi]*1000)/1000);t.style.zoom=z;t.style.width=Math.floor(co/z)+'px'});
  x.style.zoom=Math.min(1,Math.floor(x.clientWidth/trang[0].offsetWidth*1000)/1000);
}
const saveBarGoc=saveBar;saveBar=function(){saveBarGoc();inVua()};
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]');if(!a)return;
  if(a.dataset.act==='mau')S.mau=a.dataset.v;
  if(a.dataset.act==='go'&&a.dataset.v==='mbl')S.mau='';
  if(a.dataset.act==='in')setTimeout(inRa,150);
});
document.addEventListener('change',e=>{if(e.target.dataset.bind==='inkv'){S.inKv=e.target.value;render()}});
function inRa(){
  const x=document.getElementById('xemin');if(!x)return;
  const box=document.createElement('div');box.id='inbox';
  const z=x.style.zoom;x.style.zoom='';box.innerHTML=x.innerHTML;x.style.zoom=z;
  const t=x.querySelector('.trang');if(!t)return;
  const st=document.createElement('style');st.id='pgst';st.textContent=`@page{size:A4 ${x.dataset.doc==='1'?'portrait':'landscape'};margin:${t.style.padding}}`;
  document.body.appendChild(box);document.head.appendChild(st);
  const xong=()=>{box.remove();st.remove();window.removeEventListener('afterprint',xong)};
  window.addEventListener('afterprint',xong);
  try{window.print()}catch(err){xong();toast('Khung xem này không cho in. Hãy mở trang trong trình duyệt rồi bấm lại.')}
  setTimeout(()=>{if(box.isConnected)xong()},60000);
}
document.head.insertAdjacentHTML('beforeend',`<style>
#xemin{margin-top:10px;background:#dfe4e1;padding:0;overflow:hidden}
.trang{box-sizing:border-box;position:relative;background:#fff;color:#000;margin:0 0 14px;box-shadow:0 1px 6px rgba(0,0,0,.2)}
.trang,.trang *{font-family:'Times New Roman',Times,serif!important;color:#000!important;letter-spacing:0!important;text-transform:none}
.trang .hd{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;font-size:11px;line-height:1.4;margin-bottom:6px}
.trang .hd .l{flex:1;font-weight:700}.trang .hd .m{flex:1.4}.trang .hd .ri{flex:1.1;text-align:right;font-style:italic}
.trang .m{text-align:center;font-size:12px}.trang .m h4{margin:0;font-size:15px;font-weight:700}.trang .tt2{margin:2px 0 6px}
.trang .bg table{border-collapse:collapse;min-width:0!important}
.trang .bg th,.trang .bg td{border:1px solid #000!important;padding:3px 4px!important;font-size:13px!important;line-height:1.25;background:#fff!important;position:static!important;min-width:0!important;max-width:none;white-space:nowrap;height:auto}
.trang .bg th{font-weight:700;white-space:normal;word-break:normal;overflow-wrap:normal;text-align:center;vertical-align:middle}
.trang .bg th small,.trang .bg td small,.trang .bg .sub{font-size:10px!important}
.trang .bg td.r{text-align:right}.trang .bg tr.t1 td,.trang .bg tr.t2 td,.trang .bg tr.tot td{font-weight:700}
.trang .bg .kn{min-width:90px!important}
.trang .kh{font-size:11px;margin-top:8px;line-height:1.6}
.trang .ky{margin-top:10px;break-inside:avoid;font-size:11px}.trang .ky .ngay{text-align:right;font-style:italic;margin-bottom:4px}
.trang .ky .roles{display:flex;text-align:center}.trang .ky .roles div{flex:1;min-height:80px}.trang .ky b,.trang .ky i{display:block}
.trang .so{text-align:right;font-size:10px;margin-top:6px}
#inbox{display:none}
.mbnhom{margin:18px 0 8px;font-size:15px}
.mbgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:18px}
.mbcard{border:1px solid #e6eae8;border-radius:16px;padding:20px 22px;display:flex;flex-direction:column;gap:10px}
.mbcard .mbb{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#98a2a0}
.mbcard h4{margin:0;font-size:17px;line-height:1.45;flex:1}
.mbcard .chip{display:inline-block;font-size:13px;padding:4px 12px}
.mbcard .btn{align-self:flex-start;margin-top:6px}
@media print{body>*:not(#inbox){display:none!important}body{background:#fff!important}#inbox{display:block}#inbox .trang{width:auto!important;min-height:0!important;padding:0!important;margin:0;box-shadow:none;break-after:page}#inbox .trang:last-child{break-after:auto}}
</style>`);
