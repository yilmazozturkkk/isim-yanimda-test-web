((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,F,G,B={
dZM(d,e){return new B.FG(d,e)},
mO(d,e,f,g){if(e<f||e>g)throw A.P(new B.FG(d,""+f+" ile "+g+" aras\u0131nda olmal\u0131"))},
a2V(d){var x,w,v,u,t=null,s=C.b.t(d)
s=A.aq(s," ","")
x=A.aq(s,"\u20ba","")
s=x.length
if(s===0)return t
w=C.b.w5(x,A.a5("[.,]",!0,!1))
if(w>=0&&s-w-1<=2){v=C.b.a4(x,0,w)
u=C.b.bv(x,w+1)}else{v=x
u=""}s=A.a5("[.,]",!0,!1)
v=A.aq(v,s,"")
s=A.a5("^\\d{1,11}$",!0,!1)
if(s.b.test(v)){s=A.a5("^\\d{0,2}$",!0,!1)
s=!s.b.test(u)}else s=!0
if(s)return t
return A.cH(v,t,t)*100+A.cH(C.b.DV(u,2,"0"),t,t)},
avt(d){var x,w,v,u,t=null,s=C.b.t(d)
s=A.aq(s,"%","")
x=A.aq(s," ","")
w=A.a5("^(\\d{1,3})(?:[.,](\\d{1,4}))?$",!0,!1).dL(x)
if(w==null)return t
s=w.b
v=s[1]
v.toString
v=A.cH(v,t,t)
s=s[2]
u=v*1e4+A.cH(C.b.DV(s==null?"":s,4,"0"),t,t)
return u>1e6?t:u},
KD(d){var x=C.b.t(d),w=A.aq(x,".","")
x=A.a5("^\\d{1,7}$",!0,!1)
return x.b.test(w)?A.cH(w,null,null):null},
eR3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.length
if(k===0||k>10)throw A.P(D.anU)
B.mO(A.a("Ayl\u0131k i\u015flem",null),d,0,1e7)
B.mO("Ortalama sepet",f,0,1e10)
x=d*f
w=A.b([],y.B)
for(k=e.length,v=x===0,u=y.N,t=y.X,s="0 ile "+1e11+" aras\u0131nda olmal\u0131",r=0;r<e.length;e.length===k||(0,A.w)(e),++r){q=e[r]
p=q.a
if(C.b.t(p).length===0)throw A.P(D.anV)
o=A.a("{ad} oran\u0131",A.k(["ad",p],u,t))
n=q.b
if(n<0||n>1e6)A.aF(B.dZM(o,"0 ile 1000000 aras\u0131nda olmal\u0131"))
o=A.a("{ad} i\u015flem ba\u015f\u0131",A.k(["ad",p],u,t))
m=q.c
if(m<0||m>1e8)A.aF(B.dZM(o,"0 ile 100000000 aras\u0131nda olmal\u0131"))
p=A.a("{ad} ayl\u0131k sabit",A.k(["ad",p],u,t))
o=q.d
if(o<0||o>1e11)A.aF(B.dZM(p,s))
l=d*(E.fr(A.c4(f).az(0,A.c4(n)),A.c4(1e6))+m)+o
p=v?0:E.fr(A.c4(l).az(0,A.c4(1e6)),A.c4(x))
w.push(new B.H7(q,l,x-l,p))}C.c.d8(w,new B.dSW())
return w},
eQS(d,e,f,g,h){var x,w,v,u,t=1e6
B.mO(A.a("Haftal\u0131k randevu",null),e,0,t)
B.mO(A.a("\u0130ptal/gelmeme oran\u0131",null),f,0,t)
B.mO(A.a("Ortalama \xfccret",null),g,0,1e10)
B.mO("Yeniden doldurma",h,0,t)
B.mO("Azalma",d,0,t)
x=new B.dSJ(e,h)
w=new B.dSK(x,g)
v=E.fr(A.c4(f).az(0,A.c4(1e6-d)),A.c4(t))
u=w.$1(f)
return new B.bmH(E.fr(A.c4(x.$1(f)),A.c4(t)),E.fr(A.c4(x.$1(f)).az(0,A.c4(g)),A.c4(t)),u,E.fr(A.c4(u),A.c4(12)),u-w.$1(v))},
eQn(d){var x,w,v,u=C.c.dP(D.G4,0,new B.dSl()),t=A.b([],y.d)
for(x=0,w=0;w<9;++w){v=D.G4[w]
if(d.l(0,v.a))x+=v.c
else t.push(v)}C.c.d8(t,new B.dSm())
return new B.bkC(E.fr(A.c4(x*100),A.c4(u)),t)},
FG:function FG(d,e){this.a=d
this.b=e},
aIo:function aIo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
H7:function H7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dSW:function dSW(){},
bmH:function bmH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dSJ:function dSJ(d,e){this.a=d
this.b=e},
dSK:function dSK(d,e){this.a=d
this.b=e},
mn:function mn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkC:function bkC(d,e){this.a=d
this.b=e},
dSl:function dSl(){},
dSm:function dSm(){},
e8q(d){return A.S(d,!1).b5(A.ch(new B.bbr(),!1,D.bHQ,y.H))},
AL(d,e){return d==null?A.aF(new B.amC(e)):d},
G4:function G4(d){this.a=d},
bbr:function bbr(){},
EP:function EP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aij:function aij(){},
cbZ:function cbZ(d){this.a=d},
cc0:function cc0(d){this.a=d},
cc_:function cc_(){},
amC:function amC(d){this.a=d},
a5q:function a5q(d){this.a=d},
aPe:function aPe(d){this.d=d
this.c=this.a=null},
abw:function abw(d){this.a=d},
aXf:function aXf(d){var _=this
_.w=!0
_.d=d
_.c=_.a=null},
d4a:function d4a(d){this.a=d},
d49:function d49(d,e){this.a=d
this.b=e},
a5S:function a5S(d){this.a=d},
aPK:function aPK(d){this.d=d
this.c=this.a=null},
a5m:function a5m(d){this.a=d},
aPc:function aPc(d){this.d=d
this.c=this.a=null},
agm:function agm(d){this.a=d},
b35:function b35(d){this.d=d
this.c=this.a=null},
dDs:function dDs(d,e){this.a=d
this.b=e},
dDr:function dDr(d,e,f){this.a=d
this.b=e
this.c=f},
abP:function abP(d){this.a=d},
aXA:function aXA(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
d79:function d79(d,e){this.a=d
this.b=e},
d78:function d78(d,e){this.a=d
this.b=e},
d7a:function d7a(d){this.a=d},
d77:function d77(){},
d7b:function d7b(d){this.a=d},
d76:function d76(){},
d7c:function d7c(d,e){this.a=d
this.b=e},
d7d:function d7d(d,e){this.a=d
this.b=e},
eTo(d,e,f){var x,w,v,u,t,s=null,r=C.b.t(e)
if(r.length===0)return s
switch(d.a){case 0:x=A.a5("\\s",!0,!1)
if(x.b.test(r))return s
x=A.a5("^[a-zA-Z][a-zA-Z0-9+.-]*:",!0,!1)
w=A.kM(x.b.test(r)?r:"https://"+r)
if(w==null||w.geV()!=="https")return s
x=A.a5("^[^.\\s]+(\\.[^.\\s]+)+$",!0,!1)
v=w.geY()
if(!x.b.test(v))return s
x=A.a5("^[\\d.]+$",!0,!1)
v=w.geY()
if(x.b.test(v))return s
if(w.gEu().length!==0)return s
return w.n(0)
case 1:x=A.a5("[^\\d\\s()+.-]",!0,!1)
if(x.b.test(r))return s
x=A.a5("\\D",!0,!1)
u=A.aq(r,x,"")
if(C.b.ao(u,"00"))u=C.b.bv(u,2)
else if(!C.b.ao(r,"+")){if(C.b.ao(u,"0"))u=C.b.bv(u,1)
if(u.length===10)u="90"+u}x=u.length
if(x<11||x>15)return s
t=C.b.t(f)
x=t.length===0?"":"?text="+A.kc(2,t,C.aF,!1)
return"https://wa.me/"+u+x
case 2:x=f.length
v=x===0
if(!v)x=x<8||x>63
else x=!1
if(x)return s
x=new B.dVX()
return v?"WIFI:T:nopass;S:"+A.f(x.$1(r))+";;":"WIFI:T:WPA;S:"+A.f(x.$1(r))+";P:"+A.f(x.$1(f))+";;"}},
XO:function XO(d,e){this.a=d
this.b=e},
dVX:function dVX(){},
dVY:function dVY(){},
eAj(d){var x,w,v=A.ecw(d),u=v.length,t=u+8,s=new A.e_(""),r=""+t,q=""+t*8
s.a='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+r+" "+r+'" width="'+q+'" height="'+q+'" shape-rendering="crispEdges"><rect width="'+r+'" height="'+r+'" fill="#fff"/><path fill="#000" d="'
for(x=0;x<u;++x)for(r=x+4,w=0;w<u;++w)if(v[x][w])s.a+="M"+(w+4)+" "+r+"h1v1h-1z"
u=s.a+='"/></svg>'
return u.charCodeAt(0)==0?u:u}},D,E,H,I
A=c[0]
C=c[2]
F=c[262]
G=c[201]
B=a.updateHolder(c[48],B)
D=c[271]
E=c[83]
H=c[180]
I=c[195]
B.FG.prototype={
n(d){return this.a+": "+this.b},
$icP:1}
B.aIo.prototype={}
B.H7.prototype={}
B.bmH.prototype={}
B.mn.prototype={}
B.bkC.prototype={}
B.G4.prototype={
p(d){var x,w,v,u,t,s=null,r=A.cQ(s,C.ac,s,s,s,s,!1,s,A.c(A.a("\xdccretsiz i\u015fletme ara\xe7lar\u0131",s),s,s,s,s,s,s,s,s,s),56,1200),q=A.c(A.a("Hesaplar cihaz\u0131n\u0131zda yap\u0131l\u0131r; girdi\u011finiz de\u011ferler kaydedilmez ya da g\xf6nderilmez. Oranlar\u0131 kendiniz girersiniz; sonu\xe7lar senaryodur. Vergi ve muhasebe kararlar\u0131 i\xe7in mali m\xfc\u015favirinize dan\u0131\u015f\u0131n.",s),new A.e("bt-note",y.O),s,s,s,s,s,s,s,s),p=A.j(d).e
p===$&&A.d()
p=A.i(p,"business_tools.randevuKapasitesi",s)
x=A.j(d).e
x===$&&A.d()
x=A.i(x,"business_tools.fiyatSenaryosu",s)
w=A.j(d).e
w===$&&A.d()
w=A.i(w,"business_tools.komisyonKarsilastirma",s)
v=A.j(d).e
v===$&&A.d()
v=A.i(v,"business_tools.iptalVeGelmemeKaybi",s)
u=A.j(d).e
u===$&&A.d()
u=A.i(u,"business_tools.gorunurlukVeProfilKontrol",s)
t=A.j(d).e
t===$&&A.d()
return A.ce(r,s,new A.d2(A.bC(A.b([q,new A.aD(s,12,s,s),new B.EP("capacity",p,C.et,new B.a5q(s),s),new B.EP("price",x,H.F_,new B.abw(s),s),new B.EP("commission",w,D.aHk,new B.a5S(s),s),new B.EP("cancel",v,G.r9,new B.a5m(s),s),new B.EP("visibility",u,D.aHh,new B.agm(s),s),new B.EP("qr",A.i(t,"business_tools.qrKod",s),I.Ri,D.bzO,s)],y.p),s,D.c42,C.L,s,s,!1),720,!1,s),s,s)}}
B.EP.prototype={
p(d){var x=this,w=null,v=A.aO(x.e,w,w,w,w),u=A.c(x.d,w,w,w,w,w,w,w,w,w)
return A.aS(A.hR(A.b([x.f],y.p),F.OW,w,w,!1,new A.e("bt-"+x.c,y.O),v,!1,w,w,w,w,u),w,w,w,w,w,w)}}
B.aij.prototype={
aQj(d,e){return this.d.cW(d,new B.cbZ(e))},
iy(d){return this.aQj(d,"")},
tA(d,e,f,g){var x=null
return new A.H(C.al,A.Z(x,C.k,!1,x,!0,C.j,x,A.a_(),this.aQj(d,g),x,x,x,x,x,2,A.W(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,e,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x),C.m,!0,x,x,!0,x,!1,x,C.u,x,x,x,new A.e("bt-f-"+d,y.O),x,C.bb,x,x,x,1,x,x,!1,"\u2022",x,new B.cc0(this),x,x,x,!1,x,x,!1,x,!0,x,C.t,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.o,x,C.r,x,x,x,x),x)},
a7n(d,e,f){return this.tA(d,e,null,f)},
vP(d,e,f){return this.tA(d,e,f,"")},
aot(d,e){return this.tA(d,e,null,"")},
q(){var x,w
for(x=this.d,x=new A.eJ(x,x.r,x.e);x.k();){w=x.d
w.F$=$.F()
w.E$=0}this.R()},
aad(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=null,j=null
try{k=this.a6k()}catch(v){u=A.au(v)
if(u instanceof B.FG){x=u
k=C.oE
j=x.a+": "+x.b}else if(u instanceof B.amC){w=u
k=C.oE
j=A.a("Ge\xe7erli bir de\u011fer girin: {alan}",A.k(["alan",w.a],y.N,y.X))}else throw v}if(j!=null){u=j
t=this.c
t.toString
t=A.c(u,new A.e("bt-"+d+"-error",y.O),l,l,l,l,A.cm(l,l,A.x(t).ax.fy,l,l,l,l,l,l,l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
u=t}else{u=y.p
t=A.b([],u)
for(s=k,r=s.length,q="bt-"+d+"-",p=y.O,o=0;o<s.length;s.length===r||(0,A.w)(s),++o){n=s[o]
m=n.a
t.push(A.aj(A.b([new A.ed(1,C.aN,A.c(m,l,l,l,l,l,l,l,l,l),l),C.af,new A.f5(1,C.bm,A.c(n.b,new A.e(q+m,p),l,l,l,l,C.JN,C.iF,l,l),l)],u),C.w,l,C.d,C.e,0,l))}u=A.y(t,C.B,l,C.d,C.e,0,C.f)}return new A.H(C.by,u,l)}}
B.amC.prototype={$icP:1}
B.a5q.prototype={
B(){return new B.aPe(A.M(y.N,y.c))}}
B.aPe.prototype={
a6k(){var x,w,v,u,t=this,s=null,r=B.AL(B.KD(t.iy("dk").a.a),A.a("g\xfcnl\xfck \xe7al\u0131\u015fma",s)),q=B.AL(B.KD(t.iy("kisi").a.a),A.a("\xe7al\u0131\u015fan",s)),p=B.AL(B.KD(t.iy("hizmet").a.a),A.a("hizmet s\xfcresi",s)),o=B.KD(t.iy("ara").a.a)
if(o==null)o=0
x=B.AL(B.KD(t.iy("gun").a.a),A.a("haftal\u0131k g\xfcn",s))
w=B.KD(t.iy("randevu").a.a)
if(w==null)w=0
B.mO(A.a("G\xfcnl\xfck \xe7al\u0131\u015fma (dk)",s),r,1,1440)
B.mO(A.a("\xc7al\u0131\u015fan/koltuk",s),q,1,500)
B.mO(A.a("Hizmet s\xfcresi (dk)",s),p,5,1440)
B.mO("Ara (dk)",o,0,240)
B.mO(A.a("Haftal\u0131k g\xfcn",s),x,1,7)
B.mO(A.a("Haftal\u0131k randevu",s),w,0,1e6)
v=C.h.hO(r,p+o)*q
u=v*x
r=u===0?0:E.fr(A.c4(w).az(0,A.c4(1e6)),A.c4(u))
q=u>w?u-w:0
p=w>u?w-u:0
q=A.b([new A.B(A.a("G\xfcnl\xfck randevu kapasitesi",s),""+v),new A.B(A.a("Haftal\u0131k kapasite",s),""+u),new A.B("Doluluk",E.a2Y(r)),new A.B(A.a("Bo\u015f randevu yeri (hafta)",s),""+q)],y.L)
if(p>0)q.push(new A.B(A.a("Kapasiteyi a\u015fan",s),""+p))
return q},
p(d){var x=this,w="dk",v=null
return A.y(A.b([x.tA(w,A.a("G\xfcnl\xfck \xe7al\u0131\u015fma s\xfcresi",v),w,"540"),x.a7n("kisi",A.a("Ayn\u0131 anda hizmet veren ki\u015fi/koltuk",v),"1"),x.tA("hizmet",A.a("Ortalama hizmet s\xfcresi",v),w,"45"),x.tA("ara",A.a("\u0130ki randevu aras\u0131 haz\u0131rl\u0131k",v),w,"15"),x.a7n("gun",A.a("Haftada \xe7al\u0131\u015f\u0131lan g\xfcn",v),"6"),x.aot("randevu",A.a("Bu hafta al\u0131nan randevu",v)),x.aad("capacity")],y.p),C.w,v,C.d,C.e,0,C.f)}}
B.abw.prototype={
B(){return new B.aXf(A.M(y.N,y.c))}}
B.aXf.prototype={
a6k(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="KDV oran\u0131",h=1e10,g=1e6,f="\u20ba",e=C.b.t(k.iy("adet").a.a).length===0?j:B.KD(k.iy("adet").a.a),d=B.AL(B.a2V(k.iy("fiyat").a.a),"fiyat"),a0=k.w,a1=B.AL(B.avt(k.iy("kdv").a.a),A.a(i,j)),a2=B.a2V(k.iy("maliyet").a.a)
if(a2==null)a2=0
x=B.avt(k.iy("kom").a.a)
if(x==null)x=0
w=B.a2V(k.iy("sabit").a.a)
if(w==null)w=0
B.mO("Fiyat",d,1,h)
B.mO(A.a(i,j),a1,0,g)
B.mO("Komisyon",x,0,g)
B.mO("Birim maliyet",a2,0,h)
B.mO("Sabit gider",w,0,1e11)
v=e==null
if(!v)B.mO(A.a("Ayl\u0131k adet",j),e,0,1e7)
u=a0?E.e4X(d,a1):new E.aD7(d,E.fr(A.c4(d).az(0,A.c4(a1)),A.c4(g)))
d=u.a
a0=u.b
a1=d+a0
t=E.fr(A.c4(a1).az(0,A.c4(x)),A.c4(g))
s=d-a2-t
a2=d===0?0:E.fr(A.c4(s).az(0,A.c4(g)),A.c4(d))
x=s>0?E.avA(w,s):j
w=v?j:e*s-w
v=A.a("KDV hari\xe7 fiyat",j)
d=E.dV(d,f)
r=A.a("KDV (gelir de\u011fildir)",j)
a0=E.dV(a0,f)
q=A.a("M\xfc\u015fteri \xf6der",j)
a1=E.dV(a1,f)
p=E.dV(t,f)
o=A.a("Birim katk\u0131",j)
n=E.dV(s,f)
m=A.a("Katk\u0131 oran\u0131",j)
a2=E.a2Y(a2)
l=A.a("Ba\u015fa ba\u015f (ayl\u0131k adet)",j)
x=x==null?A.a("Yok \u2014 fiyat maliyeti kar\u015f\u0131lam\u0131yor",j):A.f(x)
x=A.b([new A.B(v,d),new A.B(r,a0),new A.B(q,a1),new A.B("Komisyon/kesinti",p),new A.B(o,n),new A.B(m,a2),new A.B(l,x)],y.L)
if(w!=null)x.push(new A.B(A.a("Ayl\u0131k sonu\xe7",j),E.dV(w,f)))
return x},
p(d){var x=this,w=null,v=x.tA("fiyat",A.a("Hizmet fiyat\u0131",w),"\u20ba","1.200"),u=A.j(d).e
u===$&&A.d()
return A.y(A.b([v,A.cV(C.A,w,D.cBe,new B.d4a(x),w,A.c(A.i(u,"business_tools.fiyataKdvDahil",w),w,w,w,w,w,w,w,w,w),x.w),x.vP("kdv",A.a("KDV oran\u0131 (kendi oran\u0131n\u0131z\u0131 girin)",w),"%"),x.vP("maliyet",A.a("Birim malzeme/do\u011frudan maliyet",w),"\u20ba"),x.vP("kom",A.a("Komisyon/\xf6deme kesintisi",w),"%"),x.vP("sabit",A.a("Ayl\u0131k sabit gider (kira, maa\u015f\u2026)",w),"\u20ba"),x.aot("adet",A.a("Ayl\u0131k beklenen sat\u0131\u015f adedi (iste\u011fe ba\u011fl\u0131)",w)),x.aad("price")],y.p),C.w,w,C.d,C.e,0,C.f)}}
B.a5S.prototype={
B(){return new B.aPK(A.M(y.N,y.c))}}
B.aPK.prototype={
a6k(){var x,w,v,u,t,s,r,q,p=this,o=A.b([],y.b)
for(x=0;x<3;++x){w=""+x
v="ad"+w
if(C.b.t(p.iy(v).a.a).length!==0){v=C.b.t(p.iy(v).a.a)
u=B.avt(p.iy("oran"+w).a.a)
if(u==null)u=0
t=B.a2V(p.iy("islem"+w).a.a)
if(t==null)t=0
w=B.a2V(p.iy("sabit"+w).a.a)
o.push(new B.aIo(v,u,t,w==null?0:w))}}s=B.eR3(B.AL(B.KD(p.iy("adet").a.a),A.a("ayl\u0131k i\u015flem",null)),o,B.AL(B.a2V(p.iy("sepet").a.a),"ortalama sepet"))
o=A.b([],y.L)
for(w=s.length,r=0;r<s.length;s.length===w||(0,A.w)(s),++r){q=s[r]
o.push(new A.B(q.a.a,E.dV(q.b,"\u20ba")+" \xb7 "+E.a2Y(q.d)+" \xb7 net "+E.dV(q.c,"\u20ba")))}return o},
p(d){var x,w,v,u,t,s=this,r=null,q=y.p,p=A.b([s.a7n("adet",A.a("Ayl\u0131k i\u015flem say\u0131s\u0131",r),"100"),s.tA("sepet",A.a("Ortalama sepet",r),"\u20ba","500")],q)
for(x=y.N,w=y.X,v=0;v<3;v=u){u=v+1
t=""+v
C.c.u(p,A.b([C.p,A.c(A.a("Kanal {x}",A.k(["x",u],x,w)),r,r,r,r,r,A.x(d).ok.as,r,r,r),s.aot("ad"+t,A.a("Kanal ad\u0131",r)),s.vP("oran"+t,A.a("Komisyon oran\u0131",r),"%"),s.vP("islem"+t,A.a("\u0130\u015flem ba\u015f\u0131 sabit \xfccret",r),"\u20ba"),s.vP("sabit"+t,A.a("Ayl\u0131k sabit \xfccret",r),"\u20ba")],q))}p.push(new A.H(C.al,A.c(A.a("Haz\u0131r oran yoktur; s\xf6zle\u015fmenizdeki g\xfcncel oranlar\u0131 girin. S\u0131ralama en d\xfc\u015f\xfck ayl\u0131k maliyetten ba\u015flar.",r),r,r,r,r,r,r,r,r,r),r))
p.push(s.aad("commission"))
return A.y(p,C.B,r,C.d,C.e,0,C.f)}}
B.a5m.prototype={
B(){return new B.aPc(A.M(y.N,y.c))}}
B.aPc.prototype={
a6k(){var x,w,v=this,u=null,t=B.AL(B.KD(v.iy("randevu").a.a),A.a("haftal\u0131k randevu",u)),s=B.AL(B.avt(v.iy("iptal").a.a),A.a("iptal oran\u0131",u)),r=B.AL(B.a2V(v.iy("ucret").a.a),A.a("ortalama \xfccret",u)),q=B.avt(v.iy("dolum").a.a)
if(q==null)q=0
x=B.avt(v.iy("azalma").a.a)
w=B.eQS(x==null?0:x,t,s,r,q)
t=A.b([new A.B(A.a("Haftal\u0131k bo\u015f kalan randevu",u),""+w.a),new A.B(A.a("Haftal\u0131k kay\u0131p",u),E.dV(w.b,"\u20ba")),new A.B(A.a("Ayl\u0131k ortalama kay\u0131p",u),E.dV(w.d,"\u20ba")),new A.B(A.a("Y\u0131ll\u0131k kay\u0131p",u),E.dV(w.c,"\u20ba"))],y.L)
s=w.e
if(s>0)t.push(new A.B(A.a("\u0130ptal azal\u0131rsa y\u0131ll\u0131k kazan\u0131m",u),E.dV(s,"\u20ba")))
return t},
p(d){var x=this,w=null
return A.y(A.b([x.a7n("randevu",A.a("Haftal\u0131k randevu",w),"100"),x.tA("iptal",A.a("\u0130ptal + gelmeme oran\u0131",w),"%","10"),x.tA("ucret",A.a("Ortalama randevu \xfccreti",w),"\u20ba","500"),x.vP("dolum",A.a("Bo\u015falan yerin yeniden dolma oran\u0131",w),"%"),x.vP("azalma",A.a("Hat\u0131rlatma/kapora ile beklenen azalma",w),"%"),x.aad("cancel")],y.p),C.w,w,C.d,C.e,0,C.f)}}
B.agm.prototype={
B(){return new B.b35(A.aL(y.N))}}
B.b35.prototype={
p(d){var x,w,v,u,t,s,r=null,q=this.d,p=B.eQn(q),o=A.b([],y.p)
for(x=y.O,w=0;w<9;++w){v=D.G4[w]
u=v.a
t=q.l(0,u)
s=A.c(v.b,r,r,r,r,r,r,r,r,r)
o.push(A.fz(C.A,r,r,new A.e("bt-v-"+u,x),new B.dDs(this,v),A.c(v.d,r,r,r,r,r,r,r,r,r),s,t))}q=y.N
x=y.X
o.push(A.c(A.a("Profil puan\u0131: {puan}/100",A.k(["puan",p.a],q,x)),D.cCw,r,r,r,r,A.x(d).ok.w,r,r,r))
u=p.b
if(u.length!==0)o.push(A.c(A.a("\xd6nce: {baslik}",A.k(["baslik",C.c.gV(u).b],q,x)),D.cg3,r,r,r,r,r,r,r,r))
return A.y(o,C.B,r,C.d,C.e,0,C.f)}}
B.abP.prototype={
B(){var x=$.F()
return new B.aXA(D.HW,new A.L(C.y,x),new A.L(C.y,x))}}
B.aXA.prototype={
q(){var x=this.e,w=$.F()
x.F$=w
x.E$=0
x=this.f
x.F$=w
x.E$=0
this.R()},
beO(d){var x=null,w=this.c.K(y.q).f
w.je()
w.aa(A.aR(x,x,x,x,x,C.j,x,A.c(d,x,x,x,x,x,x,x,x,x),x,C.H,x,x,x,x,x,x,x,x,x,x))
return w},
Zz(d){return this.bhH(d)},
bhH(d){var x=0,w=A.q(y.H),v=this,u
var $async$Zz=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=2
return A.h(A.kW(new A.jX(d)),$async$Zz)
case 2:u=v.c
if(u!=null){u=A.j(u).e
u===$&&A.d()
v.beO(A.i(u,"business_tools.qrKopyalandi",null))}return A.o(null,w)}})
return A.p($async$Zz,w)},
p(d){var x,w,v,u,t,s,r,q=this,p=null,o="business_tools.qr.",n=q.e,m=n.a.a,l=C.b.t(m),k=q.f,j=B.eTo(q.d,m,k.a.a)
m=y.p
x=A.b([],m)
for(w=y.O,v=y.f,u=0;u<3;++u){t=D.bf0[u]
s=t.b
r=d.K(v)
r=r==null?p:r.f
r=(r==null?$.cC():r).e
r===$&&A.d()
x.push(A.cU(p,new A.e("bt-qr-"+s,w),A.c(A.i(r,o+s,p),p,p,p,p,p,p,p,p,p),p,new B.d79(q,t),q.d===t,p,p))}x=A.a4(C.x,x,C.z,p,0,6)
w=q.d
switch(w.a){case 0:v=C.pt
break
case 1:v=C.dJ
break
case 2:v=C.d6
break
default:v=p}s=A.j(d).e
s===$&&A.d()
w=A.i(s,o+w.b+".a",p)
if(l.length!==0&&j==null){l=q.d
s=A.j(d).e
s===$&&A.d()
l=A.i(s,o+l.b+".hata",p)}else l=p
v=A.b([x,A.Z(p,C.k,!1,p,!0,C.j,p,A.a_(),n,p,p,p,p,p,2,A.W(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,l,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,w,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),C.m,!0,p,p,!0,p,!1,p,C.u,p,p,p,D.c1k,p,v,p,300,p,1,p,p,!1,"\u2022",p,new B.d7a(q),p,p,p,!1,p,p,!1,p,!0,p,C.t,p,p,p,p,p,p,p,p,p,p,p,p,!0,C.o,p,C.r,p,p,p,p)],m)
n=q.d
if(n!==D.HW){l=n===D.aa2?120:63
x=A.j(d).e
x===$&&A.d()
v.push(A.Z(p,C.k,!1,p,!0,C.j,p,A.a_(),k,p,p,p,p,p,2,A.W(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.i(x,o+n.b+".b",p),p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),C.m,!0,p,p,!0,p,!1,p,C.u,p,p,p,D.cpF,p,p,p,l,p,1,p,p,!1,"\u2022",p,new B.d7b(q),p,p,p,!1,p,p,!1,p,!0,p,C.t,p,p,p,p,p,p,p,p,p,p,p,p,!0,C.o,p,C.r,p,p,p,p))}if(j!=null){n=A.j(d).e
n===$&&A.d()
n=A.cG(new A.D7(j,240,A.i(n,"business_tools.qrKod",p),D.cqA),p,p)
l=A.j(d).e
l===$&&A.d()
l=A.b([A.cN(C.S4,D.c8w,A.c(A.i(l,"business_tools.qrIndir",p),p,p,p,p,p,p,p,p,p),new B.d7c(q,j),p)],m)
if(q.d!==D.aa3){k=A.j(d).e
k===$&&A.d()
l.push(A.cN(C.rx,D.cnO,A.c(A.i(k,"business_tools.qrKopyala",p),p,p,p,p,p,p,p,p,p),new B.d7d(q,j),p))}C.c.u(v,A.b([C.p,n,C.p,A.a4(C.hQ,l,C.z,p,0,8)],m))}return A.y(v,C.B,p,C.d,C.e,0,C.f)}}
B.XO.prototype={
P(){return"QrKind."+this.b}}
var z=a.updateTypes(["D(H7,H7)","D(D,mn)","D(mn,mn)"])
B.dSW.prototype={
$2(d,e){var x=C.h.aS(d.b,e.b)
return x!==0?x:C.b.aS(d.a.a,e.a.a)},
$S:z+0}
B.dSJ.prototype={
$1(d){return E.fr(A.c4(this.a).az(0,A.c4(d)).az(0,A.c4(1e6-this.b)),A.c4(1e6))},
$S:81}
B.dSK.prototype={
$1(d){return E.fr(A.c4(this.a.$1(d)).az(0,A.c4(this.b)).az(0,A.c4(52)),A.c4(1e6))},
$S:81}
B.dSl.prototype={
$2(d,e){return d+e.c},
$S:z+1}
B.dSm.prototype={
$2(d,e){var x=C.h.aS(e.c,d.c)
return x!==0?x:C.b.aS(d.a,e.a)},
$S:z+2}
B.bbr.prototype={
$1(d){return D.atm},
$S:475}
B.cbZ.prototype={
$0(){return new A.L(new A.ah(this.a,C.D,C.C),$.F())},
$S:375}
B.cc0.prototype={
$1(d){return this.a.j(new B.cc_())},
$S:3}
B.cc_.prototype={
$0(){},
$S:0}
B.d4a.prototype={
$1(d){var x=this.a
return x.j(new B.d49(x,d))},
$S:2}
B.d49.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dDs.prototype={
$1(d){var x=this.a
return x.j(new B.dDr(x,d,this.b))},
$S:19}
B.dDr.prototype={
$0(){var x=this.a.d,w=this.c.a
return this.b===!0?x.J(0,w):x.S(0,w)},
$S:0}
B.d79.prototype={
$1(d){var x=this.a
return x.j(new B.d78(x,this.b))},
$S:2}
B.d78.prototype={
$0(){var x=this.a
x.d=this.b
x.e.cX(C.aJ)
x.f.cX(C.aJ)},
$S:0}
B.d7a.prototype={
$1(d){return this.a.j(new B.d77())},
$S:3}
B.d77.prototype={
$0(){},
$S:0}
B.d7b.prototype={
$1(d){return this.a.j(new B.d76())},
$S:3}
B.d76.prototype={
$0(){},
$S:0}
B.d7c.prototype={
$0(){A.AO(B.eAj(this.b),"qr-kod.svg","image/svg+xml")
return null},
$S:0}
B.d7d.prototype={
$0(){return this.a.Zz(this.b)},
$S:0}
B.dVX.prototype={
$1(d){return A.rc(d,A.a5('[\\\\;,":]',!0,!1),new B.dVY(),null)},
$S:13}
B.dVY.prototype={
$1(d){return"\\"+A.f(d.h(0,0))},
$S:56};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.FG,B.aIo,B.H7,B.bmH,B.mn,B.bkC,B.amC])
x(A.ex,[B.dSW,B.dSl,B.dSm])
x(A.dd,[B.dSJ,B.dSK,B.bbr,B.cc0,B.d4a,B.dDs,B.d79,B.d7a,B.d7b,B.dVX,B.dVY])
x(A.N,[B.G4,B.EP])
x(A.G,[B.aij,B.b35,B.aXA])
x(A.dH,[B.cbZ,B.cc_,B.d49,B.dDr,B.d78,B.d77,B.d76,B.d7c,B.d7d])
x(A.E,[B.a5q,B.abw,B.a5S,B.a5m,B.agm,B.abP])
x(B.aij,[B.aPe,B.aXf,B.aPK,B.aPc])
w(B.XO,A.iS)})()
A.db(b.typeUniverse,JSON.parse('{"FG":{"cP":[]},"a5q":{"E":[],"r":[]},"abw":{"E":[],"r":[]},"a5S":{"E":[],"r":[]},"a5m":{"E":[],"r":[]},"agm":{"E":[],"r":[]},"abP":{"E":[],"r":[]},"G4":{"N":[],"r":[]},"EP":{"N":[],"r":[]},"aij":{"G":["1"]},"amC":{"cP":[]},"aPe":{"G":["a5q"]},"aXf":{"G":["abw"]},"aPK":{"G":["a5S"]},"aPc":{"G":["a5m"]},"b35":{"G":["agm"]},"aXA":{"G":["abP"]}}'))
A.a1S(b.typeUniverse,JSON.parse('{"aij":1}'))
var y=(function rtii(){var x=A.V
return{f:x("jB"),B:x("z<H7>"),d:x("z<mn>"),L:x("z<+(l,l)>"),b:x("z<aIo>"),p:x("z<r>"),N:x("l"),c:x("L"),O:x("e<l>"),q:x("hj"),X:x("R?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.anU=new B.FG("Kanal","1 ile 10 aras\u0131nda kanal girin")
D.anV=new B.FG("Kanal ad\u0131","bo\u015f olamaz")
D.atm=new B.G4(null)
D.aHh=new A.X(61258,"MaterialIcons",!1)
D.aHk=new A.X(61296,"MaterialIcons",!1)
D.aR1=new B.mn("ad_bolge","\u0130\u015fletme ad\u0131 ve hizmet b\xf6lgesi a\xe7\u0131k",15,"M\xfc\u015fteri do\u011fru i\u015fletmeyi ve size ula\u015f\u0131p ula\u015famayaca\u011f\u0131n\u0131 hemen anlar.")
D.aQV=new B.mn("hizmet_fiyat","Hizmetler s\xfcre ve fiyatla listeli",15,"Fiyat\u0131 g\xf6r\xfcnen hizmet daha az soru, daha \xe7ok randevu getirir.")
D.aQW=new B.mn("calisma_saati","\xc7al\u0131\u015fma saatleri g\xfcncel",10,"Kapal\u0131 saatte gelen m\xfc\u015fteri kayb\u0131 ve olumsuz deneyim azal\u0131r.")
D.aQY=new B.mn("online_randevu","\xc7evrim i\xe7i randevu ba\u011flant\u0131s\u0131 var",15,"Telefon a\xe7mak istemeyen m\xfc\u015fteri de randevu alabilir.")
D.aQZ=new B.mn("fotograf","En az 3 g\xfcncel ve ger\xe7ek foto\u011fraf",10,"Mek\xe2n\u0131 ve i\u015fi g\xf6rmek g\xfcven verir.")
D.aR_=new B.mn("aciklama","Kendi c\xfcmlelerinizle en az 80 karakter tan\u0131t\u0131m",10,"\xd6zg\xfcn tan\u0131t\u0131m arama sonu\xe7lar\u0131nda ve vitrinde daha iyi anla\u015f\u0131l\u0131r.")
D.aR2=new B.mn("iptal_politikasi","\u0130ptal ve de\u011fi\u015fiklik kural\u0131 yaz\u0131l\u0131",10,"Belirsizlik azal\u0131r; gelmeme ve son dakika iptali d\xfc\u015fer.")
D.aQX=new B.mn("iletisim","Telefon ya da mesaj kanal\u0131 do\u011fru",10,"Soru soramayan m\xfc\u015fteri ba\u015fka i\u015fletmeye gider.")
D.aR0=new B.mn("yorum_yanit","M\xfc\u015fteri yorumlar\u0131na nazik\xe7e yan\u0131t veriliyor",5,"Yan\u0131tlanan yorum, ilgilendi\u011finizi g\xf6sterir.")
D.G4=x([D.aR1,D.aQV,D.aQW,D.aQY,D.aQZ,D.aR_,D.aR2,D.aQX,D.aR0],y.d)
D.HW=new B.XO(0,"link")
D.aa2=new B.XO(1,"whatsapp")
D.aa3=new B.XO(2,"wifi")
D.bf0=x([D.HW,D.aa2,D.aa3],A.V("z<XO>"))
D.bzO=new B.abP(null)
D.bHQ=new A.dU("/isletme-araclari",null)
D.c1k=new A.e("bt-qr-a",y.O)
D.c42=new A.e("bt-list",y.O)
D.c8w=new A.e("bt-qr-indir",y.O)
D.cg3=new A.e("bt-visibility-next",y.O)
D.cnO=new A.e("bt-qr-kopyala",y.O)
D.cpF=new A.e("bt-qr-b",y.O)
D.cqA=new A.e("bt-qr-kod",y.O)
D.cBe=new A.e("bt-price-dahil",y.O)
D.cCw=new A.e("bt-visibility-score",y.O)})()};
(a=>{a["a8EDNjp0zbMftzrQo3R6n/m5I7s="]=a.current})($__dart_deferred_initializers__);