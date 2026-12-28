((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
avz(d){return B.b.S(B.h.p(A.al(d)),2,"0")+"."+B.b.S(B.h.p(A.ab(d)),2,"0")+"."+A.ad(d)},
e_k(d){var x,w,v=d===B.i.e5(d)?B.h.p(B.i.X(d)):B.i.af(d,4)
if(B.b.l(v,".")){x=A.a3("0+$",!0,!1)
x=A.ao(v,x,"")
w=A.a3("\\.$",!0,!1)
x=A.ao(x,w,"")
x=A.ao(x,".",",")}else x=v
return x},
e_m(d){var x
if(d===B.i.e5(d))x="%"+B.i.X(d)
else{x=B.i.p(d)
x="%"+A.ao(x,".",",")}return x},
a97(d,e,f,g){var x=null
return new A.G(B.ft,A.ag(A.b([new A.aD(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.as(A.hs(e,x,e,g.Q,x),1)],y.u),B.n,x,B.d,B.e,0,x),x)},
r5(d){var x=A.ao(d,"&","&amp;")
x=A.ao(x,"<","&lt;")
x=A.ao(x,">","&gt;")
return A.ao(x,'"',"&quot;")},
ehb(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.a9(a2,new C.dOn(a4),A.a1(a2).i("a9<1,k>")).fS(0)
a2=a4.db
x=A.J(a2).i("c7<1>")
w=A.a0(new A.c7(a2,x),x.i("aa.E"))
B.c.bX(w,new C.dOo())
v=new A.a9(w,new C.dOp(a4),A.a1(w).i("a9<1,k>")).fS(0)
a2=a4.e
x=a2==null
u=C.r5(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.r5(C.e0q(a4.r))
s=a4.a
r=C.r5(s.d)
q=C.r5(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.r5(p)
a2=C.r5(x?"\u2014":a2)
n=C.avz(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.r5(x)
m=C.r5(A.a(a4.d.c,null))
l=a4.b
k=C.r5(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.r5(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.r5(l)
h=a4.Q
g=C.m3(a4.ax,h)
f=C.m3(a4.ay,h)
e=C.m3(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.m3(d,h)+"</td></tr>":""
h=C.m3(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.avz(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.r5(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.r5(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
Nn:function Nn(d,e){this.c=d
this.a=e},
bib:function bib(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bia:function bia(){},
R6:function R6(d,e,f){this.c=d
this.d=e
this.a=f},
aPK:function aPK(d,e){this.c=d
this.a=e},
cHA:function cHA(d){this.a=d},
aPJ:function aPJ(d,e){this.c=d
this.a=e},
aYr:function aYr(d,e){this.c=d
this.a=e},
dvB:function dvB(d,e){this.a=d
this.b=e},
dvA:function dvA(){},
dOn:function dOn(d){this.a=d},
dOo:function dOo(){},
dOp:function dOp(d){this.a=d},
m3(d,e){var x,w,v,u,t,s=B.i.a8(Math.abs(d)*100),r=B.h.p(B.h.aH(s,100)),q=new A.dZ("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.h.a6(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.b.S(B.h.p(B.h.a6(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.p(0)+","+u+t},
e0q(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x=A.a("e-Ar\u015fiv Fatura",null)
break
default:x=A.a("Belirlenecek",null)
break}return x},
dOq(){var x=null,w=y.w
return A.l(["C62",A.a("Adet",x),"HUR",A.a("Saat",x),"DAY",A.a("G\xfcn",x),"MON",A.a("Ay",x),"KGM",A.a("Kilogram",x),"MTR",A.a("Metre",x),"MTK",A.a("Metrekare",x),"LTR",A.a("Litre",x)],w,w)}},D,G,H
J=c[1]
A=c[0]
B=c[2]
E=c[94]
F=c[168]
C=a.updateHolder(c[71],C)
D=c[214]
G=c[146]
H=c[133]
C.Nn.prototype={
n(d){var x,w,v=A.x(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a_(w==null?u.k3:w)}return A.fw(new C.bib(this,u,t,x))}}
C.R6.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.x(d),m=A.b([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.w)(x),++v){u=x[v]
if(B.b.t(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a_(s==null?t.k3:s)}w=A.b([A.c(this.c,o,o,o,o,o,w,o,o,o),B.J],y.u)
for(m=A.dJ(m,0,y.w),t=J.Q(m.a),m=m.b,s=new A.dA(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.B(m+q,t.gu()):A.aG(A.c4())
if(q.a===0)p=x==null?o:x.jQ(B.bt)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.y(w,B.n,o,B.d,B.e,0,B.f)}}
C.aPK.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.x(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.jl(v==null?w.k3:v,B.bt)}u=j.Q
t=new C.cHA(k)
j=y.x
i=A.b([t.$3$header(A.b(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.w)(v),++r){q=v[r]
p=C.e_k(q.c)
o=q.d
n=C.dOq().h(0,o)
o=n==null?o:n
n=C.m3(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.e5(m))m="%"+B.i.X(m)
else{m=B.i.p(m)
m="%"+A.ao(m,".",",")}l=q.r
if(l===B.i.e5(l))l="%"+B.i.X(l)
else{l=B.i.p(l)
l="%"+A.ao(l,".",",")}i.push(t.$2(A.b([""+q.a,q.b,p+" "+o,n,m,l,C.m3(q.w,w)],j),u))}return E.bM4(null,i,D.b8Z,F.Dg,F.z4,D.a8a)}}
C.aPJ.prototype={
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.x(a0),e=y.u,d=A.b([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.w)(w),++q){p=w[q]
o=r==null?s:r
n=new A.cd(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.e_k(p.c)
k=p.d
j=C.dOq().h(0,k)
k=j==null?k:j
j=C.m3(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.e5(i))i="%"+B.i.X(i)
else{i=B.i.p(i)
i="%"+A.ao(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.e5(h))h="%"+B.i.X(h)
else{h=B.i.p(h)
h="%"+A.ao(h,".",",")}d.push(A.bA(g,A.y(A.b([m,B.cd,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.b6(B.aY,g,g,A.c(C.m3(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.n,g,B.d,B.e,0,B.f),B.u,g,g,new A.by(o,g,g,new A.e6(n,n,n,n),g,g,B.V),g,g,g,B.ax,G.hQ,g,g,1/0))}return A.y(d,B.w,D.a8a,B.d,B.e,0,B.f)}}
C.aYr.prototype={
n(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.dvB(A.x(d).ok,s),q=t.db,p=A.J(q).i("c7<1>"),o=A.a0(new A.c7(q,p),p.i("aa.E"))
B.c.bX(o,new C.dvA())
p=A.b([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.w)(o),++w){v=o[w]
if(v===B.i.e5(v))u="%"+B.i.X(v)
else{u=B.i.p(v)
u="%"+A.ao(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.m3(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.bL)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.c03,!0))
return A.y(p,B.w,D.cc5,B.d,B.e,0,B.f)}}
var z=a.updateTypes(["jw(u<k>,aw?{header:C})"])
C.bib.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.b([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a6(new A.d2(A.b([f.x,f.w],y.l),a1),new C.bia(),a1.i("a6<aa.E>")).F(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.R6(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.D
if(w==null)w=e.k3}else w=a0
w=A.eX(w,1)
v=A.bf(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.e1V(B.b2,C.e0q(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.jQ(B.cp),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.a97("Fatura no",r,q,s)
p=C.a97("Tarih",C.avz(g.y),q,s)
o=g.w
n=y.u
u=A.b([t,B.a0,r,p,C.a97("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.a97("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.a97("ETTN",t,q,s))
t=g.d
u.push(C.a97("Durum",A.a(t.c,i),q,s))
m=A.bA(i,A.y(u,B.n,i,B.d,B.e,0,B.f),B.u,i,i,new A.by(i,i,w,v,i,i,B.V),i,i,D.c6u,i,B.ae,i,i,i)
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
u.push(w.gaYd())
w=h?24:14
r=A.bf(14)
if(a1){a0=e.D
if(a0==null)a0=e.k3}a0=A.eX(a0,1)
a1=A.b([],n)
if(g.dx){p=e.cy
if(p==null){p=e.CW
if(p==null)p=e.y}o=A.bf(8)
l=s.as
if(l==null)l=i
else{k=e.db
if(k==null){k=e.cx
if(k==null)k=e.z}k=l.a_(k)
l=k}a1.push(A.bA(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.u,i,i,new A.by(p,i,i,o,i,i,B.V),i,i,D.cbC,B.vA,B.vD,i,i,i))}if(t===B.wT){t=s.x
a1.push(new A.G(B.aF,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a_(e.fy),i,i,i),i))}if(h)a1.push(A.ag(A.b([A.as(x,1),H.Ib,new A.aD(280,i,m,i)],n),B.n,i,B.d,B.e,0,i))
else B.c.v(a1,A.b([x,B.v,m],n))
a1.push(B.F)
a1.push(new C.R6(v,u,i))
a1.push(B.F)
if(h)a1.push(new C.aPK(g,i))
else a1.push(new C.aPJ(g,i))
a1.push(B.F)
v=h?B.aY:B.an
a1.push(new A.b6(v,i,i,new A.bO(D.Ln,new C.aYr(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.j(a2).e
t===$&&A.d()
t=A.i(t,"einvoice.odeme",i)
s=A.b([],d)
if(!u)s.push("Vade: "+C.avz(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.f(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.c.v(a1,A.b([B.F,new C.R6(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.j(a2).e
u===$&&A.d()
u=A.i(u,"einvoice.not",i)
v.toString
B.c.v(a1,A.b([B.v,new C.R6(u,A.b([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.c.v(a1,A.b([B.v,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.c.v(a1,A.b([B.p,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bA(i,A.y(a1,B.B,i,B.d,B.e,0,B.f),B.u,i,i,new A.by(e.k2,i,a0,r,i,i,B.V),i,i,D.cjV,i,new A.az(w,w,w,w),i,i,i)},
$S:581}
C.bia.prototype={
$1(d){return d.length!==0},
$S:6}
C.cHA.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.by(x==null?q.k2:x,r,r,r,r,r,B.V)}else{x=q.to
if(x==null){x=q.D
q=x==null?q.k3:x}else q=x
q=new A.by(r,r,new A.fB(new A.bq(q,1,B.T,-1),B.a5,B.a5,B.a5),r,r,r,B.V)}x=A.b([],y.u)
for(w=A.dJ(d,0,y.w),v=J.Q(w.a),w=w.b,u=new A.dA(v,w);u.k();){t=u.c
t=t>=0?new A.B(w+t,v.gu()):A.aG(A.c4())
s=t.a>=2?B.kD:B.ic
x.push(new A.G(D.axA,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.jw(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.dvB.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.as(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.m3(e,this.b)
if(g){w=w.w
w=w==null?x:w.jQ(B.cp)}else w=w.Q
return new A.G(B.lo,A.ag(A.b([v,B.ad,new A.eY(1,B.bb,A.c(u,x,x,x,x,x,w,B.id,x,x),x)],y.u),B.w,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1813}
C.dvA.prototype={
$2(d,e){return B.i.aL(e,d)},
$S:530}
C.dOn.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.r5(d.b),t=C.e_k(d.c),s=d.d,r=C.dOq().h(0,s)
s=C.r5(r==null?s:r)
r=this.a.Q
x=C.m3(d.e,r)
w=d.f
w=w===0?"\u2014":C.e_m(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.e_m(d.r)+v+C.m3(d.w,r)+"</td></tr>"},
$S:1815}
C.dOo.prototype={
$2(d,e){return B.i.aL(e,d)},
$S:530}
C.dOp.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.e_m(d)+'</td><td class="r">'+C.m3(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:180};(function inheritance(){var x=a.inheritMany
x(A.N,[C.Nn,C.R6,C.aPK,C.aPJ,C.aYr])
x(A.es,[C.bib,C.dvA,C.dOo])
x(A.d6,[C.bia,C.cHA,C.dvB,C.dOn,C.dOp])})()
A.d3(b.typeUniverse,JSON.parse('{"Nn":{"N":[],"r":[]},"R6":{"N":[],"r":[]},"aPK":{"N":[],"r":[]},"aPJ":{"N":[],"r":[]},"aYr":{"N":[],"r":[]}}'))
var y={x:A.T("z<k>"),m:A.T("z<jw>"),u:A.T("z<r>"),l:A.T("z<k?>"),w:A.T("k"),q:A.T("e<k>"),s:A.T("d2<k>")};(function constants(){D.Ln=new A.aT(0,360,0,1/0)
D.Lo=new A.aT(0,900,0,1/0)
D.axA=new A.az(6,8,6,8)
D.ayg=new E.a7W(36)
D.ayi=new E.yY(1.2)
D.ayk=new E.yY(1.4)
D.OC=new E.yY(0.8)
D.ayj=new E.yY(1.5)
D.b8Z=new A.dI([0,D.ayg,1,F.Dh,2,D.ayi,3,D.ayk,4,D.OC,5,D.OC,6,D.ayj],A.T("dI<E,tE>"))
D.a8a=new A.e("invoice-lines",y.q)
D.c03=new A.e("invoice-payable",y.q)
D.c6u=new A.e("invoice-meta",y.q)
D.cbC=new A.e("invoice-preview-banner",y.q)
D.cc5=new A.e("invoice-totals",y.q)
D.cjV=new A.e("invoice-template",y.q)})()};
(a=>{a["zNzVgbZRnCmx4n7P0c8J+L3z7CM="]=a.current})($__dart_deferred_initializers__);