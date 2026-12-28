((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
avt(d){return B.b.S(B.h.p(A.al(d)),2,"0")+"."+B.b.S(B.h.p(A.aa(d)),2,"0")+"."+A.ad(d)},
dZP(d){var x,w,v=d===B.i.e5(d)?B.h.p(B.i.W(d)):B.i.ah(d,4)
if(B.b.l(v,".")){x=A.a2("0+$",!0,!1)
x=A.ap(v,x,"")
w=A.a2("\\.$",!0,!1)
x=A.ap(x,w,"")
x=A.ap(x,".",",")}else x=v
return x},
dZR(d){var x
if(d===B.i.e5(d))x="%"+B.i.W(d)
else{x=B.i.p(d)
x="%"+A.ap(x,".",",")}return x},
a94(d,e,f,g){var x=null
return new A.G(B.fu,A.ah(A.b([new A.aD(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.au(A.hq(e,x,e,g.Q,x),1)],y.u),B.m,x,B.d,B.e,0,x),x)},
r6(d){var x=A.ap(d,"&","&amp;")
x=A.ap(x,"<","&lt;")
x=A.ap(x,">","&gt;")
return A.ap(x,'"',"&quot;")},
egH(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.a9(a2,new C.dNT(a4),A.a1(a2).i("a9<1,k>")).ha(0)
a2=a4.db
x=A.J(a2).i("c7<1>")
w=A.a0(new A.c7(a2,x),x.i("ab.E"))
B.c.bV(w,new C.dNU())
v=new A.a9(w,new C.dNV(a4),A.a1(w).i("a9<1,k>")).ha(0)
a2=a4.e
x=a2==null
u=C.r6(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.r6(C.e_V(a4.r))
s=a4.a
r=C.r6(s.d)
q=C.r6(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.r6(p)
a2=C.r6(x?"\u2014":a2)
n=C.avt(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.r6(x)
m=C.r6(A.a(a4.d.c,null))
l=a4.b
k=C.r6(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.r6(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.r6(l)
h=a4.Q
g=C.m2(a4.ax,h)
f=C.m2(a4.ay,h)
e=C.m2(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.m2(d,h)+"</td></tr>":""
h=C.m2(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.avt(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.r6(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.r6(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
Nj:function Nj(d,e){this.c=d
this.a=e},
bi9:function bi9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bi8:function bi8(){},
R3:function R3(d,e,f){this.c=d
this.d=e
this.a=f},
aPE:function aPE(d,e){this.c=d
this.a=e},
cHq:function cHq(d){this.a=d},
aPD:function aPD(d,e){this.c=d
this.a=e},
aYl:function aYl(d,e){this.c=d
this.a=e},
dvf:function dvf(d,e){this.a=d
this.b=e},
dve:function dve(){},
dNT:function dNT(d){this.a=d},
dNU:function dNU(){},
dNV:function dNV(d){this.a=d},
m2(d,e){var x,w,v,u,t,s=B.i.a9(Math.abs(d)*100),r=B.h.p(B.h.aH(s,100)),q=new A.dY("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.h.a6(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.b.S(B.h.p(B.h.a6(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.p(0)+","+u+t},
e_V(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x=A.a("e-Ar\u015fiv Fatura",null)
break
default:x=A.a("Belirlenecek",null)
break}return x},
dNW(){var x=null,w=y.w
return A.l(["C62",A.a("Adet",x),"HUR",A.a("Saat",x),"DAY",A.a("G\xfcn",x),"MON",A.a("Ay",x),"KGM",A.a("Kilogram",x),"MTR",A.a("Metre",x),"MTK",A.a("Metrekare",x),"LTR",A.a("Litre",x)],w,w)}},D,G,H
J=c[1]
A=c[0]
B=c[2]
E=c[94]
F=c[168]
C=a.updateHolder(c[72],C)
D=c[214]
G=c[146]
H=c[133]
C.Nj.prototype={
n(d){var x,w,v=A.x(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a_(w==null?u.k3:w)}return A.fu(new C.bi9(this,u,t,x))}}
C.R3.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.x(d),m=A.b([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.w)(x),++v){u=x[v]
if(B.b.t(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a_(s==null?t.k3:s)}w=A.b([A.c(this.c,o,o,o,o,o,w,o,o,o),B.J],y.u)
for(m=A.dI(m,0,y.w),t=J.Q(m.a),m=m.b,s=new A.dz(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.B(m+q,t.gu()):A.aG(A.c4())
if(q.a===0)p=x==null?o:x.jQ(B.bt)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.z(w,B.m,o,B.d,B.e,0,B.f)}}
C.aPE.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.x(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.jl(v==null?w.k3:v,B.bt)}u=j.Q
t=new C.cHq(k)
j=y.x
i=A.b([t.$3$header(A.b(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.w)(v),++r){q=v[r]
p=C.dZP(q.c)
o=q.d
n=C.dNW().h(0,o)
o=n==null?o:n
n=C.m2(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.e5(m))m="%"+B.i.W(m)
else{m=B.i.p(m)
m="%"+A.ap(m,".",",")}l=q.r
if(l===B.i.e5(l))l="%"+B.i.W(l)
else{l=B.i.p(l)
l="%"+A.ap(l,".",",")}i.push(t.$2(A.b([""+q.a,q.b,p+" "+o,n,m,l,C.m2(q.w,w)],j),u))}return E.bM1(null,i,D.b8U,F.Df,F.z4,D.a88)}}
C.aPD.prototype={
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.x(a0),e=y.u,d=A.b([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.w)(w),++q){p=w[q]
o=r==null?s:r
n=new A.ce(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.dZP(p.c)
k=p.d
j=C.dNW().h(0,k)
k=j==null?k:j
j=C.m2(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.e5(i))i="%"+B.i.W(i)
else{i=B.i.p(i)
i="%"+A.ap(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.e5(h))h="%"+B.i.W(h)
else{h=B.i.p(h)
h="%"+A.ap(h,".",",")}d.push(A.bA(g,A.z(A.b([m,B.cd,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.b6(B.aX,g,g,A.c(C.m2(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.m,g,B.d,B.e,0,B.f),B.u,g,g,new A.by(o,g,g,new A.e5(n,n,n,n),g,g,B.V),g,g,g,B.aw,G.hU,g,g,1/0))}return A.z(d,B.w,D.a88,B.d,B.e,0,B.f)}}
C.aYl.prototype={
n(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.dvf(A.x(d).ok,s),q=t.db,p=A.J(q).i("c7<1>"),o=A.a0(new A.c7(q,p),p.i("ab.E"))
B.c.bV(o,new C.dve())
p=A.b([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.w)(o),++w){v=o[w]
if(v===B.i.e5(v))u="%"+B.i.W(v)
else{u=B.i.p(v)
u="%"+A.ap(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.m2(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.bL)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.c_O,!0))
return A.z(p,B.w,D.cbO,B.d,B.e,0,B.f)}}
var z=a.updateTypes(["jv(u<k>,ax?{header:C})"])
C.bi9.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.b([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a6(new A.d0(A.b([f.x,f.w],y.l),a1),new C.bi8(),a1.i("a6<ab.E>")).E(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.R3(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.D
if(w==null)w=e.k3}else w=a0
w=A.eV(w,1)
v=A.bf(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.e1q(B.b1,C.e_V(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.jQ(B.cp),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.a94("Fatura no",r,q,s)
p=C.a94("Tarih",C.avt(g.y),q,s)
o=g.w
n=y.u
u=A.b([t,B.a0,r,p,C.a94("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.a94("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.a94("ETTN",t,q,s))
t=g.d
u.push(C.a94("Durum",A.a(t.c,i),q,s))
m=A.bA(i,A.z(u,B.m,i,B.d,B.e,0,B.f),B.u,i,i,new A.by(i,i,w,v,i,i,B.V),i,i,D.c6e,i,B.ac,i,i,i)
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
u.push(w.gaXS())
w=h?24:14
r=A.bf(14)
if(a1){a0=e.D
if(a0==null)a0=e.k3}a0=A.eV(a0,1)
a1=A.b([],n)
if(g.dx){p=e.cy
if(p==null){p=e.CW
if(p==null)p=e.y}o=A.bf(8)
l=s.as
if(l==null)l=i
else{k=e.db
if(k==null){k=e.cx
if(k==null)k=e.z}k=l.a_(k)
l=k}a1.push(A.bA(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.u,i,i,new A.by(p,i,i,o,i,i,B.V),i,i,D.cbk,B.vA,B.vD,i,i,i))}if(t===B.wU){t=s.x
a1.push(new A.G(B.aE,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a_(e.fy),i,i,i),i))}if(h)a1.push(A.ah(A.b([A.au(x,1),H.Ia,new A.aD(280,i,m,i)],n),B.m,i,B.d,B.e,0,i))
else B.c.v(a1,A.b([x,B.v,m],n))
a1.push(B.G)
a1.push(new C.R3(v,u,i))
a1.push(B.G)
if(h)a1.push(new C.aPE(g,i))
else a1.push(new C.aPD(g,i))
a1.push(B.G)
v=h?B.aX:B.am
a1.push(new A.b6(v,i,i,new A.bO(D.Ll,new C.aYl(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.j(a2).e
t===$&&A.d()
t=A.i(t,"einvoice.odeme",i)
s=A.b([],d)
if(!u)s.push("Vade: "+C.avt(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.f(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.c.v(a1,A.b([B.G,new C.R3(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.j(a2).e
u===$&&A.d()
u=A.i(u,"einvoice.not",i)
v.toString
B.c.v(a1,A.b([B.v,new C.R3(u,A.b([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.c.v(a1,A.b([B.v,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.c.v(a1,A.b([B.p,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bA(i,A.z(a1,B.B,i,B.d,B.e,0,B.f),B.u,i,i,new A.by(e.k2,i,a0,r,i,i,B.V),i,i,D.cjC,i,new A.aA(w,w,w,w),i,i,i)},
$S:583}
C.bi8.prototype={
$1(d){return d.length!==0},
$S:6}
C.cHq.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.by(x==null?q.k2:x,r,r,r,r,r,B.V)}else{x=q.to
if(x==null){x=q.D
q=x==null?q.k3:x}else q=x
q=new A.by(r,r,new A.fz(new A.bq(q,1,B.T,-1),B.a5,B.a5,B.a5),r,r,r,B.V)}x=A.b([],y.u)
for(w=A.dI(d,0,y.w),v=J.Q(w.a),w=w.b,u=new A.dz(v,w);u.k();){t=u.c
t=t>=0?new A.B(w+t,v.gu()):A.aG(A.c4())
s=t.a>=2?B.kD:B.ie
x.push(new A.G(D.axw,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.jv(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.dvf.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.au(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.m2(e,this.b)
if(g){w=w.w
w=w==null?x:w.jQ(B.cp)}else w=w.Q
return new A.G(B.lo,A.ah(A.b([v,B.ab,new A.eW(1,B.ba,A.c(u,x,x,x,x,x,w,B.ig,x,x),x)],y.u),B.w,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1812}
C.dve.prototype={
$2(d,e){return B.i.aL(e,d)},
$S:591}
C.dNT.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.r6(d.b),t=C.dZP(d.c),s=d.d,r=C.dNW().h(0,s)
s=C.r6(r==null?s:r)
r=this.a.Q
x=C.m2(d.e,r)
w=d.f
w=w===0?"\u2014":C.dZR(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.dZR(d.r)+v+C.m2(d.w,r)+"</td></tr>"},
$S:1814}
C.dNU.prototype={
$2(d,e){return B.i.aL(e,d)},
$S:591}
C.dNV.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.dZR(d)+'</td><td class="r">'+C.m2(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:180};(function inheritance(){var x=a.inheritMany
x(A.N,[C.Nj,C.R3,C.aPE,C.aPD,C.aYl])
x(A.ep,[C.bi9,C.dve,C.dNU])
x(A.d5,[C.bi8,C.cHq,C.dvf,C.dNT,C.dNV])})()
A.d1(b.typeUniverse,JSON.parse('{"Nj":{"N":[],"r":[]},"R3":{"N":[],"r":[]},"aPE":{"N":[],"r":[]},"aPD":{"N":[],"r":[]},"aYl":{"N":[],"r":[]}}'))
var y={x:A.T("y<k>"),m:A.T("y<jv>"),u:A.T("y<r>"),l:A.T("y<k?>"),w:A.T("k"),q:A.T("e<k>"),s:A.T("d0<k>")};(function constants(){D.Ll=new A.aT(0,360,0,1/0)
D.Lm=new A.aT(0,900,0,1/0)
D.axw=new A.aA(6,8,6,8)
D.ayc=new E.a7T(36)
D.aye=new E.yV(1.2)
D.ayg=new E.yV(1.4)
D.OB=new E.yV(0.8)
D.ayf=new E.yV(1.5)
D.b8U=new A.dH([0,D.ayc,1,F.Dg,2,D.aye,3,D.ayg,4,D.OB,5,D.OB,6,D.ayf],A.T("dH<E,tE>"))
D.a88=new A.e("invoice-lines",y.q)
D.c_O=new A.e("invoice-payable",y.q)
D.c6e=new A.e("invoice-meta",y.q)
D.cbk=new A.e("invoice-preview-banner",y.q)
D.cbO=new A.e("invoice-totals",y.q)
D.cjC=new A.e("invoice-template",y.q)})()};
(a=>{a["O8Os6O9SlBzEvhrmKJTgL9SUyH0="]=a.current})($__dart_deferred_initializers__);