((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
awu(d){return B.b.S(B.h.p(A.al(d)),2,"0")+"."+B.b.S(B.h.p(A.ac(d)),2,"0")+"."+A.ad(d)},
e3e(d){var x,w,v=d===B.i.e9(d)?B.h.p(B.i.X(d)):B.i.ag(d,4)
if(B.b.l(v,".")){x=A.a3("0+$",!0,!1)
x=A.ap(v,x,"")
w=A.a3("\\.$",!0,!1)
x=A.ap(x,w,"")
x=A.ap(x,".",",")}else x=v
return x},
e3g(d){var x
if(d===B.i.e9(d))x="%"+B.i.X(d)
else{x=B.i.p(d)
x="%"+A.ap(x,".",",")}return x},
a9D(d,e,f,g){var x=null
return new A.G(B.fz,A.af(A.b([new A.aC(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.aq(A.hw(e,x,e,g.Q,x),1)],y.u),B.m,x,B.d,B.e,0,x),x)},
ra(d){var x=A.ap(d,"&","&amp;")
x=A.ap(x,"<","&lt;")
x=A.ap(x,">","&gt;")
return A.ap(x,'"',"&quot;")},
ela(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.a9(a2,new C.dS0(a4),A.a1(a2).i("a9<1,k>")).fW(0)
a2=a4.db
x=A.J(a2).i("c8<1>")
w=A.a0(new A.c8(a2,x),x.i("ab.E"))
B.c.bU(w,new C.dS1())
v=new A.a9(w,new C.dS2(a4),A.a1(w).i("a9<1,k>")).fW(0)
a2=a4.e
x=a2==null
u=C.ra(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.ra(C.e4n(a4.r))
s=a4.a
r=C.ra(s.d)
q=C.ra(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.ra(p)
a2=C.ra(x?"\u2014":a2)
n=C.awu(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.ra(x)
m=C.ra(A.a(a4.d.c,null))
l=a4.b
k=C.ra(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.ra(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.ra(l)
h=a4.Q
g=C.mb(a4.ax,h)
f=C.mb(a4.ay,h)
e=C.mb(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.mb(d,h)+"</td></tr>":""
h=C.mb(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.awu(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.ra(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.ra(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
NI:function NI(d,e){this.c=d
this.a=e},
bjG:function bjG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bjF:function bjF(){},
Ru:function Ru(d,e,f){this.c=d
this.d=e
this.a=f},
aQJ:function aQJ(d,e){this.c=d
this.a=e},
cKr:function cKr(d){this.a=d},
aQI:function aQI(d,e){this.c=d
this.a=e},
aZz:function aZz(d,e){this.c=d
this.a=e},
dza:function dza(d,e){this.a=d
this.b=e},
dz9:function dz9(){},
dS0:function dS0(d){this.a=d},
dS1:function dS1(){},
dS2:function dS2(d){this.a=d},
mb(d,e){var x,w,v,u,t,s=B.i.aa(Math.abs(d)*100),r=B.h.p(B.h.aI(s,100)),q=new A.dY("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.h.a6(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.b.S(B.h.p(B.h.a6(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.p(0)+","+u+t},
e4n(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x=A.a("e-Ar\u015fiv Fatura",null)
break
default:x=A.a("Belirlenecek",null)
break}return x},
dS3(){var x=null,w=y.w
return A.l(["C62",A.a("Adet",x),"HUR",A.a("Saat",x),"DAY",A.a("G\xfcn",x),"MON",A.a("Ay",x),"KGM",A.a("Kilogram",x),"MTR",A.a("Metre",x),"MTK",A.a("Metrekare",x),"LTR",A.a("Litre",x)],w,w)}},D,G
J=c[1]
A=c[0]
B=c[2]
E=c[96]
F=c[173]
C=a.updateHolder(c[75],C)
D=c[219]
G=c[139]
C.NI.prototype={
n(d){var x,w,v=A.x(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a_(w==null?u.k3:w)}return A.fn(new C.bjG(this,u,t,x))}}
C.Ru.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.x(d),m=A.b([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.w)(x),++v){u=x[v]
if(B.b.t(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a_(s==null?t.k3:s)}w=A.b([A.c(this.c,o,o,o,o,o,w,o,o,o),B.I],y.u)
for(m=A.dI(m,0,y.w),t=J.P(m.a),m=m.b,s=new A.dy(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.B(m+q,t.gu()):A.aG(A.c7())
if(q.a===0)p=x==null?o:x.jr(B.bu)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.y(w,B.m,o,B.d,B.e,0,B.f)}}
C.aQJ.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.x(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.j_(v==null?w.k3:v,B.bu)}u=j.Q
t=new C.cKr(k)
j=y.x
i=A.b([t.$3$header(A.b(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.w)(v),++r){q=v[r]
p=C.e3e(q.c)
o=q.d
n=C.dS3().h(0,o)
o=n==null?o:n
n=C.mb(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.e9(m))m="%"+B.i.X(m)
else{m=B.i.p(m)
m="%"+A.ap(m,".",",")}l=q.r
if(l===B.i.e9(l))l="%"+B.i.X(l)
else{l=B.i.p(l)
l="%"+A.ap(l,".",",")}i.push(t.$2(A.b([""+q.a,q.b,p+" "+o,n,m,l,C.mb(q.w,w)],j),u))}return E.bNS(null,i,D.baI,F.DG,F.zs,D.a8P)}}
C.aQI.prototype={
n(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.x(a0),e=y.u,d=A.b([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.w)(w),++q){p=w[q]
o=r==null?s:r
n=new A.c9(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.e3e(p.c)
k=p.d
j=C.dS3().h(0,k)
k=j==null?k:j
j=C.mb(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.e9(i))i="%"+B.i.X(i)
else{i=B.i.p(i)
i="%"+A.ap(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.e9(h))h="%"+B.i.X(h)
else{h=B.i.p(h)
h="%"+A.ap(h,".",",")}d.push(A.bA(g,A.y(A.b([m,B.cf,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.b4(B.aX,g,g,A.c(C.mb(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.m,g,B.d,B.e,0,B.f),B.u,g,g,new A.bz(o,g,g,new A.e5(n,n,n,n),g,g,B.V),g,g,g,B.aw,B.hd,g,g,1/0))}return A.y(d,B.v,D.a8P,B.d,B.e,0,B.f)}}
C.aZz.prototype={
n(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.dza(A.x(d).ok,s),q=t.db,p=A.J(q).i("c8<1>"),o=A.a0(new A.c8(q,p),p.i("ab.E"))
B.c.bU(o,new C.dz9())
p=A.b([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.w)(o),++w){v=o[w]
if(v===B.i.e9(v))u="%"+B.i.X(v)
else{u=B.i.p(v)
u="%"+A.ap(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.mb(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.bN)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.c2k,!0))
return A.y(p,B.v,D.ceA,B.d,B.e,0,B.f)}}
var z=a.updateTypes(["jA(u<k>,aw?{header:C})"])
C.bjG.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.b([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a6(new A.d4(A.b([f.x,f.w],y.l),a1),new C.bjF(),a1.i("a6<ab.E>")).F(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.Ru(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.D
if(w==null)w=e.k3}else w=a0
w=A.f1(w,1)
v=A.bd(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.e5V(B.b3,C.e4n(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.jr(B.bQ),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.a9D("Fatura no",r,q,s)
p=C.a9D("Tarih",C.awu(g.y),q,s)
o=g.w
n=y.u
u=A.b([t,B.a_,r,p,C.a9D("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.a9D("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.a9D("ETTN",t,q,s))
t=g.d
u.push(C.a9D("Durum",A.a(t.c,i),q,s))
m=A.bA(i,A.y(u,B.m,i,B.d,B.e,0,B.f),B.u,i,i,new A.bz(i,i,w,v,i,i,B.V),i,i,D.c8W,i,B.ac,i,i,i)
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
u.push(w.gaYK())
w=h?24:14
r=A.bd(14)
if(a1){a0=e.D
if(a0==null)a0=e.k3}a0=A.f1(a0,1)
a1=A.b([],n)
if(g.dx){p=e.cy
if(p==null){p=e.CW
if(p==null)p=e.y}o=A.bd(8)
l=s.as
if(l==null)l=i
else{k=e.db
if(k==null){k=e.cx
if(k==null)k=e.z}k=l.a_(k)
l=k}a1.push(A.bA(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.u,i,i,new A.bz(p,i,i,o,i,i,B.V),i,i,D.ce6,B.vL,B.qx,i,i,i))}if(t===B.x6){t=s.x
a1.push(new A.G(B.aF,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a_(e.fy),i,i,i),i))}if(h)a1.push(A.af(A.b([A.aq(x,1),G.IF,new A.aC(280,i,m,i)],n),B.m,i,B.d,B.e,0,i))
else B.c.v(a1,A.b([x,B.w,m],n))
a1.push(B.G)
a1.push(new C.Ru(v,u,i))
a1.push(B.G)
if(h)a1.push(new C.aQJ(g,i))
else a1.push(new C.aQI(g,i))
a1.push(B.G)
v=h?B.aX:B.ai
a1.push(new A.b4(v,i,i,new A.bO(D.LP,new C.aZz(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.j(a2).e
t===$&&A.d()
t=A.i(t,"einvoice.odeme",i)
s=A.b([],d)
if(!u)s.push("Vade: "+C.awu(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.f(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.c.v(a1,A.b([B.G,new C.Ru(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.j(a2).e
u===$&&A.d()
u=A.i(u,"einvoice.not",i)
v.toString
B.c.v(a1,A.b([B.w,new C.Ru(u,A.b([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.c.v(a1,A.b([B.w,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.c.v(a1,A.b([B.p,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bA(i,A.y(a1,B.B,i,B.d,B.e,0,B.f),B.u,i,i,new A.bz(e.k2,i,a0,r,i,i,B.V),i,i,D.cmz,i,new A.az(w,w,w,w),i,i,i)},
$S:589}
C.bjF.prototype={
$1(d){return d.length!==0},
$S:6}
C.cKr.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.bz(x==null?q.k2:x,r,r,r,r,r,B.V)}else{x=q.to
if(x==null){x=q.D
q=x==null?q.k3:x}else q=x
q=new A.bz(r,r,new A.fN(new A.bs(q,1,B.T,-1),B.a6,B.a6,B.a6),r,r,r,B.V)}x=A.b([],y.u)
for(w=A.dI(d,0,y.w),v=J.P(w.a),w=w.b,u=new A.dy(v,w);u.k();){t=u.c
t=t>=0?new A.B(w+t,v.gu()):A.aG(A.c7())
s=t.a>=2?B.kL:B.ip
x.push(new A.G(D.ayB,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.jA(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.dza.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.aq(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.mb(e,this.b)
if(g){w=w.w
w=w==null?x:w.jr(B.bQ)}else w=w.Q
return new A.G(B.k1,A.af(A.b([v,B.aa,new A.eL(1,B.b5,A.c(u,x,x,x,x,x,w,B.iq,x,x),x)],y.u),B.v,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1833}
C.dz9.prototype={
$2(d,e){return B.i.aN(e,d)},
$S:598}
C.dS0.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.ra(d.b),t=C.e3e(d.c),s=d.d,r=C.dS3().h(0,s)
s=C.ra(r==null?s:r)
r=this.a.Q
x=C.mb(d.e,r)
w=d.f
w=w===0?"\u2014":C.e3g(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.e3g(d.r)+v+C.mb(d.w,r)+"</td></tr>"},
$S:1835}
C.dS1.prototype={
$2(d,e){return B.i.aN(e,d)},
$S:598}
C.dS2.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.e3g(d)+'</td><td class="r">'+C.mb(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:160};(function inheritance(){var x=a.inheritMany
x(A.O,[C.NI,C.Ru,C.aQJ,C.aQI,C.aZz])
x(A.ei,[C.bjG,C.dz9,C.dS1])
x(A.d1,[C.bjF,C.cKr,C.dza,C.dS0,C.dS2])})()
A.cU(b.typeUniverse,JSON.parse('{"NI":{"O":[],"r":[]},"Ru":{"O":[],"r":[]},"aQJ":{"O":[],"r":[]},"aQI":{"O":[],"r":[]},"aZz":{"O":[],"r":[]}}'))
var y={x:A.T("z<k>"),m:A.T("z<jA>"),u:A.T("z<r>"),l:A.T("z<k?>"),w:A.T("k"),q:A.T("e<k>"),s:A.T("d4<k>")};(function constants(){D.LP=new A.aU(0,360,0,1/0)
D.LQ=new A.aU(0,900,0,1/0)
D.ayB=new A.az(6,8,6,8)
D.azh=new E.a8p(36)
D.azj=new E.z8(1.2)
D.azl=new E.z8(1.4)
D.P5=new E.z8(0.8)
D.azk=new E.z8(1.5)
D.baI=new A.dF([0,D.azh,1,F.DH,2,D.azj,3,D.azl,4,D.P5,5,D.P5,6,D.azk],A.T("dF<E,tI>"))
D.a8P=new A.e("invoice-lines",y.q)
D.c2k=new A.e("invoice-payable",y.q)
D.c8W=new A.e("invoice-meta",y.q)
D.ce6=new A.e("invoice-preview-banner",y.q)
D.ceA=new A.e("invoice-totals",y.q)
D.cmz=new A.e("invoice-template",y.q)})()};
(a=>{a["iJUPrj5B0dCDBGrzGjVRM0b/wzE="]=a.current})($__dart_deferred_initializers__);