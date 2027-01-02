/* ---------- Mẫu biểu in của Bảng lương ---------- */
const KY7=['Nhân viên TC-KH','Đội trưởng','LĐTL','Phòng TC-LĐTL','Kế toán lương','Kế toán trưởng','Tổng Giám đốc'];
const TT99=['(Kèm theo thông tư số 99/2025/TT-BTC','ngày 27/10/2025 của Bộ trưởng Bộ Tài chính)'];
const MAU01={mau:'Mẫu số 01 - LĐTL',ghiChu:TT99};
const thangNam=()=>{const [y,m]=S.month.split('-');return `THÁNG ${m} NĂM ${y}`};
/* s:[màn,tab] lấy đúng bảng đang hiển thị; khổ, lề (mm: trên phải dưới trái), người ký, đầu phiếu */
const MAU=[
 {id:'ht',g:'kt',ten:'Phiếu hạch toán sản lượng',theoFile:1,ky:['Nhân viên TC-KH','Đội trưởng'],noi:'Chư Sê',build:bangHtIn},
 {id:'cc',g:'kt',ten:'Bảng chấm công khai thác',theoFile:1,mau:'Mẫu số 01a-LĐTL',ghiChu:['(Ban hành theo thông tư 133/2016/TT-BTC','ngày 26/8/2016 của Bộ Tài chính)'],ky:['Nhân viên TC-KH','Đội trưởng','Phòng TC-LĐTL'],build:bangCcIn},
 {id:'kx',g:'kt',ten:'Bảng lương khai thác',theoFile:1,...MAU01,ky:KY7,build:bangKxIn},
 {id:'a1',g:'kt',ten:'Lương A1 · danh sách đề nghị ứng lương',tieuDe:'DANH SÁCH ĐỀ NGHỊ ỨNG LƯƠNG',doc:1,le:[10,10,10,10],ky:[],build:bangA1In},
 {id:'tuoi',g:'kt',ten:'Tổng hợp sản lượng mủ tươi',s:['th','tuoi'],tieuDe:'TỔNG HỢP SẢN LƯỢNG MỦ TƯƠI',ky:['Lập biểu','Đội trưởng']},
 {id:'quy',g:'kt',ten:'Tổng hợp sản lượng quy khô',s:['th','quy'],tieuDe:'TỔNG HỢP SẢN LƯỢNG MỦ QUY KHÔ',ky:['Lập biểu','Đội trưởng']},
 {id:'thcc',g:'kt',ten:'Tổng hợp chấm công',s:['th','cc'],tieuDe:'TỔNG HỢP CHẤM CÔNG',ky:['Lập biểu','Đội trưởng']},
 {id:'kv',g:'kt',ten:'Tổng hợp sản lượng khu vực',s:['th','kv'],tieuDe:'BẢNG TỔNG HỢP SẢN LƯỢNG KHAI THÁC',ky:['Nhân viên đội','Đội trưởng','Nhà máy CBCS','Phòng QLCL','KCS'],build:bangKvIn},
 {id:'bth',g:'kt',ten:'Tổng hợp thanh toán tiền lương (Bảng TH)',s:['th','tl'],tieuDe:'BẢNG TỔNG HỢP THANH TOÁN TIỀN LƯƠNG',...MAU01,ky:KY7},
 {id:'ktcb',g:'ktcb',ten:'Bảng lương chăm sóc vườn cây KTCB (xen canh, dự toán, ngưng đầu tư)',theoFile:1,mau:'Mẫu số 01 /LĐTL',ghiChu:TT99,ky:KY7,build:bangKtcbIn},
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
/* ---------- 4 mẫu dựng theo file "Fom bảng lương trực tiếp": Hạch toán, Chấm công, Bảng lương, Lương KTCB ----------
   Mỗi đội một bộ, tiêu đề đã ghi tên đội nên dòng nhóm chỉ ghi tên khu vực. */
const tenKv=k=>'KHU VỰC '+k.replace('KV','');
const oSo=(v,d=0,cls='')=>`<td class="r ${cls}">${vn(v||0,d)}</td>`;
const theoDoi=fn=>groups(calcAll()).flatMap(g=>fn(g).map(b=>({doi:g.t.name,...b})));
const thangSo=()=>{const [y,m]=S.month.split('-');return [m,y]};

/* 1. Phiếu hạch toán sản lượng + trang tổng hợp theo khu vực */
function bangHtIn(){
  const [mm,y]=thangSo();
  const tien=(r,k)=>r.tien?r.tien[k]:Math.round(r.qkT[k]*r.P[k]*r.hx);
  /* Cột "Mủ nước loại 2 hưởng đơn giá loại 1": app chưa có số liệu nên để 0 */
  const LOAIIN=[['n1','Mủ nước loại 1'],['','Mủ nước loại 2 hưởng đơn giá loại 1'],['n2','Mủ nước loại 2'],['dt','Mủ đông, tạp'],['dn','Mủ dây, ngoại lệ']];
  return theoDoi(g=>{
    const le=g.rows.some(r=>r.le>0),cap=()=>[H('S.lượng'),H('Thành tiền')];
    const head=hd([H('TT'),H('Họ và tên'),H('XL KT'),['Ngày thường',[...LOAIIN.map(l=>[l[1],cap()]),['Tổng cộng',cap()]]],...(le?[['Ngày lễ',cap()]]:[]),['TỔNG CỘNG',cap()]]);
    const so=a=>LOAIIN.map(([k])=>k?oSo(a.reduce((x,r)=>x+r.qkT[k],0),3)+oSo(a.reduce((x,r)=>x+tien(r,k),0)):oSo(0,3)+oSo(0)).join('')
      +oSo(sum(a,'quyT'),3)+oSo(sum(a,'lsp'))+(le?oSo(sum(a,'le'),3)+oSo(sum(a,'tle')):'')+oSo(sum(a,'quyT')+sum(a,'le'),3)+oSo(sum(a,'lsp')+sum(a,'tle'));
    const gia=k=>{const P=k.rows[0].P;return `<tr class="t1"><td></td><td>${tenKv(k.kv)}</td><td></td>${LOAIIN.map(([x])=>`<td>ĐƠN GIÁ</td><td class="r">${vn(P[x||'n1'])}</td>`).join('')}${'<td></td>'.repeat(le?6:4)}</tr>`};
    const tong=`<tr class="tot"><td></td><td>Tổng cộng</td><td></td>${so(g.rows)}</tr>`;
    const ct=g.kvs.map(k=>gia(k)+k.rows.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.w.name)}</td><td class="r">${vn(r.hx,2)}</td>${so([r])}</tr>`).join('')).join('')+tong;
    const th=g.kvs.map(k=>gia(k)+`<tr class="t2"><td class="r">${k.rows.length}</td><td></td><td></td>${so(k.rows)}</tr>`).join('')+tong;
    const ten=`PHIẾU HẠCH TOÁN SẢN LƯỢNG MỦ QUI KHÔ THÁNG ${mm} NĂM ${y}`;
    return [{tieuDe:ten,table:taoBang(head,ct)},{tieuDe:'TỔNG HỢP '+ten,table:taoBang(head,th)}];
  });
}

/* 2. Bảng chấm công: gom ký hiệu vào các cột "Quy ra công" */
const NHOM_CONG=[['SP'],['+'],['NL','TL','P','H','NB'],['KL'],['Ô','Cô','TS','T']];
function bangCcIn(){
  const [mm,y]=thangSo(),ng=Array.from({length:new Date(+y,+mm,0).getDate()},(_,i)=>i+1);
  return theoDoi(g=>{
    /* Lấy ký hiệu từng ngày: SP theo đúng màn Chấm công, ngày còn lại theo đội đã chọn */
    const ngay=r=>{let co;if(laT11())co=d=>r.days[d-1]==='1';else{const n=+r.w.id.slice(1),bo=new Set();for(let i=0;bo.size<24-r.w.cong;i++)bo.add((n*5+i*7)%24+1);co=d=>d<=NGAY.length&&!bo.has(d)}
      const tay=((S.cckt||{})[S.month]||{})[r.w.id]||{};return ng.map(d=>co(d)?'SP':tay[d]||'')};
    const quy=(r,a)=>NHOM_CONG.map((ks,i)=>i?a.filter(k=>ks.includes(k)).length:r.w.cong);
    const nhieu=g.kvs.map(k=>({kv:k.kv,ds:k.rows.map(r=>{const a=ngay(r);return {r,a,q:quy(r,a),gc:((S.ccgc||{})[S.month]||{})[r.w.id]||''}})}));
    const cot=ds=>NHOM_CONG.map((_,i)=>ds.reduce((x,o)=>x+o.q[i],0));
    const oQuy=q=>q.map(v=>`<td class="r">${vn(v)}</td>`).join('')+`<td class="r">${vn(q.reduce((a,b)=>a+b,0))}</td>`;
    const LM=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
    const body=nhieu.map((k,j)=>`<tr class="t1"><td>${LM[j]||j+1}</td><td>${tenKv(k.kv)}</td>${'<td></td>'.repeat(ng.length)}${oQuy(cot(k.ds))}<td></td></tr>`
      +k.ds.map((o,i)=>`<tr><td>${i+1}</td><td>${esc(o.r.w.name)}</td>${o.a.map(v=>`<td>${v}</td>`).join('')}${oQuy(o.q)}<td>${esc(o.gc)}</td></tr>`).join('')).join('');
    const all=nhieu.flatMap(k=>k.ds),t=cot(all),cong=t.reduce((a,b)=>a+b,0);
    const tong=`<tr class="tot"><td></td><td>TỔNG (${all.length} người)</td>${ng.map((_,d)=>`<td class="r">${all.filter(o=>o.a[d]==='SP').length}</td>`).join('')}${oQuy(t)}<td></td></tr>`;
    const soCot=ng.length+8;
    const head=hd([H('STT'),H('Họ và tên'),['Ngày trong tháng',ng.map(d=>H(d))],['Quy ra công',['Số công hưởng lương sản phẩm','Số công hưởng lương thời gian','Số công nghỉ việc, ngừng việc hưởng 100% lương','Số công nghỉ việc, ngừng việc không hưởng lương','Số công hưởng BHXH'].map(x=>`<th style="max-width:70px">${x}</th>`)],H('Số công trong tháng'),H('Ghi chú')])
      +`<tr><th>A</th><th>B</th>${Array.from({length:soCot-2},(_,i)=>`<th>${i+1}</th>`).join('')}</tr>`;
    return [{tieuDe:`BẢNG CHẤM CÔNG Tháng ${mm} Năm ${y}`,table:taoBang(head,body+tong),
      sau:`<div class="kh"><b>Lao động bình quân tháng:</b> ${vn((cong-t[3])/30,2)} người.</div>`}];
  });
}

/* 3. Bảng thanh toán tiền lương + trang tổng hợp theo khu vực */
function bangKxIn(){
  const [mm,y]=thangSo();
  return theoDoi(g=>{
    const uh=g.rows.some(r=>r.uh);
    const TRU=['dp','bhxh','tt','ak','ma','bhn',...psThem().map(x=>x[0]),'ul','thue',...(uh?['uh']:[])];
    const head=hd([H('TT'),H('Họ và tên'),H('Số CCCD'),H('Hệ số lương cơ bản'),['Hệ số phụ cấp',[H('PC KV'),H('TN VK')]],
      ['Tiền lương sản lượng ngày lễ',[H('Sản lượng'),H('Thành tiền')]],['Tiền lương sản lượng ngày thường',[H('Sản lượng'),H('Thành tiền')]],
      ['Lương tự quản',[H('D.tích'),H('Thành tiền')]],['Tiền lương khối lượng',[H('Công'),H('Thành tiền')]],['Lương bơm mủ',[H('Sản lượng'),H('Thành tiền')]],
      H('Tổng tiền lương được hưởng'),['Tiền ăn ca',[H('Công'),H('Thành tiền')]],H('Tổng cộng số tiền được thanh toán'),
      ['Các khoản khấu trừ',[H('ĐPCĐ'),H('BHXH, BHYT, BHTN'),H('Truy thu BHYT, XH, TN'),H('Tiền ăn ca'),H('Mái ấm CĐ'),H('Bảo hiểm con người'),...psThem().map(x=>H(esc(x[1]))),H('Ứng lương'),H('Thuế TNCN'),...(uh?[H('Ủng hộ từ thiện')]:[]),
        ['Giảm trừ gia cảnh',[H('Số người phụ thuộc'),H('Giảm trừ NPT')]],H('Thu nhập tính thuế'),H('Tổng cộng')]],
      H('Tổng số tiền còn nhận'),H('Ký nhận','kn')]);
    const so=a=>oSo(sum(a,'q'),2)+oSo(sum(a,'pckv'),2)+`<td class="r">${vn(sum(a,'r')*100)}%</td>`
      +oSo(sum(a,'le'),3)+oSo(sum(a,'tle'))+oSo(sum(a,'quyT'),3)+oSo(sum(a,'lsp'))+oSo(sum(a,'ha'),2)+oSo(sum(a,'ttq'))+oSo(sum(a,'ckl'),2)+oSo(sum(a,'tkl'))+oSo(sum(a,'bomkg'),2)+oSo(sum(a,'tbom'))
      +oSo(sum(a,'ad'))+oSo(sum(a,'cong'),1)+oSo(sum(a,'af'))+oSo(sum(a,'ag'))+TRU.map(k=>oSo(sum(a,k))).join('')+oSo(sum(a,'npt'))+oSo(sum(a,'gtnpt'))+oSo(sum(a,'tntt'))+oSo(sum(a,'tkt'))+oSo(sum(a,'net'))+'<td></td>';
    const tong=`<tr class="tot"><td></td><td colspan="2">TỔNG (${g.rows.length} người)</td>${so(g.rows)}</tr>`;
    const ct=g.kvs.map(k=>`<tr class="t1"><td></td><td colspan="2">${tenKv(k.kv)}</td>${so(k.rows)}</tr>`+k.rows.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.w.name)}</td><td>${r.w.cccd}</td>${so([r])}</tr>`).join('')).join('')+tong;
    const th=g.kvs.map((k,i)=>`<tr><td>${i+1}</td><td>${tenKv(k.kv)}</td><td></td>${so(k.rows)}</tr>`).join('')+tong;
    return [{tieuDe:`BẢNG THANH TOÁN TIỀN LƯƠNG THÁNG ${mm} NĂM ${y}`,table:taoBang(head,ct)},
      {tieuDe:`BẢNG TỔNG HỢP THANH TOÁN TIỀN LƯƠNG THÁNG ${mm} NĂM ${y}`,table:taoBang(head,th)}];
  });
}

/* 4. Lương chăm sóc vườn cây KTCB: 3 cột tháng của quý, hiện mới có số của tháng đang chọn */
function bangKtcbIn(){
  const [mm,y]=thangSo(),dau=Math.floor((+mm-1)/3)*3+1,quy=[dau,dau+1,dau+2],ds=ktRows();
  const NG={xc:'NGUỒN XEN CANH',dt:'NGUỒN DỰ TOÁN',nd:'VƯỜN NGƯNG ĐẦU TƯ KÉO DÀI'};
  const head=hd([H('TT'),H('Họ và tên'),H('CCCD'),H('Hệ số lương cơ bản'),['Hệ số phụ cấp',[H('PC KV'),H('TN VK')]],
    ...quy.map(t=>[`Tiền lương chăm sóc tháng ${t}`,[H('Công'),H('Thành tiền')]]),H('Tổng cộng số tiền được thanh toán'),
    ['Các khoản khấu trừ',['ĐPCĐ','BHXH, BHYT, BHTN','Truy thu BHYT, XH, TN','Tiền ăn ca','Mái ấm CĐ','Bảo hiểm con người',...psThem().map(x=>esc(x[1])),'Ứng lương','Thuế TNCN','Tổng cộng'].map(x=>H(x))],
    H('Tổng số tiền còn nhận'),H('Ký nhận','kn')]);
  /* Số tháng 11 đã chốt không có PC KV, TN VK nên để trống */
  const co=(a,k,d)=>a.some(r=>r[k]!==undefined)?vn(a.reduce((x,r)=>x+(r[k]||0),0),d):'';
  const so=a=>oSo(sum(a,'q'),2)+`<td class="r">${co(a,'pckv',2)}</td><td class="r">${co(a.map(r=>r.r===undefined?r:{...r,pt:r.r*100}),'pt',0)}${a.some(r=>r.r!==undefined)?'%':''}</td>`
    +quy.map(t=>t===+mm?oSo(sum(a,'kc'),2)+oSo(sum(a,'ktt')):oSo(0,2)+oSo(0)).join('')+oSo(sum(a,'ktt'))+oSo(sum(a,'ktdp'))+oSo(0).repeat(3)+['ma','bhn',...psThem().map(x=>x[0])].map(k=>oSo(a.reduce((x,r)=>x+ktO(r,k,r.ng0),0))).join('')+oSo(0).repeat(2)+oSo(a.reduce((x,r)=>x+r.ktdp+ktTru(r,r.ng0),0))+oSo(a.reduce((x,r)=>x+r.ktnet-ktTru(r,r.ng0),0))+'<td></td>';
  return groups(ds).flatMap(g=>NGUON.flatMap(([ng])=>{
    const kvs=g.kvs.map(k=>({kv:k.kv,a:k.rows.map(r=>({...r,ng:ktNguon(r),ng0:ng,...ktNguon(r)[ng]})).filter(r=>r.kc>0)})).filter(k=>k.a.length),all=kvs.flatMap(k=>k.a);
    if(!all.length)return [];
    const tong=`<tr class="tot"><td></td><td colspan="2">TỔNG</td>${so(all)}</tr>`;
    const ct=kvs.map(k=>`<tr class="t1"><td></td><td colspan="2">${tenKv(k.kv)}</td>${so(k.a)}</tr>`+k.a.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.w.name)}</td><td>${r.w.cccd}</td>${so([r])}</tr>`).join('')).join('')+tong;
    const th=kvs.map((k,i)=>`<tr><td>${i+1}</td><td>${tenKv(k.kv)}</td><td></td>${so(k.a)}</tr>`).join('')+tong;
    const phu=`THÁNG ${quy.join(', ')} NĂM ${y}<br>${NG[ng]}`;
    return [{doi:g.t.name,tieuDe:'BẢNG THANH TOÁN TIỀN LƯƠNG CHĂM SÓC VƯỜN CÂY KTCB',phu,table:taoBang(head,ct)},
      {doi:g.t.name,tieuDe:'BẢNG TỔNG HỢP THANH TOÁN TIỀN LƯƠNG CHĂM SÓC VƯỜN CÂY KTCB',phu,table:taoBang(head,th)}];
  }));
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
  const chuKy=()=>`<div class="ky"><div class="ngay">${m.noi?m.noi+', ngày':'Ngày'} ……… tháng ……… năm ………</div><div class="roles">${m.ky.map(r=>`<div><b>${r.toUpperCase()}</b><i>(Ký, họ tên)</i></div>`).join('')}</div></div>`;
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
    /* Mẫu theo file: đầu phiếu có quốc hiệu, bỏ dòng "tất cả khu vực" và dòng kỳ lương */
    const dau=m.theoFile?`<div class="hd"><div class="l">CÔNG TY TNHH MTV CAO SU CHƯ SÊ<br>ĐỘI SẢN XUẤT CAO SU ${esc(doi.replace('Đội ','').toUpperCase())}${kvChon?'<br>'+tenKv(kvChon):''}</div><div class="m"><b>CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập - Tự do - Hạnh phúc</b></div>${phai}</div><div class="m tt2"><h4>${tieuDe}</h4>${b.phu?'<b>'+b.phu+'</b>':''}</div>`:`<div class="hd">${trai}${giua}${phai}</div>${duoiHd}`;
    const phan=chiaTrang(t,m.hang||15);
    phan.forEach((tb,i)=>{const cuoi=i===phan.length-1&&(m.build||bi===bang.length-1);
      ds.push({bi,html:`${dau}<div class="bg">${tb}</div>${cuoi&&(m.id==='cc'||m.id==='gcc')?`<div class="kh"><b>Ký hiệu chấm công:</b> ${CODES.slice(1).map(([k,l])=>`- ${l}: <b>${k}</b>`).join('; &nbsp;')}</div>`:''}${cuoi&&b.sau?b.sau:''}${cuoi&&m.ky.length?chuKy():''}`})});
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
  gianDong(x,trang);
  x.style.zoom=Math.min(1,Math.floor(x.clientWidth/trang[0].offsetWidth*1000)/1000);
}
/* Trang ít người thì tăng độ cao dòng cho vừa tờ giấy; các trang cùng một bảng cao bằng nhau */
const CAO_DONG_TOI_DA=30; /* px trên giấy, khoảng 8 mm */
function gianDong(x,trang){
  const cao=(x.dataset.doc==='1'?297:210)*96/25.4,them={},dong=tr=>[...tr.querySelectorAll('.bg tbody tr')];
  trang.forEach(tr=>{dong(tr).forEach(r=>r.style.height='');tr.style.minHeight='0'});
  trang.forEach(tr=>{const n=dong(tr).length;if(!n)return;const du=(cao-tr.getBoundingClientRect().height-12)/n,bi=tr.dataset.bi;them[bi]=Math.max(0,Math.min(them[bi]??du,du))});
  trang.forEach(tr=>{const z=+tr.querySelector('.bg table')?.style.zoom||1,e=them[tr.dataset.bi]||0;
    const h=dong(tr).map(r=>{const v=r.getBoundingClientRect().height;return Math.max(v,Math.min(v+e,CAO_DONG_TOI_DA))/z});
    dong(tr).forEach((r,i)=>r.style.height=h[i]+'px');tr.style.minHeight=(x.dataset.doc==='1'?297:210)+'mm'});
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
