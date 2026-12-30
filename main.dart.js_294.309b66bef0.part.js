((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
ayC(d){return B.b.R(B.h.p(A.ah(d)),2,"0")+"."+B.b.R(B.h.p(A.ab(d)),2,"0")+"."+A.ad(d)},
eeH(d){var x,w,v=d===B.i.dL(d)?B.h.p(B.i.U(d)):B.i.ah(d,4)
if(B.b.l(v,".")){x=A.a1("0+$",!0,!1)
x=A.at(v,x,"")
w=A.a1("\\.$",!0,!1)
x=A.at(x,w,"")
x=A.at(x,".",",")}else x=v
return x},
eeJ(d){var x
if(d===B.i.dL(d))x="%"+B.i.U(d)
else{x=B.i.p(d)
x="%"+A.at(x,".",",")}return x},
aaS(d,e,f,g){var x=null
return new A.H(B.fI,A.af(A.b([new A.aF(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.as(A.hw(e,x,e,g.Q,x),1)],y.u),B.l,x,B.d,B.e,0,x),x)},
rs(d){var x=A.at(d,"&","&amp;")
x=A.at(x,"<","&lt;")
x=A.at(x,">","&gt;")
return A.at(x,'"',"&quot;")},
ex2(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.aa(a2,new C.e28(a4),A.a4(a2).i("aa<1,i>")).fn(0)
a2=a4.db
x=A.K(a2).i("ca<1>")
w=A.a2(new A.ca(a2,x),x.i("ae.E"))
B.c.bW(w,new C.e29())
v=new A.aa(w,new C.e2a(a4),A.a4(w).i("aa<1,i>")).fn(0)
a2=a4.e
x=a2==null
u=C.rs(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.rs(C.efS(a4.r))
s=a4.a
r=C.rs(s.d)
q=C.rs(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.rs(p)
a2=C.rs(x?"\u2014":a2)
n=C.ayC(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.rs(x)
m=C.rs(A.a(a4.d.c,null))
l=a4.b
k=C.rs(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.rs(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.rs(l)
h=a4.Q
g=C.ms(a4.ax,h)
f=C.ms(a4.ay,h)
e=C.ms(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.ms(d,h)+"</td></tr>":""
h=C.ms(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.ayC(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.rs(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.rs(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
Op:function Op(d,e){this.c=d
this.a=e},
bmG:function bmG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmF:function bmF(){},
Sl:function Sl(d,e,f){this.c=d
this.d=e
this.a=f},
aT2:function aT2(d,e){this.c=d
this.a=e},
cR1:function cR1(d){this.a=d},
aT1:function aT1(d,e){this.c=d
this.a=e},
b15:function b15(d,e){this.c=d
this.a=e},
dJ2:function dJ2(d,e){this.a=d
this.b=e},
dJ1:function dJ1(){},
e28:function e28(d){this.a=d},
e29:function e29(){},
e2a:function e2a(d){this.a=d},
ms(d,e){var x,w,v,u,t,s=B.i.a9(Math.abs(d)*100),r=B.h.p(B.h.aE(s,100)),q=new A.e0("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.h.a6(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.b.R(B.h.p(B.h.a6(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.p(0)+","+u+t},
efS(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x=A.a("e-Ar\u015fiv Fatura",null)
break
default:x=A.a("Belirlenecek",null)
break}return x},
e2b(){var x=null,w=y.w
return A.j(["C62",A.a("Adet",x),"HUR",A.a("Saat",x),"DAY",A.a("G\xfcn",x),"MON",A.a("Ay",x),"KGM",A.a("Kilogram",x),"MTR",A.a("Metre",x),"MTK",A.a("Metrekare",x),"LTR",A.a("Litre",x)],w,w)}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[105]
F=c[182]
C=a.updateHolder(c[81],C)
D=c[229]
G=c[150]
C.Op.prototype={
n(d){var x,w,v=A.x(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a_(w==null?u.k3:w)}return A.fk(new C.bmG(this,u,t,x))}}
C.Sl.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.x(d),m=A.b([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.v)(x),++v){u=x[v]
if(B.b.t(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a_(s==null?t.k3:s)}w=A.b([A.c(this.c,o,o,o,o,o,w,o,o,o),B.K],y.u)
for(m=A.du(m,0,y.w),t=J.N(m.a),m=m.b,s=new A.di(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.B(m+q,t.gu()):A.aH(A.c5())
if(q.a===0)p=x==null?o:x.js(B.bs)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.y(w,B.l,o,B.d,B.e,0,B.f)}}
C.aT2.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.x(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.iG(v==null?w.k3:v,B.bs)}u=j.Q
t=new C.cR1(k)
j=y.x
i=A.b([t.$3$header(A.b(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.v)(v),++r){q=v[r]
p=C.eeH(q.c)
o=q.d
n=C.e2b().h(0,o)
o=n==null?o:n
n=C.ms(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.dL(m))m="%"+B.i.U(m)
else{m=B.i.p(m)
m="%"+A.at(m,".",",")}l=q.r
if(l===B.i.dL(l))l="%"+B.i.U(l)
else{l=B.i.p(l)
l="%"+A.at(l,".",",")}i.push(t.$2(A.b([""+q.a,q.b,p+" "+o,n,m,l,C.ms(q.w,w)],j),u))}return E.aKl(null,i,D.bc4,F.wm,F.tX,D.a9y)}}
C.aT1.prototype={
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.x(a0),e=y.u,d=A.b([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.v)(w),++q){p=w[q]
o=r==null?s:r
n=new A.cc(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.eeH(p.c)
k=p.d
j=C.e2b().h(0,k)
k=j==null?k:j
j=C.ms(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.dL(i))i="%"+B.i.U(i)
else{i=B.i.p(i)
i="%"+A.at(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.dL(h))h="%"+B.i.U(h)
else{h=B.i.p(h)
h="%"+A.at(h,".",",")}d.push(A.bB(g,A.y(A.b([m,B.c8,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.aY(B.b1,g,g,A.c(C.ms(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.l,g,B.d,B.e,0,B.f),B.r,g,g,new A.bE(o,g,g,new A.e9(n,n,n,n),g,g,B.V),g,g,g,B.al,B.fK,g,g,1/0))}return A.y(d,B.w,D.a9y,B.d,B.e,0,B.f)}}
C.b15.prototype={
n(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.dJ2(A.x(d).ok,s),q=t.db,p=A.K(q).i("ca<1>"),o=A.a2(new A.ca(q,p),p.i("ae.E"))
B.c.bW(o,new C.dJ1())
p=A.b([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.v)(o),++w){v=o[w]
if(v===B.i.dL(v))u="%"+B.i.U(v)
else{u=B.i.p(v)
u="%"+A.at(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.ms(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.bN)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.c6x,!0))
return A.y(p,B.w,D.cjx,B.d,B.e,0,B.f)}}
var z=a.updateTypes(["j6(u<i>,aA?{header:D})"])
C.bmG.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.b([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a7(new A.d7(A.b([f.x,f.w],y.l),a1),new C.bmF(),a1.i("a7<ae.E>")).D(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.Sl(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.F
if(w==null)w=e.k3}else w=a0
w=A.eZ(w,1)
v=A.bh(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.b5H(B.b5,C.efS(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.js(B.bT),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.aaS("Fatura no",r,q,s)
p=C.aaS("Tarih",C.ayC(g.y),q,s)
o=g.w
n=y.u
u=A.b([t,B.Z,r,p,C.aaS("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.aaS("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.aaS("ETTN",t,q,s))
t=g.d
u.push(C.aaS("Durum",A.a(t.c,i),q,s))
m=A.bB(i,A.y(u,B.l,i,B.d,B.e,0,B.f),B.r,i,i,new A.bE(i,i,w,v,i,i,B.V),i,i,D.cdD,i,B.aa,i,i,i)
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
u.push(w.gb1x())
w=h?24:14
r=A.bh(14)
if(a1){a0=e.F
if(a0==null)a0=e.k3}a0=A.eZ(a0,1)
a1=A.b([],n)
if(g.dx){p=e.cy
if(p==null){p=e.CW
if(p==null)p=e.y}o=A.bh(8)
l=s.as
if(l==null)l=i
else{k=e.db
if(k==null){k=e.cx
if(k==null)k=e.z}k=l.a_(k)
l=k}a1.push(A.bB(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.r,i,i,new A.bE(p,i,i,o,i,i,B.V),i,i,D.cj3,B.w3,B.nS,i,i,i))}if(t===B.xs){t=s.x
a1.push(new A.H(B.aE,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a_(e.fy),i,i,i),i))}if(h)a1.push(A.af(A.b([A.as(x,1),G.tS,new A.aF(280,i,m,i)],n),B.l,i,B.d,B.e,0,i))
else B.c.v(a1,A.b([x,B.v,m],n))
a1.push(B.F)
a1.push(new C.Sl(v,u,i))
a1.push(B.F)
if(h)a1.push(new C.aT2(g,i))
else a1.push(new C.aT1(g,i))
a1.push(B.F)
v=h?B.b1:B.ai
a1.push(new A.aY(v,i,i,new A.bQ(D.Ml,new C.b15(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.l(a2).e
t===$&&A.d()
t=A.k(t,"einvoice.odeme",i)
s=A.b([],d)
if(!u)s.push("Vade: "+C.ayC(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.f(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.c.v(a1,A.b([B.F,new C.Sl(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.l(a2).e
u===$&&A.d()
u=A.k(u,"einvoice.not",i)
v.toString
B.c.v(a1,A.b([B.v,new C.Sl(u,A.b([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.c.v(a1,A.b([B.v,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.c.v(a1,A.b([B.o,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bB(i,A.y(a1,B.z,i,B.d,B.e,0,B.f),B.r,i,i,new A.bE(e.k2,i,a0,r,i,i,B.V),i,i,D.cs0,i,new A.az(w,w,w,w),i,i,i)},
$S:636}
C.bmF.prototype={
$1(d){return d.length!==0},
$S:5}
C.cR1.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.bE(x==null?q.k2:x,r,r,r,r,r,B.V)}else{x=q.to
if(x==null){x=q.F
q=x==null?q.k3:x}else q=x
q=new A.bE(r,r,new A.fO(new A.br(q,1,B.T,-1),B.X,B.X,B.X),r,r,r,B.V)}x=A.b([],y.u)
for(w=A.du(d,0,y.w),v=J.N(w.a),w=w.b,u=new A.di(v,w);u.k();){t=u.c
t=t>=0?new A.B(w+t,v.gu()):A.aH(A.c5())
s=t.a>=2?B.l0:B.iD
x.push(new A.H(D.azC,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.j6(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.dJ2.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.as(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.ms(e,this.b)
if(g){w=w.w
w=w==null?x:w.js(B.bT)}else w=w.Q
return new A.H(B.jd,A.af(A.b([v,B.ac,new A.eG(1,B.b2,A.c(u,x,x,x,x,x,w,B.hM,x,x),x)],y.u),B.w,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1895}
C.dJ1.prototype={
$2(d,e){return B.i.aM(e,d)},
$S:535}
C.e28.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.rs(d.b),t=C.eeH(d.c),s=d.d,r=C.e2b().h(0,s)
s=C.rs(r==null?s:r)
r=this.a.Q
x=C.ms(d.e,r)
w=d.f
w=w===0?"\u2014":C.eeJ(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.eeJ(d.r)+v+C.ms(d.w,r)+"</td></tr>"},
$S:1897}
C.e29.prototype={
$2(d,e){return B.i.aM(e,d)},
$S:535}
C.e2a.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.eeJ(d)+'</td><td class="r">'+C.ms(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:236};(function inheritance(){var x=a.inheritMany
x(A.O,[C.Op,C.Sl,C.aT2,C.aT1,C.b15])
x(A.e5,[C.bmG,C.dJ1,C.e29])
x(A.cX,[C.bmF,C.cR1,C.dJ2,C.e28,C.e2a])})()
A.cM(b.typeUniverse,JSON.parse('{"Op":{"O":[],"r":[]},"Sl":{"O":[],"r":[]},"aT2":{"O":[],"r":[]},"aT1":{"O":[],"r":[]},"b15":{"O":[],"r":[]}}'))
var y={x:A.S("z<i>"),m:A.S("z<j6>"),u:A.S("z<r>"),l:A.S("z<i?>"),w:A.S("i"),q:A.S("e<i>"),s:A.S("d7<i>")};(function constants(){D.Ml=new A.b_(0,360,0,1/0)
D.Mm=new A.b_(0,900,0,1/0)
D.azC=new A.az(6,8,6,8)
D.aAj=new E.XI(36)
D.aAl=new E.zE(1.2)
D.aAn=new E.zE(1.4)
D.PE=new E.zE(0.8)
D.aAm=new E.zE(1.5)
D.bc4=new A.dM([0,D.aAj,1,F.E3,2,D.aAl,3,D.aAn,4,D.PE,5,D.PE,6,D.aAm],A.S("dM<F,u0>"))
D.a9y=new A.e("invoice-lines",y.q)
D.c6x=new A.e("invoice-payable",y.q)
D.cdD=new A.e("invoice-meta",y.q)
D.cj3=new A.e("invoice-preview-banner",y.q)
D.cjx=new A.e("invoice-totals",y.q)
D.cs0=new A.e("invoice-template",y.q)})()};
(a=>{a["NDf0tCLexRvmLsry66U+2EX85zM="]=a.current})($__dart_deferred_initializers__);