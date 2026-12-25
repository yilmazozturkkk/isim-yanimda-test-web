((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,C={
aZQ(d){return B.b.O(B.f.m(A.af(d)),2,"0")+"."+B.b.O(B.f.m(A.a8(d)),2,"0")+"."+A.ae(d)},
dvA(d){var x,w,v=d===B.i.f9(d)?B.f.m(B.i.a6(d)):B.i.ag(d,4)
if(B.b.l(v,".")){x=A.aa("0+$",!0,!1)
x=A.ax(v,x,"")
w=A.aa("\\.$",!0,!1)
x=A.ax(x,w,"")
x=A.ax(x,".",",")}else x=v
return x},
dvC(d){var x
if(d===B.i.f9(d))x="%"+B.i.a6(d)
else{x=B.i.m(d)
x="%"+A.ax(x,".",",")}return x},
a4W(d,e,f,g){var x=null
return new A.G(B.fi,A.ai(A.a([new A.aB(78,x,A.c(d,x,x,x,x,x,f,x,x,x),x),A.an(A.h6(e,x,e,g.Q,x),1)],y.u),B.n,x,B.d,B.e,0,x),x)},
pl(d){var x=A.ax(d,"&","&amp;")
x=A.ax(x,"<","&lt;")
x=A.ax(x,">","&gt;")
return A.ax(x,'"',"&quot;")},
dLG(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=a4.c,a3=new A.a7(a2,new C.dl5(a4),A.a1(a2).i("a7<1,j>")).jy(0)
a2=a4.db
x=A.N(a2).i("ca<1>")
w=A.Y(new A.ca(a2,x),x.i("ab.E"))
B.c.dj(w,new C.dl6())
v=new A.a7(w,new C.dl7(a4),A.a1(w).i("a7<1,j>")).jy(0)
a2=a4.e
x=a2==null
u=C.pl(x?"Fatura":a2)
t=a4.x==="IADE"?"\u0130ADE FATURASI":C.pl(C.dwy(a4.r))
s=a4.a
r=C.pl(s.d)
q=C.pl(s.f)
p=s.e
o=p.length===11?"TCKN":"VKN"
p=C.pl(p)
a2=C.pl(x?"\u2014":a2)
n=C.aZQ(a4.y)
x=a4.f
x=x==null?"":"<br>ETTN: "+C.pl(x)
m=C.pl(a4.d.c)
l=a4.b
k=C.pl(l.a)
j=l.b
i=j.length===11?"TCKN":"VKN"
j=C.pl(j)
l=l.c
l=l.length===0?"":" \xb7 "+C.pl(l)
h=a4.Q
g=C.kZ(a4.ax,h)
f=C.kZ(a4.ay,h)
e=C.kZ(a4.ch,h)
d=a4.cx
d=d>0?'<tr><td>KDV tevkifat\u0131</td><td class="r">-'+C.kZ(d,h)+"</td></tr>":""
h=C.kZ(a4.cy,h)
a0=a4.z
a0=a0==null?"":"<p>Vade: "+C.aZQ(a0)+"</p>"
a1=s.Q
if((a1==null?"":a1).length===0)a1=""
else{a1.toString
a1="<p>IBAN: "+C.pl(a1)+"</p>"}s=s.as
if((s==null?"":s).length===0)s=""
else{s.toString
s='<p class="muted">'+C.pl(s)+"</p>"}return'<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>'+u+'</title>\n<style>body{font-family:-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#10231b;max-width:820px;margin:24px auto;padding:0 16px}\ntable{width:100%;border-collapse:collapse}td,th{padding:6px;border-top:1px solid #e1e5e3;font-size:13px;text-align:left}.r{text-align:right}\n.note{background:#fff4e0;padding:8px 12px;border-radius:8px;font-size:13px}h1{font-size:20px}.muted{color:#5b6470;font-size:12px}</style></head><body>\n<p class="note">Bu dosya \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme kopyas\u0131d\u0131r; resm\xee e-Fatura/e-Ar\u015fiv belgesi de\u011fildir. Resm\xee belge entegrat\xf6r ar\u015fivindedir.</p>\n<h1>'+t+"</h1>\n<p><strong>"+r+"</strong><br>Vergi dairesi: "+q+" \xb7 "+o+": "+p+"</p>\n<p>Fatura no: "+a2+"<br>Tarih: "+n+x+"<br>Durum: "+m+"</p>\n<p><strong>Al\u0131c\u0131:</strong> "+k+" \xb7 "+i+": "+j+l+'</p>\n<table><tr><th>#</th><th>A\xe7\u0131klama</th><th class="r">Miktar</th><th class="r">Birim fiyat</th><th class="r">\u0130sk.</th><th class="r">KDV</th><th class="r">Tutar</th></tr>'+a3+'</table>\n<table style="max-width:360px;margin:16px 0 0 auto"><tr><td>Mal/hizmet toplam\u0131</td><td class="r">'+g+'</td></tr>\n<tr><td>Toplam iskonto</td><td class="r">'+f+'</td></tr>\n<tr><td>KDV matrah\u0131</td><td class="r">'+e+"</td></tr>"+v+"\n"+d+'\n<tr><td><strong>\xd6denecek tutar</strong></td><td class="r"><strong>'+h+"</strong></td></tr></table>\n"+a0+a1+"\n"+s+"\n</body></html>"},
KJ:function KJ(d,e){this.c=d
this.a=e},
bet:function bet(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bes:function bes(){},
Ol:function Ol(d,e,f){this.c=d
this.d=e
this.a=f},
aNS:function aNS(d,e){this.c=d
this.a=e},
cpn:function cpn(d){this.a=d},
aNR:function aNR(d,e){this.c=d
this.a=e},
aWn:function aWn(d,e){this.c=d
this.a=e},
d5f:function d5f(d,e){this.a=d
this.b=e},
d5e:function d5e(){},
dl5:function dl5(d){this.a=d},
dl6:function dl6(){},
dl7:function dl7(d){this.a=d},
kZ(d,e){var x,w,v,u,t,s=B.i.ac(Math.abs(d)*100),r=B.f.m(B.f.b_(s,100)),q=new A.dP("")
for(x=r.length,w=0,v="";w<x;++w){if(w>0&&B.f.a8(x-w,3)===0)v=q.a=v+"."
v+=r[w]
q.a=v}u=B.b.O(B.f.m(B.f.a8(s,100)),2,"0")
t=e==="TRY"?" \u20ba":" "+e
x=d<0?"-":""
return x+q.m(0)+","+u+t},
dwy(d){var x
switch(d){case"e_fatura":x="e-Fatura"
break
case"e_arsiv":x="e-Ar\u015fiv Fatura"
break
default:x="Belirlenecek"
break}return x}},D,G,H
J=c[1]
A=c[0]
B=c[2]
E=c[70]
F=c[115]
C=a.updateHolder(c[55],C)
D=c[146]
G=c[98]
H=c[87]
C.KJ.prototype={
p(d){var x,w,v=A.t(d),u=v.ax,t=v.ok,s=t.ax
if(s==null)x=null
else{w=u.rx
x=s.a0(w==null?u.k3:w)}return A.hi(new C.bet(this,u,t,x))}}
C.Ol.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o=null,n=A.t(d),m=A.a([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.x)(x),++v){u=x[v]
if(B.b.u(u).length!==0)m.push(u)}x=n.ok
w=x.at
if(w==null)w=o
else{t=n.ax
s=t.rx
w=w.a0(s==null?t.k3:s)}w=A.a([A.c(this.c,o,o,o,o,o,w,o,o,o),B.J],y.u)
for(m=A.eO(m,0,y.w),t=J.O(m.a),m=m.b,s=new A.ez(t,m),r=x.Q,x=x.x;s.k();){q=s.c
q=q>=0?new A.H(m+q,t.gt()):A.aD(A.cN())
if(q.a===0)p=x==null?o:x.kG(B.bk)
else p=r
w.push(A.c(q.b,o,o,o,o,o,p,o,o,o))}return A.y(w,B.n,o,B.d,B.e,0,B.h)}}
C.aNS.prototype={
p(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=A.t(d),j=k.ok,i=j.ax
if(i==null)x=null
else{w=k.ax
v=w.rx
x=i.i9(v==null?w.k3:v,B.bk)}u=j.Q
t=new C.cpn(k)
j=y.x
i=A.a([t.$3$header(A.a(["#","A\xe7\u0131klama","Miktar","Birim fiyat","\u0130sk.","KDV","Tutar"],j),x,!0)],y.m)
for(w=this.c,v=w.c,s=v.length,w=w.Q,r=0;r<v.length;v.length===s||(0,A.x)(v),++r){q=v[r]
p=C.dvA(q.c)
o=q.d
n=D.xN.h(0,o)
o=n==null?o:n
n=C.kZ(q.e,w)
m=q.f
if(m===0)m="\u2014"
else if(m===B.i.f9(m))m="%"+B.i.a6(m)
else{m=B.i.m(m)
m="%"+A.ax(m,".",",")}l=q.r
if(l===B.i.f9(l))l="%"+B.i.a6(l)
else{l=B.i.m(l)
l="%"+A.ax(l,".",",")}i.push(t.$2(A.a([""+q.a,q.b,p+" "+o,n,m,l,C.kZ(q.w,w)],j),u))}return E.bGC(null,i,D.bfx,F.DH,F.zC,D.adj)}}
C.aNR.prototype={
p(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=A.t(a0),e=y.u,d=A.a([],e)
for(x=this.c,w=x.c,v=w.length,u=f.ok,t=u.Q,x=x.Q,u=u.x,s=f.ax,r=s.p3,s=s.k2,q=0;q<w.length;w.length===v||(0,A.x)(w),++q){p=w[q]
o=r==null?s:r
n=new A.bZ(8,8)
m=A.c(""+p.a+". "+p.b,g,g,g,g,g,u,g,g,g)
l=C.dvA(p.c)
k=p.d
j=D.xN.h(0,k)
k=j==null?k:j
j=C.kZ(p.e,x)
i=p.f
if(i===0)i=""
else{if(i===B.i.f9(i))i="%"+B.i.a6(i)
else{i=B.i.m(i)
i="%"+A.ax(i,".",",")}i=" \xb7 \u0130sk. "+i}h=p.r
if(h===B.i.f9(h))h="%"+B.i.a6(h)
else{h=B.i.m(h)
h="%"+A.ax(h,".",",")}d.push(A.bo(g,A.y(A.a([m,B.c8,A.c(l+" "+k+" \xd7 "+j+i+" \xb7 KDV "+h,g,g,g,g,g,t,g,g,g),new A.bp(B.aZ,g,g,A.c(C.kZ(p.w,x),g,g,g,g,g,u,g,g,g),g)],e),B.n,g,B.d,B.e,0,B.h),B.p,g,g,new A.bn(o,g,g,new A.dQ(n,n,n,n),g,g,B.U),g,g,g,B.aI,G.hL,g,g,1/0))}return A.y(d,B.v,D.adj,B.d,B.e,0,B.h)}}
C.aWn.prototype={
p(d){var x,w,v,u,t=this.c,s=t.Q,r=new C.d5f(A.t(d).ok,s),q=t.db,p=A.N(q).i("ca<1>"),o=A.Y(new A.ca(q,p),p.i("ab.E"))
B.c.dj(o,new C.d5e())
p=A.a([r.$2("Mal/hizmet toplam\u0131",t.ax)],y.u)
x=t.ay
if(x>0)p.push(r.$2("Toplam iskonto",x))
p.push(r.$2("KDV matrah\u0131",t.ch))
for(x=o.length,w=0;w<o.length;o.length===x||(0,A.x)(o),++w){v=o[w]
if(v===B.i.f9(v))u="%"+B.i.a6(v)
else{u=B.i.m(v)
u="%"+A.ax(u,".",",")}p.push(r.$2("KDV "+u+" (matrah "+C.kZ(q.h(0,v).a,s)+")",q.h(0,v).b))}q=t.cx
if(q>0)p.push(r.$2("KDV tevkifat\u0131",-q))
p.push(B.d0)
p.push(r.$4$key$strong("\xd6denecek tutar",t.cy,D.c6Y,!0))
return A.y(p,B.v,D.cgS,B.d,B.e,0,B.h)}}
var z=a.updateTypes(["ix(q<j>,ao?{header:B})"])
C.bet.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a3.b>=640,g=j.a.c,f=g.a,e=f.b==="platform"?"D\xfczenleyen (\xc7\u0131nar Yan\u0131mda)":"D\xfczenleyen",d=y.x,a0=A.a([f.d],d),a1=f.r
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=y.s
a0.push(new A.a9(new A.cQ(A.a([f.x,f.w],y.l),a1),new C.bes(),a1.i("a9<ab.E>")).M(0," / "))
a0.push("Vergi dairesi: "+f.f)
a1=f.e
a0.push((a1.length===11?"TCKN":"VKN")+": "+a1)
a1=f.y
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}a1=f.z
if((a1==null?"":a1).length!==0){a1.toString
a0.push(a1)}x=new C.Ol(e,a0,i)
e=j.b
a0=e.to
a1=a0==null
if(a1){w=e.E
if(w==null)w=e.k3}else w=a0
w=A.ey(w,1)
v=A.b4(10)
u=g.x
t=u==="IADE"?"\u0130ADE FATURASI":A.dpO(B.b4,C.dwy(g.r))
s=j.c
r=s.w
t=A.c(t,i,i,i,i,i,r==null?i:r.kG(B.cr),i,i,i)
r=g.e
if(r==null)r=g.dx?"Entegrat\xf6r verecek":"\u2014"
q=j.d
r=C.a4W("Fatura no",r,q,s)
p=C.a4W("Tarih",C.aZQ(g.y),q,s)
o=g.w
n=y.u
u=A.a([t,B.a_,r,p,C.a4W("Senaryo",o==null?"G\xf6nderimde belirlenecek":o,q,s),C.a4W("Tip",u,q,s)],n)
t=g.f
if(t!=null)u.push(C.a4W("ETTN",t,q,s))
t=g.d
u.push(C.a4W("Durum",t.c,q,s))
m=A.bo(i,A.y(u,B.n,i,B.d,B.e,0,B.h),B.p,i,i,new A.bn(i,i,w,v,i,i,B.U),i,i,D.cci,i,B.ai,i,i,i)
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
u.push(w.gaOC())
w=h?24:14
r=A.b4(14)
if(a1){a0=e.E
if(a0==null)a0=e.k3}a0=A.ey(a0,1)
a1=A.a([],n)
if(g.dx){p=e.cy
if(p==null){p=e.CW
if(p==null)p=e.y}o=A.b4(8)
l=s.as
if(l==null)l=i
else{k=e.db
if(k==null){k=e.cx
if(k==null)k=e.z}k=l.a0(k)
l=k}a1.push(A.bo(i,A.c("\xd6N\u0130ZLEME \u2014 resm\xee fatura de\u011fildir. Fatura, entegrat\xf6r onay\u0131ndan sonra kesilmi\u015f say\u0131l\u0131r.",i,i,i,i,i,l,i,i,i),B.p,i,i,new A.bn(p,i,i,o,i,i,B.U),i,i,D.cgt,B.vn,B.CQ,i,i,i))}if(t===B.nC){t=s.x
a1.push(new A.G(B.aW,A.c("Bu fatura iptal edilmi\u015ftir.",i,i,i,i,i,t==null?i:t.a0(e.fy),i,i,i),i))}if(h)a1.push(A.ai(A.a([A.an(x,1),H.IB,new A.aB(280,i,m,i)],n),B.n,i,B.d,B.e,0,i))
else B.c.A(a1,A.a([x,B.w,m],n))
a1.push(B.E)
a1.push(new C.Ol(v,u,i))
a1.push(B.E)
if(h)a1.push(new C.aNS(g,i))
else a1.push(new C.aNR(g,i))
a1.push(B.E)
v=h?B.aZ:B.am
a1.push(new A.bp(v,i,i,new A.bU(D.LK,new C.aWn(g,i),i),i))
v=g.z
u=v==null
t=!0
if(u){s=f.Q
if((s==null?"":s).length===0){t=g.as
t=(t==null?"":t).length!==0}}if(t){t=A.h(a2).e
t===$&&A.b()
t=A.f(t,"einvoice.odeme",i)
s=A.a([],d)
if(!u)s.push("Vade: "+C.aZQ(v))
v=f.Q
if((v==null?"":v).length!==0)s.push("IBAN: "+A.e(v))
v=g.as
if((v==null?"":v).length!==0){v.toString
s.push(v)}B.c.A(a1,A.a([B.E,new C.Ol(t,s,i)],n))}v=g.at
if((v==null?"":v).length!==0){u=A.h(a2).e
u===$&&A.b()
u=A.f(u,"einvoice.not",i)
v.toString
B.c.A(a1,A.a([B.w,new C.Ol(u,A.a([v],d),i)],n))}f=f.as
if((f==null?"":f).length!==0){f.toString
B.c.A(a1,A.a([B.w,A.c(f,i,i,i,i,i,q,i,i,i)],n))}if(g.r==="e_arsiv")B.c.A(a1,A.a([B.r,A.c("e-Ar\u015fiv izni kapsam\u0131nda elektronik ortamda iletilmi\u015ftir.",i,i,i,i,i,q,i,i,i)],n))
return A.bo(i,A.y(a1,B.D,i,B.d,B.e,0,B.h),B.p,i,i,new A.bn(e.k2,i,a0,r,i,i,B.U),i,i,D.cn6,i,new A.aq(w,w,w,w),i,i,i)},
$S:520}
C.bes.prototype={
$1(d){return d.length!==0},
$S:6}
C.cpn.prototype={
$3$header(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.ax
if(f){x=q.p3
q=new A.bn(x==null?q.k2:x,r,r,r,r,r,B.U)}else{x=q.to
if(x==null){x=q.E
q=x==null?q.k3:x}else q=x
q=new A.bn(r,r,new A.eR(new A.bc(q,1,B.T,-1),B.a0,B.a0,B.a0),r,r,r,B.U)}x=A.a([],y.u)
for(w=A.eO(d,0,y.w),v=J.O(w.a),w=w.b,u=new A.ez(v,w);u.k();){t=u.c
t=t>=0?new A.H(w+t,v.gt()):A.aD(A.cN())
s=t.a>=2?B.ko:B.i2
x.push(new A.G(D.aAF,A.c(t.b,r,r,r,r,r,e,s,r,r),r))}return new E.ix(r,q,x)},
$2(d,e){return this.$3$header(d,e,!1)},
$S:z+0}
C.d5f.prototype={
$4$key$strong(d,e,f,g){var x=null,w=this.a,v=A.an(A.c(d,x,x,x,x,x,g?w.x:w.Q,x,x,x),1),u=C.kZ(e,this.b)
if(g){w=w.w
w=w==null?x:w.kG(B.cr)}else w=w.Q
return new A.G(B.ne,A.ai(A.a([v,A.c(u,x,x,x,x,x,w,x,x,x)],y.u),B.v,x,B.d,B.e,0,x),f)},
$2(d,e){return this.$4$key$strong(d,e,null,!1)},
$3$strong(d,e,f){return this.$4$key$strong(d,e,null,f)},
$3$key(d,e,f){return this.$4$key$strong(d,e,f,!1)},
$S:1600}
C.d5e.prototype={
$2(d,e){return B.i.aT(e,d)},
$S:524}
C.dl5.prototype={
$1(d){var x,w,v='</td><td class="r">',u=C.pl(d.b),t=C.dvA(d.c),s=d.d,r=D.xN.h(0,s)
s=C.pl(r==null?s:r)
r=this.a.Q
x=C.kZ(d.e,r)
w=d.f
w=w===0?"\u2014":C.dvC(w)
return"<tr><td>"+d.a+"</td><td>"+u+v+t+" "+s+v+x+v+w+v+C.dvC(d.r)+v+C.kZ(d.w,r)+"</td></tr>"},
$S:1602}
C.dl6.prototype={
$2(d,e){return B.i.aT(e,d)},
$S:524}
C.dl7.prototype={
$1(d){var x=this.a
return"<tr><td>KDV "+C.dvC(d)+'</td><td class="r">'+C.kZ(x.db.h(0,d).b,x.Q)+"</td></tr>"},
$S:157};(function inheritance(){var x=a.inheritMany
x(A.J,[C.KJ,C.Ol,C.aNS,C.aNR,C.aWn])
x(A.em,[C.bet,C.d5e,C.dl6])
x(A.dq,[C.bes,C.cpn,C.d5f,C.dl5,C.dl7])})()
A.dD(b.typeUniverse,JSON.parse('{"KJ":{"J":[],"k":[]},"Ol":{"J":[],"k":[]},"aNS":{"J":[],"k":[]},"aNR":{"J":[],"k":[]},"aWn":{"J":[],"k":[]}}'))
var y={x:A.V("w<j>"),m:A.V("w<ix>"),u:A.V("w<k>"),l:A.V("w<j?>"),w:A.V("j"),q:A.V("d<j>"),s:A.V("cQ<j>")};(function constants(){D.LK=new A.aT(0,360,0,1/0)
D.LL=new A.aT(0,900,0,1/0)
D.aAF=new A.aq(6,8,6,8)
D.aBx=new E.a3O(36)
D.aBz=new E.wA(1.2)
D.aBB=new E.wA(1.4)
D.OO=new E.wA(0.8)
D.aBA=new E.wA(1.5)
D.bfx=new A.dt([0,D.aBx,1,F.DI,2,D.aBz,3,D.aBB,4,D.OO,5,D.OO,6,D.aBA],A.V("dt<A,qC>"))
D.bpl={C62:0,HUR:1,DAY:2,MON:3,KGM:4,MTR:5,MTK:6,LTR:7}
D.xN=new A.a0(D.bpl,["Adet","Saat","G\xfcn","Ay","Kilogram","Metre","Metrekare","Litre"],A.V("a0<j,j>"))
D.adj=new A.d("invoice-lines",y.q)
D.c6Y=new A.d("invoice-payable",y.q)
D.cci=new A.d("invoice-meta",y.q)
D.cgt=new A.d("invoice-preview-banner",y.q)
D.cgS=new A.d("invoice-totals",y.q)
D.cn6=new A.d("invoice-template",y.q)})()};
(a=>{a["53bTelPqqC87p74FUXoeib7BouI="]=a.current})($__dart_deferred_initializers__);