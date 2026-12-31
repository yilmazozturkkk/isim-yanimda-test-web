((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
az7(d){return B.c.P(B.h.p(A.ah(d)),2,"0")+"."+B.c.P(B.h.p(A.ac(d)),2,"0")+"."+A.ae(d)},
egE(d){var x,w,v=d===B.i.dL(d)?B.h.p(B.i.T(d)):B.i.ai(d,4)
if(B.c.l(v,".")){x=A.a_("0+$",!0,!1)
x=A.at(v,x,"")
w=A.a_("\\.$",!0,!1)
x=A.at(x,w,"")
x=A.at(x,".",",")}else x=v
return x},
egG(d){var x
if(d===B.i.dL(d))x="%"+B.i.T(d)
else{x=B.i.p(d)
x="%"+A.at(x,".",",")}return x},
abd(d,e,f,g){var x=null
return new A.H(B.fT,A.af(A.b([new A.aF(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.as(A.hC(e,x,e,g.Q,x),1)],y.u),B.l,x,B.d,B.e,0,x),x)},
rw(d){var x=A.at(d,"&","&amp;")
x=A.at(x,"<","&lt;")
x=A.at(x,">","&gt;")
return A.at(x,'"',"&quot;")},
ez4(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.a9(a2,new C.e43(a4),A.a3(a2).i("a9<1,j>")).fo(0)
a2=a4.db
x=A.K(a2).i("c3<1>")
w=A.a0(new A.c3(a2,x),x.i("ad.E"))
B.b.bU(w,new C.e44())
v=new A.a9(w,new C.e45(a4),A.a3(w).i("a9<1,j>")).fo(0)
a2=a4.e
x=a2==null
u=C.rw(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.rw(C.ehP(a4.r))
s=a4.a
r=C.rw(s.d)
q=C.rw(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.rw(p)
a2=C.rw(x?"\u2014":a2)
n=C.az7(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.rw(x)
m=C.rw(A.a(a4.d.c,null))
l=a4.b
k=C.rw(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.rw(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.rw(l)
h=a4.Q
g=C.mw(a4.ax,h)
f=C.mw(a4.ay,h)
e=C.mw(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.mw(d,h)+"</td></tr>":""
h=C.mw(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.az7(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.rw(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.rw(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
OD:function OD(d,e){this.c=d
this.a=e},
bni:function bni(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bnh:function bnh(){},
SA:function SA(d,e,f){this.c=d
this.d=e
this.a=f},
aTx:function aTx(d,e){this.c=d
this.a=e},
cSh:function cSh(d){this.a=d},
aTw:function aTw(d,e){this.c=d
this.a=e},
b1C:function b1C(d,e){this.c=d
this.a=e},
dKH:function dKH(d,e){this.a=d
this.b=e},
dKG:function dKG(){},
e43:function e43(d){this.a=d},
e44:function e44(){},
e45:function e45(d){this.a=d},
mw(d,e){var x,w,v,u,t,s=B.i.a9(Math.abs(d)*100),r=B.h.p(B.h.aF(s,100)),q=new A.e1("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.h.a7(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.c.P(B.h.p(B.h.a7(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.p(0)+","+u+t},
ehP(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x=A.a("e-Ar\u015fiv Fatura",null)
break
default:x=A.a("Belirlenecek",null)
break}return x},
e46(){var x=null,w=y.w
return A.i(["C62",A.a("Adet",x),"HUR",A.a("Saat",x),"DAY",A.a("G\xfcn",x),"MON",A.a("Ay",x),"KGM",A.a("Kilogram",x),"MTR",A.a("Metre",x),"MTK",A.a("Metrekare",x),"LTR",A.a("Litre",x)],w,w)}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[105]
F=c[181]
C=a.updateHolder(c[81],C)
D=c[223]
G=c[149]
C.OD.prototype={
n(d){var x,w,v=A.x(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a_(w==null?u.k3:w)}return A.fm(new C.bni(this,u,t,x))}}
C.SA.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.x(d),m=A.b([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.v)(x),++v){u=x[v]
if(B.c.t(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a_(s==null?t.k3:s)}w=A.b([A.c(this.c,o,o,o,o,o,w,o,o,o),B.J],y.u)
for(m=A.dr(m,0,y.w),t=J.M(m.a),m=m.b,s=new A.dh(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.B(m+q,t.gu()):A.aJ(A.c5())
if(q.a===0)p=x==null?o:x.ju(B.bu)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.y(w,B.l,o,B.d,B.e,0,B.f)}}
C.aTx.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.x(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.iG(v==null?w.k3:v,B.bu)}u=j.Q
t=new C.cSh(k)
j=y.x
i=A.b([t.$3$header(A.b(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.v)(v),++r){q=v[r]
p=C.egE(q.c)
o=q.d
n=C.e46().h(0,o)
o=n==null?o:n
n=C.mw(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.dL(m))m="%"+B.i.T(m)
else{m=B.i.p(m)
m="%"+A.at(m,".",",")}l=q.r
if(l===B.i.dL(l))l="%"+B.i.T(l)
else{l=B.i.p(l)
l="%"+A.at(l,".",",")}i.push(t.$2(A.b([""+q.a,q.b,p+" "+o,n,m,l,C.mw(q.w,w)],j),u))}return E.aKP(null,i,D.bcT,F.wI,F.uj,D.aad)}}
C.aTw.prototype={
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.x(a0),e=y.u,d=A.b([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.v)(w),++q){p=w[q]
o=r==null?s:r
n=new A.cc(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.egE(p.c)
k=p.d
j=C.e46().h(0,k)
k=j==null?k:j
j=C.mw(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.dL(i))i="%"+B.i.T(i)
else{i=B.i.p(i)
i="%"+A.at(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.dL(h))h="%"+B.i.T(h)
else{h=B.i.p(h)
h="%"+A.at(h,".",",")}d.push(A.bC(g,A.y(A.b([m,B.c7,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.aZ(B.b3,g,g,A.c(C.mw(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.l,g,B.d,B.e,0,B.f),B.r,g,g,new A.bE(o,g,g,new A.e9(n,n,n,n),g,g,B.V),g,g,g,B.al,B.fU,g,g,1/0))}return A.y(d,B.w,D.aad,B.d,B.e,0,B.f)}}
C.b1C.prototype={
n(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.dKH(A.x(d).ok,s),q=t.db,p=A.K(q).i("c3<1>"),o=A.a0(new A.c3(q,p),p.i("ad.E"))
B.b.bU(o,new C.dKG())
p=A.b([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.v)(o),++w){v=o[w]
if(v===B.i.dL(v))u="%"+B.i.T(v)
else{u=B.i.p(v)
u="%"+A.at(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.mw(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.bP)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.c7C,!0))
return A.y(p,B.w,D.ckJ,B.d,B.e,0,B.f)}}
var z=a.updateTypes(["jb(u<j>,aA?{header:D})"])
C.bni.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.b([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a6(new A.d6(A.b([f.x,f.w],y.l),a1),new C.bnh(),a1.i("a6<ad.E>")).D(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.SA(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.G
if(w==null)w=e.k3}else w=a0
w=A.f_(w,1)
v=A.bh(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.b6g(B.b5,C.ehP(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.ju(B.bV),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.abd("Fatura no",r,q,s)
p=C.abd("Tarih",C.az7(g.y),q,s)
o=g.w
n=y.u
u=A.b([t,B.Y,r,p,C.abd("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.abd("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.abd("ETTN",t,q,s))
t=g.d
u.push(C.abd("Durum",A.a(t.c,i),q,s))
m=A.bC(i,A.y(u,B.l,i,B.d,B.e,0,B.f),B.r,i,i,new A.bE(i,i,w,v,i,i,B.V),i,i,D.ceK,i,B.ab,i,i,i)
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
u.push(w.gb1Z())
w=h?24:14
r=A.bh(14)
if(a1){a0=e.G
if(a0==null)a0=e.k3}a0=A.f_(a0,1)
a1=A.b([],n)
if(g.dx){p=e.cy
if(p==null){p=e.CW
if(p==null)p=e.y}o=A.bh(8)
l=s.as
if(l==null)l=i
else{k=e.db
if(k==null){k=e.cx
if(k==null)k=e.z}k=l.a_(k)
l=k}a1.push(A.bC(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.r,i,i,new A.bE(p,i,i,o,i,i,B.V),i,i,D.cke,B.wp,B.oa,i,i,i))}if(t===B.xM){t=s.x
a1.push(new A.H(B.aC,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a_(e.fy),i,i,i),i))}if(h)a1.push(A.af(A.b([A.as(x,1),G.ue,new A.aF(280,i,m,i)],n),B.l,i,B.d,B.e,0,i))
else B.b.v(a1,A.b([x,B.v,m],n))
a1.push(B.G)
a1.push(new C.SA(v,u,i))
a1.push(B.G)
if(h)a1.push(new C.aTx(g,i))
else a1.push(new C.aTw(g,i))
a1.push(B.G)
v=h?B.b3:B.aj
a1.push(new A.aZ(v,i,i,new A.bO(D.C0,new C.b1C(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.l(a2).e
t===$&&A.d()
t=A.k(t,"einvoice.odeme",i)
s=A.b([],d)
if(!u)s.push("Vade: "+C.az7(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.f(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.b.v(a1,A.b([B.G,new C.SA(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.l(a2).e
u===$&&A.d()
u=A.k(u,"einvoice.not",i)
v.toString
B.b.v(a1,A.b([B.v,new C.SA(u,A.b([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.b.v(a1,A.b([B.v,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.b.v(a1,A.b([B.o,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bC(i,A.y(a1,B.z,i,B.d,B.e,0,B.f),B.r,i,i,new A.bE(e.k2,i,a0,r,i,i,B.V),i,i,D.ctg,i,new A.av(w,w,w,w),i,i,i)},
$S:628}
C.bnh.prototype={
$1(d){return d.length!==0},
$S:5}
C.cSh.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.bE(x==null?q.k2:x,r,r,r,r,r,B.V)}else{x=q.to
if(x==null){x=q.G
q=x==null?q.k3:x}else q=x
q=new A.bE(r,r,new A.fG(new A.br(q,1,B.R,-1),B.W,B.W,B.W),r,r,r,B.V)}x=A.b([],y.u)
for(w=A.dr(d,0,y.w),v=J.M(w.a),w=w.b,u=new A.dh(v,w);u.k();){t=u.c
t=t>=0?new A.B(w+t,v.gu()):A.aJ(A.c5())
s=t.a>=2?B.le:B.iQ
x.push(new A.H(D.aAm,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.jb(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.dKH.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.as(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.mw(e,this.b)
if(g){w=w.w
w=w==null?x:w.ju(B.bV)}else w=w.Q
return new A.H(B.jp,A.af(A.b([v,B.ac,new A.eI(1,B.b6,A.c(u,x,x,x,x,x,w,B.hV,x,x),x)],y.u),B.w,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1903}
C.dKG.prototype={
$2(d,e){return B.i.aL(e,d)},
$S:560}
C.e43.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.rw(d.b),t=C.egE(d.c),s=d.d,r=C.e46().h(0,s)
s=C.rw(r==null?s:r)
r=this.a.Q
x=C.mw(d.e,r)
w=d.f
w=w===0?"\u2014":C.egG(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.egG(d.r)+v+C.mw(d.w,r)+"</td></tr>"},
$S:1905}
C.e44.prototype={
$2(d,e){return B.i.aL(e,d)},
$S:560}
C.e45.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.egG(d)+'</td><td class="r">'+C.mw(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:192};(function inheritance(){var x=a.inheritMany
x(A.O,[C.OD,C.SA,C.aTx,C.aTw,C.b1C])
x(A.e5,[C.bni,C.dKG,C.e44])
x(A.cY,[C.bnh,C.cSh,C.dKH,C.e43,C.e45])})()
A.cR(b.typeUniverse,JSON.parse('{"OD":{"O":[],"r":[]},"SA":{"O":[],"r":[]},"aTx":{"O":[],"r":[]},"aTw":{"O":[],"r":[]},"b1C":{"O":[],"r":[]}}'))
var y={x:A.S("z<j>"),m:A.S("z<jb>"),u:A.S("z<r>"),l:A.S("z<j?>"),w:A.S("j"),q:A.S("e<j>"),s:A.S("d6<j>")};(function constants(){D.C0=new A.b1(0,360,0,1/0)
D.N_=new A.b1(0,900,0,1/0)
D.aAm=new A.av(6,8,6,8)
D.aB3=new E.XY(36)
D.aB5=new E.zN(1.2)
D.aB7=new E.zN(1.4)
D.Qf=new E.zN(0.8)
D.aB6=new E.zN(1.5)
D.bcT=new A.dM([0,D.aB3,1,F.Ey,2,D.aB5,3,D.aB7,4,D.Qf,5,D.Qf,6,D.aB6],A.S("dM<E,u5>"))
D.aad=new A.e("invoice-lines",y.q)
D.c7C=new A.e("invoice-payable",y.q)
D.ceK=new A.e("invoice-meta",y.q)
D.cke=new A.e("invoice-preview-banner",y.q)
D.ckJ=new A.e("invoice-totals",y.q)
D.ctg=new A.e("invoice-template",y.q)})()};
(a=>{a["BRjFpRHxV6aM6d1gpSCY0Ojc2VM="]=a.current})($__dart_deferred_initializers__);