((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,F,G,H,B={
e8H(d,e){return new B.Gz(d,e)},
nd(d,e,f,g){if(e<f||e>g)throw A.Q(new B.Gz(d,""+f+" ile "+g+" aras\u0131nda olmal\u0131"))},
e79(d){var x,w,v,u,t=null,s=C.b.t(d)
s=A.ap(s," ","")
x=A.ap(s,"\u20ba","")
s=x.length
if(s===0)return t
w=C.b.te(x,A.a2("[.,]",!0,!1))
if(w>=0&&s-w-1<=2){v=C.b.a5(x,0,w)
u=C.b.bf(x,w+1)}else{v=x
u=""}s=A.a2("[.,]",!0,!1)
v=A.ap(v,s,"")
s=A.a2("^\\d{1,11}$",!0,!1)
if(s.b.test(v)){s=A.a2("^\\d{0,2}$",!0,!1)
s=!s.b.test(u)}else s=!0
if(s)return t
return A.cK(v,t,t)*100+A.cK(C.b.Ep(u,2,"0"),t,t)},
efb(d){var x,w,v,u,t=null,s=C.b.t(d)
s=A.ap(s,"%","")
x=A.ap(s," ","")
w=A.a2("^(\\d{1,3})(?:[.,](\\d{1,4}))?$",!0,!1).cn(x)
if(w==null)return t
s=w.b
v=s[1]
v.toString
v=A.cK(v,t,t)
s=s[2]
u=v*1e4+A.cK(C.b.Ep(s==null?"":s,4,"0"),t,t)
return u>1e6?t:u},
a4g(d){var x=C.b.t(d),w=A.ap(x,".","")
x=A.a2("^\\d{1,7}$",!0,!1)
return x.b.test(w)?A.cK(w,null,null):null},
f1P(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=e.length
if(k===0||k>10)throw A.Q(D.aiU)
B.nd(A.a("Ayl\u0131k i\u015flem",null),d,0,1e7)
B.nd("Ortalama sepet",f,0,1e10)
x=d*f
w=A.b([],y.B)
for(k=e.length,v=x===0,u=y.N,t=y.X,s="0 ile "+1e11+" aras\u0131nda olmal\u0131",r=0;r<e.length;e.length===k||(0,A.v)(e),++r){q=e[r]
p=q.a
if(C.b.t(p).length===0)throw A.Q(D.aiV)
o=A.a("{ad} oran\u0131",A.j(["ad",p],u,t))
n=q.b
if(n<0||n>1e6)A.aJ(B.e8H(o,"0 ile 1000000 aras\u0131nda olmal\u0131"))
o=A.a("{ad} i\u015flem ba\u015f\u0131",A.j(["ad",p],u,t))
m=q.c
if(m<0||m>1e8)A.aJ(B.e8H(o,"0 ile 100000000 aras\u0131nda olmal\u0131"))
p=A.a("{ad} ayl\u0131k sabit",A.j(["ad",p],u,t))
o=q.d
if(o<0||o>1e11)A.aJ(B.e8H(p,s))
l=d*(E.fC(A.cb(f).au(0,A.cb(n)),A.cb(1e6))+m)+o
p=v?0:E.fC(A.cb(l).au(0,A.cb(1e6)),A.cb(x))
w.push(new B.I1(q,l,x-l,p))}C.c.bV(w,new B.e16())
return w},
f1B(d,e,f,g,h){var x,w,v,u,t=1e6
B.nd(A.a("Haftal\u0131k randevu",null),e,0,t)
B.nd(A.a("\u0130ptal/gelmeme oran\u0131",null),f,0,t)
B.nd(A.a("Ortalama \xfccret",null),g,0,1e10)
B.nd("Yeniden doldurma",h,0,t)
B.nd("Azalma",d,0,t)
x=new B.e0Q(e,h)
w=new B.e0R(x,g)
v=E.fC(A.cb(f).au(0,A.cb(1e6-d)),A.cb(t))
u=w.$1(f)
return new B.bma(E.fC(A.cb(x.$1(f)),A.cb(t)),E.fC(A.cb(x.$1(f)).au(0,A.cb(g)),A.cb(t)),u,E.fC(A.cb(u),A.cb(12)),u-w.$1(v))},
f16(d){var x,w,v,u=C.c.cA(D.FA,0,new B.e0s()),t=A.b([],y.d)
for(x=0,w=0;w<9;++w){v=D.FA[w]
if(d.l(0,v.a))x+=v.c
else t.push(v)}C.c.bV(t,new B.e0t())
return new B.bk4(E.fC(A.cb(x*100),A.cb(u)),t)},
Gz:function Gz(d,e){this.a=d
this.b=e},
aHW:function aHW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
I1:function I1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
e16:function e16(){},
bma:function bma(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
e0Q:function e0Q(d,e){this.a=d
this.b=e},
e0R:function e0R(d,e){this.a=d
this.b=e},
mM:function mM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bk4:function bk4(d,e){this.a=d
this.b=e},
e0s:function e0s(){},
e0t:function e0t(){},
eiB(d){return A.Y(d,!1).aQ(A.c3(new B.bax(),!1,D.byO,y.H))},
yz(d,e){return d==null?A.aJ(new B.ap4(e)):d},
GW:function GW(d){this.a=d},
bax:function bax(){},
FM:function FM(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akp:function akp(){},
cd3:function cd3(d){this.a=d},
cd5:function cd5(d){this.a=d},
cd4:function cd4(){},
ap4:function ap4(d){this.a=d},
a7f:function a7f(d){this.a=d},
aNg:function aNg(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
adk:function adk(d){this.a=d},
aVy:function aVy(d,e){var _=this
_.x=!0
_.d=d
_.e=e
_.c=_.a=null},
d9E:function d9E(d){this.a=d},
d9D:function d9D(d,e){this.a=d
this.b=e},
a7L:function a7L(d){this.a=d},
aNP:function aNP(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
a7a:function a7a(d){this.a=d},
aNd:function aNd(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
aiw:function aiw(d){this.a=d},
b1G:function b1G(d){this.d=d
this.c=this.a=null},
dLh:function dLh(d,e){this.a=d
this.b=e},
dLg:function dLg(d,e,f){this.a=d
this.b=e
this.c=f},
adG:function adG(d){this.a=d},
aVV:function aVV(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.c=_.a=null},
dcH:function dcH(d,e){this.a=d
this.b=e},
dcG:function dcG(d,e){this.a=d
this.b=e},
dcI:function dcI(d){this.a=d},
dcF:function dcF(){},
dcJ:function dcJ(d){this.a=d},
dcE:function dcE(){},
dcK:function dcK(d,e){this.a=d
this.b=e},
dcL:function dcL(d,e){this.a=d
this.b=e},
f4p(d,e,f){var x,w,v,u,t,s=null,r=C.b.t(e)
if(r.length===0)return s
switch(d.a){case 0:x=A.a2("\\s",!0,!1)
if(x.b.test(r))return s
x=A.a2("^[a-zA-Z][a-zA-Z0-9+.-]*:",!0,!1)
w=A.l5(x.b.test(r)?r:"https://"+r)
if(w==null||w.gdU()!=="https")return s
x=A.a2("^[^.\\s]+(\\.[^.\\s]+)+$",!0,!1)
v=w.ge_()
if(!x.b.test(v))return s
x=A.a2("^[\\d.]+$",!0,!1)
v=w.ge_()
if(x.b.test(v))return s
if(w.gF3().length!==0)return s
return w.p(0)
case 1:x=A.a2("[^\\d\\s()+.-]",!0,!1)
if(x.b.test(r))return s
x=A.a2("\\D",!0,!1)
u=A.ap(r,x,"")
if(C.b.aj(u,"00"))u=C.b.bf(u,2)
else if(!C.b.aj(r,"+")){if(C.b.aj(u,"0"))u=C.b.bf(u,1)
if(u.length===10)u="90"+u}x=u.length
if(x<11||x>15)return s
t=C.b.t(f)
x=t.length===0?"":"?text="+A.kE(2,t,C.aI,!1)
return"https://wa.me/"+u+x
case 2:x=f.length
v=x===0
if(!v)x=x<8||x>63
else x=!1
if(x)return s
x=new B.e4L()
return v?"WIFI:T:nopass;S:"+A.f(x.$1(r))+";;":"WIFI:T:WPA;S:"+A.f(x.$1(r))+";P:"+A.f(x.$1(f))+";;"}},
Zs:function Zs(d,e){this.a=d
this.b=e},
e4L:function e4L(){},
e4M:function e4M(){},
eLC(d){var x,w,v=A.emY(d),u=v.length,t=u+8,s=new A.e0(""),r=""+t,q=""+t*8
s.a='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+r+" "+r+'" width="'+q+'" height="'+q+'" shape-rendering="crispEdges"><rect width="'+r+'" height="'+r+'" fill="#fff"/><path fill="#000" d="'
for(x=0;x<u;++x)for(r=x+4,w=0;w<u;++w)if(v[x][w])s.a+="M"+(w+4)+" "+r+"h1v1h-1z"
u=s.a+='"/></svg>'
return u.charCodeAt(0)==0?u:u}},D,E,I
A=c[0]
C=c[2]
F=c[289]
G=c[219]
H=c[211]
B=a.updateHolder(c[54],B)
D=c[300]
E=c[95]
I=c[197]
B.Gz.prototype={
p(d){return this.a+": "+this.b},
$icS:1}
B.aHW.prototype={}
B.I1.prototype={}
B.bma.prototype={}
B.mM.prototype={}
B.bk4.prototype={}
B.GW.prototype={
n(d){var x,w,v,u,t,s=null,r=A.cE(s,C.ab,s,s,s,s,!1,s,A.c(A.a("\xdccretsiz i\u015fletme ara\xe7lar\u0131",s),s,s,s,s,s,s,s,s,s),56,1200),q=A.c(A.a("Hesaplar cihaz\u0131n\u0131zda yap\u0131l\u0131r; girdi\u011finiz de\u011ferler kaydedilmez ya da g\xf6nderilmez. Oranlar\u0131 kendiniz girersiniz; sonu\xe7lar senaryodur. Vergi ve muhasebe kararlar\u0131 i\xe7in mali m\xfc\u015favirinize dan\u0131\u015f\u0131n.",s),new A.e("bt-note",y.O),s,s,s,s,s,s,s,s),p=A.l(d).e
p===$&&A.d()
p=A.k(p,"business_tools.randevuKapasitesi",s)
x=A.l(d).e
x===$&&A.d()
x=A.k(x,"business_tools.fiyatSenaryosu",s)
w=A.l(d).e
w===$&&A.d()
w=A.k(w,"business_tools.komisyonKarsilastirma",s)
v=A.l(d).e
v===$&&A.d()
v=A.k(v,"business_tools.iptalVeGelmemeKaybi",s)
u=A.l(d).e
u===$&&A.d()
u=A.k(u,"business_tools.gorunurlukVeProfilKontrol",s)
t=A.l(d).e
t===$&&A.d()
return new A.c_(r,new A.cT(A.bt(A.b([q,new A.aE(s,12,s,s),new B.FM("capacity",p,C.ef,new B.a7f(s),s),new B.FM("price",x,I.Et,new B.adk(s),s),new B.FM("commission",w,D.aCX,new B.a7L(s),s),new B.FM("cancel",v,G.o2,new B.a7a(s),s),new B.FM("visibility",u,D.aCU,new B.aiw(s),s),new B.FM("qr",A.k(t,"business_tools.qrKod",s),H.EM,D.bql,s)],y.p),s,D.bWA,C.K,s,s,!1,!1),720,!1,s),s,s)}}
B.FM.prototype={
n(d){var x=this,w=null,v=A.aL(x.e,w,w,w,w),u=A.c(x.d,w,w,w,w,w,w,w,w,w)
return A.aR(A.hO(A.b([x.f],y.p),F.OL,w,w,!1,new A.e("bt-"+x.c,y.O),v,!1,w,w,w,w,u),w,w,w,w,w,w)}}
B.akp.prototype={
aVg(d,e){return this.d.bS(d,new B.cd3(e))},
lX(d){return this.aVg(d,"")},
t2(d,e,f,g){var x=null
this.e.m(0,d,e)
return new A.G(C.ae,A.a_(x,C.k,!1,x,!0,C.n,x,A.a0(),this.aVg(d,g),x,x,x,x,x,2,A.W(x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,e,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,f,x,x),C.l,!0,x,x,!0,x,!1,x,C.u,x,x,x,new A.e("bt-f-"+d,y.O),x,C.b8,x,x,x,1,x,x,!1,"\u2022",x,new B.cd5(this),x,x,x,!1,x,x,!1,x,!0,x,C.r,x,x,x,x,x,x,x,x,x,x,x,x,!0,C.p,x,C.q,x,x,x,x),x)},
aaT(d,e,f){return this.t2(d,e,null,f)},
vp(d,e,f){return this.t2(d,e,f,"")},
asB(d,e){return this.t2(d,e,null,"")},
qB(d,e){var x,w
if(C.b.t(this.lX(d).a.a).length===0)x=null
else{x=e.$1(this.lX(d).a.a)
w=this.e.h(0,d)
x=B.yz(x,w==null?d:w)}return x},
q(){var x,w
for(x=this.d,x=new A.ef(x,x.r,x.e);x.k();){w=x.d
w.F$=$.I()
w.E$=0}this.N()},
adU(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=null,j=null
try{k=this.a9R()}catch(v){u=A.as(v)
if(u instanceof B.Gz){x=u
k=C.oj
j=x.a+": "+x.b}else if(u instanceof B.ap4){w=u
k=C.oj
j=A.a("Ge\xe7erli bir de\u011fer girin: {alan}",A.j(["alan",w.a],y.N,y.X))}else throw v}if(j!=null){u=j
t=this.c
t.toString
t=A.c(u,new A.e("bt-"+d+"-error",y.O),l,l,l,l,A.ck(l,l,A.x(t).ax.fy,l,l,l,l,l,l,l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
u=t}else{u=y.p
t=A.b([],u)
for(s=k,r=s.length,q="bt-"+d+"-",p=y.O,o=0;o<s.length;s.length===r||(0,A.v)(s),++o){n=s[o]
m=n.a
t.push(A.af(A.b([new A.dQ(1,C.az,A.c(m,l,l,l,l,l,l,l,l,l),l),C.ac,new A.eJ(1,C.b6,A.c(n.b,new A.e(q+m,p),l,l,l,l,C.Jw,C.iB,l,l),l)],u),C.v,l,C.d,C.e,0,l))}u=A.y(t,C.z,l,C.d,C.e,0,C.f)}return new A.G(C.bi,u,l)}}
B.ap4.prototype={$icS:1}
B.a7f.prototype={
B(){var x=y.N
return new B.aNg(A.J(x,y.c),A.J(x,x))}}
B.aNg.prototype={
a9R(){var x,w,v,u,t=this,s=null,r=B.yz(B.a4g(t.lX("dk").a.a),A.a("g\xfcnl\xfck \xe7al\u0131\u015fma",s)),q=B.yz(B.a4g(t.lX("kisi").a.a),A.a("\xe7al\u0131\u015fan",s)),p=B.yz(B.a4g(t.lX("hizmet").a.a),A.a("hizmet s\xfcresi",s)),o=t.qB("ara",B.ee4())
if(o==null)o=0
x=B.yz(B.a4g(t.lX("gun").a.a),A.a("haftal\u0131k g\xfcn",s))
w=t.qB("randevu",B.ee4())
if(w==null)w=0
B.nd(A.a("G\xfcnl\xfck \xe7al\u0131\u015fma (dk)",s),r,1,1440)
B.nd(A.a("\xc7al\u0131\u015fan/koltuk",s),q,1,500)
B.nd(A.a("Hizmet s\xfcresi (dk)",s),p,5,1440)
B.nd("Ara (dk)",o,0,240)
B.nd(A.a("Haftal\u0131k g\xfcn",s),x,1,7)
B.nd(A.a("Haftal\u0131k randevu",s),w,0,1e6)
v=C.h.fG(r,p+o)*q
u=v*x
r=u===0?0:E.fC(A.cb(w).au(0,A.cb(1e6)),A.cb(u))
q=u>w?u-w:0
p=w>u?w-u:0
q=A.b([new A.B(A.a("G\xfcnl\xfck randevu kapasitesi",s),""+v),new A.B(A.a("Haftal\u0131k kapasite",s),""+u),new A.B("Doluluk",E.a4M(r)),new A.B(A.a("Bo\u015f randevu yeri (hafta)",s),""+q)],y.L)
if(p>0)q.push(new A.B(A.a("Kapasiteyi a\u015fan",s),""+p))
return q},
n(d){var x=this,w="dk",v=null
return A.y(A.b([x.t2(w,A.a("G\xfcnl\xfck \xe7al\u0131\u015fma s\xfcresi",v),w,"540"),x.aaT("kisi",A.a("Ayn\u0131 anda hizmet veren ki\u015fi/koltuk",v),"1"),x.t2("hizmet",A.a("Ortalama hizmet s\xfcresi",v),w,"45"),x.t2("ara",A.a("\u0130ki randevu aras\u0131 haz\u0131rl\u0131k",v),w,"15"),x.aaT("gun",A.a("Haftada \xe7al\u0131\u015f\u0131lan g\xfcn",v),"6"),x.asB("randevu",A.a("Bu hafta al\u0131nan randevu",v)),x.adU("capacity")],y.p),C.v,v,C.d,C.e,0,C.f)}}
B.adk.prototype={
B(){var x=y.N
return new B.aVy(A.J(x,y.c),A.J(x,x))}}
B.aVy.prototype={
a9R(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="KDV oran\u0131",h=1e10,g=1e6,f="\u20ba",e=k.qB("adet",B.ee4()),d=B.yz(B.e79(k.lX("fiyat").a.a),"fiyat"),a0=k.x,a1=B.yz(B.efb(k.lX("kdv").a.a),A.a(i,j)),a2=k.qB("maliyet",B.dXz())
if(a2==null)a2=0
x=k.qB("kom",B.dXy())
if(x==null)x=0
w=k.qB("sabit",B.dXz())
if(w==null)w=0
B.nd("Fiyat",d,1,h)
B.nd(A.a(i,j),a1,0,g)
B.nd("Komisyon",x,0,g)
B.nd("Birim maliyet",a2,0,h)
B.nd("Sabit gider",w,0,1e11)
v=e==null
if(!v)B.nd(A.a("Ayl\u0131k adet",j),e,0,1e7)
u=a0?E.eeX(d,a1):new E.aEp(d,E.fC(A.cb(d).au(0,A.cb(a1)),A.cb(g)))
d=u.a
a0=u.b
a1=d+a0
t=E.fC(A.cb(a1).au(0,A.cb(x)),A.cb(g))
s=d-a2-t
a2=d===0?0:E.fC(A.cb(s).au(0,A.cb(g)),A.cb(d))
x=s>0?E.ayF(w,s):j
w=v?j:e*s-w
v=A.a("KDV hari\xe7 fiyat",j)
d=E.e1(d,f)
r=A.a("KDV (gelir de\u011fildir)",j)
a0=E.e1(a0,f)
q=A.a("M\xfc\u015fteri \xf6der",j)
a1=E.e1(a1,f)
p=E.e1(t,f)
o=A.a("Birim katk\u0131",j)
n=E.e1(s,f)
m=A.a("Katk\u0131 oran\u0131",j)
a2=E.a4M(a2)
l=A.a("Ba\u015fa ba\u015f (ayl\u0131k adet)",j)
x=x==null?A.a("Yok \u2014 fiyat maliyeti kar\u015f\u0131lam\u0131yor",j):A.f(x)
x=A.b([new A.B(v,d),new A.B(r,a0),new A.B(q,a1),new A.B("Komisyon/kesinti",p),new A.B(o,n),new A.B(m,a2),new A.B(l,x)],y.L)
if(w!=null)x.push(new A.B(A.a("Ayl\u0131k sonu\xe7",j),E.e1(w,f)))
return x},
n(d){var x=this,w=null,v=x.t2("fiyat",A.a("Hizmet fiyat\u0131",w),"\u20ba","1.200"),u=A.l(d).e
u===$&&A.d()
return A.y(A.b([v,A.cR(C.B,w,D.cuT,new B.d9E(x),w,A.c(A.k(u,"business_tools.fiyataKdvDahil",w),w,w,w,w,w,w,w,w,w),x.x),x.vp("kdv",A.a("KDV oran\u0131 (kendi oran\u0131n\u0131z\u0131 girin)",w),"%"),x.vp("maliyet",A.a("Birim malzeme/do\u011frudan maliyet",w),"\u20ba"),x.vp("kom",A.a("Komisyon/\xf6deme kesintisi",w),"%"),x.vp("sabit",A.a("Ayl\u0131k sabit gider (kira, maa\u015f\u2026)",w),"\u20ba"),x.asB("adet",A.a("Ayl\u0131k beklenen sat\u0131\u015f adedi (iste\u011fe ba\u011fl\u0131)",w)),x.adU("price")],y.p),C.v,w,C.d,C.e,0,C.f)}}
B.a7L.prototype={
B(){var x=y.N
return new B.aNP(A.J(x,y.c),A.J(x,x))}}
B.aNP.prototype={
a9R(){var x,w,v,u,t,s,r,q,p=this,o=A.b([],y.b)
for(x=0;x<3;++x){w=""+x
v="ad"+w
if(C.b.t(p.lX(v).a.a).length!==0){v=C.b.t(p.lX(v).a.a)
u=p.qB("oran"+w,B.dXy())
if(u==null)u=0
t=p.qB("islem"+w,B.dXz())
if(t==null)t=0
w=p.qB("sabit"+w,B.dXz())
o.push(new B.aHW(v,u,t,w==null?0:w))}}s=B.f1P(B.yz(B.a4g(p.lX("adet").a.a),A.a("ayl\u0131k i\u015flem",null)),o,B.yz(B.e79(p.lX("sepet").a.a),"ortalama sepet"))
o=A.b([],y.L)
for(w=s.length,r=0;r<s.length;s.length===w||(0,A.v)(s),++r){q=s[r]
o.push(new A.B(q.a.a,E.e1(q.b,"\u20ba")+" \xb7 "+E.a4M(q.d)+" \xb7 net "+E.e1(q.c,"\u20ba")))}return o},
n(d){var x,w,v,u,t,s=this,r=null,q=y.p,p=A.b([s.aaT("adet",A.a("Ayl\u0131k i\u015flem say\u0131s\u0131",r),"100"),s.t2("sepet",A.a("Ortalama sepet",r),"\u20ba","500")],q)
for(x=y.N,w=y.X,v=0;v<3;v=u){u=v+1
t=""+v
C.c.v(p,A.b([C.o,A.c(A.a("Kanal {x}",A.j(["x",u],x,w)),r,r,r,r,r,A.x(d).ok.as,r,r,r),s.asB("ad"+t,A.a("Kanal ad\u0131",r)),s.vp("oran"+t,A.a("Komisyon oran\u0131",r),"%"),s.vp("islem"+t,A.a("\u0130\u015flem ba\u015f\u0131 sabit \xfccret",r),"\u20ba"),s.vp("sabit"+t,A.a("Ayl\u0131k sabit \xfccret",r),"\u20ba")],q))}p.push(new A.G(C.ae,A.c(A.a("Haz\u0131r oran yoktur; s\xf6zle\u015fmenizdeki g\xfcncel oranlar\u0131 girin. S\u0131ralama en d\xfc\u015f\xfck ayl\u0131k maliyetten ba\u015flar.",r),r,r,r,r,r,r,r,r,r),r))
p.push(s.adU("commission"))
return A.y(p,C.z,r,C.d,C.e,0,C.f)}}
B.a7a.prototype={
B(){var x=y.N
return new B.aNd(A.J(x,y.c),A.J(x,x))}}
B.aNd.prototype={
a9R(){var x,w,v=this,u=null,t=B.yz(B.a4g(v.lX("randevu").a.a),A.a("haftal\u0131k randevu",u)),s=B.yz(B.efb(v.lX("iptal").a.a),A.a("iptal oran\u0131",u)),r=B.yz(B.e79(v.lX("ucret").a.a),A.a("ortalama \xfccret",u)),q=v.qB("dolum",B.dXy())
if(q==null)q=0
x=v.qB("azalma",B.dXy())
w=B.f1B(x==null?0:x,t,s,r,q)
t=A.b([new A.B(A.a("Haftal\u0131k bo\u015f kalan randevu",u),""+w.a),new A.B(A.a("Haftal\u0131k kay\u0131p",u),E.e1(w.b,"\u20ba")),new A.B(A.a("Ayl\u0131k ortalama kay\u0131p",u),E.e1(w.d,"\u20ba")),new A.B(A.a("Y\u0131ll\u0131k kay\u0131p",u),E.e1(w.c,"\u20ba"))],y.L)
s=w.e
if(s>0)t.push(new A.B(A.a("\u0130ptal azal\u0131rsa y\u0131ll\u0131k kazan\u0131m",u),E.e1(s,"\u20ba")))
return t},
n(d){var x=this,w=null
return A.y(A.b([x.aaT("randevu",A.a("Haftal\u0131k randevu",w),"100"),x.t2("iptal",A.a("\u0130ptal + gelmeme oran\u0131",w),"%","10"),x.t2("ucret",A.a("Ortalama randevu \xfccreti",w),"\u20ba","500"),x.vp("dolum",A.a("Bo\u015falan yerin yeniden dolma oran\u0131",w),"%"),x.vp("azalma",A.a("Hat\u0131rlatma/kapora ile beklenen azalma",w),"%"),x.adU("cancel")],y.p),C.v,w,C.d,C.e,0,C.f)}}
B.aiw.prototype={
B(){return new B.b1G(A.aM(y.N))}}
B.b1G.prototype={
n(d){var x,w,v,u,t,s,r=null,q=this.d,p=B.f16(q),o=A.b([],y.p)
for(x=y.O,w=0;w<9;++w){v=D.FA[w]
u=v.a
t=q.l(0,u)
s=A.c(v.b,r,r,r,r,r,r,r,r,r)
o.push(A.fg(C.B,r,r,new A.e("bt-v-"+u,x),new B.dLh(this,v),A.c(v.d,r,r,r,r,r,r,r,r,r),s,t))}q=y.N
x=y.X
o.push(A.c(A.a("Profil puan\u0131: {puan}/100",A.j(["puan",p.a],q,x)),D.cwe,r,r,r,r,A.x(d).ok.w,r,r,r))
u=p.b
if(u.length!==0)o.push(A.c(A.a("\xd6nce: {baslik}",A.j(["baslik",C.c.gW(u).b],q,x)),D.c8u,r,r,r,r,r,r,r,r))
return A.y(o,C.z,r,C.d,C.e,0,C.f)}}
B.adG.prototype={
B(){var x=$.I()
return new B.aVV(D.Hz,new A.M(C.A,x),new A.M(C.A,x))}}
B.aVV.prototype={
q(){var x=this.e,w=$.I()
x.F$=w
x.E$=0
x=this.f
x.F$=w
x.E$=0
this.N()},
a1x(d){return this.bnz(d)},
bnz(d){var x=0,w=A.q(y.H),v=this,u,t
var $async$a1x=A.m(function(e,f){if(e===1)return A.n(f,w)
for(;;)switch(x){case 0:x=2
return A.h(A.kh(new A.jF(d)),$async$a1x)
case 2:u=v.c
if(u!=null){u=A.l(u).e
u===$&&A.d()
u=A.k(u,"business_tools.qrKopyalandi",null)
t=v.c
t.toString
A.ac(t,u)}return A.o(null,w)}})
return A.p($async$a1x,w)},
n(d){var x,w,v,u,t,s,r,q=this,p=null,o="business_tools.qr.",n=q.e,m=n.a.a,l=C.b.t(m),k=q.f,j=B.f4p(q.d,m,k.a.a)
m=y.p
x=A.b([],m)
for(w=y.O,v=y.f,u=0;u<3;++u){t=D.b65[u]
s=t.b
r=d.U(v)
r=r==null?p:r.f
r=(r==null?$.cq():r).e
r===$&&A.d()
x.push(A.cI(p,new A.e("bt-qr-"+s,w),A.c(A.k(r,o+s,p),p,p,p,p,p,p,p,p,p),p,new B.dcH(q,t),q.d===t,p,p))}x=A.a5(C.x,x,C.y,p,0,6)
w=q.d
switch(w.a){case 0:v=C.pd
break
case 1:v=C.dE
break
case 2:v=C.cW
break
default:v=p}s=A.l(d).e
s===$&&A.d()
w=A.k(s,o+w.b+".a",p)
if(l.length!==0&&j==null){l=q.d
s=A.l(d).e
s===$&&A.d()
l=A.k(s,o+l.b+".hata",p)}else l=p
v=A.b([x,A.a_(p,C.k,!1,p,!0,C.n,p,A.a0(),n,p,p,p,p,p,2,A.W(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,l,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,w,p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),C.l,!0,p,p,!0,p,!1,p,C.u,p,p,p,D.bTR,p,v,p,300,p,1,p,p,!1,"\u2022",p,new B.dcI(q),p,p,p,!1,p,p,!1,p,!0,p,C.r,p,p,p,p,p,p,p,p,p,p,p,p,!0,C.p,p,C.q,p,p,p,p)],m)
n=q.d
if(n!==D.Hz){l=n===D.a4M?120:63
x=A.l(d).e
x===$&&A.d()
v.push(A.a_(p,C.k,!1,p,!0,C.n,p,A.a0(),k,p,p,p,p,p,2,A.W(p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,A.k(x,o+n.b+".b",p),p,!0,!0,!1,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),C.l,!0,p,p,!0,p,!1,p,C.u,p,p,p,D.ciC,p,p,p,l,p,1,p,p,!1,"\u2022",p,new B.dcJ(q),p,p,p,!1,p,p,!1,p,!0,p,C.r,p,p,p,p,p,p,p,p,p,p,p,p,!0,C.p,p,C.q,p,p,p,p))}if(j!=null){n=A.l(d).e
n===$&&A.d()
n=A.cD(new A.E5(j,240,A.k(n,"business_tools.qrKod",p),D.cjB),p,p)
l=A.l(d).e
l===$&&A.d()
l=A.b([A.cB(C.RT,D.c0k,A.c(A.k(l,"business_tools.qrIndir",p),p,p,p,p,p,p,p,p,p),new B.dcK(q,j),p)],m)
if(q.d!==D.a4N){k=A.l(d).e
k===$&&A.d()
l.push(A.cB(C.od,D.cgG,A.c(A.k(k,"business_tools.qrKopyala",p),p,p,p,p,p,p,p,p,p),new B.dcL(q,j),p))}C.c.v(v,A.b([C.o,n,C.o,A.a5(C.iJ,l,C.y,p,0,8)],m))}return A.y(v,C.z,p,C.d,C.e,0,C.f)}}
B.Zs.prototype={
O(){return"QrKind."+this.b}}
var z=a.updateTypes(["F?(i)","F(I1,I1)","F(F,mM)","F(mM,mM)"])
B.e16.prototype={
$2(d,e){var x=C.h.aM(d.b,e.b)
return x!==0?x:C.b.aM(d.a.a,e.a.a)},
$S:z+1}
B.e0Q.prototype={
$1(d){return E.fC(A.cb(this.a).au(0,A.cb(d)).au(0,A.cb(1e6-this.b)),A.cb(1e6))},
$S:89}
B.e0R.prototype={
$1(d){return E.fC(A.cb(this.a.$1(d)).au(0,A.cb(this.b)).au(0,A.cb(52)),A.cb(1e6))},
$S:89}
B.e0s.prototype={
$2(d,e){return d+e.c},
$S:z+2}
B.e0t.prototype={
$2(d,e){var x=C.h.aM(e.c,d.c)
return x!==0?x:C.b.aM(d.a,e.a)},
$S:z+3}
B.bax.prototype={
$1(d){return D.aon},
$S:583}
B.cd3.prototype={
$0(){return new A.M(new A.ah(this.a,C.D,C.C),$.I())},
$S:650}
B.cd5.prototype={
$1(d){return this.a.j(new B.cd4())},
$S:3}
B.cd4.prototype={
$0(){},
$S:0}
B.d9E.prototype={
$1(d){var x=this.a
return x.j(new B.d9D(x,d))},
$S:2}
B.d9D.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.dLh.prototype={
$1(d){var x=this.a
return x.j(new B.dLg(x,d,this.b))},
$S:16}
B.dLg.prototype={
$0(){var x=this.a.d,w=this.c.a
return this.b===!0?x.J(0,w):x.P(0,w)},
$S:0}
B.dcH.prototype={
$1(d){var x=this.a
return x.j(new B.dcG(x,this.b))},
$S:2}
B.dcG.prototype={
$0(){var x=this.a
x.d=this.b
x.e.bH(C.aH)
x.f.bH(C.aH)},
$S:0}
B.dcI.prototype={
$1(d){return this.a.j(new B.dcF())},
$S:3}
B.dcF.prototype={
$0(){},
$S:0}
B.dcJ.prototype={
$1(d){return this.a.j(new B.dcE())},
$S:3}
B.dcE.prototype={
$0(){},
$S:0}
B.dcK.prototype={
$0(){A.BA(B.eLC(this.b),"qr-kod.svg","image/svg+xml")
return null},
$S:0}
B.dcL.prototype={
$0(){return this.a.a1x(this.b)},
$S:0}
B.e4L.prototype={
$1(d){return A.rF(d,A.a2('[\\\\;,":]',!0,!1),new B.e4M(),null)},
$S:12}
B.e4M.prototype={
$1(d){return"\\"+A.f(d.h(0,0))},
$S:58};(function installTearOffs(){var x=a._static_1
x(B,"dXz","e79",0)
x(B,"dXy","efb",0)
x(B,"ee4","a4g",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.R,[B.Gz,B.aHW,B.I1,B.bma,B.mM,B.bk4,B.ap4])
x(A.e5,[B.e16,B.e0s,B.e0t])
x(A.cV,[B.e0Q,B.e0R,B.bax,B.cd5,B.d9E,B.dLh,B.dcH,B.dcI,B.dcJ,B.e4L,B.e4M])
x(A.O,[B.GW,B.FM])
x(A.E,[B.akp,B.b1G,B.aVV])
x(A.db,[B.cd3,B.cd4,B.d9D,B.dLg,B.dcG,B.dcF,B.dcE,B.dcK,B.dcL])
x(A.C,[B.a7f,B.adk,B.a7L,B.a7a,B.aiw,B.adG])
x(B.akp,[B.aNg,B.aVy,B.aNP,B.aNd])
w(B.Zs,A.ix)})()
A.cN(b.typeUniverse,JSON.parse('{"Gz":{"cS":[]},"a7f":{"C":[],"r":[]},"adk":{"C":[],"r":[]},"a7L":{"C":[],"r":[]},"a7a":{"C":[],"r":[]},"aiw":{"C":[],"r":[]},"adG":{"C":[],"r":[]},"GW":{"O":[],"r":[]},"FM":{"O":[],"r":[]},"akp":{"E":["1"]},"ap4":{"cS":[]},"aNg":{"E":["a7f"]},"aVy":{"E":["adk"]},"aNP":{"E":["a7L"]},"aNd":{"E":["a7a"]},"b1G":{"E":["aiw"]},"aVV":{"E":["adG"]}}'))
A.a3D(b.typeUniverse,JSON.parse('{"akp":1}'))
var y=(function rtii(){var x=A.S
return{f:x("jE"),B:x("z<I1>"),d:x("z<mM>"),L:x("z<+(i,i)>"),b:x("z<aHW>"),p:x("z<r>"),N:x("i"),c:x("M"),O:x("e<i>"),X:x("R?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aiU=new B.Gz("Kanal","1 ile 10 aras\u0131nda kanal girin")
D.aiV=new B.Gz("Kanal ad\u0131","bo\u015f olamaz")
D.aon=new B.GW(null)
D.aCU=new A.V(61258,"MaterialIcons",!1)
D.aCX=new A.V(61296,"MaterialIcons",!1)
D.aMO=new B.mM("ad_bolge","\u0130\u015fletme ad\u0131 ve hizmet b\xf6lgesi a\xe7\u0131k",15,"M\xfc\u015fteri do\u011fru i\u015fletmeyi ve size ula\u015f\u0131p ula\u015famayaca\u011f\u0131n\u0131 hemen anlar.")
D.aMH=new B.mM("hizmet_fiyat","Hizmetler s\xfcre ve fiyatla listeli",15,"Fiyat\u0131 g\xf6r\xfcnen hizmet daha az soru, daha \xe7ok randevu getirir.")
D.aMI=new B.mM("calisma_saati","\xc7al\u0131\u015fma saatleri g\xfcncel",10,"Kapal\u0131 saatte gelen m\xfc\u015fteri kayb\u0131 ve olumsuz deneyim azal\u0131r.")
D.aMK=new B.mM("online_randevu","\xc7evrim i\xe7i randevu ba\u011flant\u0131s\u0131 var",15,"Telefon a\xe7mak istemeyen m\xfc\u015fteri de randevu alabilir.")
D.aML=new B.mM("fotograf","En az 3 g\xfcncel ve ger\xe7ek foto\u011fraf",10,"Mek\xe2n\u0131 ve i\u015fi g\xf6rmek g\xfcven verir.")
D.aMM=new B.mM("aciklama","Kendi c\xfcmlelerinizle en az 80 karakter tan\u0131t\u0131m",10,"\xd6zg\xfcn tan\u0131t\u0131m arama sonu\xe7lar\u0131nda ve vitrinde daha iyi anla\u015f\u0131l\u0131r.")
D.aMP=new B.mM("iptal_politikasi","\u0130ptal ve de\u011fi\u015fiklik kural\u0131 yaz\u0131l\u0131",10,"Belirsizlik azal\u0131r; gelmeme ve son dakika iptali d\xfc\u015fer.")
D.aMJ=new B.mM("iletisim","Telefon ya da mesaj kanal\u0131 do\u011fru",10,"Soru soramayan m\xfc\u015fteri ba\u015fka i\u015fletmeye gider.")
D.aMN=new B.mM("yorum_yanit","M\xfc\u015fteri yorumlar\u0131na nazik\xe7e yan\u0131t veriliyor",5,"Yan\u0131tlanan yorum, ilgilendi\u011finizi g\xf6sterir.")
D.FA=x([D.aMO,D.aMH,D.aMI,D.aMK,D.aML,D.aMM,D.aMP,D.aMJ,D.aMN],y.d)
D.Hz=new B.Zs(0,"link")
D.a4M=new B.Zs(1,"whatsapp")
D.a4N=new B.Zs(2,"wifi")
D.b65=x([D.Hz,D.a4M,D.a4N],A.S("z<Zs>"))
D.bql=new B.adG(null)
D.byO=new A.dI("/isletme-araclari",null)
D.bTR=new A.e("bt-qr-a",y.O)
D.bWA=new A.e("bt-list",y.O)
D.c0k=new A.e("bt-qr-indir",y.O)
D.c8u=new A.e("bt-visibility-next",y.O)
D.cgG=new A.e("bt-qr-kopyala",y.O)
D.ciC=new A.e("bt-qr-b",y.O)
D.cjB=new A.e("bt-qr-kod",y.O)
D.cuT=new A.e("bt-price-dahil",y.O)
D.cwe=new A.e("bt-visibility-score",y.O)})()};
(a=>{a["XlezoqEmUErUrgtANxE2BSu3Tpg="]=a.current})($__dart_deferred_initializers__);