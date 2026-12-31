/* ---------- Tổng hợp tiền lương đội, Phân toán lương, Tổng hợp năm (theo file Excel của khách) ---------- */
function thData(){
  const kt=calcAll(),ktcb=ktRows(),gt=gtRows().map(x=>({p:x.p,c:gtCalc(x.p),t:tgCalc(x.p)})),bx=bxRows();
  return {kt,ktcb,gt,bx};
}
const TH_COT=['cong','ltg','hccb','kpihs','kpit','truyt','lsl','lle','bom','tq','klg','tong','ac','tac','tcong','dp','bh','truy','tru_ac','khac','thue','tru','con'];
const thZero=()=>Object.fromEntries(TH_COT.map(k=>[k,0]));
const thAdd=list=>list.reduce((a,r)=>{TH_COT.forEach(k=>a[k]+=r[k]||0);return a},thZero());
function thDong(o){const r={...thZero(),...o};r.tong=r.ltg+r.hccb+r.kpit+r.truyt+r.lsl+r.lle+r.bom+r.tq+r.klg;r.tcong=r.tong+r.tac;r.tru=r.dp+r.bh+r.truy+r.tru_ac+r.khac+r.thue;r.con=r.tcong-r.tru;return r}
function thNhom(D){
  const gt=g=>thDong(D.gt.filter(x=>x.p.g===g).reduce((a,{p,c,t})=>{const add=(k,v)=>a[k]=(a[k]||0)+v;add('cong',c.I);add('ltg',c.J);add('hccb',c.K);add('kpihs',nz(p.kpi));add('kpit',c.O);add('truyt',c.Q);add('lle',t.AB);add('ac',c.S);add('tac',c.T);add('dp',c.V);add('bh',c.W);add('truy',c.X);add('thue',c.AB);add('khac',PSD().items.reduce((s,[k])=>s+nz(p[k]),0));return a},{}));
  const s=(a,f)=>a.reduce((x,r)=>x+f(r),0),k=D.kt,kc_=D.ktcb,b=D.bx;
  return [
    ['I','Khu vực sản xuất kinh doanh',[
      ['Gián tiếp và phục vụ sản xuất',gt('gt')],['Nhóm trưởng (TT) khai thác mủ cao su',gt('nt')],['Bảo vệ vườn cây',gt('bv')],
      ['Công nhân khai thác mủ cao su',thDong({cong:s(k,r=>r.cong),lsl:s(k,r=>r.lsp),lle:s(k,r=>r.tle),bom:s(k,r=>r.tbom),tq:s(k,r=>r.ttq),klg:s(k,r=>r.tkl),ac:s(k,r=>r.cong),tac:s(k,r=>r.af),dp:s(k,r=>r.dp),bh:s(k,r=>r.bhxh),truy:s(k,r=>r.tt),tru_ac:s(k,r=>r.ak),khac:s(k,r=>r.ma+r.bhn+psTong(r)+r.ul+r.uh),thue:s(k,r=>r.thue)})],
      ['Lương bốc xếp',thDong({lsl:s(b,x=>x.r.g.kd.tien+x.r.g.vt.tien),dp:s(b,x=>x.r.dp),bh:s(b,x=>x.r.bh),truy:s(b,x=>nz(x.w.truy)),tru_ac:s(b,x=>nz(x.w.anca)),thue:s(b,x=>nz(x.w.thue)),khac:s(b,x=>PSD().items.reduce((a,[k])=>a+nz(x.w[k]),0))})]]],
    ['II','Khu vực kiến thiết cơ bản',[
      ['Nhóm trưởng (TT) chăm sóc cao su',gt('ktnt')],['Bảo vệ vườn cây',gt('ktbv')],
      ['Công nhân chăm sóc cao su',thDong({klg:s(kc_,r=>ktNguon(r).dt.ktt),dp:s(kc_,r=>ktNguon(r).dt.ktdp),khac:s(kc_,r=>ktTru(r,'dt'))})],
      ['Lương bốc xếp',thDong({lsl:s(b,x=>x.r.g.kc.tien)})]]],
    ['III','Khu vực nguồn xen canh',[['Bảo vệ vườn cây',thDong({})],['Công nhân chăm sóc cao su',thDong({klg:s(kc_,r=>ktNguon(r).xc.ktt),dp:s(kc_,r=>ktNguon(r).xc.ktdp),khac:s(kc_,r=>ktTru(r,'xc'))})]]],
    ['IV','Khu vực vườn ngưng đầu tư kéo dài',[['Công nhân chăm sóc cao su',thDong({klg:s(kc_,r=>ktNguon(r).nd.ktt),dp:s(kc_,r=>ktNguon(r).nd.ktdp),khac:s(kc_,r=>ktTru(r,'nd'))})]]]];
}
function thLuong(){
  const G=thNhom(thData()),all=thAdd(G.flatMap(g=>g[2].map(x=>x[1])));
  const cell=(r,k)=>td(k==='cong'||k==='ac'?vn(r[k],r[k]%1?2:0):k==='kpihs'?vn(r[k]):vn(r[k]));
  const line=r=>TH_COT.map(k=>cell(r,k)).join('');
  const body=G.map(([so,ten,rows])=>`<tr class="t1"><td class="sk">${so}. ${ten}</td>${line(thAdd(rows.map(x=>x[1])))}</tr>`+rows.map(([n,r],i)=>`<tr><td class="sk" style="min-width:260px">${i+1}. ${n}</td>${line(r)}</tr>`).join('')).join('');
  const h=(l,n)=>thx(l,n,'wrap');
  return `<div class="lg"><span>Toàn bộ số ở đây tự cộng từ Lương khai thác, KTCB, Bốc xếp và Gián tiếp, không có ô nhập.</span><span class="ill">SỐ MINH HỌA</span></div>
<section class="card"><h2>Bảng tổng hợp thanh toán tiền lương · tháng ${mLabel(S.month)}</h2><div class="sub">Theo sheet "Bảng TH", mẫu số 01-LĐTL. Cột "Lương ngày lễ, thêm giờ" gồm cả tiền làm thêm của gián tiếp. Công nhân chăm sóc được tách theo nguồn dự toán, xen canh và vườn ngưng đầu tư kéo dài; bảo vệ nguồn xen canh đang để 0.</div>
<div class="tw"><table style="min-width:2800px"><thead>${hd([H('Họ và tên / nhóm','sk'),['Lương thời gian',[h('Công'),h('Tiền')]],h('Phụ cấp HCCB'),['Lương KPI',[h('Hệ số'),h('Tiền')]],h('Truy tăng lương'),
['Lương sản phẩm',[h('Sản lượng ngày thường'),h('Ngày lễ, thêm giờ'),h('Bơm mủ'),h('Tự quản'),h('Khối lượng')]],h('Tổng tiền lương'),['Tiền ăn ca',[h('Công'),h('Số tiền')]],h('Tổng được hưởng'),
['Các khoản khấu trừ',[h('ĐPCĐ'),h('BHXH, BHYT, BHTN'),h('Truy thu BH'),h('Tiền ăn ca'),h('Khoản khác'),h('Thuế TNCN'),h('Tổng cộng')]],h('Số tiền còn lĩnh')])}</thead><tbody>${body}<tr class="tot"><td class="sk">Cộng</td>${line(all)}</tr></tbody></table></div></section>`;
}
function ptView(){
  const D=thData(),G=thNhom(D),k=D.kt,b=D.bx,s=(a,f)=>a.reduce((x,r)=>x+f(r),0);
  const R=(i,j)=>G[i][2][j][1];
  const kd=par('don_gia_cong_vc_kd'),kc=par('don_gia_cong_vc_ktcb');
  const L=(ten,dvt,kl,cong,gia,tien,gc)=>({ten,dvt,kl,cong,gia,tien,gc});
  const palCong=s(b,x=>x.r.c.pl),pal=Math.round(palCong*kd);
  const mu=[['n1','Mủ nước loại 1'],['n2','Mủ nước loại 2'],['dt','Mủ đông, tạp'],['dn','Mủ dây']].map(([m,t])=>L(t,'kg quy khô',s(k,r=>r.qkT[m]),null,null,s(k,r=>r.tien?r.tien[m]:Math.round(r.qkT[m]*r.P[m]*r.hx))));
  const anca=[['Gián tiếp và PVSX',R(0,0)],['Nhóm trưởng khai thác',R(0,1)],['Bảo vệ vườn cây',R(0,2)],['Công nhân khai thác',R(0,3)],['Nhóm trưởng chăm sóc',R(1,0)],['Bảo vệ vườn cây KTCB',R(1,1)]].map(([t,r])=>L(t,'công',null,r.ac,par('an_ca'),r.tac));
  const KH=[
   ['A','Khu vực kiến thiết cơ bản',[
     ['I','Công nhân chăm sóc',[L('Chăm sóc vườn cây KTCB (nguồn Dự toán)','công',null,s(D.ktcb,r=>ktNguon(r).dt.kc),KTCB_GIA,s(D.ktcb,r=>ktNguon(r).dt.ktt)),L('Chăm sóc vườn cây KTCB (nguồn Xen canh)','công',null,s(D.ktcb,r=>ktNguon(r).xc.kc),KTCB_GIA,s(D.ktcb,r=>ktNguon(r).xc.ktt)),L('Chăm sóc vườn cây ngưng đầu tư kéo dài','công',null,s(D.ktcb,r=>ktNguon(r).nd.kc),KTCB_GIA,s(D.ktcb,r=>ktNguon(r).nd.ktt))]],
     ['II','Bảo vệ vườn cây',[L('Bảo vệ vườn cây KTCB','đ',null,R(1,1).cong,null,R(1,1).tong),L('Bảo vệ vườn cây xen canh, luân canh','đ',null,0,null,0,'Chưa dựng')]],
     ['III','Lương bốc xếp',[L('Bốc xếp phân bón KTCB','công',null,s(b,x=>x.r.g.kc.cong),kc,s(b,x=>x.r.g.kc.tien))]],
     ['IV','Nhóm trưởng (TT) chăm sóc cao su',[L('Nhóm trưởng chăm sóc','đ',null,R(1,0).cong,null,R(1,0).tong)]]]],
   ['B','Khu vực khai thác',[
     ['I.1','Lương sản lượng ngày thường',mu],
     ['I.2','Lương sản lượng ngày nghỉ lễ',[L('Ngày lễ: '+tenLe(),'kg quy khô',s(k,r=>r.le),null,null,s(k,r=>r.tle))]],
     ['II','Lương chăm sóc vườn cây KD',[L('Công khối lượng','công',null,s(k,r=>r.ckl),par('don_gia_khoi_luong'),s(k,r=>r.tkl))]],
     ['III','Lương bốc xếp',[L('Bốc mủ thành phẩm','công',null,s(b,x=>x.r.g.kd.cong)-palCong,kd,s(b,x=>x.r.g.kd.tien)-pal),L('Bốc mủ trong pallet','công',null,palCong,kd,pal),L('Bốc vật tư phục vụ vận chuyển kinh doanh','công',null,s(b,x=>x.r.g.vt.cong),kd,s(b,x=>x.r.g.vt.tien))]],
     ['IV','Lương gián tiếp và nhóm trưởng',[L('Gián tiếp và phục vụ sản xuất','đ',null,R(0,0).cong,null,R(0,0).tong),L('Nhóm trưởng (TT) khai thác mủ','đ',null,R(0,1).cong,null,R(0,1).tong)]],
     ['V','Lương bảo vệ, bơm mủ',[L('Bảo vệ vườn cây','đ',null,R(0,2).cong,null,R(0,2).tong),L('Bảo vệ tự quản','ha',s(k,r=>r.ha),null,null,s(k,r=>r.ttq)),L('Bơm mủ','kg',s(k,r=>r.bomkg),null,null,s(k,r=>r.tbom))]]]],
   ['C','Tiền ăn giữa ca',[['','Theo nhóm',anca]]]];
  const tot=l=>s(l,x=>x.tien),all=s(KH,a=>s(a[2],g=>tot(g[2]))),th=thAdd(G.flatMap(g=>g[2].map(x=>x[1]))).tcong;
  const num=(v,d)=>v===null||v===undefined?'':vn(v,d===undefined?(v%1?3:0):d);
  const body=KH.map(([ma,ten,nh])=>`<tr class="t1"><td>${ma}</td><td colspan="5">${ten}</td>${td(vn(s(nh,g=>tot(g[2]))))}<td></td></tr>`+nh.map(([m2,t2,rows])=>`<tr class="t2"><td>${m2}</td><td colspan="5">${t2}</td>${td(vn(tot(rows)))}<td></td></tr>`+rows.map((x,i)=>`<tr><td>${i+1}</td><td>${x.ten}</td><td>${x.dvt}</td>${td(num(x.kl))}${td(num(x.cong))}${td(num(x.gia))}${td(vn(x.tien))}<td><small class="cg">${x.gc||''}</small></td></tr>`).join('')).join('')).join('');
  return tsBar([['Đơn giá công VC KTCB','don_gia_cong_vc_ktcb','đ/công'],['Đơn giá công VC KD','don_gia_cong_vc_kd','đ/công'],['Đơn giá công khối lượng','don_gia_khoi_luong','đ/công'],['Tiền ăn ca','an_ca','đ/công']])+`<section class="card"><h2>Bảng phân toán lương · tháng ${mLabel(S.month)}</h2><div class="sub">Theo sheet "PT lương". Số tự cộng từ các bảng lương. Chăm sóc KTCB chưa tách theo từng loại vườn cây (ha).</div>
<div class="tw"><table style="min-width:1100px"><thead>${hd([H('STT'),H('Hạng mục công việc'),H('ĐVT'),['Khối lượng thực hiện',[thx('Khối lượng'),thx('Tổng công')]],['Tiền lương',[thx('Đơn giá','tham số','tsx'),thx('Thành tiền')]],H('Ghi chú')])}</thead><tbody>${body}<tr class="tot"><td colspan="6">Tổng cộng</td>${td(vn(all))}<td></td></tr></tbody></table></div>
${Math.abs(all-th)>1?`<div class="warnline">Lệch <b>${vn(all-th)} đ</b> so với Bảng tổng hợp tiền lương (${vn(th)} đ).</div>`:`<div class="lg" style="margin-top:10px">✓ Khớp với "Tổng được hưởng" ở Bảng tổng hợp tiền lương: ${vn(th)} đ</div>`}</section>`;
}
/* Chạy một phép tính với số của tháng m (tháng đã chốt thì dùng bản chụp) */
function atMonth(m,fn){
  const keys=['W','params','tqha','tqgia','hsLe','bx','gt','prices','pricesLe'],keep={month:S.month,team:S.team},src=(S.snap||{})[m],live=draw.live||{};
  keys.forEach(k=>{keep[k]=S[k];S[k]=src&&k in src?src[k]:(k in live?live[k]:S[k])});S.month=m;setTeams();
  try{return fn()}finally{Object.assign(S,keep);setTeams()}
}
const YM=Array.from({length:12},(_,i)=>'2026-'+String(i+1).padStart(2,'0'));
const coSo=m=>m==='2026-11'||m==='2026-12';
function namData(){
  const out={};YM.filter(coSo).forEach(m=>out[m]=atMonth(m,()=>{const D=thData(),tien={},sl={};
    D.gt.forEach(x=>tien[x.p.id]=x.c.R+x.t.AB);D.bx.forEach(x=>{tien[x.w.id]=x.r.tien;sl[x.w.id]=x.r.cong});D.kt.forEach(r=>{tien[r.w.id]=r.ad+r.ktt;sl[r.w.id]=r.quy});if(laT11())D.ktcb.forEach(r=>{if(r.w.id[0]==='k')tien[r.w.id]=r.ktt});return{tien,sl}}));
  return out;
}
function namGroups(sl){
  const D=thData(),g=[];
  if(!sl)g.push(['Gián tiếp, phục vụ sản xuất và bảo vệ',D.gt.map(x=>({id:x.p.id,name:x.p.name,cccd:x.p.cccd}))]);
  g.push(['Tổ bốc xếp'+(sl?' (đơn vị: công)':''),D.bx.map(x=>({id:x.w.id,name:x.w.name,cccd:x.w.cccd}))]);
  TEAMS.forEach(t=>t.kvs.forEach(kv=>{const a=D.kt.filter(r=>r.w.team===t.id&&r.w.kv===kv);if(a.length)g.push([`Công nhân khai thác · ${t.name} · ${kv}`+(sl?' (kg quy khô)':''),a.map(r=>({id:r.w.id,name:r.w.name,cccd:r.w.cccd}))])}));
  if(!sl&&laT11())g.push(['Công nhân chăm sóc KTCB',D.ktcb.filter(r=>r.w.id[0]==='k').map(r=>({id:r.w.id,name:r.w.name,cccd:r.w.cccd}))]);
  return g.filter(x=>x[1].length);
}
const thang=()=>YM.map((m,i)=>thx('T'+(i+1))).join('');
function namTien(){
  const N=namData(),cur=(S.month);
  const val=(id,m)=>N[m]?N[m].tien[id]||0:null,row=l=>YM.map(m=>td(coSo(m)?vn(l.reduce((a,p)=>a+(val(p.id,m)||0),0)):'')).join('')+td('<b>'+vn(l.reduce((a,p)=>a+YM.reduce((x,m)=>x+(val(p.id,m)||0),0),0))+'</b>');
  const G=namGroups(false);
  return `<div class="lg"><span>Tự cộng theo từng tháng, không có ô nhập.</span><span class="ill">SỐ MINH HỌA</span></div><section class="card"><h2>Bảng tổng hợp tiền lương năm 2026</h2><div class="sub">Theo sheet "Tổng hợp TL". Tiền lương thực hiện chưa gồm ăn ca và chưa trừ khấu trừ. Bản mẫu mới có số tháng 11 và 12.</div>
<div class="tw"><table style="min-width:1700px"><thead>${hd([H('Họ và tên','sk'),H('CCCD'),['Tiền lương thực hiện',[...YM.map((m,i)=>thx('T'+(i+1))),thx('Tổng')]]])}</thead><tbody>${G.map(([t,l])=>`<tr class="t1"><td class="sk">${t}</td><td></td>${row(l)}</tr>`+l.map((p,i)=>`<tr><td class="sk" style="min-width:230px">${i+1}. ${esc(p.name)}</td><td>${esc(p.cccd)}</td>${row([p])}</tr>`).join('')).join('')}<tr class="tot"><td class="sk">Tổng</td><td></td>${row(G.flatMap(x=>x[1]))}</tr></tbody></table></div></section>`;
}
function namSL(){
  const N=namData(),I=S.sl||{},G=namGroups(true),o=id=>I[id]||{};
  const ms=(id,m)=>N[m]?N[m].sl[id]||0:0,tong=id=>YM.reduce((a,m)=>a+ms(id,m),0)+['a1','a2','a3','a4'].reduce((a,k)=>a+nz(o(id)[k]),0);
  const num=v=>v?vn(v,v%1?1:0):'0';
  const sum_=(l,f)=>td(num(l.reduce((a,p)=>a+f(p.id),0)));
  const tline=l=>sum_(l,id=>nz(o(id).giao))+sum_(l,id=>nz(o(id).chuyen))+YM.map(m=>coSo(m)?sum_(l,id=>ms(id,m)):'<td></td>').join('')+['a1','a2','a3','a4'].map(k=>sum_(l,id=>nz(o(id)[k]))).join('')+sum_(l,tong)+sum_(l,id=>tong(id)-nz(o(id).chuyen));
  const inp=(p,k,l)=>td(inNum('sl.'+p.id+'.'+k,o(p.id)[k],l+' '+p.name,70));
  return `<div class="lg"><span><i class="o-nhap"></i>Ô đội nhập tay</span><span class="ill">SỐ MINH HỌA</span></div><section class="card"><h2>Bảng tổng hợp sản lượng năm 2026</h2><div class="sub">Theo sheet "THSL". Sản lượng giao, chuyển năm trước, A1 đến A4 đội nhập; các tháng tự lấy. SL thưởng = Tổng − SL chuyển năm trước (đúng công thức file).</div>
<div class="tw"><table style="min-width:2300px"><thead>${hd([H('Họ và tên','sk'),H('CCCD'),thx('Sản lượng giao','','wrap'),thx('SL chuyển năm trước','','wrap'),['Sản lượng thực hiện',[...YM.map((m,i)=>thx('T'+(i+1))),thx('A1'),thx('A2'),thx('A3'),thx('A4'),thx('Tổng')]],thx('SL thưởng')])}</thead><tbody>${G.map(([t,l])=>`<tr class="t1"><td class="sk">${t}</td><td></td>${tline(l)}</tr>`+l.map((p,i)=>`<tr><td class="sk" style="min-width:230px">${i+1}. ${esc(p.name)}</td><td>${esc(p.cccd)}</td>${inp(p,'giao','Sản lượng giao')}${inp(p,'chuyen','SL chuyển năm trước')}${YM.map(m=>td(coSo(m)?num(ms(p.id,m)):'')).join('')}${['a1','a2','a3','a4'].map(k=>inp(p,k,k.toUpperCase())).join('')}${td('<b>'+num(tong(p.id))+'</b>')}${td(num(tong(p.id)-nz(o(p.id).chuyen)))}</tr>`).join('')).join('')}</tbody></table></div></section>`;
}
KHUNG.thop=[['pt','Phân toán lương',ptView],['tl','Tổng hợp tiền lương năm',namTien],['sl','Tổng hợp sản lượng năm',namSL]];
