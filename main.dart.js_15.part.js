((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
aZo(d){return B.b.O(B.f.m(A.af(d)),2,"0")+"."+B.b.O(B.f.m(A.a9(d)),2,"0")+"."+A.ae(d)},
dtX(d){var x,w,v=d===B.i.f8(d)?B.f.m(B.i.a6(d)):B.i.ag(d,4)
if(B.b.l(v,".")){x=A.aa("0+$",!0,!1)
x=A.ax(v,x,"")
w=A.aa("\\.$",!0,!1)
x=A.ax(x,w,"")
x=A.ax(x,".",",")}else x=v
return x},
dtY(d){var x
if(d===B.i.f8(d))x="%"+B.i.a6(d)
else{x=B.i.m(d)
x="%"+A.ax(x,".",",")}return x},
a4t(d,e,f,g){var x=null
return new A.G(B.eH,A.ah(A.a([new A.aB(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.an(A.h4(e,x,e,g.Q,x),1)],y.u),B.n,x,B.d,B.e,0,x),x)},
pe(d){var x=A.ax(d,"&","&amp;")
x=A.ax(x,"<","&lt;")
x=A.ax(x,">","&gt;")
return A.ax(x,'"',"&quot;")},
dJY(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.a7(a2,new C.djF(a4),A.a1(a2).i("a7<1,j>")).jz(0)
a2=a4.db
x=A.N(a2).i("c9<1>")
w=A.a_(new A.c9(a2,x),x.i("ad.E"))
B.c.dl(w,new C.djG())
v=new A.a7(w,new C.djH(a4),A.a1(w).i("a7<1,j>")).jz(0)
a2=a4.e
x=a2==null
u=C.pe(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.pe(C.duT(a4.r))
s=a4.a
r=C.pe(s.d)
q=C.pe(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.pe(p)
a2=C.pe(x?"\u2014":a2)
n=C.aZo(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.pe(x)
m=C.pe(a4.d.c)
l=a4.b
k=C.pe(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.pe(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.pe(l)
h=a4.Q
g=C.kT(a4.ax,h)
f=C.kT(a4.ay,h)
e=C.kT(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.kT(d,h)+"</td></tr>":""
h=C.kT(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.aZo(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.pe(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.pe(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
Ks:function Ks(d,e){this.c=d
this.a=e},
bea:function bea(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
be9:function be9(){},
O3:function O3(d,e,f){this.c=d
this.d=e
this.a=f},
aNs:function aNs(d,e){this.c=d
this.a=e},
cov:function cov(d){this.a=d},
aNr:function aNr(d,e){this.c=d
this.a=e},
aVX:function aVX(d,e){this.c=d
this.a=e},
d4l:function d4l(d,e){this.a=d
this.b=e},
d4k:function d4k(){},
djF:function djF(d){this.a=d},
djG:function djG(){},
djH:function djH(d){this.a=d},
kT(d,e){var x,w,v,u,t,s=B.i.ac(Math.abs(d)*100),r=B.f.m(B.f.b_(s,100)),q=new A.dP("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.f.a8(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.b.O(B.f.m(B.f.a8(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.m(0)+","+u+t},
duT(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x="e-Ar\u015fiv Fatura"
break
default:x="Belirlenecek"
break}return x}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[68]
F=c[115]
C=a.updateHolder(c[54],C)
D=c[146]
G=c[87]
C.Ks.prototype={
p(d){var x,w,v=A.t(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a0(w==null?u.k3:w)}return A.h8(new C.bea(this,u,t,x))}}
C.O3.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.t(d),m=A.a([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v){u=x[v]
if(B.b.u(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a0(s==null?t.k3:s)}w=A.a([A.c(this.c,o,o,o,o,o,w,o,o,o),B.J],y.u)
for(m=A.f0(m,0,y.w),t=J.O(m.a),m=m.b,s=new A.eE(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.H(m+q,t.gt()):A.aE(A.cN())
if(q.a===0)p=x==null?o:x.kJ(B.bn)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.y(w,B.n,o,B.d,B.e,0,B.h)}}
C.aNs.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.t(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.iV(v==null?w.k3:v,B.bn)}u=j.Q
t=new C.cov(k)
j=y.x
i=A.a([t.$3$header(A.a(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.x)(v),++r){q=v[r]
p=C.dtX(q.c)
o=q.d
n=D.xd.h(0,o)
o=n==null?o:n
n=C.kT(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.f8(m))m="%"+B.i.a6(m)
else{m=B.i.m(m)
m="%"+A.ax(m,".",",")}l=q.r
if(l===B.i.f8(l))l="%"+B.i.a6(l)
else{l=B.i.m(l)
l="%"+A.ax(l,".",",")}i.push(t.$2(A.a([""+q.a,q.b,p+" "+o,n,m,l,C.kT(q.w,w)],j),u))}return E.bGg(null,i,D.bf_,F.D1,F.yW,D.acP)}}
C.aNr.prototype={
p(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.t(a0),e=y.u,d=A.a([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.x)(w),++q){p=w[q]
o=r==null?s:r
n=new A.bY(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.dtX(p.c)
k=p.d
j=D.xd.h(0,k)
k=j==null?k:j
j=C.kT(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.f8(i))i="%"+B.i.a6(i)
else{i=B.i.m(i)
i="%"+A.ax(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.f8(h))h="%"+B.i.a6(h)
else{h=B.i.m(h)
h="%"+A.ax(h,".",",")}d.push(A.bj(g,A.y(A.a([m,B.c_,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.bp(B.aY,g,g,A.c(C.kT(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.n,g,B.d,B.e,0,B.h),B.p,g,g,new A.bi(o,g,g,new A.dU(n,n,n,n),g,g,B.U),g,g,g,B.aJ,B.fP,g,g,1/0))}return A.y(d,B.v,D.acP,B.d,B.e,0,B.h)}}
C.aVX.prototype={
p(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.d4l(A.t(d).ok,s),q=t.db,p=A.N(q).i("c9<1>"),o=A.a_(new A.c9(q,p),p.i("ad.E"))
B.c.dl(o,new C.d4k())
p=A.a([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.x)(o),++w){v=o[w]
if(v===B.i.f8(v))u="%"+B.i.a6(v)
else{u=B.i.m(v)
u="%"+A.ax(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.kT(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.d_)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.c6n,!0))
return A.y(p,B.v,D.cgd,B.d,B.e,0,B.h)}}
var z=a.updateTypes(["it(q<j>,ao?{header:B})"])
C.bea.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.a([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a8(new A.cP(A.a([f.x,f.w],y.l),a1),new C.be9(),a1.i("a8<ad.E>")).M(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.O3(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.E
if(w==null)w=e.k3}else w=a0
w=A.ey(w,1)
v=A.b3(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.dof(B.b4,C.duT(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.kJ(B.cq),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.a4t("Fatura no",r,q,s)
p=C.a4t("Tarih",C.aZo(g.y),q,s)
o=g.w
n=y.u
u=A.a([t,B.a_,r,p,C.a4t("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.a4t("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.a4t("ETTN",t,q,s))
t=g.d
u.push(C.a4t("Durum",t.c,q,s))
m=A.bj(i,A.y(u,B.n,i,B.d,B.e,0,B.h),B.p,i,i,new A.bi(i,i,w,v,i,i,B.U),i,i,D.cbG,i,B.ai,i,i,i)
v=A.h(a2).e
v===$&&A.b()
v=A.f(v,"einvoice.alici",i)
w=g.b
u=A.a([w.a],d)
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
u.push(w.gaOw())
w=h?24:14
r=A.b3(14)
if(a1){a0=e.E
if(a0==null)a0=e.k3}a0=A.ey(a0,1)
a1=A.a([],n)
if(g.dx){p=e.cy
if(p==null){p=e.CW
if(p==null)p=e.y}o=A.b3(8)
l=s.as
if(l==null)l=i
else{k=e.db
if(k==null){k=e.cx
if(k==null)k=e.z}k=l.a0(k)
l=k}a1.push(A.bj(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.p,i,i,new A.bi(p,i,i,o,i,i,B.U),i,i,D.cfP,B.uR,B.Ca,i,i,i))}if(t===B.nh){t=s.x
a1.push(new A.G(B.aU,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a0(e.fy),i,i,i),i))}if(h)a1.push(A.ah(A.a([A.an(x,1),G.I6,new A.aB(280,i,m,i)],n),B.n,i,B.d,B.e,0,i))
else B.c.A(a1,A.a([x,B.w,m],n))
a1.push(B.E)
a1.push(new C.O3(v,u,i))
a1.push(B.E)
if(h)a1.push(new C.aNs(g,i))
else a1.push(new C.aNr(g,i))
a1.push(B.E)
v=h?B.aY:B.am
a1.push(new A.bp(v,i,i,new A.bS(D.Lh,new C.aVX(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.h(a2).e
t===$&&A.b()
t=A.f(t,"einvoice.odeme",i)
s=A.a([],d)
if(!u)s.push("Vade: "+C.aZo(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.e(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.c.A(a1,A.a([B.E,new C.O3(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.h(a2).e
u===$&&A.b()
u=A.f(u,"einvoice.not",i)
v.toString
B.c.A(a1,A.a([B.w,new C.O3(u,A.a([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.c.A(a1,A.a([B.w,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.c.A(a1,A.a([B.r,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bj(i,A.y(a1,B.D,i,B.d,B.e,0,B.h),B.p,i,i,new A.bi(e.k2,i,a0,r,i,i,B.U),i,i,D.cmr,i,new A.ar(w,w,w,w),i,i,i)},
$S:520}
C.be9.prototype={
$1(d){return d.length!==0},
$S:6}
C.cov.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.bi(x==null?q.k2:x,r,r,r,r,r,B.U)}else{x=q.to
if(x==null){x=q.E
q=x==null?q.k3:x}else q=x
q=new A.bi(r,r,new A.eQ(new A.bc(q,1,B.T,-1),B.a0,B.a0,B.a0),r,r,r,B.U)}x=A.a([],y.u)
for(w=A.f0(d,0,y.w),v=J.O(w.a),w=w.b,u=new A.eE(v,w);u.k();){t=u.c
t=t>=0?new A.H(w+t,v.gt()):A.aE(A.cN())
s=t.a>=2?B.k3:B.hS
x.push(new A.G(D.aA6,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.it(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.d4l.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.an(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.kT(e,this.b)
if(g){w=w.w
w=w==null?x:w.kJ(B.cq)}else w=w.Q
return new A.G(B.mP,A.ah(A.a([v,A.c(u,x,x,x,x,x,w,x,x,x)],y.u),B.v,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1594}
C.d4k.prototype={
$2(d,e){return B.i.aS(e,d)},
$S:509}
C.djF.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.pe(d.b),t=C.dtX(d.c),s=d.d,r=D.xd.h(0,s)
s=C.pe(r==null?s:r)
r=this.a.Q
x=C.kT(d.e,r)
w=d.f
w=w===0?"\u2014":C.dtY(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.dtY(d.r)+v+C.kT(d.w,r)+"</td></tr>"},
$S:1596}
C.djG.prototype={
$2(d,e){return B.i.aS(e,d)},
$S:509}
C.djH.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.dtY(d)+'</td><td class="r">'+C.kT(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:148};(function inheritance(){var x=a.inheritMany
x(A.J,[C.Ks,C.O3,C.aNs,C.aNr,C.aVX])
x(A.em,[C.bea,C.d4k,C.djG])
x(A.dp,[C.be9,C.cov,C.d4l,C.djF,C.djH])})()
A.dD(b.typeUniverse,JSON.parse('{"Ks":{"J":[],"k":[]},"O3":{"J":[],"k":[]},"aNs":{"J":[],"k":[]},"aNr":{"J":[],"k":[]},"aVX":{"J":[],"k":[]}}'))
var y={x:A.V("w<j>"),m:A.V("w<it>"),u:A.V("w<k>"),l:A.V("w<j?>"),w:A.V("j"),q:A.V("d<j>"),s:A.V("cP<j>")};(function constants(){D.Lh=new A.aT(0,360,0,1/0)
D.Li=new A.aT(0,900,0,1/0)
D.aA6=new A.ar(6,8,6,8)
D.aAZ=new E.a3m(36)
D.aB0=new E.ws(1.2)
D.aB2=new E.ws(1.4)
D.Of=new E.ws(0.8)
D.aB1=new E.ws(1.5)
D.bf_=new A.dt([0,D.aAZ,1,F.D2,2,D.aB0,3,D.aB2,4,D.Of,5,D.Of,6,D.aB1],A.V("dt<A,qx>"))
D.boM={C62:0,HUR:1,DAY:2,MON:3,KGM:4,MTR:5,MTK:6,LTR:7}
D.xd=new A.a0(D.boM,["Adet","Saat","G\xfcn","Ay","Kilogram","Metre","Metrekare","Litre"],A.V("a0<j,j>"))
D.acP=new A.d("invoice-lines",y.q)
D.c6n=new A.d("invoice-payable",y.q)
D.cbG=new A.d("invoice-meta",y.q)
D.cfP=new A.d("invoice-preview-banner",y.q)
D.cgd=new A.d("invoice-totals",y.q)
D.cmr=new A.d("invoice-template",y.q)})()};
(a=>{a["eefGN3JN79BvgxYyBAH76n+Lk3w="]=a.current})($__dart_deferred_initializers__);