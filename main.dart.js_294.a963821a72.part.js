((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
ayt(d){return B.b.R(B.h.p(A.ag(d)),2,"0")+"."+B.b.R(B.h.p(A.aa(d)),2,"0")+"."+A.ad(d)},
ee1(d){var x,w,v=d===B.i.dL(d)?B.h.p(B.i.U(d)):B.i.ah(d,4)
if(B.b.l(v,".")){x=A.a2("0+$",!0,!1)
x=A.at(v,x,"")
w=A.a2("\\.$",!0,!1)
x=A.at(x,w,"")
x=A.at(x,".",",")}else x=v
return x},
ee3(d){var x
if(d===B.i.dL(d))x="%"+B.i.U(d)
else{x=B.i.p(d)
x="%"+A.at(x,".",",")}return x},
aaL(d,e,f,g){var x=null
return new A.H(B.fF,A.af(A.b([new A.aF(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.as(A.hF(e,x,e,g.Q,x),1)],y.u),B.m,x,B.d,B.e,0,x),x)},
rr(d){var x=A.at(d,"&","&amp;")
x=A.at(x,"<","&lt;")
x=A.at(x,">","&gt;")
return A.at(x,'"',"&quot;")},
ewl(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.a9(a2,new C.e1u(a4),A.a4(a2).i("a9<1,j>")).fm(0)
a2=a4.db
x=A.K(a2).i("ca<1>")
w=A.a1(new A.ca(a2,x),x.i("ae.E"))
B.c.bV(w,new C.e1v())
v=new A.a9(w,new C.e1w(a4),A.a4(w).i("a9<1,j>")).fm(0)
a2=a4.e
x=a2==null
u=C.rr(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.rr(C.efc(a4.r))
s=a4.a
r=C.rr(s.d)
q=C.rr(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.rr(p)
a2=C.rr(x?"\u2014":a2)
n=C.ayt(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.rr(x)
m=C.rr(A.a(a4.d.c,null))
l=a4.b
k=C.rr(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.rr(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.rr(l)
h=a4.Q
g=C.mr(a4.ax,h)
f=C.mr(a4.ay,h)
e=C.mr(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.mr(d,h)+"</td></tr>":""
h=C.mr(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.ayt(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.rr(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.rr(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
Ol:function Ol(d,e){this.c=d
this.a=e},
bmg:function bmg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmf:function bmf(){},
Sh:function Sh(d,e,f){this.c=d
this.d=e
this.a=f},
aSQ:function aSQ(d,e){this.c=d
this.a=e},
cQx:function cQx(d){this.a=d},
aSP:function aSP(d,e){this.c=d
this.a=e},
b0P:function b0P(d,e){this.c=d
this.a=e},
dIt:function dIt(d,e){this.a=d
this.b=e},
dIs:function dIs(){},
e1u:function e1u(d){this.a=d},
e1v:function e1v(){},
e1w:function e1w(d){this.a=d},
mr(d,e){var x,w,v,u,t,s=B.i.a9(Math.abs(d)*100),r=B.h.p(B.h.aE(s,100)),q=new A.e0("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.h.a6(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.b.R(B.h.p(B.h.a6(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.p(0)+","+u+t},
efc(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x=A.a("e-Ar\u015fiv Fatura",null)
break
default:x=A.a("Belirlenecek",null)
break}return x},
e1x(){var x=null,w=y.w
return A.i(["C62",A.a("Adet",x),"HUR",A.a("Saat",x),"DAY",A.a("G\xfcn",x),"MON",A.a("Ay",x),"KGM",A.a("Kilogram",x),"MTR",A.a("Metre",x),"MTK",A.a("Metrekare",x),"LTR",A.a("Litre",x)],w,w)}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[105]
F=c[181]
C=a.updateHolder(c[81],C)
D=c[229]
G=c[150]
C.Ol.prototype={
n(d){var x,w,v=A.x(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a0(w==null?u.k3:w)}return A.fv(new C.bmg(this,u,t,x))}}
C.Sh.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.x(d),m=A.b([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.v)(x),++v){u=x[v]
if(B.b.t(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a0(s==null?t.k3:s)}w=A.b([A.c(this.c,o,o,o,o,o,w,o,o,o),B.L],y.u)
for(m=A.dD(m,0,y.w),t=J.N(m.a),m=m.b,s=new A.dq(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.B(m+q,t.gu()):A.aJ(A.c9())
if(q.a===0)p=x==null?o:x.jr(B.bv)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.y(w,B.m,o,B.d,B.e,0,B.f)}}
C.aSQ.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.x(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.j_(v==null?w.k3:v,B.bv)}u=j.Q
t=new C.cQx(k)
j=y.x
i=A.b([t.$3$header(A.b(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.v)(v),++r){q=v[r]
p=C.ee1(q.c)
o=q.d
n=C.e1x().h(0,o)
o=n==null?o:n
n=C.mr(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.dL(m))m="%"+B.i.U(m)
else{m=B.i.p(m)
m="%"+A.at(m,".",",")}l=q.r
if(l===B.i.dL(l))l="%"+B.i.U(l)
else{l=B.i.p(l)
l="%"+A.at(l,".",",")}i.push(t.$2(A.b([""+q.a,q.b,p+" "+o,n,m,l,C.mr(q.w,w)],j),u))}return E.bRc(null,i,D.bbI,F.DY,F.zL,D.a9s)}}
C.aSP.prototype={
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.x(a0),e=y.u,d=A.b([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.v)(w),++q){p=w[q]
o=r==null?s:r
n=new A.cc(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.ee1(p.c)
k=p.d
j=C.e1x().h(0,k)
k=j==null?k:j
j=C.mr(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.dL(i))i="%"+B.i.U(i)
else{i=B.i.p(i)
i="%"+A.at(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.dL(h))h="%"+B.i.U(h)
else{h=B.i.p(h)
h="%"+A.at(h,".",",")}d.push(A.bE(g,A.y(A.b([m,B.c7,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.aY(B.b_,g,g,A.c(C.mr(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.m,g,B.d,B.e,0,B.f),B.t,g,g,new A.bH(o,g,g,new A.eb(n,n,n,n),g,g,B.W),g,g,g,B.am,B.ho,g,g,1/0))}return A.y(d,B.v,D.a9s,B.d,B.e,0,B.f)}}
C.b0P.prototype={
n(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.dIt(A.x(d).ok,s),q=t.db,p=A.K(q).i("ca<1>"),o=A.a1(new A.ca(q,p),p.i("ae.E"))
B.c.bV(o,new C.dIs())
p=A.b([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.v)(o),++w){v=o[w]
if(v===B.i.dL(v))u="%"+B.i.U(v)
else{u=B.i.p(v)
u="%"+A.at(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.mr(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.bL)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.c68,!0))
return A.y(p,B.v,D.cj4,B.d,B.e,0,B.f)}}
var z=a.updateTypes(["jQ(u<j>,az?{header:D})"])
C.bmg.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.b([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a7(new A.d7(A.b([f.x,f.w],y.l),a1),new C.bmf(),a1.i("a7<ae.E>")).D(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.Sh(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.G
if(w==null)w=e.k3}else w=a0
w=A.f6(w,1)
v=A.bh(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.b5p(B.b2,C.efc(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.jr(B.bS),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.aaL("Fatura no",r,q,s)
p=C.aaL("Tarih",C.ayt(g.y),q,s)
o=g.w
n=y.u
u=A.b([t,B.Y,r,p,C.aaL("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.aaL("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.aaL("ETTN",t,q,s))
t=g.d
u.push(C.aaL("Durum",A.a(t.c,i),q,s))
m=A.bE(i,A.y(u,B.m,i,B.d,B.e,0,B.f),B.t,i,i,new A.bH(i,i,w,v,i,i,B.W),i,i,D.cdc,i,B.a9,i,i,i)
v=A.l(a2).e
v===$&&A.d()
v=A.k(v,"einvoice.alici",i)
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
u.push(w.gb1t())
w=h?24:14
r=A.bh(14)
if(a1){a0=e.G
if(a0==null)a0=e.k3}a0=A.f6(a0,1)
a1=A.b([],n)
if(g.dx){p=e.cy
if(p==null){p=e.CW
if(p==null)p=e.y}o=A.bh(8)
l=s.as
if(l==null)l=i
else{k=e.db
if(k==null){k=e.cx
if(k==null)k=e.z}k=l.a0(k)
l=k}a1.push(A.bE(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.t,i,i,new A.bH(p,i,i,o,i,i,B.W),i,i,D.ciB,B.w_,B.qM,i,i,i))}if(t===B.xn){t=s.x
a1.push(new A.H(B.aD,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a0(e.fy),i,i,i),i))}if(h)a1.push(A.af(A.b([A.as(x,1),G.J3,new A.aF(280,i,m,i)],n),B.m,i,B.d,B.e,0,i))
else B.c.v(a1,A.b([x,B.w,m],n))
a1.push(B.F)
a1.push(new C.Sh(v,u,i))
a1.push(B.F)
if(h)a1.push(new C.aSQ(g,i))
else a1.push(new C.aSP(g,i))
a1.push(B.F)
v=h?B.b_:B.ai
a1.push(new A.aY(v,i,i,new A.bQ(D.Mf,new C.b0P(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.l(a2).e
t===$&&A.d()
t=A.k(t,"einvoice.odeme",i)
s=A.b([],d)
if(!u)s.push("Vade: "+C.ayt(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.f(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.c.v(a1,A.b([B.F,new C.Sh(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.l(a2).e
u===$&&A.d()
u=A.k(u,"einvoice.not",i)
v.toString
B.c.v(a1,A.b([B.w,new C.Sh(u,A.b([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.c.v(a1,A.b([B.w,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.c.v(a1,A.b([B.o,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bE(i,A.y(a1,B.z,i,B.d,B.e,0,B.f),B.t,i,i,new A.bH(e.k2,i,a0,r,i,i,B.W),i,i,D.cry,i,new A.aA(w,w,w,w),i,i,i)},
$S:636}
C.bmf.prototype={
$1(d){return d.length!==0},
$S:5}
C.cQx.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.bH(x==null?q.k2:x,r,r,r,r,r,B.W)}else{x=q.to
if(x==null){x=q.G
q=x==null?q.k3:x}else q=x
q=new A.bH(r,r,new A.fU(new A.bx(q,1,B.T,-1),B.a7,B.a7,B.a7),r,r,r,B.W)}x=A.b([],y.u)
for(w=A.dD(d,0,y.w),v=J.N(w.a),w=w.b,u=new A.dq(v,w);u.k();){t=u.c
t=t>=0?new A.B(w+t,v.gu()):A.aJ(A.c9())
s=t.a>=2?B.kZ:B.iB
x.push(new A.H(D.azl,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.jQ(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.dIt.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.as(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.mr(e,this.b)
if(g){w=w.w
w=w==null?x:w.jr(B.bS)}else w=w.Q
return new A.H(B.jc,A.af(A.b([v,B.ac,new A.eI(1,B.b4,A.c(u,x,x,x,x,x,w,B.hJ,x,x),x)],y.u),B.v,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1887}
C.dIs.prototype={
$2(d,e){return B.i.aM(e,d)},
$S:536}
C.e1u.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.rr(d.b),t=C.ee1(d.c),s=d.d,r=C.e1x().h(0,s)
s=C.rr(r==null?s:r)
r=this.a.Q
x=C.mr(d.e,r)
w=d.f
w=w===0?"\u2014":C.ee3(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.ee3(d.r)+v+C.mr(d.w,r)+"</td></tr>"},
$S:1889}
C.e1v.prototype={
$2(d,e){return B.i.aM(e,d)},
$S:536}
C.e1w.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.ee3(d)+'</td><td class="r">'+C.mr(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:236};(function inheritance(){var x=a.inheritMany
x(A.O,[C.Ol,C.Sh,C.aSQ,C.aSP,C.b0P])
x(A.e5,[C.bmg,C.dIs,C.e1v])
x(A.cX,[C.bmf,C.cQx,C.dIt,C.e1u,C.e1w])})()
A.cM(b.typeUniverse,JSON.parse('{"Ol":{"O":[],"r":[]},"Sh":{"O":[],"r":[]},"aSQ":{"O":[],"r":[]},"aSP":{"O":[],"r":[]},"b0P":{"O":[],"r":[]}}'))
var y={x:A.S("z<j>"),m:A.S("z<jQ>"),u:A.S("z<r>"),l:A.S("z<j?>"),w:A.S("j"),q:A.S("e<j>"),s:A.S("d7<j>")};(function constants(){D.Mf=new A.b_(0,360,0,1/0)
D.Mg=new A.b_(0,900,0,1/0)
D.azl=new A.aA(6,8,6,8)
D.aA1=new E.a9y(36)
D.aA3=new E.zD(1.2)
D.aA5=new E.zD(1.4)
D.Pv=new E.zD(0.8)
D.aA4=new E.zD(1.5)
D.bbI=new A.dL([0,D.aA1,1,F.DZ,2,D.aA3,3,D.aA5,4,D.Pv,5,D.Pv,6,D.aA4],A.S("dL<G,tZ>"))
D.a9s=new A.e("invoice-lines",y.q)
D.c68=new A.e("invoice-payable",y.q)
D.cdc=new A.e("invoice-meta",y.q)
D.ciB=new A.e("invoice-preview-banner",y.q)
D.cj4=new A.e("invoice-totals",y.q)
D.cry=new A.e("invoice-template",y.q)})()};
(a=>{a["6HIagUtyFiyNM87YmcvcLCFJjDY="]=a.current})($__dart_deferred_initializers__);