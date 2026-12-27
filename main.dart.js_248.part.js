((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
avk(d){return B.b.U(B.h.n(A.am(d)),2,"0")+"."+B.b.U(B.h.n(A.ac(d)),2,"0")+"."+A.ad(d)},
e3m(d){var x,w,v=d===B.i.fb(d)?B.h.n(B.i.X(d)):B.i.ah(d,4)
if(B.b.l(v,".")){x=A.a5("0+$",!0,!1)
x=A.aq(v,x,"")
w=A.a5("\\.$",!0,!1)
x=A.aq(x,w,"")
x=A.aq(x,".",",")}else x=v
return x},
e3o(d){var x
if(d===B.i.fb(d))x="%"+B.i.X(d)
else{x=B.i.n(d)
x="%"+A.aq(x,".",",")}return x},
a8Q(d,e,f,g){var x=null
return new A.H(B.fL,A.aj(A.b([new A.aD(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.aw(A.hr(e,x,e,g.Q,x),1)],y.u),B.n,x,B.d,B.e,0,x),x)},
qU(d){var x=A.aq(d,"&","&amp;")
x=A.aq(x,"<","&lt;")
x=A.aq(x,">","&gt;")
return A.aq(x,'"',"&quot;")},
ekJ(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.a9(a2,new C.dSE(a4),A.a2(a2).i("a9<1,l>")).ij(0)
a2=a4.db
x=A.J(a2).i("ca<1>")
w=A.a1(new A.ca(a2,x),x.i("ab.E"))
B.c.d8(w,new C.dSF())
v=new A.a9(w,new C.dSG(a4),A.a2(w).i("a9<1,l>")).ij(0)
a2=a4.e
x=a2==null
u=C.qU(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.qU(C.e4s(a4.r))
s=a4.a
r=C.qU(s.d)
q=C.qU(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.qU(p)
a2=C.qU(x?"\u2014":a2)
n=C.avk(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.qU(x)
m=C.qU(A.a(a4.d.c,null))
l=a4.b
k=C.qU(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.qU(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.qU(l)
h=a4.Q
g=C.m0(a4.ax,h)
f=C.m0(a4.ay,h)
e=C.m0(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.m0(d,h)+"</td></tr>":""
h=C.m0(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.avk(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.qU(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.qU(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
Ne:function Ne(d,e){this.c=d
this.a=e},
bmF:function bmF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmE:function bmE(){},
QW:function QW(d,e,f){this.c=d
this.d=e
this.a=f},
aUt:function aUt(d,e){this.c=d
this.a=e},
cLH:function cLH(d){this.a=d},
aUs:function aUs(d,e){this.c=d
this.a=e},
b26:function b26(d,e){this.c=d
this.a=e},
dzO:function dzO(d,e){this.a=d
this.b=e},
dzN:function dzN(){},
dSE:function dSE(d){this.a=d},
dSF:function dSF(){},
dSG:function dSG(d){this.a=d},
m0(d,e){var x,w,v,u,t,s=B.i.ac(Math.abs(d)*100),r=B.h.n(B.h.aO(s,100)),q=new A.e_("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.h.a7(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.b.U(B.h.n(B.h.a7(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.n(0)+","+u+t},
e4s(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x=A.a("e-Ar\u015fiv Fatura",null)
break
default:x=A.a("Belirlenecek",null)
break}return x},
dSH(){var x=null,w=y.w
return A.k(["C62",A.a("Adet",x),"HUR",A.a("Saat",x),"DAY",A.a("G\xfcn",x),"MON",A.a("Ay",x),"KGM",A.a("Kilogram",x),"MTR",A.a("Metre",x),"MTK",A.a("Metrekare",x),"LTR",A.a("Litre",x)],w,w)}},D,G,H
J=c[1]
A=c[0]
B=c[2]
E=c[92]
F=c[163]
C=a.updateHolder(c[69],C)
D=c[209]
G=c[143]
H=c[130]
C.Ne.prototype={
p(d){var x,w,v=A.x(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a1(w==null?u.k3:w)}return A.fm(new C.bmF(this,u,t,x))}}
C.QW.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.x(d),m=A.b([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.w)(x),++v){u=x[v]
if(B.b.t(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a1(s==null?t.k3:s)}w=A.b([A.c(this.c,o,o,o,o,o,w,o,o,o),B.J],y.u)
for(m=A.dP(m,0,y.w),t=J.Q(m.a),m=m.b,s=new A.dD(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.B(m+q,t.gA()):A.aF(A.c9())
if(q.a===0)p=x==null?o:x.lz(B.bD)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.y(w,B.n,o,B.d,B.e,0,B.f)}}
C.aUt.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.x(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.kv(v==null?w.k3:v,B.bD)}u=j.Q
t=new C.cLH(k)
j=y.x
i=A.b([t.$3$header(A.b(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.w)(v),++r){q=v[r]
p=C.e3m(q.c)
o=q.d
n=C.dSH().h(0,o)
o=n==null?o:n
n=C.m0(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.fb(m))m="%"+B.i.X(m)
else{m=B.i.n(m)
m="%"+A.aq(m,".",",")}l=q.r
if(l===B.i.fb(l))l="%"+B.i.X(l)
else{l=B.i.n(l)
l="%"+A.aq(l,".",",")}i.push(t.$2(A.b([""+q.a,q.b,p+" "+o,n,m,l,C.m0(q.w,w)],j),u))}return E.bQf(null,i,D.bln,F.Et,F.Ag,D.aeu)}}
C.aUs.prototype={
p(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.x(a0),e=y.u,d=A.b([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.w)(w),++q){p=w[q]
o=r==null?s:r
n=new A.cd(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.e3m(p.c)
k=p.d
j=C.dSH().h(0,k)
k=j==null?k:j
j=C.m0(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.fb(i))i="%"+B.i.X(i)
else{i=B.i.n(i)
i="%"+A.aq(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.fb(h))h="%"+B.i.X(h)
else{h=B.i.n(h)
h="%"+A.aq(h,".",",")}d.push(A.bA(g,A.y(A.b([m,B.ci,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.b7(B.b_,g,g,A.c(C.m0(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.n,g,B.d,B.e,0,B.f),B.q,g,g,new A.bz(o,g,g,new A.e7(n,n,n,n),g,g,B.X),g,g,g,B.aC,G.id,g,g,1/0))}return A.y(d,B.w,D.aeu,B.d,B.e,0,B.f)}}
C.b26.prototype={
p(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.dzO(A.x(d).ok,s),q=t.db,p=A.J(q).i("ca<1>"),o=A.a1(new A.ca(q,p),p.i("ab.E"))
B.c.d8(o,new C.dzN())
p=A.b([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.w)(o),++w){v=o[w]
if(v===B.i.fb(v))u="%"+B.i.X(v)
else{u=B.i.n(v)
u="%"+A.aq(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.m0(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.bU)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.cdI,!0))
return A.y(p,B.w,D.cpL,B.d,B.e,0,B.f)}}
var z=a.updateTypes(["jp(u<l>,ax?{header:C})"])
C.bmF.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.b([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a6(new A.d3(A.b([f.x,f.w],y.l),a1),new C.bmE(),a1.i("a6<ab.E>")).H(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.QW(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.D
if(w==null)w=e.k3}else w=a0
w=A.f_(w,1)
v=A.bh(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.e5W(B.b5,C.e4s(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.lz(B.cz),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.a8Q("Fatura no",r,q,s)
p=C.a8Q("Tarih",C.avk(g.y),q,s)
o=g.w
n=y.u
u=A.b([t,B.a1,r,p,C.a8Q("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.a8Q("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.a8Q("ETTN",t,q,s))
t=g.d
u.push(C.a8Q("Durum",A.a(t.c,i),q,s))
m=A.bA(i,A.y(u,B.n,i,B.d,B.e,0,B.f),B.q,i,i,new A.bz(i,i,w,v,i,i,B.X),i,i,D.ck7,i,B.ag,i,i,i)
v=A.j(a2).e
v===$&&A.d()
v=A.i(v,"einvoice.alici",i)
w=g.b
u=A.b([w.a],d)
r=w.d
if(r.length!==0)u.push(r)
r=w.e
if(r.length!==0)u.push(r)
r=w.c
if(r.length!==0)u.push("Vergi dairesi: "+r)
r=w.b
u.push((r.length===11?"TCKN":"VKN")+": "+r)
r=w.f
if(r.length!==0)u.push(r)
u.push(w.gaX7())
w=h?24:14
r=A.bh(14)
if(a1){a0=e.D
if(a0==null)a0=e.k3}a0=A.f_(a0,1)
a1=A.b([],n)
if(g.dx){p=e.cy
if(p==null){p=e.CW
if(p==null)p=e.y}o=A.bh(8)
l=s.as
if(l==null)l=i
else{k=e.db
if(k==null){k=e.cx
if(k==null)k=e.z}k=l.a1(k)
l=k}a1.push(A.bA(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.q,i,i,new A.bz(p,i,i,o,i,i,B.X),i,i,D.cpg,B.wa,B.wd,i,i,i))}if(t===B.xq){t=s.x
a1.push(new A.H(B.aG,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a1(e.fy),i,i,i),i))}if(h)a1.push(A.aj(A.b([A.aw(x,1),H.Jh,new A.aD(280,i,m,i)],n),B.n,i,B.d,B.e,0,i))
else B.c.u(a1,A.b([x,B.v,m],n))
a1.push(B.G)
a1.push(new C.QW(v,u,i))
a1.push(B.G)
if(h)a1.push(new C.aUt(g,i))
else a1.push(new C.aUs(g,i))
a1.push(B.G)
v=h?B.b_:B.ap
a1.push(new A.b7(v,i,i,new A.bP(D.Ms,new C.b26(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.j(a2).e
t===$&&A.d()
t=A.i(t,"einvoice.odeme",i)
s=A.b([],d)
if(!u)s.push("Vade: "+C.avk(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.f(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.c.u(a1,A.b([B.G,new C.QW(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.j(a2).e
u===$&&A.d()
u=A.i(u,"einvoice.not",i)
v.toString
B.c.u(a1,A.b([B.v,new C.QW(u,A.b([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.c.u(a1,A.b([B.v,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.c.u(a1,A.b([B.p,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bA(i,A.y(a1,B.B,i,B.d,B.e,0,B.f),B.q,i,i,new A.bz(e.k2,i,a0,r,i,i,B.X),i,i,D.cxC,i,new A.aB(w,w,w,w),i,i,i)},
$S:569}
C.bmE.prototype={
$1(d){return d.length!==0},
$S:6}
C.cLH.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.bz(x==null?q.k2:x,r,r,r,r,r,B.X)}else{x=q.to
if(x==null){x=q.D
q=x==null?q.k3:x}else q=x
q=new A.bz(r,r,new A.fy(new A.bt(q,1,B.V,-1),B.a6,B.a6,B.a6),r,r,r,B.X)}x=A.b([],y.u)
for(w=A.dP(d,0,y.w),v=J.Q(w.a),w=w.b,u=new A.dD(v,w);u.k();){t=u.c
t=t>=0?new A.B(w+t,v.gA()):A.aF(A.c9())
s=t.a>=2?B.l4:B.iE
x.push(new A.H(D.aDH,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.jp(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.dzO.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.aw(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.m0(e,this.b)
if(g){w=w.w
w=w==null?x:w.lz(B.cz)}else w=w.Q
return new A.H(B.o3,A.aj(A.b([v,B.af,new A.f5(1,B.bm,A.c(u,x,x,x,x,x,w,B.iF,x,x),x)],y.u),B.w,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1787}
C.dzN.prototype={
$2(d,e){return B.i.aS(e,d)},
$S:577}
C.dSE.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.qU(d.b),t=C.e3m(d.c),s=d.d,r=C.dSH().h(0,s)
s=C.qU(r==null?s:r)
r=this.a.Q
x=C.m0(d.e,r)
w=d.f
w=w===0?"\u2014":C.e3o(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.e3o(d.r)+v+C.m0(d.w,r)+"</td></tr>"},
$S:1789}
C.dSF.prototype={
$2(d,e){return B.i.aS(e,d)},
$S:577}
C.dSG.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.e3o(d)+'</td><td class="r">'+C.m0(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:165};(function inheritance(){var x=a.inheritMany
x(A.N,[C.Ne,C.QW,C.aUt,C.aUs,C.b26])
x(A.ex,[C.bmF,C.dzN,C.dSF])
x(A.dd,[C.bmE,C.cLH,C.dzO,C.dSE,C.dSG])})()
A.db(b.typeUniverse,JSON.parse('{"Ne":{"N":[],"r":[]},"QW":{"N":[],"r":[]},"aUt":{"N":[],"r":[]},"aUs":{"N":[],"r":[]},"b26":{"N":[],"r":[]}}'))
var y={x:A.V("z<l>"),m:A.V("z<jp>"),u:A.V("z<r>"),l:A.V("z<l?>"),w:A.V("l"),q:A.V("e<l>"),s:A.V("d3<l>")};(function constants(){D.Ms=new A.aU(0,360,0,1/0)
D.Mt=new A.aU(0,900,0,1/0)
D.aDH=new A.aB(6,8,6,8)
D.aEl=new E.a7D(36)
D.aEn=new E.yK(1.2)
D.aEp=new E.yK(1.4)
D.PH=new E.yK(0.8)
D.aEo=new E.yK(1.5)
D.bln=new A.dK([0,D.aEl,1,F.Eu,2,D.aEn,3,D.aEp,4,D.PH,5,D.PH,6,D.aEo],A.V("dK<D,tu>"))
D.aeu=new A.e("invoice-lines",y.q)
D.cdI=new A.e("invoice-payable",y.q)
D.ck7=new A.e("invoice-meta",y.q)
D.cpg=new A.e("invoice-preview-banner",y.q)
D.cpL=new A.e("invoice-totals",y.q)
D.cxC=new A.e("invoice-template",y.q)})()};
(a=>{a["XgDUpWD1CVTznNkWcv+Uy7NbCdw="]=a.current})($__dart_deferred_initializers__);