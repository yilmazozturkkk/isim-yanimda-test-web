((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
axl(d){return B.b.S(B.h.p(A.ah(d)),2,"0")+"."+B.b.S(B.h.p(A.ab(d)),2,"0")+"."+A.ad(d)},
e7n(d){var x,w,v=d===B.i.eD(d)?B.h.p(B.i.X(d)):B.i.ah(d,4)
if(B.b.l(v,".")){x=A.a2("0+$",!0,!1)
x=A.ap(v,x,"")
w=A.a2("\\.$",!0,!1)
x=A.ap(x,w,"")
x=A.ap(x,".",",")}else x=v
return x},
e7p(d){var x
if(d===B.i.eD(d))x="%"+B.i.X(d)
else{x=B.i.p(d)
x="%"+A.ap(x,".",",")}return x},
aa2(d,e,f,g){var x=null
return new A.G(B.fC,A.af(A.b([new A.aE(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.as(A.hB(e,x,e,g.Q,x),1)],y.u),B.m,x,B.d,B.e,0,x),x)},
rj(d){var x=A.ap(d,"&","&amp;")
x=A.ap(x,"<","&lt;")
x=A.ap(x,">","&gt;")
return A.ap(x,'"',"&quot;")},
eps(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.a9(a2,new C.dW1(a4),A.a3(a2).i("a9<1,j>")).fC(0)
a2=a4.db
x=A.J(a2).i("c8<1>")
w=A.a1(new A.c8(a2,x),x.i("ac.E"))
B.c.bU(w,new C.dW2())
v=new A.a9(w,new C.dW3(a4),A.a3(w).i("a9<1,j>")).fC(0)
a2=a4.e
x=a2==null
u=C.rj(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.rj(C.e8x(a4.r))
s=a4.a
r=C.rj(s.d)
q=C.rj(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.rj(p)
a2=C.rj(x?"\u2014":a2)
n=C.axl(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.rj(x)
m=C.rj(A.a(a4.d.c,null))
l=a4.b
k=C.rj(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.rj(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.rj(l)
h=a4.Q
g=C.mh(a4.ax,h)
f=C.mh(a4.ay,h)
e=C.mh(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.mh(d,h)+"</td></tr>":""
h=C.mh(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.axl(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.rj(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.rj(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
NW:function NW(d,e){this.c=d
this.a=e},
bkU:function bkU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkT:function bkT(){},
RL:function RL(d,e,f){this.c=d
this.d=e
this.a=f},
aRE:function aRE(d,e){this.c=d
this.a=e},
cMX:function cMX(d){this.a=d},
aRD:function aRD(d,e){this.c=d
this.a=e},
b_z:function b_z(d,e){this.c=d
this.a=e},
dCS:function dCS(d,e){this.a=d
this.b=e},
dCR:function dCR(){},
dW1:function dW1(d){this.a=d},
dW2:function dW2(){},
dW3:function dW3(d){this.a=d},
mh(d,e){var x,w,v,u,t,s=B.i.aa(Math.abs(d)*100),r=B.h.p(B.h.aJ(s,100)),q=new A.dY("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.h.a6(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.b.S(B.h.p(B.h.a6(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.p(0)+","+u+t},
e8x(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x=A.a("e-Ar\u015fiv Fatura",null)
break
default:x=A.a("Belirlenecek",null)
break}return x},
dW4(){var x=null,w=y.w
return A.l(["C62",A.a("Adet",x),"HUR",A.a("Saat",x),"DAY",A.a("G\xfcn",x),"MON",A.a("Ay",x),"KGM",A.a("Kilogram",x),"MTR",A.a("Metre",x),"MTK",A.a("Metrekare",x),"LTR",A.a("Litre",x)],w,w)}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[99]
F=c[173]
C=a.updateHolder(c[77],C)
D=c[219]
G=c[142]
C.NW.prototype={
n(d){var x,w,v=A.x(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a_(w==null?u.k3:w)}return A.ft(new C.bkU(this,u,t,x))}}
C.RL.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.x(d),m=A.b([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.w)(x),++v){u=x[v]
if(B.b.t(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a_(s==null?t.k3:s)}w=A.b([A.c(this.c,o,o,o,o,o,w,o,o,o),B.J],y.u)
for(m=A.dJ(m,0,y.w),t=J.P(m.a),m=m.b,s=new A.dy(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.B(m+q,t.gu()):A.aI(A.cb())
if(q.a===0)p=x==null?o:x.js(B.bv)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.y(w,B.m,o,B.d,B.e,0,B.f)}}
C.aRE.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.x(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.j0(v==null?w.k3:v,B.bv)}u=j.Q
t=new C.cMX(k)
j=y.x
i=A.b([t.$3$header(A.b(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.w)(v),++r){q=v[r]
p=C.e7n(q.c)
o=q.d
n=C.dW4().h(0,o)
o=n==null?o:n
n=C.mh(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.eD(m))m="%"+B.i.X(m)
else{m=B.i.p(m)
m="%"+A.ap(m,".",",")}l=q.r
if(l===B.i.eD(l))l="%"+B.i.X(l)
else{l=B.i.p(l)
l="%"+A.ap(l,".",",")}i.push(t.$2(A.b([""+q.a,q.b,p+" "+o,n,m,l,C.mh(q.w,w)],j),u))}return E.bPx(null,i,D.bb5,F.DO,F.zB,D.a93)}}
C.aRD.prototype={
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.x(a0),e=y.u,d=A.b([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.w)(w),++q){p=w[q]
o=r==null?s:r
n=new A.cc(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.e7n(p.c)
k=p.d
j=C.dW4().h(0,k)
k=j==null?k:j
j=C.mh(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.eD(i))i="%"+B.i.X(i)
else{i=B.i.p(i)
i="%"+A.ap(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.eD(h))h="%"+B.i.X(h)
else{h=B.i.p(h)
h="%"+A.ap(h,".",",")}d.push(A.bA(g,A.y(A.b([m,B.c5,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.b3(B.aZ,g,g,A.c(C.mh(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.m,g,B.d,B.e,0,B.f),B.t,g,g,new A.bB(o,g,g,new A.e7(n,n,n,n),g,g,B.V),g,g,g,B.au,B.hg,g,g,1/0))}return A.y(d,B.w,D.a93,B.d,B.e,0,B.f)}}
C.b_z.prototype={
n(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.dCS(A.x(d).ok,s),q=t.db,p=A.J(q).i("c8<1>"),o=A.a1(new A.c8(q,p),p.i("ac.E"))
B.c.bU(o,new C.dCR())
p=A.b([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.w)(o),++w){v=o[w]
if(v===B.i.eD(v))u="%"+B.i.X(v)
else{u=B.i.p(v)
u="%"+A.ap(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.mh(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.bK)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.c3e,!0))
return A.y(p,B.w,D.cfM,B.d,B.e,0,B.f)}}
var z=a.updateTypes(["jB(u<j>,ay?{header:C})"])
C.bkU.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.b([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a6(new A.d7(A.b([f.x,f.w],y.l),a1),new C.bkT(),a1.i("a6<ac.E>")).D(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.RL(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.E
if(w==null)w=e.k3}else w=a0
w=A.f2(w,1)
v=A.be(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.ea4(B.b1,C.e8x(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.js(B.bQ),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.aa2("Fatura no",r,q,s)
p=C.aa2("Tarih",C.axl(g.y),q,s)
o=g.w
n=y.u
u=A.b([t,B.X,r,p,C.aa2("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.aa2("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.aa2("ETTN",t,q,s))
t=g.d
u.push(C.aa2("Durum",A.a(t.c,i),q,s))
m=A.bA(i,A.y(u,B.m,i,B.d,B.e,0,B.f),B.t,i,i,new A.bB(i,i,w,v,i,i,B.V),i,i,D.ca3,i,B.ac,i,i,i)
v=A.k(a2).e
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
u.push(w.gb_d())
w=h?24:14
r=A.be(14)
if(a1){a0=e.E
if(a0==null)a0=e.k3}a0=A.f2(a0,1)
a1=A.b([],n)
if(g.dx){p=e.cy
if(p==null){p=e.CW
if(p==null)p=e.y}o=A.be(8)
l=s.as
if(l==null)l=i
else{k=e.db
if(k==null){k=e.cx
if(k==null)k=e.z}k=l.a_(k)
l=k}a1.push(A.bA(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.t,i,i,new A.bB(p,i,i,o,i,i,B.V),i,i,D.cfi,B.vV,B.qG,i,i,i))}if(t===B.xg){t=s.x
a1.push(new A.G(B.aG,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a_(e.fy),i,i,i),i))}if(h)a1.push(A.af(A.b([A.as(x,1),G.IR,new A.aE(280,i,m,i)],n),B.m,i,B.d,B.e,0,i))
else B.c.v(a1,A.b([x,B.v,m],n))
a1.push(B.G)
a1.push(new C.RL(v,u,i))
a1.push(B.G)
if(h)a1.push(new C.aRE(g,i))
else a1.push(new C.aRD(g,i))
a1.push(B.G)
v=h?B.aZ:B.ai
a1.push(new A.b3(v,i,i,new A.bQ(D.M1,new C.b_z(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.k(a2).e
t===$&&A.d()
t=A.i(t,"einvoice.odeme",i)
s=A.b([],d)
if(!u)s.push("Vade: "+C.axl(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.f(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.c.v(a1,A.b([B.G,new C.RL(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.k(a2).e
u===$&&A.d()
u=A.i(u,"einvoice.not",i)
v.toString
B.c.v(a1,A.b([B.v,new C.RL(u,A.b([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.c.v(a1,A.b([B.v,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.c.v(a1,A.b([B.o,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bA(i,A.y(a1,B.B,i,B.d,B.e,0,B.f),B.t,i,i,new A.bB(e.k2,i,a0,r,i,i,B.V),i,i,D.cnW,i,new A.aA(w,w,w,w),i,i,i)},
$S:434}
C.bkT.prototype={
$1(d){return d.length!==0},
$S:6}
C.cMX.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.bB(x==null?q.k2:x,r,r,r,r,r,B.V)}else{x=q.to
if(x==null){x=q.E
q=x==null?q.k3:x}else q=x
q=new A.bB(r,r,new A.fQ(new A.bv(q,1,B.T,-1),B.a6,B.a6,B.a6),r,r,r,B.V)}x=A.b([],y.u)
for(w=A.dJ(d,0,y.w),v=J.P(w.a),w=w.b,u=new A.dy(v,w);u.k();){t=u.c
t=t>=0?new A.B(w+t,v.gu()):A.aI(A.cb())
s=t.a>=2?B.kR:B.it
x.push(new A.G(D.ayV,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.jB(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.dCS.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.as(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.mh(e,this.b)
if(g){w=w.w
w=w==null?x:w.js(B.bQ)}else w=w.Q
return new A.G(B.j2,A.af(A.b([v,B.aa,new A.eL(1,B.b5,A.c(u,x,x,x,x,x,w,B.iu,x,x),x)],y.u),B.w,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1861}
C.dCR.prototype={
$2(d,e){return B.i.aM(e,d)},
$S:390}
C.dW1.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.rj(d.b),t=C.e7n(d.c),s=d.d,r=C.dW4().h(0,s)
s=C.rj(r==null?s:r)
r=this.a.Q
x=C.mh(d.e,r)
w=d.f
w=w===0?"\u2014":C.e7p(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.e7p(d.r)+v+C.mh(d.w,r)+"</td></tr>"},
$S:1863}
C.dW2.prototype={
$2(d,e){return B.i.aM(e,d)},
$S:390}
C.dW3.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.e7p(d)+'</td><td class="r">'+C.mh(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:218};(function inheritance(){var x=a.inheritMany
x(A.O,[C.NW,C.RL,C.aRE,C.aRD,C.b_z])
x(A.el,[C.bkU,C.dCR,C.dW2])
x(A.d0,[C.bkT,C.cMX,C.dCS,C.dW1,C.dW3])})()
A.cV(b.typeUniverse,JSON.parse('{"NW":{"O":[],"r":[]},"RL":{"O":[],"r":[]},"aRE":{"O":[],"r":[]},"aRD":{"O":[],"r":[]},"b_z":{"O":[],"r":[]}}'))
var y={x:A.T("z<j>"),m:A.T("z<jB>"),u:A.T("z<r>"),l:A.T("z<j?>"),w:A.T("j"),q:A.T("e<j>"),s:A.T("d7<j>")};(function constants(){D.M1=new A.aW(0,360,0,1/0)
D.M2=new A.aW(0,900,0,1/0)
D.ayV=new A.aA(6,8,6,8)
D.azB=new E.a8P(36)
D.azD=new E.zk(1.2)
D.azF=new E.zk(1.4)
D.Ph=new E.zk(0.8)
D.azE=new E.zk(1.5)
D.bb5=new A.dG([0,D.azB,1,F.DP,2,D.azD,3,D.azF,4,D.Ph,5,D.Ph,6,D.azE],A.T("dG<E,tN>"))
D.a93=new A.e("invoice-lines",y.q)
D.c3e=new A.e("invoice-payable",y.q)
D.ca3=new A.e("invoice-meta",y.q)
D.cfi=new A.e("invoice-preview-banner",y.q)
D.cfM=new A.e("invoice-totals",y.q)
D.cnW=new A.e("invoice-template",y.q)})()};
(a=>{a["AEVJ+NPVj6i7aFq0SJhTPPU01Ek="]=a.current})($__dart_deferred_initializers__);