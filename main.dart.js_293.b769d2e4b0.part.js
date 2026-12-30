((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
ayf(d){return B.b.S(B.h.p(A.ag(d)),2,"0")+"."+B.b.S(B.h.p(A.aa(d)),2,"0")+"."+A.ad(d)},
ecH(d){var x,w,v=d===B.i.eb(d)?B.h.p(B.i.V(d)):B.i.ai(d,4)
if(B.b.l(v,".")){x=A.a2("0+$",!0,!1)
x=A.ap(v,x,"")
w=A.a2("\\.$",!0,!1)
x=A.ap(x,w,"")
x=A.ap(x,".",",")}else x=v
return x},
ecJ(d){var x
if(d===B.i.eb(d))x="%"+B.i.V(d)
else{x=B.i.p(d)
x="%"+A.ap(x,".",",")}return x},
aaC(d,e,f,g){var x=null
return new A.G(B.fE,A.af(A.b([new A.aE(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.at(A.hB(e,x,e,g.Q,x),1)],y.u),B.m,x,B.d,B.e,0,x),x)},
rp(d){var x=A.ap(d,"&","&amp;")
x=A.ap(x,"<","&lt;")
x=A.ap(x,">","&gt;")
return A.ap(x,'"',"&quot;")},
euY(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.a9(a2,new C.e0c(a4),A.a3(a2).i("a9<1,i>")).fm(0)
a2=a4.db
x=A.J(a2).i("ca<1>")
w=A.a1(new A.ca(a2,x),x.i("ae.E"))
B.c.bV(w,new C.e0d())
v=new A.a9(w,new C.e0e(a4),A.a3(w).i("a9<1,i>")).fm(0)
a2=a4.e
x=a2==null
u=C.rp(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.rp(C.edS(a4.r))
s=a4.a
r=C.rp(s.d)
q=C.rp(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.rp(p)
a2=C.rp(x?"\u2014":a2)
n=C.ayf(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.rp(x)
m=C.rp(A.a(a4.d.c,null))
l=a4.b
k=C.rp(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.rp(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.rp(l)
h=a4.Q
g=C.mo(a4.ax,h)
f=C.mo(a4.ay,h)
e=C.mo(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.mo(d,h)+"</td></tr>":""
h=C.mo(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.ayf(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.rp(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.rp(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
Og:function Og(d,e){this.c=d
this.a=e},
bm3:function bm3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bm2:function bm2(){},
Sa:function Sa(d,e,f){this.c=d
this.d=e
this.a=f},
aSE:function aSE(d,e){this.c=d
this.a=e},
cPR:function cPR(d){this.a=d},
aSD:function aSD(d,e){this.c=d
this.a=e},
b0C:function b0C(d,e){this.c=d
this.a=e},
dHn:function dHn(d,e){this.a=d
this.b=e},
dHm:function dHm(){},
e0c:function e0c(d){this.a=d},
e0d:function e0d(){},
e0e:function e0e(d){this.a=d},
mo(d,e){var x,w,v,u,t,s=B.i.a9(Math.abs(d)*100),r=B.h.p(B.h.aJ(s,100)),q=new A.e0("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.h.a6(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.b.S(B.h.p(B.h.a6(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.p(0)+","+u+t},
edS(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x=A.a("e-Ar\u015fiv Fatura",null)
break
default:x=A.a("Belirlenecek",null)
break}return x},
e0f(){var x=null,w=y.w
return A.j(["C62",A.a("Adet",x),"HUR",A.a("Saat",x),"DAY",A.a("G\xfcn",x),"MON",A.a("Ay",x),"KGM",A.a("Kilogram",x),"MTR",A.a("Metre",x),"MTK",A.a("Metrekare",x),"LTR",A.a("Litre",x)],w,w)}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[104]
F=c[181]
C=a.updateHolder(c[81],C)
D=c[228]
G=c[150]
C.Og.prototype={
n(d){var x,w,v=A.x(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a1(w==null?u.k3:w)}return A.fv(new C.bm3(this,u,t,x))}}
C.Sa.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.x(d),m=A.b([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.w)(x),++v){u=x[v]
if(B.b.t(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a1(s==null?t.k3:s)}w=A.b([A.c(this.c,o,o,o,o,o,w,o,o,o),B.J],y.u)
for(m=A.dC(m,0,y.w),t=J.N(m.a),m=m.b,s=new A.dq(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.B(m+q,t.gu()):A.aI(A.c9())
if(q.a===0)p=x==null?o:x.jr(B.bv)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.y(w,B.m,o,B.d,B.e,0,B.f)}}
C.aSE.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.x(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.j_(v==null?w.k3:v,B.bv)}u=j.Q
t=new C.cPR(k)
j=y.x
i=A.b([t.$3$header(A.b(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.w)(v),++r){q=v[r]
p=C.ecH(q.c)
o=q.d
n=C.e0f().h(0,o)
o=n==null?o:n
n=C.mo(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.eb(m))m="%"+B.i.V(m)
else{m=B.i.p(m)
m="%"+A.ap(m,".",",")}l=q.r
if(l===B.i.eb(l))l="%"+B.i.V(l)
else{l=B.i.p(l)
l="%"+A.ap(l,".",",")}i.push(t.$2(A.b([""+q.a,q.b,p+" "+o,n,m,l,C.mo(q.w,w)],j),u))}return E.bQX(null,i,D.bbx,F.DW,F.zJ,D.a9k)}}
C.aSD.prototype={
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.x(a0),e=y.u,d=A.b([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.w)(w),++q){p=w[q]
o=r==null?s:r
n=new A.cc(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.ecH(p.c)
k=p.d
j=C.e0f().h(0,k)
k=j==null?k:j
j=C.mo(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.eb(i))i="%"+B.i.V(i)
else{i=B.i.p(i)
i="%"+A.ap(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.eb(h))h="%"+B.i.V(h)
else{h=B.i.p(h)
h="%"+A.ap(h,".",",")}d.push(A.bD(g,A.y(A.b([m,B.c7,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.aZ(B.b_,g,g,A.c(C.mo(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.m,g,B.d,B.e,0,B.f),B.t,g,g,new A.bF(o,g,g,new A.eb(n,n,n,n),g,g,B.W),g,g,g,B.al,B.hk,g,g,1/0))}return A.y(d,B.v,D.a9k,B.d,B.e,0,B.f)}}
C.b0C.prototype={
n(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.dHn(A.x(d).ok,s),q=t.db,p=A.J(q).i("ca<1>"),o=A.a1(new A.ca(q,p),p.i("ae.E"))
B.c.bV(o,new C.dHm())
p=A.b([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.w)(o),++w){v=o[w]
if(v===B.i.eb(v))u="%"+B.i.V(v)
else{u=B.i.p(v)
u="%"+A.ap(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.mo(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.bK)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.c5J,!0))
return A.y(p,B.v,D.ciC,B.d,B.e,0,B.f)}}
var z=a.updateTypes(["jK(u<i>,az?{header:D})"])
C.bm3.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.b([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a7(new A.d7(A.b([f.x,f.w],y.l),a1),new C.bm2(),a1.i("a7<ae.E>")).D(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.Sa(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.G
if(w==null)w=e.k3}else w=a0
w=A.f6(w,1)
v=A.bh(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.b5c(B.b2,C.edS(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.jr(B.bR),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.aaC("Fatura no",r,q,s)
p=C.aaC("Tarih",C.ayf(g.y),q,s)
o=g.w
n=y.u
u=A.b([t,B.Y,r,p,C.aaC("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.aaC("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.aaC("ETTN",t,q,s))
t=g.d
u.push(C.aaC("Durum",A.a(t.c,i),q,s))
m=A.bD(i,A.y(u,B.m,i,B.d,B.e,0,B.f),B.t,i,i,new A.bF(i,i,w,v,i,i,B.W),i,i,D.ccM,i,B.aa,i,i,i)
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
u.push(w.gb0K())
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
if(k==null)k=e.z}k=l.a1(k)
l=k}a1.push(A.bD(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.t,i,i,new A.bF(p,i,i,o,i,i,B.W),i,i,D.ci8,B.vZ,B.qM,i,i,i))}if(t===B.xl){t=s.x
a1.push(new A.G(B.aD,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a1(e.fy),i,i,i),i))}if(h)a1.push(A.af(A.b([A.at(x,1),G.J2,new A.aE(280,i,m,i)],n),B.m,i,B.d,B.e,0,i))
else B.c.v(a1,A.b([x,B.w,m],n))
a1.push(B.G)
a1.push(new C.Sa(v,u,i))
a1.push(B.G)
if(h)a1.push(new C.aSE(g,i))
else a1.push(new C.aSD(g,i))
a1.push(B.G)
v=h?B.b_:B.ai
a1.push(new A.aZ(v,i,i,new A.bQ(D.Me,new C.b0C(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.l(a2).e
t===$&&A.d()
t=A.k(t,"einvoice.odeme",i)
s=A.b([],d)
if(!u)s.push("Vade: "+C.ayf(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.f(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.c.v(a1,A.b([B.G,new C.Sa(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.l(a2).e
u===$&&A.d()
u=A.k(u,"einvoice.not",i)
v.toString
B.c.v(a1,A.b([B.w,new C.Sa(u,A.b([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.c.v(a1,A.b([B.w,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.c.v(a1,A.b([B.o,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bD(i,A.y(a1,B.A,i,B.d,B.e,0,B.f),B.t,i,i,new A.bF(e.k2,i,a0,r,i,i,B.W),i,i,D.cr_,i,new A.aA(w,w,w,w),i,i,i)},
$S:436}
C.bm2.prototype={
$1(d){return d.length!==0},
$S:6}
C.cPR.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.bF(x==null?q.k2:x,r,r,r,r,r,B.W)}else{x=q.to
if(x==null){x=q.G
q=x==null?q.k3:x}else q=x
q=new A.bF(r,r,new A.fU(new A.bx(q,1,B.T,-1),B.a7,B.a7,B.a7),r,r,r,B.W)}x=A.b([],y.u)
for(w=A.dC(d,0,y.w),v=J.N(w.a),w=w.b,u=new A.dq(v,w);u.k();){t=u.c
t=t>=0?new A.B(w+t,v.gu()):A.aI(A.c9())
s=t.a>=2?B.kX:B.iz
x.push(new A.G(D.azc,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.jK(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.dHn.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.at(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.mo(e,this.b)
if(g){w=w.w
w=w==null?x:w.jr(B.bR)}else w=w.Q
return new A.G(B.jb,A.af(A.b([v,B.ac,new A.eJ(1,B.b6,A.c(u,x,x,x,x,x,w,B.iA,x,x),x)],y.u),B.v,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1881}
C.dHm.prototype={
$2(d,e){return B.i.aM(e,d)},
$S:388}
C.e0c.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.rp(d.b),t=C.ecH(d.c),s=d.d,r=C.e0f().h(0,s)
s=C.rp(r==null?s:r)
r=this.a.Q
x=C.mo(d.e,r)
w=d.f
w=w===0?"\u2014":C.ecJ(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.ecJ(d.r)+v+C.mo(d.w,r)+"</td></tr>"},
$S:1883}
C.e0d.prototype={
$2(d,e){return B.i.aM(e,d)},
$S:388}
C.e0e.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.ecJ(d)+'</td><td class="r">'+C.mo(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:224};(function inheritance(){var x=a.inheritMany
x(A.O,[C.Og,C.Sa,C.aSE,C.aSD,C.b0C])
x(A.e5,[C.bm3,C.dHm,C.e0d])
x(A.cT,[C.bm2,C.cPR,C.dHn,C.e0c,C.e0e])})()
A.cN(b.typeUniverse,JSON.parse('{"Og":{"O":[],"r":[]},"Sa":{"O":[],"r":[]},"aSE":{"O":[],"r":[]},"aSD":{"O":[],"r":[]},"b0C":{"O":[],"r":[]}}'))
var y={x:A.S("z<i>"),m:A.S("z<jK>"),u:A.S("z<r>"),l:A.S("z<i?>"),w:A.S("i"),q:A.S("e<i>"),s:A.S("d7<i>")};(function constants(){D.Me=new A.aY(0,360,0,1/0)
D.Mf=new A.aY(0,900,0,1/0)
D.azc=new A.aA(6,8,6,8)
D.azT=new E.a9p(36)
D.azV=new E.zy(1.2)
D.azX=new E.zy(1.4)
D.Pu=new E.zy(0.8)
D.azW=new E.zy(1.5)
D.bbx=new A.dL([0,D.azT,1,F.DX,2,D.azV,3,D.azX,4,D.Pu,5,D.Pu,6,D.azW],A.S("dL<F,tW>"))
D.a9k=new A.e("invoice-lines",y.q)
D.c5J=new A.e("invoice-payable",y.q)
D.ccM=new A.e("invoice-meta",y.q)
D.ci8=new A.e("invoice-preview-banner",y.q)
D.ciC=new A.e("invoice-totals",y.q)
D.cr_=new A.e("invoice-template",y.q)})()};
(a=>{a["51Wsx5Pt8zz3Yeco/7S+Qtmu8rs="]=a.current})($__dart_deferred_initializers__);