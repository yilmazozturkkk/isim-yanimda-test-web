((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,F,G,B={
dYm(d,e){return new B.FD(d,e)},
mQ(d,e,f,g){if(e<f||e>g)throw A.P(new B.FD(d,""+f+" ile "+g+" aras\u0131nda olmal\u0131"))},
a2U(d){var x,w,v,u,t=null,s=C.b.t(d)
s=A.ap(s," ","")
x=A.ap(s,"\u20ba","")
s=x.length
if(s===0)return t
w=C.b.w6(x,A.a3("[.,]",!0,!1))
if(w>=0&&s-w-1<=2){v=C.b.a4(x,0,w)
u=C.b.bu(x,w+1)}else{v=x
u=""}s=A.a3("[.,]",!0,!1)
v=A.ap(v,s,"")
s=A.a3("^\\d{1,11}$",!0,!1)
if(s.b.test(v)){s=A.a3("^\\d{0,2}$",!0,!1)
s=!s.b.test(u)}else s=!0
if(s)return t
return A.cH(v,t,t)*100+A.cH(C.b.E4(u,2,"0"),t,t)},
avm(d){var x,w,v,u,t=null,s=C.b.t(d)
s=A.ap(s,"%","")
x=A.ap(s," ","")
w=A.a3("^(\\d{1,3})(?:[.,](\\d{1,4}))?$",!0,!1).dL(x)
if(w==null)return t
s=w.b
v=s[1]
v.toString
v=A.cH(v,t,t)
s=s[2]
u=v*1e4+A.cH(C.b.E4(s==null?"":s,4,"0"),t,t)
return u>1e6?t:u},
Kx(d){var x=C.b.t(d),w=A.ap(x,".","")
x=A.a3("^\\d{1,7}$",!0,!1)
return x.b.test(w)?A.cH(w,null,null):null},
ePN(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.length
if(k===0||k>10)throw A.P(D.ao8)
B.mQ(A.a("Ayl\u0131k i\u015flem",null),d,0,1e7)
B.mQ("Ortalama sepet",f,0,1e10)
x=d*f
w=A.b([],y.B)
for(k=e.length,v=x===0,u=y.N,t=y.X,s="0 ile "+1e11+" aras\u0131nda olmal\u0131",r=0;r<e.length;e.length===k||(0,A.w)(e),++r){q=e[r]
p=q.a
if(C.b.t(p).length===0)throw A.P(D.ao9)
o=A.a("{ad} oran\u0131",A.k(["ad",p],u,t))
n=q.b
if(n<0||n>1e6)A.aG(B.dYm(o,"0 ile 1000000 aras\u0131nda olmal\u0131"))
o=A.a("{ad} i\u015flem ba\u015f\u0131",A.k(["ad",p],u,t))
m=q.c
if(m<0||m>1e8)A.aG(B.dYm(o,"0 ile 100000000 aras\u0131nda olmal\u0131"))
p=A.a("{ad} ayl\u0131k sabit",A.k(["ad",p],u,t))
o=q.d
if(o<0||o>1e11)A.aG(B.dYm(p,s))
l=d*(E.ft(A.c4(f).aw(0,A.c4(n)),A.c4(1e6))+m)+o
p=v?0:E.ft(A.c4(l).aw(0,A.c4(1e6)),A.c4(x))
w.push(new B.H4(q,l,x-l,p))}C.c.d8(w,new B.dRA())
return w},
ePB(d,e,f,g,h){var x,w,v,u,t=1e6
B.mQ(A.a("Haftal\u0131k randevu",null),e,0,t)
B.mQ(A.a("\u0130ptal/gelmeme oran\u0131",null),f,0,t)
B.mQ(A.a("Ortalama \xfccret",null),g,0,1e10)
B.mQ("Yeniden doldurma",h,0,t)
B.mQ("Azalma",d,0,t)
x=new B.dRn(e,h)
w=new B.dRo(x,g)
v=E.ft(A.c4(f).aw(0,A.c4(1e6-d)),A.c4(t))
u=w.$1(f)
return new B.bmR(E.ft(A.c4(x.$1(f)),A.c4(t)),E.ft(A.c4(x.$1(f)).aw(0,A.c4(g)),A.c4(t)),u,E.ft(A.c4(u),A.c4(12)),u-w.$1(v))},
eP6(d){var x,w,v,u=C.c.dP(D.G9,0,new B.dR_()),t=A.b([],y.d)
for(x=0,w=0;w<9;++w){v=D.G9[w]
if(d.l(0,v.a))x+=v.c
else t.push(v)}C.c.d8(t,new B.dR0())
return new B.bkN(E.ft(A.c4(x*100),A.c4(u)),t)},
FD:function FD(d,e){this.a=d
this.b=e},
aIg:function aIg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
H4:function H4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dRA:function dRA(){},
bmR:function bmR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dRn:function dRn(d,e){this.a=d
this.b=e},
dRo:function dRo(d,e){this.a=d
this.b=e},
mo:function mo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bkN:function bkN(d,e){this.a=d
this.b=e},
dR_:function dR_(){},
dR0:function dR0(){},
e71(d){return A.Y(d,!1).b5(A.ch(new B.bbB(),!1,D.bIm,y.H))},
AK(d,e){return d==null?A.aG(new B.amy(e)):d},
G1:function G1(d){this.a=d},
bbB:function bbB(){},
EQ:function EQ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aif:function aif(){},
cbU:function cbU(d){this.a=d},
cbW:function cbW(d){this.a=d},
cbV:function cbV(){},
amy:function amy(d){this.a=d},
a5n:function a5n(d){this.a=d},
aP7:function aP7(d){this.d=d
this.c=this.a=null},
abr:function abr(d){this.a=d},
aX8:function aX8(d){var _=this
_.w=!0
_.d=d
_.c=_.a=null},
d3D:function d3D(d){this.a=d},
d3C:function d3C(d,e){this.a=d
this.b=e},
a5Q:function a5Q(d){this.a=d},
aPD:function aPD(d){this.d=d
this.c=this.a=null},
a5j:function a5j(d){this.a=d},
aP5:function aP5(d){this.d=d
this.c=this.a=null},
agh:function agh(d){this.a=d},
b2Z:function b2Z(d){this.d=d
this.c=this.a=null},
dCl:function dCl(d,e){this.a=d
this.b=e},
dCk:function dCk(d,e,f){this.a=d
this.b=e
this.c=f},
abK:function abK(d){this.a=d},
aXt:function aXt(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
d6z:function d6z(d,e){this.a=d
this.b=e},
d6y:function d6y(d,e){this.a=d
this.b=e},
d6A:function d6A(d){this.a=d},
d6x:function d6x(){},
d6B:function d6B(d){this.a=d},
d6w:function d6w(){},
d6C:function d6C(d,e){this.a=d
this.b=e},
d6D:function d6D(d,e){this.a=d
this.b=e},
eS9(d,e,f){var x,w,v,u,t,s=null,r=C.b.t(e)
if(r.length===0)return s
switch(d.a){case 0:x=A.a3("\\s",!0,!1)
if(x.b.test(r))return s
x=A.a3("^[a-zA-Z][a-zA-Z0-9+.-]*:",!0,!1)
w=A.kQ(x.b.test(r)?r:"https://"+r)
if(w==null||w.geV()!=="https")return s
x=A.a3("^[^.\\s]+(\\.[^.\\s]+)+$",!0,!1)
v=w.geY()
if(!x.b.test(v))return s
x=A.a3("^[\\d.]+$",!0,!1)
v=w.geY()
if(x.b.test(v))return s
if(w.gEE().length!==0)return s
return w.n(0)
case 1:x=A.a3("[^\\d\\s()+.-]",!0,!1)
if(x.b.test(r))return s
x=A.a3("\\D",!0,!1)
u=A.ap(r,x,"")
if(C.b.an(u,"00"))u=C.b.bu(u,2)
else if(!C.b.an(r,"+")){if(C.b.an(u,"0"))u=C.b.bu(u,1)
if(u.length===10)u="90"+u}x=u.length
if(x<11||x>15)return s
t=C.b.t(f)
x=t.length===0?"":"?text="+A.kf(2,t,C.aF,!1)
return"https://wa.me/"+u+x
case 2:x=f.length
v=x===0
if(!v)x=x<8||x>63
else x=!1
if(x)return s
x=new B.dUA()
return v?"WIFI:T:nopass;S:"+A.f(x.$1(r))+";;":"WIFI:T:WPA;S:"+A.f(x.$1(r))+";P:"+A.f(x.$1(f))+";;"}},
XP:function XP(d,e){this.a=d
this.b=e},
dUA:function dUA(){},
dUB:function dUB(){},
ez2(d){var x,w,v=A.eb7(d),u=v.length,t=u+8,s=new A.e_(""),r=""+t,q=""+t*8
s.a='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+r+" "+r+'" width="'+q+'" height="'+q+'" shape-rendering="crispEdges"><rect width="'+r+'" height="'+r+'" fill="#fff"/><path fill="#000" d="'
for(x=0;x<u;++x)for(r=x+4,w=0;w<u;++w)if(v[x][w])s.a+="M"+(w+4)+" "+r+"h1v1h-1z"
u=s.a+='"/></svg>'
return u.charCodeAt(0)==0?u:u}},D,E,H,I
A=c[0]
C=c[2]
F=c[261]
G=c[200]
B=a.updateHolder(c[48],B)
D=c[270]
E=c[83]
H=c[179]
I=c[194]
B.FD.prototype={
n(d){return this.a+": "+this.b},
$icO:1}
B.aIg.prototype={}
B.H4.prototype={}
B.bmR.prototype={}
B.mo.prototype={}
B.bkN.prototype={}
B.G1.prototype={
p(d){var x,w,v,u,t,s=null,r=A.cP(s,C.ac,s,s,s,s,!1,s,A.c(A.a("\xdccretsiz i\u015fletme ara\xe7lar\u0131",s),s,s,s,s,s,s,s,s,s),56,1200),q=A.c(A.a("Hesaplar cihaz\u0131n\u0131zda yap\u0131l\u0131r; girdi\u011finiz de\u011ferler kaydedilmez ya da g\xf6nderilmez. Oranlar\u0131 kendiniz girersiniz; sonu\xe7lar senaryodur. Vergi ve muhasebe kararlar\u0131 i\xe7in mali m\xfc\u015favirinize dan\u0131\u015f\u0131n.",s),new A.e("bt-note",y.O),s,s,s,s,s,s,s,s),p=A.j(d).e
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
return A.ce(r,s,new A.d2(A.bB(A.b([q,new A.aE(s,12,s,s),new B.EQ("capacity",p,C.et,new B.a5n(s),s),new B.EQ("price",x,H.F3,new B.abr(s),s),new B.EQ("commission",w,D.aHz,new B.a5Q(s),s),new B.EQ("cancel",v,G.re,new B.a5j(s),s),new B.EQ("visibility",u,D.aHw,new B.agh(s),s),new B.EQ("qr",A.i(t,"business_tools.qrKod",s),I.Rz,D.bAc,s)],y.p),s,D.c48,C.K,s,s,!1),720,!1,s),s,s)}}
B.EQ.prototype={
p(d){var x=this,w=null,v=A.aP(x.e,w,w,w,w),u=A.c(x.d,w,w,w,w,w,w,w,w,w)
return A.aS(A.hR(A.b([x.f],y.p),F.Pc,w,w,!1,new A.e("bt-"+x.c,y.O),v,!1,w,w,w,w,u),w,w,w,w,w,w)}}
B.aif.prototype={
aQq(d,e){return this.d.cW(d,new B.cbU(e))},
iz(d){return this.aQq(d,"")},
tB(d,e,f,g){var x=null
return new A.H(C.al,A.Z(x,C.j,!1,x,!0,C.m,x,A.a_(),this.aQq(d,g),x,x,x,x,x,2,A.V(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,e,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x),C.l,!0,x,x,!0,x,!1,x,C.t,x,x,x,new A.e("bt-f-"+d,y.O),x,C.bb,x,x,x,1,x,x,!1,"\u2022",x,new B.cbW(this),x,x,x,!1,x,x,!1,x,!0,x,C.r,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.o,x,C.q,x,x,x,x),x)},
a7z(d,e,f){return this.tB(d,e,null,f)},
vR(d,e,f){return this.tB(d,e,f,"")},
aoF(d,e){return this.tB(d,e,null,"")},
q(){var x,w
for(x=this.d,x=new A.eN(x,x.r,x.e);x.k();){w=x.d
w.G$=$.G()
w.E$=0}this.P()},
aaq(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=null,j=null
try{k=this.a6u()}catch(v){u=A.as(v)
if(u instanceof B.FD){x=u
k=C.oD
j=x.a+": "+x.b}else if(u instanceof B.amy){w=u
k=C.oD
j=A.a("Ge\xe7erli bir de\u011fer girin: {alan}",A.k(["alan",w.a],y.N,y.X))}else throw v}if(j!=null){u=j
t=this.c
t.toString
t=A.c(u,new A.e("bt-"+d+"-error",y.O),l,l,l,l,A.cm(l,l,A.x(t).ax.fy,l,l,l,l,l,l,l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
u=t}else{u=y.p
t=A.b([],u)
for(s=k,r=s.length,q="bt-"+d+"-",p=y.O,o=0;o<s.length;s.length===r||(0,A.w)(s),++o){n=s[o]
m=n.a
t.push(A.ai(A.b([new A.ee(1,C.aN,A.c(m,l,l,l,l,l,l,l,l,l),l),C.ae,new A.f8(1,C.bm,A.c(n.b,new A.e(q+m,p),l,l,l,l,C.K0,C.iI,l,l),l)],u),C.w,l,C.d,C.e,0,l))}u=A.z(t,C.B,l,C.d,C.e,0,C.f)}return new A.H(C.bz,u,l)}}
B.amy.prototype={$icO:1}
B.a5n.prototype={
B(){return new B.aP7(A.M(y.N,y.c))}}
B.aP7.prototype={
a6u(){var x,w,v,u,t=this,s=null,r=B.AK(B.Kx(t.iz("dk").a.a),A.a("g\xfcnl\xfck \xe7al\u0131\u015fma",s)),q=B.AK(B.Kx(t.iz("kisi").a.a),A.a("\xe7al\u0131\u015fan",s)),p=B.AK(B.Kx(t.iz("hizmet").a.a),A.a("hizmet s\xfcresi",s)),o=B.Kx(t.iz("ara").a.a)
if(o==null)o=0
x=B.AK(B.Kx(t.iz("gun").a.a),A.a("haftal\u0131k g\xfcn",s))
w=B.Kx(t.iz("randevu").a.a)
if(w==null)w=0
B.mQ(A.a("G\xfcnl\xfck \xe7al\u0131\u015fma (dk)",s),r,1,1440)
B.mQ(A.a("\xc7al\u0131\u015fan/koltuk",s),q,1,500)
B.mQ(A.a("Hizmet s\xfcresi (dk)",s),p,5,1440)
B.mQ("Ara (dk)",o,0,240)
B.mQ(A.a("Haftal\u0131k g\xfcn",s),x,1,7)
B.mQ(A.a("Haftal\u0131k randevu",s),w,0,1e6)
v=C.h.hO(r,p+o)*q
u=v*x
r=u===0?0:E.ft(A.c4(w).aw(0,A.c4(1e6)),A.c4(u))
q=u>w?u-w:0
p=w>u?w-u:0
q=A.b([new A.B(A.a("G\xfcnl\xfck randevu kapasitesi",s),""+v),new A.B(A.a("Haftal\u0131k kapasite",s),""+u),new A.B("Doluluk",E.a2X(r)),new A.B(A.a("Bo\u015f randevu yeri (hafta)",s),""+q)],y.L)
if(p>0)q.push(new A.B(A.a("Kapasiteyi a\u015fan",s),""+p))
return q},
p(d){var x=this,w="dk",v=null
return A.z(A.b([x.tB(w,A.a("G\xfcnl\xfck \xe7al\u0131\u015fma s\xfcresi",v),w,"540"),x.a7z("kisi",A.a("Ayn\u0131 anda hizmet veren ki\u015fi/koltuk",v),"1"),x.tB("hizmet",A.a("Ortalama hizmet s\xfcresi",v),w,"45"),x.tB("ara",A.a("\u0130ki randevu aras\u0131 haz\u0131rl\u0131k",v),w,"15"),x.a7z("gun",A.a("Haftada \xe7al\u0131\u015f\u0131lan g\xfcn",v),"6"),x.aoF("randevu",A.a("Bu hafta al\u0131nan randevu",v)),x.aaq("capacity")],y.p),C.w,v,C.d,C.e,0,C.f)}}
B.abr.prototype={
B(){return new B.aX8(A.M(y.N,y.c))}}
B.aX8.prototype={
a6u(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="KDV oran\u0131",h=1e10,g=1e6,f="\u20ba",e=C.b.t(k.iz("adet").a.a).length===0?j:B.Kx(k.iz("adet").a.a),d=B.AK(B.a2U(k.iz("fiyat").a.a),"fiyat"),a0=k.w,a1=B.AK(B.avm(k.iz("kdv").a.a),A.a(i,j)),a2=B.a2U(k.iz("maliyet").a.a)
if(a2==null)a2=0
x=B.avm(k.iz("kom").a.a)
if(x==null)x=0
w=B.a2U(k.iz("sabit").a.a)
if(w==null)w=0
B.mQ("Fiyat",d,1,h)
B.mQ(A.a(i,j),a1,0,g)
B.mQ("Komisyon",x,0,g)
B.mQ("Birim maliyet",a2,0,h)
B.mQ("Sabit gider",w,0,1e11)
v=e==null
if(!v)B.mQ(A.a("Ayl\u0131k adet",j),e,0,1e7)
u=a0?E.e3x(d,a1):new E.aCX(d,E.ft(A.c4(d).aw(0,A.c4(a1)),A.c4(g)))
d=u.a
a0=u.b
a1=d+a0
t=E.ft(A.c4(a1).aw(0,A.c4(x)),A.c4(g))
s=d-a2-t
a2=d===0?0:E.ft(A.c4(s).aw(0,A.c4(g)),A.c4(d))
x=s>0?E.avs(w,s):j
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
a2=E.a2X(a2)
l=A.a("Ba\u015fa ba\u015f (ayl\u0131k adet)",j)
x=x==null?A.a("Yok \u2014 fiyat maliyeti kar\u015f\u0131lam\u0131yor",j):A.f(x)
x=A.b([new A.B(v,d),new A.B(r,a0),new A.B(q,a1),new A.B("Komisyon/kesinti",p),new A.B(o,n),new A.B(m,a2),new A.B(l,x)],y.L)
if(w!=null)x.push(new A.B(A.a("Ayl\u0131k sonu\xe7",j),E.dV(w,f)))
return x},
p(d){var x=this,w=null,v=x.tB("fiyat",A.a("Hizmet fiyat\u0131",w),"\u20ba","1.200"),u=A.j(d).e
u===$&&A.d()
return A.z(A.b([v,A.cU(C.A,w,D.cB0,new B.d3D(x),w,A.c(A.i(u,"business_tools.fiyataKdvDahil",w),w,w,w,w,w,w,w,w,w),x.w),x.vR("kdv",A.a("KDV oran\u0131 (kendi oran\u0131n\u0131z\u0131 girin)",w),"%"),x.vR("maliyet",A.a("Birim malzeme/do\u011frudan maliyet",w),"\u20ba"),x.vR("kom",A.a("Komisyon/\xf6deme kesintisi",w),"%"),x.vR("sabit",A.a("Ayl\u0131k sabit gider (kira, maa\u015f\u2026)",w),"\u20ba"),x.aoF("adet",A.a("Ayl\u0131k beklenen sat\u0131\u015f adedi (iste\u011fe ba\u011fl\u0131)",w)),x.aaq("price")],y.p),C.w,w,C.d,C.e,0,C.f)}}
B.a5Q.prototype={
B(){return new B.aPD(A.M(y.N,y.c))}}
B.aPD.prototype={
a6u(){var x,w,v,u,t,s,r,q,p=this,o=A.b([],y.b)
for(x=0;x<3;++x){w=""+x
v="ad"+w
if(C.b.t(p.iz(v).a.a).length!==0){v=C.b.t(p.iz(v).a.a)
u=B.avm(p.iz("oran"+w).a.a)
if(u==null)u=0
t=B.a2U(p.iz("islem"+w).a.a)
if(t==null)t=0
w=B.a2U(p.iz("sabit"+w).a.a)
o.push(new B.aIg(v,u,t,w==null?0:w))}}s=B.ePN(B.AK(B.Kx(p.iz("adet").a.a),A.a("ayl\u0131k i\u015flem",null)),o,B.AK(B.a2U(p.iz("sepet").a.a),"ortalama sepet"))
o=A.b([],y.L)
for(w=s.length,r=0;r<s.length;s.length===w||(0,A.w)(s),++r){q=s[r]
o.push(new A.B(q.a.a,E.dV(q.b,"\u20ba")+" \xb7 "+E.a2X(q.d)+" \xb7 net "+E.dV(q.c,"\u20ba")))}return o},
p(d){var x,w,v,u,t,s=this,r=null,q=y.p,p=A.b([s.a7z("adet",A.a("Ayl\u0131k i\u015flem say\u0131s\u0131",r),"100"),s.tB("sepet",A.a("Ortalama sepet",r),"\u20ba","500")],q)
for(x=y.N,w=y.X,v=0;v<3;v=u){u=v+1
t=""+v
C.c.u(p,A.b([C.p,A.c(A.a("Kanal {x}",A.k(["x",u],x,w)),r,r,r,r,r,A.x(d).ok.as,r,r,r),s.aoF("ad"+t,A.a("Kanal ad\u0131",r)),s.vR("oran"+t,A.a("Komisyon oran\u0131",r),"%"),s.vR("islem"+t,A.a("\u0130\u015flem ba\u015f\u0131 sabit \xfccret",r),"\u20ba"),s.vR("sabit"+t,A.a("Ayl\u0131k sabit \xfccret",r),"\u20ba")],q))}p.push(new A.H(C.al,A.c(A.a("Haz\u0131r oran yoktur; s\xf6zle\u015fmenizdeki g\xfcncel oranlar\u0131 girin. S\u0131ralama en d\xfc\u015f\xfck ayl\u0131k maliyetten ba\u015flar.",r),r,r,r,r,r,r,r,r,r),r))
p.push(s.aaq("commission"))
return A.z(p,C.B,r,C.d,C.e,0,C.f)}}
B.a5j.prototype={
B(){return new B.aP5(A.M(y.N,y.c))}}
B.aP5.prototype={
a6u(){var x,w,v=this,u=null,t=B.AK(B.Kx(v.iz("randevu").a.a),A.a("haftal\u0131k randevu",u)),s=B.AK(B.avm(v.iz("iptal").a.a),A.a("iptal oran\u0131",u)),r=B.AK(B.a2U(v.iz("ucret").a.a),A.a("ortalama \xfccret",u)),q=B.avm(v.iz("dolum").a.a)
if(q==null)q=0
x=B.avm(v.iz("azalma").a.a)
w=B.ePB(x==null?0:x,t,s,r,q)
t=A.b([new A.B(A.a("Haftal\u0131k bo\u015f kalan randevu",u),""+w.a),new A.B(A.a("Haftal\u0131k kay\u0131p",u),E.dV(w.b,"\u20ba")),new A.B(A.a("Ayl\u0131k ortalama kay\u0131p",u),E.dV(w.d,"\u20ba")),new A.B(A.a("Y\u0131ll\u0131k kay\u0131p",u),E.dV(w.c,"\u20ba"))],y.L)
s=w.e
if(s>0)t.push(new A.B(A.a("\u0130ptal azal\u0131rsa y\u0131ll\u0131k kazan\u0131m",u),E.dV(s,"\u20ba")))
return t},
p(d){var x=this,w=null
return A.z(A.b([x.a7z("randevu",A.a("Haftal\u0131k randevu",w),"100"),x.tB("iptal",A.a("\u0130ptal + gelmeme oran\u0131",w),"%","10"),x.tB("ucret",A.a("Ortalama randevu \xfccreti",w),"\u20ba","500"),x.vR("dolum",A.a("Bo\u015falan yerin yeniden dolma oran\u0131",w),"%"),x.vR("azalma",A.a("Hat\u0131rlatma/kapora ile beklenen azalma",w),"%"),x.aaq("cancel")],y.p),C.w,w,C.d,C.e,0,C.f)}}
B.agh.prototype={
B(){return new B.b2Z(A.aK(y.N))}}
B.b2Z.prototype={
p(d){var x,w,v,u,t,s,r=null,q=this.d,p=B.eP6(q),o=A.b([],y.p)
for(x=y.O,w=0;w<9;++w){v=D.G9[w]
u=v.a
t=q.l(0,u)
s=A.c(v.b,r,r,r,r,r,r,r,r,r)
o.push(A.fB(C.A,r,r,new A.e("bt-v-"+u,x),new B.dCl(this,v),A.c(v.d,r,r,r,r,r,r,r,r,r),s,t))}q=y.N
x=y.X
o.push(A.c(A.a("Profil puan\u0131: {puan}/100",A.k(["puan",p.a],q,x)),D.cCi,r,r,r,r,A.x(d).ok.w,r,r,r))
u=p.b
if(u.length!==0)o.push(A.c(A.a("\xd6nce: {baslik}",A.k(["baslik",C.c.gV(u).b],q,x)),D.cg1,r,r,r,r,r,r,r,r))
return A.z(o,C.B,r,C.d,C.e,0,C.f)}}
B.abK.prototype={
B(){var x=$.G()
return new B.aXt(D.I4,new A.L(C.y,x),new A.L(C.y,x))}}
B.aXt.prototype={
q(){var x=this.e,w=$.G()
x.G$=w
x.E$=0
x=this.f
x.G$=w
x.E$=0
this.P()},
bf2(d){var x=null,w=this.c.T(y.q).f
w.l2()
w.cb(A.d0(x,x,x,x,x,C.m,x,A.c(d,x,x,x,x,x,x,x,x,x),x,C.ab,x,x,x,x,x,x,x,x,x,x))
return w},
ZJ(d){return this.bhV(d)},
bhV(d){var x=0,w=A.q(y.H),v=this,u
var $async$ZJ=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=2
return A.h(A.l_(new A.jZ(d)),$async$ZJ)
case 2:u=v.c
if(u!=null){u=A.j(u).e
u===$&&A.d()
v.bf2(A.i(u,"business_tools.qrKopyalandi",null))}return A.o(null,w)}})
return A.p($async$ZJ,w)},
p(d){var x,w,v,u,t,s,r,q=this,p=null,o="business_tools.qr.",n=q.e,m=n.a.a,l=C.b.t(m),k=q.f,j=B.eS9(q.d,m,k.a.a)
m=y.p
x=A.b([],m)
for(w=y.O,v=y.f,u=0;u<3;++u){t=D.bfj[u]
s=t.b
r=d.T(v)
r=r==null?p:r.f
r=(r==null?$.cC():r).e
r===$&&A.d()
x.push(A.cT(p,new A.e("bt-qr-"+s,w),A.c(A.i(r,o+s,p),p,p,p,p,p,p,p,p,p),p,new B.d6z(q,t),q.d===t,p,p))}x=A.a4(C.x,x,C.z,p,0,6)
w=q.d
switch(w.a){case 0:v=C.pu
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
v=A.b([x,A.Z(p,C.j,!1,p,!0,C.m,p,A.a_(),n,p,p,p,p,p,2,A.V(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,l,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,w,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),C.l,!0,p,p,!0,p,!1,p,C.t,p,p,p,D.c1w,p,v,p,300,p,1,p,p,!1,"\u2022",p,new B.d6A(q),p,p,p,!1,p,p,!1,p,!0,p,C.r,p,p,p,p,p,p,p,p,p,p,p,p,!0,C.o,p,C.q,p,p,p,p)],m)
n=q.d
if(n!==D.I4){l=n===D.aah?120:63
x=A.j(d).e
x===$&&A.d()
v.push(A.Z(p,C.j,!1,p,!0,C.m,p,A.a_(),k,p,p,p,p,p,2,A.V(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.i(x,o+n.b+".b",p),p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),C.l,!0,p,p,!0,p,!1,p,C.t,p,p,p,D.cpx,p,p,p,l,p,1,p,p,!1,"\u2022",p,new B.d6B(q),p,p,p,!1,p,p,!1,p,!0,p,C.r,p,p,p,p,p,p,p,p,p,p,p,p,!0,C.o,p,C.q,p,p,p,p))}if(j!=null){n=A.j(d).e
n===$&&A.d()
n=A.cG(new A.D7(j,240,A.i(n,"business_tools.qrKod",p),D.cqr),p,p)
l=A.j(d).e
l===$&&A.d()
l=A.b([A.cL(C.Sl,D.c8A,A.c(A.i(l,"business_tools.qrIndir",p),p,p,p,p,p,p,p,p,p),new B.d6C(q,j),p)],m)
if(q.d!==D.aai){k=A.j(d).e
k===$&&A.d()
l.push(A.cL(C.rC,D.cnH,A.c(A.i(k,"business_tools.qrKopyala",p),p,p,p,p,p,p,p,p,p),new B.d6D(q,j),p))}C.c.u(v,A.b([C.p,n,C.p,A.a4(C.hP,l,C.z,p,0,8)],m))}return A.z(v,C.B,p,C.d,C.e,0,C.f)}}
B.XP.prototype={
O(){return"QrKind."+this.b}}
var z=a.updateTypes(["D(H4,H4)","D(D,mo)","D(mo,mo)"])
B.dRA.prototype={
$2(d,e){var x=C.h.aR(d.b,e.b)
return x!==0?x:C.b.aR(d.a.a,e.a.a)},
$S:z+0}
B.dRn.prototype={
$1(d){return E.ft(A.c4(this.a).aw(0,A.c4(d)).aw(0,A.c4(1e6-this.b)),A.c4(1e6))},
$S:83}
B.dRo.prototype={
$1(d){return E.ft(A.c4(this.a.$1(d)).aw(0,A.c4(this.b)).aw(0,A.c4(52)),A.c4(1e6))},
$S:83}
B.dR_.prototype={
$2(d,e){return d+e.c},
$S:z+1}
B.dR0.prototype={
$2(d,e){var x=C.h.aR(e.c,d.c)
return x!==0?x:C.b.aR(d.a,e.a)},
$S:z+2}
B.bbB.prototype={
$1(d){return D.atC},
$S:554}
B.cbU.prototype={
$0(){return new A.L(new A.ag(this.a,C.D,C.C),$.G())},
$S:473}
B.cbW.prototype={
$1(d){return this.a.j(new B.cbV())},
$S:3}
B.cbV.prototype={
$0(){},
$S:0}
B.d3D.prototype={
$1(d){var x=this.a
return x.j(new B.d3C(x,d))},
$S:2}
B.d3C.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dCl.prototype={
$1(d){var x=this.a
return x.j(new B.dCk(x,d,this.b))},
$S:18}
B.dCk.prototype={
$0(){var x=this.a.d,w=this.c.a
return this.b===!0?x.J(0,w):x.R(0,w)},
$S:0}
B.d6z.prototype={
$1(d){var x=this.a
return x.j(new B.d6y(x,this.b))},
$S:2}
B.d6y.prototype={
$0(){var x=this.a
x.d=this.b
x.e.cX(C.aJ)
x.f.cX(C.aJ)},
$S:0}
B.d6A.prototype={
$1(d){return this.a.j(new B.d6x())},
$S:3}
B.d6x.prototype={
$0(){},
$S:0}
B.d6B.prototype={
$1(d){return this.a.j(new B.d6w())},
$S:3}
B.d6w.prototype={
$0(){},
$S:0}
B.d6C.prototype={
$0(){A.AM(B.ez2(this.b),"qr-kod.svg","image/svg+xml")
return null},
$S:0}
B.d6D.prototype={
$0(){return this.a.ZJ(this.b)},
$S:0}
B.dUA.prototype={
$1(d){return A.rb(d,A.a3('[\\\\;,":]',!0,!1),new B.dUB(),null)},
$S:12}
B.dUB.prototype={
$1(d){return"\\"+A.f(d.h(0,0))},
$S:57};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.FD,B.aIg,B.H4,B.bmR,B.mo,B.bkN,B.amy])
x(A.ez,[B.dRA,B.dR_,B.dR0])
x(A.de,[B.dRn,B.dRo,B.bbB,B.cbW,B.d3D,B.dCl,B.d6z,B.d6A,B.d6B,B.dUA,B.dUB])
x(A.N,[B.G1,B.EQ])
x(A.F,[B.aif,B.b2Z,B.aXt])
x(A.dG,[B.cbU,B.cbV,B.d3C,B.dCk,B.d6y,B.d6x,B.d6w,B.d6C,B.d6D])
x(A.E,[B.a5n,B.abr,B.a5Q,B.a5j,B.agh,B.abK])
x(B.aif,[B.aP7,B.aX8,B.aPD,B.aP5])
w(B.XP,A.iT)})()
A.db(b.typeUniverse,JSON.parse('{"FD":{"cO":[]},"a5n":{"E":[],"r":[]},"abr":{"E":[],"r":[]},"a5Q":{"E":[],"r":[]},"a5j":{"E":[],"r":[]},"agh":{"E":[],"r":[]},"abK":{"E":[],"r":[]},"G1":{"N":[],"r":[]},"EQ":{"N":[],"r":[]},"aif":{"F":["1"]},"amy":{"cO":[]},"aP7":{"F":["a5n"]},"aX8":{"F":["abr"]},"aPD":{"F":["a5Q"]},"aP5":{"F":["a5j"]},"b2Z":{"F":["agh"]},"aXt":{"F":["abK"]}}'))
A.a1S(b.typeUniverse,JSON.parse('{"aif":1}'))
var y=(function rtii(){var x=A.U
return{f:x("jE"),B:x("y<H4>"),d:x("y<mo>"),L:x("y<+(l,l)>"),b:x("y<aIg>"),p:x("y<r>"),N:x("l"),c:x("L"),O:x("e<l>"),q:x("tJ"),X:x("R?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ao8=new B.FD("Kanal","1 ile 10 aras\u0131nda kanal girin")
D.ao9=new B.FD("Kanal ad\u0131","bo\u015f olamaz")
D.atC=new B.G1(null)
D.aHw=new A.W(61258,"MaterialIcons",!1)
D.aHz=new A.W(61296,"MaterialIcons",!1)
D.aRf=new B.mo("ad_bolge","\u0130\u015fletme ad\u0131 ve hizmet b\xf6lgesi a\xe7\u0131k",15,"M\xfc\u015fteri do\u011fru i\u015fletmeyi ve size ula\u015f\u0131p ula\u015famayaca\u011f\u0131n\u0131 hemen anlar.")
D.aR8=new B.mo("hizmet_fiyat","Hizmetler s\xfcre ve fiyatla listeli",15,"Fiyat\u0131 g\xf6r\xfcnen hizmet daha az soru, daha \xe7ok randevu getirir.")
D.aR9=new B.mo("calisma_saati","\xc7al\u0131\u015fma saatleri g\xfcncel",10,"Kapal\u0131 saatte gelen m\xfc\u015fteri kayb\u0131 ve olumsuz deneyim azal\u0131r.")
D.aRb=new B.mo("online_randevu","\xc7evrim i\xe7i randevu ba\u011flant\u0131s\u0131 var",15,"Telefon a\xe7mak istemeyen m\xfc\u015fteri de randevu alabilir.")
D.aRc=new B.mo("fotograf","En az 3 g\xfcncel ve ger\xe7ek foto\u011fraf",10,"Mek\xe2n\u0131 ve i\u015fi g\xf6rmek g\xfcven verir.")
D.aRd=new B.mo("aciklama","Kendi c\xfcmlelerinizle en az 80 karakter tan\u0131t\u0131m",10,"\xd6zg\xfcn tan\u0131t\u0131m arama sonu\xe7lar\u0131nda ve vitrinde daha iyi anla\u015f\u0131l\u0131r.")
D.aRg=new B.mo("iptal_politikasi","\u0130ptal ve de\u011fi\u015fiklik kural\u0131 yaz\u0131l\u0131",10,"Belirsizlik azal\u0131r; gelmeme ve son dakika iptali d\xfc\u015fer.")
D.aRa=new B.mo("iletisim","Telefon ya da mesaj kanal\u0131 do\u011fru",10,"Soru soramayan m\xfc\u015fteri ba\u015fka i\u015fletmeye gider.")
D.aRe=new B.mo("yorum_yanit","M\xfc\u015fteri yorumlar\u0131na nazik\xe7e yan\u0131t veriliyor",5,"Yan\u0131tlanan yorum, ilgilendi\u011finizi g\xf6sterir.")
D.G9=x([D.aRf,D.aR8,D.aR9,D.aRb,D.aRc,D.aRd,D.aRg,D.aRa,D.aRe],y.d)
D.I4=new B.XP(0,"link")
D.aah=new B.XP(1,"whatsapp")
D.aai=new B.XP(2,"wifi")
D.bfj=x([D.I4,D.aah,D.aai],A.U("y<XP>"))
D.bAc=new B.abK(null)
D.bIm=new A.dU("/isletme-araclari",null)
D.c1w=new A.e("bt-qr-a",y.O)
D.c48=new A.e("bt-list",y.O)
D.c8A=new A.e("bt-qr-indir",y.O)
D.cg1=new A.e("bt-visibility-next",y.O)
D.cnH=new A.e("bt-qr-kopyala",y.O)
D.cpx=new A.e("bt-qr-b",y.O)
D.cqr=new A.e("bt-qr-kod",y.O)
D.cB0=new A.e("bt-price-dahil",y.O)
D.cCi=new A.e("bt-visibility-score",y.O)})()};
(a=>{a["2fNVjw9zyEao2zW04VKfJ12Bg7w="]=a.current})($__dart_deferred_initializers__);