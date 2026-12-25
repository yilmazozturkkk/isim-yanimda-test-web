((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,H,I,K,L,M,N,O,F,B={
e_P(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a0*a1
if(e===0||d.length<e*4)return new B.Uk(a3,a2,0,0,0)
w=new Float64Array(e)
for(v=0,u=0;u<e;++u){t=u*4
s=0.299*d[t]+0.587*d[t+1]+0.114*d[t+2]
w[u]=s
v+=s}r=v/e
for(q=0,u=0;u<e;++u){p=w[u]-r
q+=p*p}for(o=a1-1,n=a0-1,m=0,l=0,k=0,s=1;s<o;++s)for(j=s*a0,i=1;i<n;++i){u=j+i
h=w[u-1]+w[u+1]+w[u-a0]+w[u+a0]-4*w[u]
m+=h
l+=h*h;++k}o=k===0
g=o?0:m/k
f=o?0:l/k-g*g
return new B.Uk(a3,a2,r,Math.sqrt(q/e),Math.sqrt(Math.max(0,f)))},
M3(d){return B.e_Q(d)},
e_Q(d){var w=0,v=A.p(x.E),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$M3=A.l(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:t=4
w=8
return A.i(B.dN1(d,null),$async$M3)
case 8:w=7
return A.i(f.jD(),$async$M3)
case 7:r=f
q=r.b.c
p=r.b.d
r.b.n()
o=Math.min(256,A.od(q))
w=10
return A.i(B.dN1(d,o),$async$M3)
case 10:w=9
return A.i(f.jD(),$async$M3)
case 9:n=f
w=11
return A.i(n.b.qX(C.Fa),$async$M3)
case 11:m=f
l=n.b.c
k=n.b.d
n.b.n()
if(m==null){u=null
w=1
break}j=B.e_P(J.r6(C.cL.ge8(m)),l,k,p,q)
u=j
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.n(u,v)
case 2:return A.m(s.at(-1),v)}})
return A.o($async$M3,v)},
Uk:function Uk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
iq(d){var w,v,u,t=C.f.m(C.i.ac(d)),s=new A.dP("")
for(w=t.length,v=0,u="";v<w;++v){if(v>0&&C.f.a8(w-v,3)===0&&t[v-1]!=="-")u=s.a=u+"."
u+=t[v]
s.a=u}return s.m(0)},
dys(d,e){return C.i.ac(d)===C.i.ac(e)?B.iq(d)+" kcal":B.iq(d)+"\u2013"+B.iq(e)+" kcal"},
dZI(d,e,f,g){return new B.x0(null,null,null,g,d,f,e)},
x0:function x0(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
o8(d){var w,v
A:{w=null
if(d instanceof A.M)break A
if(d instanceof A.av){w="Beslenme mod\xfcl\xfc veritaban\u0131nda kurulu de\u011fil (migration uygulanmad\u0131)."
break A}if(d instanceof A.aZ){w="Oturum a\xe7man\u0131z gerekiyor."
break A}if(d instanceof A.a4){v=d.a
w=v
break A}}return w},
hU(d,e){var w=null,v=A.e9(d)
return v==null?w:v.al(A.b_(w,w,w,w,w,C.k,w,A.c(e,w,w,w,w,w,w,w,w,w),w,C.I,w,w,w,w,w,w,w,w,w,w))},
dJZ(d){return""+A.af(d)+" "+C.hY[A.a8(d)-1]},
apc(d){var w=0,v=A.p(x.U),u,t,s,r,q
var $async$apc=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:w=3
return A.i(A.Qx("image/png,image/jpeg,image/webp"),$async$apc)
case 3:q=f
if(q==null||d.e==null){u=null
w=1
break}t=q.b
if(!O.Ig.l(0,t)){t=A.h(d).e
t===$&&A.b()
B.hU(d,A.f(t,"wellness.yalnizcaJpegPngVeya",null))
u=null
w=1
break}s=q.c
if(s.length>5242880){t=A.h(d).e
t===$&&A.b()
B.hU(d,A.f(t,"wellness.fotografEnFazla5",null))
u=null
w=1
break}w=4
return A.i(B.M3(s),$async$apc)
case 4:r=f
if(d.e==null){u=null
w=1
break}if(r==null){t=A.h(d).e
t===$&&A.b()
B.hU(d,A.f(t,"wellness.gorselAcilamadiDosyaBozuk",null))
u=null
w=1
break}u=new A.bC(s,t,r)
w=1
break
case 1:return A.n(u,v)}})
return A.o($async$apc,v)},
e4p(){return new B.Ha(null)},
HI:function HI(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
Ha:function Ha(d){this.a=d},
anb:function anb(d){var _=this
_.d=d
_.f=_.e=null
_.r=!1
_.w=0
_.c=_.a=null},
da_:function da_(d,e){this.a=d
this.b=e},
da3:function da3(d,e){this.a=d
this.b=e},
da2:function da2(d,e){this.a=d
this.b=e},
da4:function da4(d){this.a=d},
da1:function da1(d){this.a=d},
da0:function da0(d,e){this.a=d
this.b=e},
amC:function amC(d,e,f){this.c=d
this.d=e
this.a=f},
amD:function amD(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
d67:function d67(d,e){this.a=d
this.b=e},
d60:function d60(d,e){this.a=d
this.b=e},
d65:function d65(){},
d63:function d63(d){this.a=d},
d64:function d64(d){this.a=d},
d66:function d66(d,e){this.a=d
this.b=e},
d61:function d61(d){this.a=d},
d62:function d62(d){this.a=d},
d6_:function d6_(d){this.a=d},
d6d:function d6d(d){this.a=d},
d6e:function d6e(d){this.a=d},
d6f:function d6f(d,e){this.a=d
this.b=e},
d69:function d69(d){this.a=d},
d6a:function d6a(d){this.a=d},
d6b:function d6b(){},
d6c:function d6c(d){this.a=d},
d68:function d68(d,e,f){this.a=d
this.b=e
this.c=f},
aKA:function aKA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
c6c:function c6c(d,e){this.a=d
this.b=e},
c6d:function c6d(d,e){this.a=d
this.b=e},
aXA:function aXA(d,e){this.c=d
this.a=e},
Hw:function Hw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aht:function aht(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=$
_.z=j
_.Q=k
_.as=null
_.at=!1
_.c=_.a=null},
cs8:function cs8(d){this.a=d},
crW:function crW(d,e){this.a=d
this.b=e},
crV:function crV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crX:function crX(d){this.a=d},
crY:function crY(d){this.a=d},
cs2:function cs2(){},
cs3:function cs3(d){this.a=d},
cs1:function cs1(d,e){this.a=d
this.b=e},
cs4:function cs4(d,e){this.a=d
this.b=e},
cs0:function cs0(d,e){this.a=d
this.b=e},
cs5:function cs5(d,e){this.a=d
this.b=e},
cs_:function cs_(d,e){this.a=d
this.b=e},
cs6:function cs6(d,e){this.a=d
this.b=e},
crZ:function crZ(d,e){this.a=d
this.b=e},
cs7:function cs7(d){this.a=d},
ahu:function ahu(d){this.a=d},
ahv:function ahv(){this.c=this.a=this.d=null},
csc:function csc(d,e){this.a=d
this.b=e},
csb:function csb(d){this.a=d},
cs9:function cs9(d){this.a=d},
csa:function csa(d){this.a=d},
csg:function csg(d,e){this.a=d
this.b=e},
cse:function cse(d,e,f){this.a=d
this.b=e
this.c=f},
csd:function csd(d){this.a=d},
csf:function csf(d,e){this.a=d
this.b=e},
Pr:function Pr(d,e,f){this.c=d
this.d=e
this.a=f},
aQZ:function aQZ(){this.c=this.a=this.d=null},
cHT:function cHT(d,e){this.a=d
this.b=e},
cHS:function cHS(){},
ach:function ach(d){this.a=d},
aci:function aci(){this.c=this.a=this.d=null},
bL4:function bL4(d,e){this.a=d
this.b=e},
bL7:function bL7(d,e){this.a=d
this.b=e},
bL6:function bL6(){},
bL8:function bL8(d){this.a=d},
bL5:function bL5(d,e,f){this.a=d
this.b=e
this.c=f},
Hh:function Hh(d,e){this.c=d
this.a=e},
acg:function acg(d,e,f){var _=this
_.d="walk"
_.e="moderate"
_.f=d
_.r=e
_.w=f
_.x=!1
_.c=_.a=null},
bKX:function bKX(d){this.a=d},
bKY:function bKY(d){this.a=d},
bL0:function bL0(d){this.a=d},
bL_:function bL_(d,e){this.a=d
this.b=e},
bL1:function bL1(d){this.a=d},
bKZ:function bKZ(d,e){this.a=d
this.b=e},
bL2:function bL2(d){this.a=d},
ad1:function ad1(d,e,f){this.c=d
this.d=e
this.a=f},
ad2:function ad2(d,e){var _=this
_.d=null
_.e=d
_.f=null
_.r=e
_.w="front"
_.x="medium"
_.y="chest"
_.z="daylight"
_.at=_.as=_.Q=!1
_.c=_.a=null},
bUg:function bUg(d){this.a=d},
bUh:function bUh(d){this.a=d},
bUi:function bUi(d){this.a=d},
bUj:function bUj(d){this.a=d},
bUa:function bUa(d,e,f){this.a=d
this.b=e
this.c=f},
bUd:function bUd(){},
bUb:function bUb(d){this.a=d},
bUc:function bUc(d){this.a=d},
bUe:function bUe(d,e){this.a=d
this.b=e},
bUf:function bUf(d,e){this.a=d
this.b=e},
bUu:function bUu(d){this.a=d},
bUt:function bUt(d,e){this.a=d
this.b=e},
bUv:function bUv(d){this.a=d},
bUs:function bUs(d,e){this.a=d
this.b=e},
bUw:function bUw(d){this.a=d},
bUx:function bUx(d){this.a=d},
bUr:function bUr(d,e){this.a=d
this.b=e},
bUy:function bUy(d){this.a=d},
bUq:function bUq(d,e){this.a=d
this.b=e},
bUz:function bUz(d){this.a=d},
bUp:function bUp(d,e){this.a=d
this.b=e},
bUA:function bUA(d){this.a=d},
bUo:function bUo(d,e){this.a=d
this.b=e},
bUB:function bUB(d,e){this.a=d
this.b=e},
bUl:function bUl(d,e){this.a=d
this.b=e},
bUm:function bUm(d,e){this.a=d
this.b=e},
bUk:function bUk(d,e,f){this.a=d
this.b=e
this.c=f},
bUn:function bUn(d,e){this.a=d
this.b=e},
alb:function alb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alc:function alc(){var _=this
_.f=_.e=_.d=$
_.c=_.a=null},
cVN:function cVN(d){this.a=d},
cVO:function cVO(d,e){this.a=d
this.b=e},
cVM:function cVM(){},
cVK:function cVK(d){this.a=d},
cVL:function cVL(d){this.a=d},
cVV:function cVV(d,e){this.a=d
this.b=e},
cVU:function cVU(d,e,f){this.a=d
this.b=e
this.c=f},
cVW:function cVW(d,e){this.a=d
this.b=e},
cVT:function cVT(d,e,f){this.a=d
this.b=e
this.c=f},
cVX:function cVX(d){this.a=d},
cVS:function cVS(d,e){this.a=d
this.b=e},
cVY:function cVY(d){this.a=d},
cVR:function cVR(d,e){this.a=d
this.b=e},
cVZ:function cVZ(d){this.a=d},
cVQ:function cVQ(d,e){this.a=d
this.b=e},
cW_:function cW_(d){this.a=d},
cVP:function cVP(d,e){this.a=d
this.b=e},
dN1(d,e){return A.CN(d,!0,null,e)},
kT(d){var w=d.C(x.o)
w=w==null?null:w.f
return w==null?C.atX:w}},D,P,G
J=c[1]
A=c[0]
C=c[2]
E=c[91]
H=c[118]
I=c[82]
K=c[130]
L=c[77]
M=c[100]
N=c[208]
O=c[149]
F=c[108]
B=a.updateHolder(c[10],B)
D=c[207]
P=c[84]
G=c[110]
B.Uk.prototype={
aQ(){var w=this
return A.v(["width",w.a,"height",w.b,"brightness",A.a_a(C.i.ag(w.c,1)),"contrast",A.a_a(C.i.ag(w.d,1)),"sharpness",A.a_a(C.i.ag(w.e,1))],x.N,x.K)}}
B.x0.prototype={
aQ(){var w=this,v=w.b,u=x.N,t=x.z,s=w.e
return v!=null?A.v(["food_id",v,"grams",s,"source","food_db"],u,t):A.v(["name",w.d,"grams",s,"kcal_min",w.f,"kcal_max",w.r,"source","manual"],u,t)},
ga4w(){var w,v,u=this,t=u.a
if(t!=null)return t.aiY(u.e)
w=u.c
if(w!=null){t=w.a
v=u.e
return new A.H(t*v,w.b*v)}t=u.f
if(t==null)t=0
v=u.r
return new A.H(t,v==null?0:v)}}
B.HI.prototype={
P(){return"_Tab."+this.b}}
B.Ha.prototype={
B(){return new B.anb(D.K_)}}
B.anb.prototype={
a_(){var w=this
w.ab()
if(w.e==null&&w.f==null)w.My()},
My(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o,n
var $async$My=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:n=t.c
n.toString
s=B.kT(n)
w=3
return A.i(s.aOa(),$async$My)
case 3:r=e
if(t.c==null){w=1
break}t.j(new B.da_(t,r))
w=!t.r&&r instanceof A.M?4:5
break
case 4:t.r=!0
w=6
return A.i(s.aOx(),$async$My)
case 6:q=e
n=t.c
if(n==null){w=1
break}if(q instanceof A.M){p=q.a
o=p>0}else{p=null
o=!1}if(o)B.hU(n,"Saklama s\xfcresi dolan "+A.e(p)+" foto\u011fraf silindi.")
case 5:case 1:return A.n(u,v)}})
return A.o($async$My,v)},
p(d){var w,v,u,t,s,r=this,q=null,p=A.t(d),o=r.e,n=x.p,m=A.a([],n)
for(w=x.O,v=0;v<5;++v){u=D.b_k[v]
m.push(A.dq(A.aG(u.d,q,q,q,18),new A.d("wellness-tab-"+u.b,w),A.c(u.c,q,q,q,q,q,q,q,q,q),q,q,new B.da3(r,u),r.d===u,q,q,q))}n=A.a([D.bkA,C.w,A.ah(C.x,m,C.z,q,8,8),C.E],n)
m=r.f
if(m!=null)n.push(new A.bJ(C.a1,m,q,D.c7a))
else if(o==null){m=A.h(d).e
m===$&&A.b()
n.push(A.c(A.f(m,"wellness.yukleniyor",q),q,q,q,q,q,p.ok.z,q,q,q))}else{m=r.d
t=r.w
switch(m.a){case 0:s=new B.amC(o,r.gadx(),q)
break
case 1:s=new B.ahu(q)
break
case 2:s=D.cxn
break
case 3:s=new B.ad1(o,r.gadx(),q)
break
case 4:s=new B.alb(o,r.gadx(),new B.da4(r),q)
break
default:s=q}n.push(new A.fg(s,new A.d("wellness-"+m.b+"-"+t,w)))}return A.y(n,C.D,D.cdk,C.d,C.e,0,C.h)},
ZK(d){return this.bxd(d)},
bxd(d){var w=0,v=A.p(x.y),u,t=this,s,r,q
var $async$ZK=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:q=t.c
q.toString
w=3
return A.i(B.kT(q).amv(d),$async$ZK)
case 3:s=f
q=t.c
if(q==null){u=!1
w=1
break}r=B.o8(s)
if(r!=null){B.hU(q,r)
u=!1
w=1
break}t.j(new B.da0(t,d))
u=!0
w=1
break
case 1:return A.n(u,v)}})
return A.o($async$ZK,v)}}
B.amC.prototype={
B(){var w=new A.aC(Date.now(),0,!1)
return new B.amD(A.b5(A.ae(w),A.a8(w),A.af(w),0,0,0,0))},
RD(d){return this.d.$1(d)}}
B.amD.prototype={
a_(){this.ab()
if(this.e==null)this.iz()},
iz(){var w=this.c
w.toString
this.j(new B.d67(this,B.kT(w)))},
gatk(){var w=new A.aC(Date.now(),0,!1),v=this.d,u=new A.aC(Date.now(),0,!1)
if(v.v(0,A.b5(A.ae(u),A.a8(u),A.af(u),0,0,0,0)))v=w
else{v=this.d
v=A.b5(A.ae(v),A.a8(v),A.af(v),12,0,0,0)}return v},
Ur(d){return this.b2_(d)},
b2_(d){var w=0,v=A.p(x.H),u,t=this,s,r,q
var $async$Ur=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:q=t.c
q.toString
w=3
return A.i(B.kT(q).aEQ(d),$async$Ur)
case 3:s=f
q=t.c
if(q==null){w=1
break}r=B.o8(s)
B.hU(q,r==null?""+d+" ml su eklendi.":r)
t.iz()
case 1:return A.n(u,v)}})
return A.o($async$Ur,v)},
zf(d){return this.b1J(d)},
b1I(){return this.zf(null)},
b1J(d){var w=0,v=A.p(x.H),u=this,t,s
var $async$zf=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:s=u.c
s.toString
t=B.kT(s)
s=u.c
s.toString
w=5
return A.i(A.b0(null,null,!0,null,new B.d60(u,d),s,null,!0,!0,x.y),$async$zf)
case 5:w=f===!0?2:4
break
case 2:if(u.c!=null)u.iz()
w=3
break
case 4:w=d!=null?6:7
break
case 6:w=8
return A.i(t.Qp(d.e),$async$zf)
case 8:case 7:case 3:return A.n(null,v)}})
return A.o($async$zf,v)},
oQ(){return this.bqE()},
bqE(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$oQ=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:i={}
h=t.a.c
w=!h.f?3:4
break
case 3:s=t.c
s.toString
w=5
return A.i(A.b0(null,null,!0,null,new B.d65(),s,null,!0,!0,x.y),$async$oQ)
case 5:if(e!==!0||t.c==null){w=1
break}h=h.aHK(!0)
w=6
return A.i(t.a.RD(h),$async$oQ)
case 6:if(!e||t.c==null){w=1
break}case 4:s=t.c
s.toString
w=7
return A.i(B.apc(s),$async$oQ)
case 7:r=e
if(r==null||t.c==null){w=1
break}i.a=i.b=null
q=r.a
i.b=q
p=r.b
o=r.c
i.a=o
s=t.c
s.toString
n=B.kT(s)
w=8
return A.i(n.IR("meal",q,p),$async$oQ)
case 8:m=e
s=t.c
if(s==null){w=1
break}if(!(m instanceof A.M)){i=B.o8(m)
B.hU(s,i==null?"Foto\u011fraf y\xfcklenemedi.":i)
w=1
break}s=m.a
w=9
return A.i(n.aON(s,o),$async$oQ)
case 9:l=e
k=!(l instanceof A.M)
w=k?10:11
break
case 10:w=12
return A.i(n.Qp(s),$async$oQ)
case 12:case 11:s=t.c
if(s==null){w=1
break}if(k){i=B.o8(l)
B.hU(s,i==null?"Foto\u011fraf kaydedilemedi.":i)
w=1
break}j=l.a
w=16
return A.i(A.b0(null,null,!0,null,new B.d66(i,j),s,null,!0,!0,x.y),$async$oQ)
case 16:w=e===!0&&t.c!=null?13:15
break
case 13:w=17
return A.i(t.zf(j),$async$oQ)
case 17:w=14
break
case 15:w=18
return A.i(n.Qp(j.e),$async$oQ)
case 18:i=t.c
if(i!=null){s=A.h(i).e
s===$&&A.b()
B.hU(i,A.f(s,"wellness.fotografKaydedilmediVeSilindi",null))}case 14:case 1:return A.n(u,v)}})
return A.o($async$oQ,v)},
Uo(){var w=0,v=A.p(x.H),u=this,t
var $async$Uo=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:t=u.c
t.toString
w=2
return A.i(A.b0(null,null,!0,null,new B.d6_(u),t,null,!0,!0,x.y),$async$Uo)
case 2:if(e===!0&&u.c!=null)u.iz()
return A.n(null,v)}})
return A.o($async$Uo,v)},
p(d){var w,v,u,t,s,r,q=this,p=null,o=A.t(d),n=A.h(d).e
n===$&&A.b()
n=A.b8(p,p,p,F.EY,p,p,D.c5w,new B.d6d(q),p,p,p,p,A.f(n,"wellness.oncekiGun",p),p)
w=q.d
v=new A.aC(Date.now(),0,!1)
v=w.v(0,A.b5(A.ae(v),A.a8(v),A.af(v),0,0,0,0))
w=q.d
w=v?"Bug\xfcn \xb7 "+B.dJZ(w):B.dJZ(w)
w=A.c(w,D.c98,p,p,p,p,o.ok.w,p,p,p)
v=A.h(d).e
v===$&&A.b()
v=A.f(v,"wellness.sonrakiGun",p)
u=q.d
t=new A.aC(Date.now(),0,!1)
s=x.p
v=A.ai(A.a([n,w,A.b8(p,p,p,C.d3,p,p,D.cuU,u.v(0,A.b5(A.ae(t),A.a8(t),A.af(t),0,0,0,0))?p:new B.d6e(q),p,p,p,p,v,p)],s),C.v,p,C.d,C.e,0,p)
w=A.h(d).e
w===$&&A.b()
w=A.cG(G.cb,D.cff,A.c(A.f(w,"wellness.ogunEkle",p),p,p,p,p,p,p,p,p,p),q.gb1H(),p)
n=A.h(d).e
n===$&&A.b()
n=A.cD(C.EX,D.cgv,A.c(A.f(n,"wellness.fotograflaOgun",p),p,p,p,p,p,p,p,p,p),q.gbqD(),p)
r=A.h(d).e
r===$&&A.b()
return A.y(A.a([v,C.t,A.ah(C.x,A.a([w,n,A.cD(D.aHw,D.c_q,A.c(A.f(r,"wellness.hareketEkle",p),p,p,p,p,p,p,p,p,p),q.gb1l(),p)],s),C.z,p,8,8),C.E,new A.eK(q.e,new B.d6f(q,o),"\xd6zet haz\u0131rlan\u0131yor\u2026",q.gB0(),p,x.m)],s),C.D,p,C.d,C.e,0,C.h)}}
B.aKA.prototype={
p(d){var w,v,u,t,s,r,q,p=null,o="Kay\u0131t yok",n=A.t(d),m=new B.c6c(A.b1(d,C.bG,x.l).w.a.a<600?1/0:260,n),l=this.c,k=l.b,j=k===0,i=j?o:B.dys(l.c,l.d)
k=m.$5("energy",D.aEb,"Enerji (yakla\u015f\u0131k)",i,j?"\xd6\u011f\xfcn ekleyince aral\u0131k burada g\xf6r\xfcn\xfcr.":""+k+" \xf6\u011f\xfcn \xb7 tarif ve porsiyona g\xf6re de\u011fi\u015fir")
i=C.i.ac(l.e)
w=C.i.ac(l.f)
v=C.i.ac(l.r)
u=C.i.ac(l.w)
j=l.x?" \xb7 elle girilen kalemlerde \xf6\u011fe bilgisi yok":""
j=m.$5("macros",D.aFY,"Besin \xf6\u011feleri","P "+i+" g \xb7 K "+w+" g \xb7 Y "+v+" g","Lif "+u+" g"+j)
u=B.iq(l.z)
i=this.d
i=i==null?"Genel olarak g\xfcn i\xe7ine yay\u0131lm\u0131\u015f d\xfczenli su \xf6nerilir; ihtiya\xe7 ki\u015fiye ve havaya g\xf6re de\u011fi\u015fir.":"Kendi belirledi\u011finiz: "+B.iq(i)+" ml"
w=x.p
v=A.a([],w)
for(t=x.O,s=0;s<2;++s){r=D.aNs[s]
q=""+r
v.push(A.nl(p,new A.d("water-"+q,t),A.c("+"+q+" ml",p,p,p,p,p,p,p,p,p),new B.c6d(this,r),p,p))}i=m.$6$action("water",D.aGH,"Su",u+" ml",i,new A.G(C.au,A.ah(C.x,v,C.z,p,0,6),p))
v=l.Q
u=v===0
v=u?o:""+v+" dk"
if(u)u="Y\xfcr\xfcy\xfc\u015f, ko\u015fu, bisiklet, y\xfczme veya g\xfcnl\xfck hareket."
else{u=B.dys(l.as,l.at)
t=l.ax
t=t>0?" \xb7 "+B.iq(t)+" ad\u0131m":""
t=u+" yakla\u015f\u0131k harcama (ya\u011f yak\u0131m\u0131 de\u011fildir)"+t
u=t}return A.ah(C.x,A.a([k,j,i,m.$5("activity",D.Et,"Hareket",v,u),m.$5("variety",C.PC,"\xc7e\u015fitlilik",""+l.y+" farkl\u0131 besin","Farkl\u0131 besin gruplar\u0131ndan se\xe7im yapmak dengeli beslenmeye yard\u0131mc\u0131 olur.")],w),C.z,p,12,12)}}
B.aXA.prototype={
p(d){var w,v,u,t,s,r,q,p,o,n=null,m=A.t(d),l=A.a([],x.p)
for(w=this.c,v=A.a1(w).i("cH<1>"),w=new A.cH(w,v),w=new A.aK(w,w.gG(0),v.i("aK<aj.E>")),u=x.s,t=m.ok.Q,v=v.i("aj.E");w.k();){s=w.d
if(s==null)s=v.a(s)
r=s.a
r=A.c(""+A.af(r)+" "+C.hY[A.a8(r)-1],n,n,n,n,n,n,n,n,n)
q=s.b
if(q===0)q="\xf6\u011f\xfcn yok"
else{p=s.c
o=s.d
p=C.i.ac(p)===C.i.ac(o)?B.iq(p)+" kcal":B.iq(p)+"\u2013"+B.iq(o)+" kcal"
p=""+q+" \xf6\u011f\xfcn \xb7 "+p
q=p}l.push(new A.bh(n,r,A.c(C.c.M(A.a([q,B.iq(s.z)+" ml su",""+s.Q+" dk hareket"],u)," \xb7 "),n,n,n,n,n,t,n,n,n),n,n,!0,n,n,n,n,n,n,!0,n,n,!1,n,n,n,!1,n,n,n,n,n,n,n,n,!0,n,n))}return A.bu(A.y(l,C.v,n,C.d,C.e,0,C.h),n,n,n,D.cdl,C.A,n)}}
B.Hw.prototype={
B(){var w=$.D()
return new B.aht(new A.L(C.y,w),new A.L(C.y,w),new A.L(C.y,w),new A.L(C.y,w),new A.L(C.y,w),new A.L(C.y,w),A.a([],x.n),D.b3V)}}
B.aht.prototype={
gafp(){var w,v,u=this.y
if(u===$){w=this.a
v=w.d
u=v==null?null:v.c
if(u==null){w=w.c
if(A.bP(w)<11)u="breakfast"
else{if(A.bP(w)<16)w="lunch"
else w=A.bP(w)<22?"dinner":"snack"
u=w}}u=this.y=u}return u},
ak(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null
m.aB()
w=m.a.d
if(w!=null){v=w.d
if(v==null)v=""
m.e.sc3(v)
for(v=w.f,u=v.length,t=m.z,s=0;s<v.length;v.length===u||(0,A.w)(v),++s){r=v[s]
q=r.a
p=q!=null&&r.z!=="manual"
o=r.b
n=r.c
if(p)q=new B.x0(l,q,n<=0?C.yy:new A.H(r.d/n,r.e/n),o,n,l,l)
else q=new B.x0(l,l,l,o,n,r.d,r.e)
t.push(q)}}$.aN.id$.push(new B.cs8(m))},
n(){var w,v,u,t,s=this
for(w=[s.d,s.e,s.f,s.r,s.w,s.x],v=w.length,u=0;u<v;++u){t=w[u]
t.I$=$.D()
t.H$=0}s.S()},
Pd(d){return this.bci(d)},
bci(d){var w=0,v=A.p(x.H),u,t=this,s,r
var $async$Pd=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:r=t.c
r.toString
w=3
return A.i(B.kT(r).aKg(d),$async$Pd)
case 3:s=f
if(t.c==null){w=1
break}t.j(new B.crW(t,s))
case 1:return A.n(u,v)}})
return A.o($async$Pd,v)},
b1G(){var w,v,u,t=this,s=t.r.a.a,r=A.c6(A.ay(s,",","."))
s=t.w.a.a
w=A.c6(A.ay(s,",","."))
s=t.x.a.a
v=A.c6(A.ay(s,",","."))
if(C.b.t(t.f.a.a).length===0||r==null||r<=0){s=t.c
s.toString
u=A.h(s).e
u===$&&A.b()
B.hU(s,A.f(u,"wellness.adVeGramGirin",null))
return}if(w==null||v==null||w<0||v<w){s=t.c
s.toString
u=A.h(s).e
u===$&&A.b()
B.hU(s,A.f(u,"wellness.enerjiAraliginiEnAz",null))
return}t.j(new B.crV(t,r,w,v))},
nc(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$nc=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:i=t.z
if(i.length===0){i=t.c
i.toString
s=A.h(i).e
s===$&&A.b()
B.hU(i,A.f(s,"wellness.oguneEnAzBir",null))
w=1
break}t.j(new B.crX(t))
s=t.c
s.toString
s=B.kT(s)
r=t.a
q=r.d
p=q==null
o=p?null:q.a
q=p?null:q.b
r=q==null?r.c:q
q=t.gafp()
p=C.b.t(t.e.a.a)
if(p.length===0)p=null
n=t.a.e
m=n==null
l=m?null:n.e
w=3
return A.i(s.amp(m?null:n.a,r,o,i,q,p,l),$async$nc)
case 3:k=e
if(t.c==null){w=1
break}t.j(new B.crY(t))
j=B.o8(k)
if(j!=null){i=t.c
i.toString
B.hU(i,j)
w=1
break}i=t.c
i.toString
s=A.h(i).e
s===$&&A.b()
B.hU(i,A.f(s,"wellness.ogunKaydedildi",null))
s=t.c
s.toString
A.Q(s,!1).V(!0)
case 1:return A.n(u,v)}})
return A.o($async$nc,v)},
p(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.t(a3),e=h.z,d=C.c.eq(e,C.yy,new B.cs2()),a0=h.a.d==null?"\xd6\u011f\xfcn ekle":"\xd6\u011f\xfcn\xfc d\xfczenle",a1=f.ok,a2=x.p
a0=A.a([A.c(a0,g,g,g,g,g,a1.r,g,g,g)],a2)
if(h.a.e!=null)a0.push(new A.G(C.bC,A.c("Foto\u011fraf bu \xf6\u011f\xfcne eklenecek. G\xf6rd\xfcklerinizi a\u015fa\u011f\u0131dan se\xe7in; porsiyonu gram olarak d\xfczeltin.",g,g,g,g,g,a1.Q,g,g,g),g))
a0.push(C.w)
w=h.gafp()
v=A.h(a3).e
v===$&&A.b()
v=A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(v,"wellness.ogun",g),g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g)
u=A.a([],x.I)
for(t=D.a32.gam(),t=t.gF(t),s=x.r;t.k();){r=t.gu()
u.push(new A.ax(r.a,!0,A.c(r.b,g,g,g,g,g,g,g,g,g),C.H,g,s))}w=A.bT(v,w,!1,u,D.c4j,new B.cs3(h),x.N)
v=A.h(a3).e
v===$&&A.b()
v=A.a([w,C.w,A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),h.d,g,g,g,g,g,2,A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(v,"wellness.besinAraOrMercimek",g),g,!0,!0,!1,g,A.aG(C.fn,g,g,g,g),g,g,g,g,g,g,g,g,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,D.cmN,g,g,g,g,g,1,g,g,!1,"\u2022",g,h.gbCX(),g,g,g,!1,g,g,!1,g,!0,g,C.r,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g)],a2)
w=h.as
if(w!=null)v.push(new A.G(C.au,new A.bJ(C.a1,w,g,g),g))
v.push(C.t)
w=A.a([],a2)
for(u=J.oh(h.Q,12),t=u.$ti,u=new A.aK(u,u.gG(0),t.i("aK<aj.E>")),s=x.O,t=t.i("aj.E");u.k();){r=u.d
if(r==null)r=t.a(r)
q=r.a
p=A.c(r.b,g,g,g,g,g,g,g,g,g)
o=r.d
if(o==null)o=""+C.i.ac(r.e)+" g"
n=r.e
m=C.i.ac(n)
l=r.aiY(n).a
n=r.aiY(n).b
n=C.i.ac(l)===C.i.ac(n)?B.iq(l)+" kcal":B.iq(l)+"\u2013"+B.iq(n)+" kcal"
l=r.z
l=l.length===0?"":" \xb7 "+C.c.M(l,", ")
w.push(new A.bh(g,p,A.c(o+" ("+m+" g) \xb7 "+n+l,g,g,g,g,g,g,g,g,g),N.QJ,g,!0,g,g,g,g,g,g,!0,new B.cs4(h,r),g,!1,g,g,g,!1,g,g,g,g,g,g,g,g,!0,g,new A.d("meal-food-"+q,s)))}v.push(new A.aB(g,180,A.bA(w,g,g,g,g,g,!1),g))
v.push(C.cB)
w=A.h(a3).e
w===$&&A.b()
v.push(A.c(A.f(w,"wellness.kalemler",g),g,g,g,g,g,a1.x,g,g,g))
if(e.length===0){w=A.h(a3).e
w===$&&A.b()
v.push(new A.G(new A.aq(0,8,0,8),A.c(A.f(w,"wellness.henuzKalemYok",g),g,g,g,g,g,g,g,g,g),g))}for(w=A.eO(e,0,x.G),u=J.O(w.a),w=w.b,t=new A.ez(u,w),r=x.f;t.k();){q={}
p=t.c
p=p>=0?new A.H(w+p,u.gu()):A.aD(A.cN())
q.a=q.b=null
k=p.a
q.b=k
j=q.a=p.b
p=""+k
o=j.ga4w().a
n=j.ga4w().b
o=C.i.ac(o)===C.i.ac(n)?B.iq(o)+" kcal":B.iq(o)+"\u2013"+B.iq(n)+" kcal"
o=A.c(j.d+"\n"+o,g,g,g,g,g,g,g,g,g)
n=A.ex(g,!1,g,D.aKi,g,!1,g,C.f.m(C.i.ac(j.e)),g,new A.d("meal-item-grams-"+p,s),C.a5,g,1,g,!1,new B.cs5(q,h),g,g,g,g,g,C.o,C.q,g,g)
m=q.b
l=a3.C(r)
l=l==null?g:l.f
l=(l==null?$.aO():l).e
l===$&&A.b()
v.push(new A.G(C.au,A.ai(A.a([new A.ec(1,C.aU,o,g),new A.aB(90,g,n,g),A.b8(g,g,g,C.dC,g,g,new A.d("meal-item-remove-"+m,s),new B.cs6(q,h),g,g,g,g,A.f(l,"wellness.kaldir",g),g)],a2),C.v,g,C.d,C.e,0,g),new A.d("meal-item-"+p,s)))}v.push(C.w)
w=A.h(a3).e
w===$&&A.b()
w=A.c(A.f(w,"wellness.listedeYokMuElle",g),g,g,g,g,g,g,g,g,g)
a1=a1.Q
u=A.c('Enerjiyi bir aral\u0131k olarak girin (\xf6r. paket etiketinden). Bu kalem "do\u011frulanmam\u0131\u015f" say\u0131l\u0131r.',g,g,g,g,g,a1,g,g,g)
t=A.h(a3).e
t===$&&A.b()
t=A.a([new A.aB(200,g,A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),h.f,g,g,g,g,g,2,A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(t,"wellness.ad",g),g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,D.cs7,g,g,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,C.r,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g),g)],a2)
for(r=[new A.bC("grams",h.r,"gram"),new A.bC("min",h.w,"en az kcal"),new A.bC("max",h.x,"en \xe7ok kcal")],q=r.length,i=0;i<q;++i){p=r[i]
t.push(new A.aB(110,g,A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),p.b,g,g,g,g,g,2,new A.c1(g,g,g,p.c,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,new A.d("meal-manual-"+p.a,s),g,C.a5,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,C.r,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g),g))}s=A.h(a3).e
s===$&&A.b()
t.push(A.ab(A.c(A.f(s,"wellness.ekle",g),g,g,g,g,g,g,g,g,g),D.c8c,g,g,h.gb1F(),g,g))
v.push(P.l9(A.a([u,A.ah(C.x,t,C.z,g,8,8)],a2),g,g,!1,D.c9q,g,g,g,C.A,w))
w=A.h(a3).e
w===$&&A.b()
v.push(A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),h.e,g,g,g,g,g,2,A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(w,"wellness.notIstegeBagli",g),g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,D.c7Z,g,g,g,500,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,C.r,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g))
a0.push(A.an(A.bA(v,g,g,g,g,g,!1),1))
a0.push(C.t)
a0.push(A.c(e.length===0?"":"\xd6nizleme (yakla\u015f\u0131k): "+B.dys(d.a,d.b)+". Kaydedince sunucu ayn\u0131 y\xf6ntemle hesaplar.",D.cnp,g,g,g,g,a1,g,g,g))
a0.push(C.t)
a1=A.h(a3).e
a1===$&&A.b()
a1=A.ab(A.c(A.f(a1,"wellness.vazgec",g),g,g,g,g,g,g,g,g,g),g,g,g,new B.cs7(a3),g,g)
e=h.at
w=e?g:h.gPe()
a0.push(A.ai(A.a([a1,C.ab,A.au(!1,A.c(e?"Kaydediliyor\u2026":"Kaydet",g,g,g,g,g,g,g,g,g),C.p,g,g,D.cjq,g,g,g,w,g,g)],a2),C.v,g,C.dY,C.e,0,g))
return A.uk(g,g,new A.bU(D.apV,new A.G(C.r,A.y(a0,C.D,g,C.d,C.e,0,C.h),g),g),g,g,g,C.K,D.cbr,C.f1,g,g,g)}}
B.ahu.prototype={
B(){return new B.ahv()}}
B.ahv.prototype={
a_(){this.ab()
if(this.d==null)this.iz()},
iz(){this.j(new B.csc(this,new A.aC(Date.now(),0,!1)))},
qe(d){return this.b9t(d)},
b9t(d){var w=0,v=A.p(x.H),u,t=this,s,r,q
var $async$qe=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:q=t.c
q.toString
w=3
return A.i(A.b0(null,null,!0,null,new B.csb(d),q,null,!0,!0,x.y),$async$qe)
case 3:if(f!==!0||t.c==null){w=1
break}q=t.c
q.toString
w=4
return A.i(B.kT(q).aIL(d),$async$qe)
case 4:s=f
q=t.c
if(q==null){w=1
break}r=B.o8(s)
B.hU(q,r==null?"\xd6\u011f\xfcn silindi.":r)
t.iz()
case 1:return A.n(u,v)}})
return A.o($async$qe,v)},
p(d){var w=A.t(d)
return new A.eK(this.d,new B.csg(this,w),"\xd6\u011f\xfcnler y\xfckleniyor\u2026",this.gB0(),null,x.X)}}
B.Pr.prototype={
B(){return new B.aQZ()}}
B.aQZ.prototype={
a_(){var w,v=this
v.ab()
if(v.d==null){w=v.c
w.toString
v.d=B.kT(w).aO_(v.a.c)}},
p(d){var w=A.t(d),v=A.b4(10),u=this.a.d
return A.uf(v,new A.aB(u,u*1.25,A.bY(new B.cHT(this,w.ax),this.d,x.v),null),C.aV)}}
B.ach.prototype={
B(){return new B.aci()}}
B.aci.prototype={
a_(){this.ab()
if(this.d==null)this.iz()},
iz(){this.j(new B.bL4(this,new A.aC(Date.now(),0,!1)))},
p(d){var w,v,u=this,t=null,s=A.t(d),r=A.h(d).e
r===$&&A.b()
r=A.cG(G.cb,D.c_h,A.c(A.f(r,"wellness.hareketEkle",t),t,t,t,t,t,t,t,t,t),new B.bL7(u,d),t)
w=A.h(d).e
w===$&&A.b()
v=x.p
return A.y(A.a([A.ah(C.x,A.a([r,A.jm(A.cF(!1,A.c(A.f(w,"wellness.cihazdanIceAktarBagli",t),t,t,t,t,t,t,t,t,t),t,t,t,new A.d("activity-device",x.O),t,t,t,t,t,t),t,t,"Sa\u011fl\u0131k uygulamas\u0131 veya ak\u0131ll\u0131 saat ba\u011flant\u0131s\u0131 bu s\xfcr\xfcmde ba\u011fl\u0131 de\u011fil.",t,t,t,t)],v),C.am,t,8,8),C.t,A.c("Enerji harcamas\u0131 ya\u015f, kilo, kondisyon ve tempoya g\xf6re de\u011fi\u015fir; aral\u0131k olarak g\xf6sterilir. Ya\u011f yak\u0131m\u0131 \xf6l\xe7\xfcm\xfc de\u011fildir.",t,t,t,t,t,s.ok.Q,t,t,t),C.w,new A.eK(u.d,new B.bL8(u),t,u.gB0(),t,x.k)],v),C.D,t,C.d,C.e,0,C.h)}}
B.Hh.prototype={
B(){var w=$.D()
return new B.acg(new A.L(new A.as("30",C.C,C.B),w),new A.L(C.y,w),new A.L(C.y,w))}}
B.acg.prototype={
n(){var w=this,v=w.f,u=v.I$=$.D()
v.H$=0
v=w.r
v.I$=u
v.H$=0
v=w.w
v.I$=u
v.H$=0
w.S()},
nc(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o,n,m,l,k
var $async$nc=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:l=A.aV(t.f.a.a,null)
k=A.aV(t.w.a.a,null)
if(l==null||l<1||l>600){if(t.d==="daily")s=(k==null?0:k)>0
else s=!1
s=!s}else s=!1
if(s){s=t.c
s.toString
r=A.h(s).e
r===$&&A.b()
B.hU(s,A.f(r,"wellness.sureyi1600DakikaArasinda",null))
w=1
break}t.j(new B.bKX(t))
s=t.c
s.toString
s=B.kT(s)
r=t.a.c
q=t.d
p=t.e
o=t.r.a.a
w=3
return A.i(s.amg(A.c6(A.ay(o,",",".")),l,p,q,r,k),$async$nc)
case 3:n=e
if(t.c==null){w=1
break}t.j(new B.bKY(t))
m=B.o8(n)
if(m!=null){s=t.c
s.toString
B.hU(s,m)
w=1
break}s=t.c
s.toString
r=A.h(s).e
r===$&&A.b()
B.hU(s,A.f(r,"wellness.hareketKaydedildi",null))
r=t.c
r.toString
A.Q(r,!1).V(!0)
case 1:return A.n(u,v)}})
return A.o($async$nc,v)},
p(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.h(d).e
m===$&&A.b()
m=A.c(A.f(m,"wellness.hareketEkle",n),n,n,n,n,n,n,n,n,n)
w=o.d
v=A.h(d).e
v===$&&A.b()
v=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.f(v,"wellness.tur",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=x.I
t=A.a([],u)
for(s=D.a3N.gam(),s=s.gF(s),r=x.r;s.k();){q=s.gu()
t.push(new A.ax(q.a,!0,A.c(q.b,n,n,n,n,n,n,n,n,n),C.H,n,r))}s=x.N
t=A.bT(v,w,!1,t,D.cmi,new B.bL0(o),s)
w=o.e
v=A.h(d).e
v===$&&A.b()
v=A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.f(v,"wellness.tempo",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([],u)
for(q=D.a39.gam(),q=q.gF(q);q.k();){p=q.gu()
u.push(new A.ax(p.a,!0,A.c(p.b,n,n,n,n,n,n,n,n,n),C.H,n,r))}w=A.bT(v,w,!1,u,D.bYR,new B.bL1(o),s)
v=A.h(d).e
v===$&&A.b()
v=A.Y(n,C.l,!1,n,!0,C.k,n,A.Z(),o.f,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.f(v,"wellness.sureDakika",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,D.c80,n,C.a5,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.r,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.q,n,n,n,n)
u=A.h(d).e
u===$&&A.b()
u=A.Y(n,C.l,!1,n,!0,C.k,n,A.Z(),o.r,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.f(u,"wellness.mesafeKmIstegeBagli",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,D.cqm,n,C.a5,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.r,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.q,n,n,n,n)
s=A.h(d).e
s===$&&A.b()
r=x.p
s=A.y(A.a([t,w,v,u,A.Y(n,C.l,!1,n,!0,C.k,n,A.Z(),o.w,n,n,n,n,n,2,A.X(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.f(s,"wellness.adimIstegeBagli",n),n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),C.m,!0,n,n,!0,n,!1,n,C.u,n,n,n,D.c9S,n,C.a5,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.r,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.o,n,C.q,n,n,n,n)],r),C.v,n,C.d,C.G,0,C.h)
u=A.h(d).e
u===$&&A.b()
u=A.ab(A.c(A.f(u,"wellness.vazgec",n),n,n,n,n,n,n,n,n,n),n,n,n,new B.bL2(d),n,n)
w=o.x?n:o.gPe()
v=A.h(d).e
v===$&&A.b()
return A.bc(A.a([u,A.au(!1,A.c(A.f(v,"wellness.kaydet",n),n,n,n,n,n,n,n,n,n),C.p,n,n,D.cek,n,n,n,w,n,n)],r),new A.aB(420,n,s,n),n,D.bYh,m)}}
B.ad1.prototype={
B(){return new B.ad2(A.aM(x.N),D.b3U)},
RD(d){return this.d.$1(d)}}
B.ad2.prototype={
gaz6(){var w=this.a.c
return w.e&&w.r},
a_(){var w=this
w.ab()
if(w.d==null&&w.gaz6())w.iz()},
iz(){return this.j(new B.bUg(this))},
AV(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$AV=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:i=t.c
i.toString
w=3
return A.i(B.apc(i),$async$AV)
case 3:s=e
if(s==null||t.c==null){w=1
break}r=s.a
q=s.b
p=s.c
t.j(new B.bUh(t))
i=t.c
i.toString
o=B.kT(i)
w=4
return A.i(o.IR("body",r,q),$async$AV)
case 4:n=e
if(t.c==null){w=1
break}if(!(n instanceof A.M)){t.j(new B.bUi(t))
i=t.c
i.toString
m=B.o8(n)
B.hU(i,m==null?"Foto\u011fraf y\xfcklenemedi.":m)
w=1
break}i=n.a
m=Date.now()
l=t.w
w=5
return A.i(o.aED(t.x,t.y,t.z,i,l,p,new A.aC(m,0,!1)),$async$AV)
case 5:k=e
m=k instanceof A.M
w=!m?6:7
break
case 6:w=8
return A.i(o.Qp(i),$async$AV)
case 8:case 7:if(t.c==null){w=1
break}t.j(new B.bUj(t))
i=t.c
if(m){j=k.a
i.toString
m=J.aH(j)
B.hU(i,m.ga5(j)?"Foto\u011fraf kaydedildi.":"Foto\u011fraf kaydedildi; kalite notu: "+m.M(j," "))}else{i.toString
m=B.o8(k)
B.hU(i,m==null?"Foto\u011fraf kaydedilemedi.":m)}t.iz()
case 1:return A.n(u,v)}})
return A.o($async$AV,v)},
a0j(d){return this.b7e(d)},
b7e(d){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o
var $async$a0j=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:o=A.a([],x.W)
for(s=J.O(d),r=t.e;s.k();){q=s.gu()
if(r.l(0,q.a))o.push(q)}if(o.length!==2){w=1
break}s=t.c
s.toString
w=3
return A.i(B.kT(s).aHh(o[1].a,o[0].a),$async$a0j)
case 3:p=f
s=t.c
if(s==null){w=1
break}r={}
r.a=null
if(p instanceof A.M){r.a=p.a
t.j(new B.bUa(r,t,o))}else{o=B.o8(p)
B.hU(s,o==null?"Kar\u015f\u0131la\u015ft\u0131rma yap\u0131lamad\u0131.":o)}case 1:return A.n(u,v)}})
return A.o($async$a0j,v)},
qe(d){return this.b9r(d)},
b9r(d){var w=0,v=A.p(x.H),u,t=this,s,r,q
var $async$qe=A.l(function(e,f){if(e===1)return A.m(f,v)
for(;;)switch(w){case 0:q=t.c
q.toString
w=3
return A.i(A.b0(null,null,!0,null,new B.bUd(),q,null,!0,!0,x.y),$async$qe)
case 3:if(f!==!0||t.c==null){w=1
break}q=t.c
q.toString
w=4
return A.i(B.kT(q).aIJ(d),$async$qe)
case 4:s=f
q=t.c
if(q==null){w=1
break}r=B.o8(s)
B.hU(q,r==null?"Foto\u011fraf silindi.":r)
t.j(new B.bUe(t,d))
t.iz()
case 1:return A.n(u,v)}})
return A.o($async$qe,v)},
Wh(d,e,f,g,h){var w,v,u,t=null,s=A.X(t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,e,t,!0,!0,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),r=A.a([],x.I)
for(w=f.gam(),w=w.gF(w),v=x.r;w.k();){u=w.gu()
r.push(new A.ax(u.a,!0,A.c(u.b,t,t,t,t,t,t,t,t,t),C.H,t,v))}return new A.aB(190,t,A.bT(s,g,!1,r,new A.d(d,x.O),new B.bUf(h,g),x.N),t)},
p(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.t(d)
if(!n.gaz6()){w=n.Q
v=A.h(d).e
v===$&&A.b()
w=A.hg(C.A,m,m,D.cpu,new B.bUu(n),D.bS2,A.c(A.f(v,"wellness.18YasindanBuyugum",m),m,m,m,m,m,m,m,m,m),w)
v=n.as
u=n.Q
t=u?new B.bUv(n):m
t=A.hg(C.A,m,m,D.c84,t,A.c("Saklama s\xfcresi: "+n.a.c.w+" g\xfcn (Ayarlar). \u0130zni istedi\u011finiz an geri alabilirsiniz.",m,m,m,m,m,m,m,m,m),D.bQj,v)
v=u&&v?new B.bUw(n):m
u=A.h(d).e
u===$&&A.b()
return A.y(A.a([D.bkC,C.w,w,t,A.au(!1,A.c(A.f(u,"wellness.onaylaVeDevamEt",m),m,m,m,m,m,m,m,m,m),C.p,m,m,D.c2O,m,m,m,v,m,m)],x.p),C.n,D.cnV,C.d,C.e,0,C.h)}w=A.h(d).e
w===$&&A.b()
v=l.ok
w=A.c(A.f(w,"wellness.yeniFotograf",m),m,m,m,m,m,v.w,m,m,m)
v=A.c("Kar\u015f\u0131la\u015ft\u0131rman\u0131n anlaml\u0131 olmas\u0131 i\xe7in her seferinde ayn\u0131 poz, mesafe, kamera y\xfcksekli\u011fi ve \u0131\u015f\u0131\u011f\u0131 se\xe7in. Bunlar sizin beyan\u0131n\u0131zd\u0131r; parlakl\u0131k, netlik ve \xe7\xf6z\xfcn\xfcrl\xfck g\xf6r\xfcnt\xfcden \xf6l\xe7\xfcl\xfcr.",m,m,m,m,m,v.Q,m,m,m)
u=n.Wh("body-pose","Poz",D.a3b,n.w,new B.bUx(n))
t=n.Wh("body-distance","Kamera mesafesi",D.a4p,n.x,new B.bUy(n))
s=n.Wh("body-height","Kamera y\xfcksekli\u011fi",D.a3B,n.y,new B.bUz(n))
r=n.Wh("body-lighting","I\u015f\u0131k",D.a3m,n.z,new B.bUA(n))
q=n.at
p=q?m:n.gbC7()
o=x.p
return A.y(A.a([D.bkr,C.w,w,C.J,v,C.t,A.ah(C.x,A.a([u,t,s,r,A.cG(D.aIf,D.c4Z,A.c(q?"Y\xfckleniyor\u2026":"Foto\u011fraf y\xfckle",m,m,m,m,m,m,m,m,m),p,m)],o),C.adV,m,8,12),C.E,new A.eK(n.d,new B.bUB(n,l),m,n.gB0(),m,x.V)],o),C.D,m,C.d,C.e,0,C.h)}}
B.alb.prototype={
B(){return new B.alc()},
RD(d){return this.d.$1(d)},
bOh(){return this.e.$0()}}
B.alc.prototype={
gke(){var w=this.d
return w===$?this.d=this.a.c:w},
gafm(){var w,v=this.e
if(v===$){w=this.a.c.c
w=w==null?null:C.f.m(w)
if(w==null)w=""
v=this.e=new A.L(new A.as(w,C.C,C.B),$.D())}return v},
gafo(){var w,v,u=this,t=u.f
if(t===$){w=u.a.c.d
w=w==null?null:C.i.ag(w,1)
if(w==null)w=""
v=$.D()
u.f!==$&&A.aA()
t=u.f=new A.L(new A.as(w,C.C,C.B),v)}return t},
n(){var w=this.gafm(),v=$.D()
w.I$=v
w.H$=0
w=this.gafo()
w.I$=v
w.H$=0
this.S()},
nc(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p,o
var $async$nc=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:r=t.gafm()
q=A.aV(C.b.t(r.a.a),null)
p=C.b.t(t.gafo().a.a)
o=A.c6(A.ay(p,",","."))
if(C.b.t(r.a.a).length!==0)r=q==null||q<500||q>5000
else r=!1
if(r){r=t.c
r.toString
B.hU(r,"Su hedefi 500\u20135000 ml aras\u0131nda olmal\u0131 ya da bo\u015f kalmal\u0131.")
w=1
break}s=t.gke().bHG(new B.cVN(q),new B.cVO(t,o))
w=3
return A.i(t.a.RD(s),$async$nc)
case 3:if(e&&t.c!=null){r=t.c
r.toString
p=A.h(r).e
p===$&&A.b()
B.hU(r,A.f(p,"wellness.ayarlarKaydedildi",null))}case 1:return A.n(u,v)}})
return A.o($async$nc,v)},
Lm(){var w=0,v=A.p(x.H),u,t=this,s,r,q,p
var $async$Lm=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:p=t.c
p.toString
w=3
return A.i(A.b0(null,null,!0,null,new B.cVM(),p,null,!0,!0,x.y),$async$Lm)
case 3:if(e!==!0||t.c==null){w=1
break}p=t.c
p.toString
w=4
return A.i(B.kT(p).aIH(),$async$Lm)
case 4:s=e
p=t.c
if(p==null){w=1
break}r=B.o8(s)
q=r==null
B.hU(p,q?"B\xfct\xfcn beslenme verileriniz silindi.":r)
if(q)t.a.bOh()
case 1:return A.n(u,v)}})
return A.o($async$Lm,v)},
p(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=A.t(d),e=A.h(d).e
e===$&&A.b()
w=f.ok
v=w.w
e=A.c(A.f(e,"wellness.alerjenler",g),g,g,g,g,g,v,g,g,g)
w=w.Q
u=A.c("Se\xe7tikleriniz \xf6\u011f\xfcnlerde uyar\u0131 olarak g\xf6sterilir. Besin i\xe7eri\u011fi tarife g\xf6re de\u011fi\u015febilir; t\u0131bbi alerji y\xf6netiminin yerini tutmaz.",g,g,g,g,g,w,g,g,g)
t=x.p
s=A.a([],t)
for(r=x.O,q=0;q<11;++q){p=D.b59[q]
o=A.c(p,g,g,g,g,g,g,g,g,g)
n=h.d
s.push(A.fe(g,new A.d("pref-allergen-"+p,r),o,new B.cVV(h,p),C.c.l((n===$?h.d=h.a.c:n).a,p),g))}s=A.ah(C.x,s,C.z,g,6,6)
o=A.h(d).e
o===$&&A.b()
o=A.c(A.f(o,"wellness.beslenmeTercihleri",g),g,g,g,g,g,v,g,g,g)
m=A.a([],t)
for(q=0;q<5;++q){l=D.b95[q]
k=A.c(l,g,g,g,g,g,g,g,g,g)
n=h.d
m.push(A.fe(g,new A.d("pref-diet-"+l,r),k,new B.cVW(h,l),C.c.l((n===$?h.d=h.a.c:n).b,l),g))}r=A.ah(C.x,m,C.z,g,6,6)
m=h.gafm()
k=A.h(d).e
k===$&&A.b()
k=A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),m,g,g,g,g,g,2,A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(k,"wellness.gunlukSuHatirlatmaMiktari",g),g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,D.cqU,g,C.a5,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,C.r,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g)
m=h.gke()
j=A.h(d).e
j===$&&A.b()
m=A.a([e,u,C.t,s,C.E,o,C.t,r,C.E,new A.aB(320,g,k,g),C.E,A.hg(C.A,g,g,D.ct6,new B.cVX(h),g,A.c(A.f(j,"wellness.18YasindanBuyugum",g),g,g,g,g,g,g,g,g,g),m.e)],t)
if(h.gke().e){e=h.gafo()
u=A.h(d).e
u===$&&A.b()
m.push(new A.G(C.aI,new A.aB(320,g,A.Y(g,C.l,!1,g,!0,C.k,g,A.Z(),e,g,g,g,g,g,2,A.X(g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,3,g,"Yaln\u0131zca hareket enerjisi aral\u0131\u011f\u0131n\u0131 daralt\u0131r. Ge\xe7mi\u015fi tutulmaz, grafik \xe7izilmez, hedef konmaz.",g,g,g,g,g,g,g,g,g,g,g,g,g,A.f(u,"wellness.kiloKgIstegeBagli",g),g,!0,!0,!1,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),C.m,!0,g,g,!0,g,!1,g,C.u,g,g,g,D.c6G,g,C.a5,g,g,g,1,g,g,!1,"\u2022",g,g,g,g,g,!1,g,g,!1,g,!0,g,C.r,g,g,g,g,g,g,g,g,g,g,g,g,!0,C.o,g,C.q,g,g,g,g),g),g))}e=h.gke()
u=A.h(d).e
u===$&&A.b()
u=A.c(A.f(u,"wellness.ogunFotograflarimiSaklamaIzni",g),g,g,g,g,g,g,g,g,g)
s=A.h(d).e
s===$&&A.b()
m.push(A.dk(C.A,g,D.coO,new B.cVY(h),A.c(A.f(s,"wellness.yalnizcaSizinErisebildiginizOzel",g),g,g,g,g,g,g,g,g,g),u,e.f))
e=h.gke()
u=h.gke().e?new B.cVZ(h):g
s=A.h(d).e
s===$&&A.b()
m.push(A.dk(C.A,g,D.cie,u,D.bUE,A.c(A.f(s,"wellness.vucutFotograflarimiSaklamaIzni",g),g,g,g,g,g,g,g,g,g),e.r))
m.push(C.t)
e=A.h(d).e
e===$&&A.b()
e=A.c(A.f(e,"wellness.fotografSaklamaSuresi",g),g,g,g,g,g,g,g,g,g)
s=h.gke()
u=A.a([],x.t)
for(r=x.S,o=A.bM([30,90,180,365,h.gke().w],r),o=A.e5(o,o.r,o.$ti.c),k=x.c,j=o.$ti.c;o.k();){i=o.d
if(i==null)i=j.a(i)
u.push(new A.ax(i,!0,A.c(A.e(i)+" g\xfcn",g,g,g,g,g,g,g,g,g),C.H,g,k))}m.push(A.ai(A.a([e,I.f6(g,!1,!1,u,D.c91,new B.cW_(h),s.w,r)],t),C.v,g,C.d,C.e,0,g))
m.push(C.E)
e=A.h(d).e
e===$&&A.b()
m.push(A.au(!1,A.c(A.f(e,"wellness.kaydet",g),g,g,g,g,g,g,g,g,g),C.p,g,g,D.crD,g,g,g,h.gPe(),g,g))
m.push(C.bE)
m.push(C.cB)
e=A.h(d).e
e===$&&A.b()
m.push(A.c(A.f(e,"wellness.verilerim",g),g,g,g,g,g,v,g,g,g))
m.push(C.J)
m.push(A.c("Kay\u0131tlar\u0131n\u0131z yaln\u0131zca size a\xe7\u0131kt\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez.",g,g,g,g,g,w,g,g,g))
m.push(C.t)
w=A.xc(g,g,g,g,g,g,g,g,g,f.ax.fy,g,g,g,g,g,g,g,g,g,g)
v=A.h(d).e
v===$&&A.b()
m.push(A.cD(D.aHq,D.c8l,A.c(A.f(v,"wellness.tumBeslenmeVerilerimiSil",g),g,g,g,g,g,g,g,g,g),h.gb9w(),w))
return A.y(m,C.n,g,C.d,C.e,0,C.h)}}
var z=a.updateTypes(["z<~>()","~()","Hw(u)","Hh(u)","z<B>(yc)","z<~>(A)","z<~>({photo:EV?})","z<~>(j)"])
B.da_.prototype={
$0(){var w=this.b,v=this.a
if(w instanceof A.M){v.e=w.a
v.f=null}else v.f=B.o8(w)},
$S:0}
B.da3.prototype={
$1(d){var w=this.a
return w.j(new B.da2(w,this.b))},
$S:2}
B.da2.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.da4.prototype={
$0(){var w=this.a
w.j(new B.da1(w))},
$S:0}
B.da1.prototype={
$0(){var w=this.a
w.e=C.adR
w.d=D.K_;++w.w},
$S:0}
B.da0.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.d67.prototype={
$0(){var w,v=this.a,u=this.b
v.e=u.aof(v.d.aL(-5184e8),v.d)
w=v.d
v.f=u.aRd(w,w.aL(864e8))},
$S:0}
B.d60.prototype={
$1(d){return new B.Hw(this.a.gatk(),null,this.b,null)},
$S:z+2}
B.d65.prototype={
$1(d){var w,v,u=null,t=A.h(d).e
t===$&&A.b()
t=A.c(A.f(t,"wellness.ogunFotografiIzni",u),u,u,u,u,u,u,u,u,u)
w=A.h(d).e
w===$&&A.b()
w=A.ab(A.c(A.f(w,"wellness.vazgec",u),u,u,u,u,u,u,u,u,u),u,u,u,new B.d63(d),u,u)
v=A.h(d).e
v===$&&A.b()
return A.bc(A.a([w,A.au(!1,A.c(A.f(v,"wellness.izinVeriyorum",u),u,u,u,u,u,u,u,u,u),C.p,u,u,D.cqs,u,u,u,new B.d64(d),u,u)],x.p),D.bJd,u,u,t)},
$S:12}
B.d63.prototype={
$0(){return A.Q(this.a,!1).V(!1)},
$S:0}
B.d64.prototype={
$0(){return A.Q(this.a,!1).V(!0)},
$S:0}
B.d66.prototype={
$1(d){var w,v,u,t,s,r,q=null,p=A.h(d).e
p===$&&A.b()
p=A.c(A.f(p,"wellness.ogunFotografi",q),q,q,q,q,q,q,q,q,q)
w=this.a
v=this.b
u=x.p
t=A.a([A.uf(A.b4(12),A.dtW(w.b,q,C.el,!1,180,q,q),C.aV),C.w,A.c(v.c,q,q,q,q,q,q,q,q,q)],u)
for(v=v.d,s=v.length,r=0;r<v.length;v.length===s||(0,A.w)(v),++r)t.push(new A.G(C.c6,A.c("\u2022 "+v[r],q,q,q,q,q,q,q,q,q),q))
t.push(C.t)
v=w.a
s=C.i.ac(v.c)
v=C.i.ag(v.e,1)
w=w.a
t.push(A.c("\xd6l\xe7\xfcm: parlakl\u0131k "+s+"/255, netlik "+v+", "+w.a+"\xd7"+w.b+" piksel.",q,q,q,q,q,A.t(d).ok.Q,q,q,q))
t=A.cs(A.y(t,C.n,q,C.d,C.G,0,C.h),q,C.m,q,q,q,q,q,C.a2)
w=A.h(d).e
w===$&&A.b()
w=A.ab(A.c(A.f(w,"wellness.kapat",q),q,q,q,q,q,q,q,q,q),q,q,q,new B.d61(d),q,q)
v=A.h(d).e
v===$&&A.b()
return A.bc(A.a([w,A.au(!1,A.c(A.f(v,"wellness.kalemleriSec",q),q,q,q,q,q,q,q,q,q),C.p,q,q,D.c1j,q,q,q,new B.d62(d),q,q)],u),t,q,D.cox,p)},
$S:12}
B.d61.prototype={
$0(){return A.Q(this.a,!1).V(!1)},
$S:0}
B.d62.prototype={
$0(){return A.Q(this.a,!1).V(!0)},
$S:0}
B.d6_.prototype={
$1(d){return new B.Hh(this.a.gatk(),null)},
$S:z+3}
B.d6d.prototype={
$0(){var w=this.a
w.d=w.d.aL(-864e8)
w.iz()},
$S:0}
B.d6e.prototype={
$0(){var w=this.a
w.d=w.d.aL(864e8)
w.iz()},
$S:0}
B.d6f.prototype={
$2(d,e){var w,v,u=null,t=e.a,s=t.length===0?new A.a2K(this.a.d,0,0,0,0,0,0,0,!1,0,0,0,0,0,0):C.c.gaV(t),r=this.a,q=x.p,p=A.a([new B.aKA(s,r.a.c.c,r.gb1Z(),u)],q),o=e.b
if(C.c.ae(o,new B.d69(r))){w=A.a1(o)
v=w.i("ev<1,j>")
C.c.A(p,A.a([C.w,new A.bJ(M.nB,"Alerjen uyar\u0131s\u0131 (Ayarlar'da se\xe7tikleriniz): "+A.e2(new A.ev(new A.a9(o,new B.d6a(r),w.i("a9<1>")),new B.d6b(),v),v.i("ac.E")).M(0,", ")+". Besin i\xe7erikleri tarife g\xf6re de\u011fi\u015febilir; paket etiketini kontrol edin.",u,D.ccp)],q))}p.push(C.w)
p.push(new A.eK(r.f,new B.d6c(r),u,u,u,x.j))
p.push(C.E)
r=A.h(d).e
r===$&&A.b()
q=this.b.ok
p.push(A.c(A.f(r,"wellness.son7Gun",u),u,u,u,u,u,q.w,u,u,u))
p.push(C.J)
q=q.Q
p.push(A.c("Hedef veya kar\u015f\u0131la\u015ft\u0131rma yoktur; yaln\u0131zca kay\u0131tlar\u0131n\u0131z\u0131n \xf6zeti. Bu d\xf6nemde "+e.c+" farkl\u0131 besin.",u,u,u,u,u,q,u,u,u))
p.push(C.t)
p.push(new B.aXA(t,u))
p.push(C.t)
p.push(A.c(e.d,u,u,u,u,u,q,u,u,u))
return A.y(p,C.D,u,C.d,C.e,0,C.h)},
$S:1710}
B.d69.prototype={
$1(d){return d.c.v(0,this.a.d)},
$S:550}
B.d6a.prototype={
$1(d){return d.c.v(0,this.a.d)},
$S:550}
B.d6b.prototype={
$1(d){return d.a+" \u2192 "+d.b},
$S:1712}
B.d6c.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=J.aH(e)
if(p.ga5(e))p=C.ac
else{w=A.a([],x.p)
for(p=p.gF(e),v=x.O,u=this.a;p.k();){t=p.gu()
s=t.a
r=t.b
w.push(L.du_(new A.d("water-"+s,v),A.c(C.b.O(C.f.m(A.bP(r)),2,"0")+":"+C.b.O(C.f.m(A.cj(r)),2,"0")+" \xb7 "+t.c+" ml",q,q,q,q,q,q,q,q,q),new B.d68(u,d,t)))}p=A.ah(C.x,w,C.z,q,6,6)}return p},
$S:1713}
B.d68.prototype={
$0(){var w=0,v=A.p(x.H),u,t=this,s,r,q
var $async$$0=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:r=t.b
w=3
return A.i(B.kT(r).aIR(t.c.a),$async$$0)
case 3:q=e
if(r.e==null){w=1
break}s=B.o8(q)
B.hU(r,s==null?"Su kayd\u0131 silindi.":s)
t.a.iz()
case 1:return A.n(u,v)}})
return A.o($async$$0,v)},
$S:1}
B.c6c.prototype={
$6$action(d,e,f,g,h,i){var w=null,v=this.b,u=v.ok,t=x.p
t=A.a([A.ai(A.a([A.aG(e,v.ax.b,w,w,18),C.ab,A.c(f,w,w,w,w,w,u.as,w,w,w)],t),C.v,w,C.d,C.e,0,w),C.t,A.c(g,w,w,w,w,w,u.r,w,w,w),C.J,A.c(h,w,w,w,w,w,u.Q,w,w,w)],t)
if(i!=null)t.push(i)
return new A.aB(this.a,w,A.bu(new A.G(C.K,A.y(t,C.n,w,C.d,C.e,0,C.h),w),w,w,w,new A.d("wellness-card-"+d,x.O),C.A,w),w)},
$5(d,e,f,g,h){return this.$6$action(d,e,f,g,h,null)},
$S:1714}
B.c6d.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cs8.prototype={
$1(d){return this.a.Pd("")},
$S:7}
B.crW.prototype={
$0(){var w=this.b,v=this.a
if(w instanceof A.M){v.Q=w.a
v.as=null}else v.as=B.o8(w)},
$S:0}
B.crV.prototype={
$0(){var w,v=this,u=v.a,t=u.f
u.z.push(B.dZI(v.b,v.d,v.c,C.b.t(t.a.a)))
for(u=[t,u.r,u.w,u.x],t=u.length,w=0;w<t;++w)u[w].d5(C.aP)},
$S:0}
B.crX.prototype={
$0(){return this.a.at=!0},
$S:0}
B.crY.prototype={
$0(){return this.a.at=!1},
$S:0}
B.cs2.prototype={
$2(d,e){return new A.H(d.a+e.ga4w().a,d.b+e.ga4w().b)},
$S:1715}
B.cs3.prototype={
$1(d){var w=this.a
return w.j(new B.cs1(w,d))},
$S:4}
B.cs1.prototype={
$0(){var w=this.a,v=this.b
return w.y=v==null?w.gafp():v},
$S:0}
B.cs4.prototype={
$0(){var w=this.a
return w.j(new B.cs0(w,this.b))},
$S:0}
B.cs0.prototype={
$0(){var w=this.b
return this.a.z.push(new B.x0(w,w.a,null,w.b,w.e,null,null))},
$S:0}
B.cs5.prototype={
$1(d){var w=A.c6(d)
if(w==null||w<=0)return
this.b.j(new B.cs_(this.a,w))},
$S:3}
B.cs_.prototype={
$0(){var w,v,u=this.a.a
if(u.b==null&&u.f!=null){w=this.b/u.e
v=u.f
v.toString
u.f=v*w
v=u.r
v.toString
u.r=v*w}u.e=this.b},
$S:0}
B.cs6.prototype={
$0(){var w=this.b
return w.j(new B.crZ(this.a,w))},
$S:0}
B.crZ.prototype={
$0(){return C.c.iN(this.b.z,this.a.b)},
$S:0}
B.cs7.prototype={
$0(){return A.Q(this.a,!1).V(!1)},
$S:0}
B.csc.prototype={
$0(){var w,v=this.a,u=v.c
u.toString
w=this.b
v.d=B.kT(u).aMO(A.b5(A.ae(w),A.a8(w),A.af(w),0,0,0,0).aL(-5184e8),A.b5(A.ae(w),A.a8(w),A.af(w),0,0,0,0).aL(864e8))},
$S:0}
B.csb.prototype={
$1(d){var w,v,u,t=null,s=A.h(d).e
s===$&&A.b()
s=A.c(A.f(s,"wellness.ogunuSil",t),t,t,t,t,t,t,t,t,t)
w=A.c(this.a.e==null?"\xd6\u011f\xfcn ve kalemleri silinir.":"\xd6\u011f\xfcn, kalemleri ve foto\u011fraf\u0131 kal\u0131c\u0131 olarak silinir.",t,t,t,t,t,t,t,t,t)
v=A.h(d).e
v===$&&A.b()
v=A.ab(A.c(A.f(v,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.cs9(d),t,t)
u=A.h(d).e
u===$&&A.b()
return A.bc(A.a([v,A.au(!1,A.c(A.f(u,"wellness.sil",t),t,t,t,t,t,t,t,t,t),C.p,t,t,D.bZu,t,t,t,new B.csa(d),t,t)],x.p),w,t,t,s)},
$S:12}
B.cs9.prototype={
$0(){return A.Q(this.a,!1).V(!1)},
$S:0}
B.csa.prototype={
$0(){return A.Q(this.a,!1).V(!0)},
$S:0}
B.csg.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=J.aH(a2)
if(a0.ga5(a2)){a0=A.h(a1).e
a0===$&&A.b()
a0=new A.bJ(C.a1,A.f(a0,"wellness.son7GundeOgun",d),d,new A.d("meals-empty",x.O))}else{w=x.p
v=A.a([],w)
for(a0=a0.gF(a2),u=this.a,t=x.O,s=x.f,r=this.b.ok,q=r.Q,r=r.x;a0.k();){p=a0.gu()
o=p.a
n=A.a([],w)
m=p.e
if(m!=null)n.push(new A.G(F.O1,new B.Pr(m,72,d),d))
m=p.c
l=D.a32.h(0,m)
m=l==null?m:l
l=p.b
k=C.hY[A.a8(l)-1]
j=C.b.O(C.f.m(A.bP(l)),2,"0")
i=C.b.O(C.f.m(A.cj(l)),2,"0")
h=p.gbMM()
g=p.gbML()
h=C.i.ac(h)===C.i.ac(g)?B.iq(h)+" kcal":B.iq(h)+"\u2013"+B.iq(g)+" kcal"
h=A.a([A.c(m+" \xb7 "+(""+A.af(l)+" "+k)+" "+(j+":"+i)+" \xb7 "+h,d,d,d,d,d,r,d,d,d),C.J],w)
for(m=p.f,l=m.length,f=0;f<m.length;m.length===l||(0,A.w)(m),++f){e=m[f]
k=C.i.ac(e.c)
j=e.d
i=e.e
j=C.i.ac(j)===C.i.ac(i)?B.iq(j)+" kcal":B.iq(j)+"\u2013"+B.iq(i)+" kcal"
i=e.z==="manual"?" (elle, do\u011frulanmad\u0131)":""
h.push(A.c("\u2022 "+e.b+" "+k+" g \xb7 "+j+i,d,d,d,d,d,q,d,d,d))}m=p.d
if(m!=null)h.push(A.c(m,d,d,d,d,d,q,d,d,d))
n.push(new A.ec(1,C.aU,A.y(h,C.n,d,C.d,C.e,0,C.h),d))
m=a1.C(s)
m=m==null?d:m.f
m=(m==null?$.aO():m).e
m===$&&A.b()
n.push(A.b8(d,d,d,H.fo,d,d,new A.d("meal-edit-"+o,t),new B.cse(u,a1,p),d,d,d,d,A.f(m,"wellness.duzenle",d),d))
m=a1.C(s)
m=m==null?d:m.f
m=(m==null?$.aO():m).e
m===$&&A.b()
n.push(A.b8(d,d,d,E.iL,d,d,new A.d("meal-delete-"+o,t),new B.csf(u,p),d,d,d,d,A.f(m,"wellness.sil",d),d))
v.push(new A.ci(d,d,d,d,C.aI,new A.G(C.aj,A.ai(n,C.n,d,C.d,C.e,0,d),d),new A.d("meal-"+o,t)))}a0=A.y(v,C.D,d,C.d,C.e,0,C.h)}return a0},
$S:1716}
B.cse.prototype={
$0(){var w=0,v=A.p(x.H),u=this
var $async$$0=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:w=2
return A.i(A.b0(null,null,!0,null,new B.csd(u.c),u.b,null,!0,!0,x.y),$async$$0)
case 2:if(e===!0&&u.a.c!=null)u.a.iz()
return A.n(null,v)}})
return A.o($async$$0,v)},
$S:1}
B.csd.prototype={
$1(d){var w=this.a
return new B.Hw(w.b,w,null,null)},
$S:z+2}
B.csf.prototype={
$0(){return this.a.qe(this.b)},
$S:0}
B.cHT.prototype={
$2(d,e){var w,v,u=null,t=e.b
A:{if(t instanceof A.M){w=A.Es(t.a,u,C.i.ac(this.a.a.d*A.b1(d,C.dK,x.l).w.b),new B.cHS(),C.el,u,u,u,u)
break A}if(t==null){w=this.b
v=w.R8
w=A.zr(u,v==null?w.k2:v,!0)
break A}w=C.lo
break A}return w},
$S:1717}
B.cHS.prototype={
$3(d,e,f){return C.lo},
$S:169}
B.bL4.prototype={
$0(){var w,v=this.a,u=v.c
u.toString
w=this.b
v.d=B.kT(u).aEA(A.b5(A.ae(w),A.a8(w),A.af(w),0,0,0,0).aL(-11232e8),A.b5(A.ae(w),A.a8(w),A.af(w),0,0,0,0).aL(864e8))},
$S:0}
B.bL7.prototype={
$0(){var w=0,v=A.p(x.H),u=this
var $async$$0=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:w=2
return A.i(A.b0(null,null,!0,null,new B.bL6(),u.b,null,!0,!0,x.y),$async$$0)
case 2:if(e===!0&&u.a.c!=null)u.a.iz()
return A.n(null,v)}})
return A.o($async$$0,v)},
$S:1}
B.bL6.prototype={
$1(d){return new B.Hh(new A.aC(Date.now(),0,!1),null)},
$S:z+3}
B.bL8.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=J.aH(e)
if(k.ga5(e)){k=A.h(d).e
k===$&&A.b()
k=new A.bJ(C.a1,A.f(k,"wellness.son14GundeHareket",l),l,new A.d("activity-empty",x.O))}else{w=A.a([],x.p)
for(k=k.gF(e),v=this.a,u=x.O,t=x.f,s=x.s;k.k();){r=k.gu()
q=r.a
p=r.c
o=D.a3N.h(0,p)
p=o==null?p:o
o=r.d
n=D.a39.h(0,o)
o=n==null?o:n
o=A.c(p+" \xb7 "+o+" \xb7 "+r.e+" dk",l,l,l,l,l,l,l,l,l)
p=r.b
p=A.a([""+A.af(p)+" "+C.hY[A.a8(p)-1]+" "+(C.b.O(C.f.m(A.bP(p)),2,"0")+":"+C.b.O(C.f.m(A.cj(p)),2,"0"))],s)
n=r.f
if(n!=null)p.push(C.i.ag(n,1)+" km")
n=r.r
if(n!=null)p.push(B.iq(n)+" ad\u0131m")
n=r.w
m=r.x
p.push((C.i.ac(n)===C.i.ac(m)?B.iq(n)+" kcal":B.iq(n)+"\u2013"+B.iq(m)+" kcal")+" (yakla\u015f\u0131k)")
p=A.c(C.c.M(p," \xb7 "),l,l,l,l,l,l,l,l,l)
n=d.C(t)
n=n==null?l:n.f
n=(n==null?$.aO():n).e
n===$&&A.b()
w.push(new A.ci(l,l,l,l,C.aI,new A.bh(D.aHJ,o,p,A.b8(l,l,l,E.iL,l,l,new A.d("activity-delete-"+q,u),new B.bL5(v,d,r),l,l,l,l,A.f(n,"wellness.sil",l),l),l,l,l,l,l,l,l,l,!0,l,l,!1,l,l,l,!1,l,l,l,l,l,l,l,l,!0,l,l),new A.d("activity-"+q,u)))}k=A.y(w,C.v,l,C.d,C.e,0,C.h)}return k},
$S:1718}
B.bL5.prototype={
$0(){var w=0,v=A.p(x.H),u,t=this,s,r,q
var $async$$0=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:r=t.b
w=3
return A.i(B.kT(r).aIG(t.c.a),$async$$0)
case 3:q=e
if(r.e==null){w=1
break}s=B.o8(q)
B.hU(r,s==null?"Kay\u0131t silindi.":s)
t.a.iz()
case 1:return A.n(u,v)}})
return A.o($async$$0,v)},
$S:1}
B.bKX.prototype={
$0(){return this.a.x=!0},
$S:0}
B.bKY.prototype={
$0(){return this.a.x=!1},
$S:0}
B.bL0.prototype={
$1(d){var w=this.a
return w.j(new B.bL_(w,d))},
$S:4}
B.bL_.prototype={
$0(){var w=this.a,v=this.b
return w.d=v==null?w.d:v},
$S:0}
B.bL1.prototype={
$1(d){var w=this.a
return w.j(new B.bKZ(w,d))},
$S:4}
B.bKZ.prototype={
$0(){var w=this.a,v=this.b
return w.e=v==null?w.e:v},
$S:0}
B.bL2.prototype={
$0(){return A.Q(this.a,!1).V(!1)},
$S:0}
B.bUg.prototype={
$0(){var w=this.a,v=w.c
v.toString
w.d=B.kT(v).aFY()},
$S:0}
B.bUh.prototype={
$0(){return this.a.at=!0},
$S:0}
B.bUi.prototype={
$0(){return this.a.at=!1},
$S:0}
B.bUj.prototype={
$0(){return this.a.at=!1},
$S:0}
B.bUa.prototype={
$0(){var w,v,u=this.b
u.f=this.a.a
w=this.c
v=A.a1(w).i("cH<1>")
w=A.a0(new A.cH(w,v),v.i("aj.E"))
u.r=w},
$S:0}
B.bUd.prototype={
$1(d){var w,v,u,t=null,s=A.h(d).e
s===$&&A.b()
s=A.c(A.f(s,"wellness.fotografiSil",t),t,t,t,t,t,t,t,t,t)
w=A.h(d).e
w===$&&A.b()
w=A.c(A.f(w,"wellness.fotografVeBilgileriKalici",t),t,t,t,t,t,t,t,t,t)
v=A.h(d).e
v===$&&A.b()
v=A.ab(A.c(A.f(v,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.bUb(d),t,t)
u=A.h(d).e
u===$&&A.b()
return A.bc(A.a([v,A.au(!1,A.c(A.f(u,"wellness.sil",t),t,t,t,t,t,t,t,t,t),C.p,t,t,D.chb,t,t,t,new B.bUc(d),t,t)],x.p),w,t,t,s)},
$S:12}
B.bUb.prototype={
$0(){return A.Q(this.a,!1).V(!1)},
$S:0}
B.bUc.prototype={
$0(){return A.Q(this.a,!1).V(!0)},
$S:0}
B.bUe.prototype={
$0(){var w=this.a
w.e.T(0,this.b.a)
w.f=null},
$S:0}
B.bUf.prototype={
$1(d){var w=d==null?this.b:d
return this.a.$1(w)},
$S:4}
B.bUu.prototype={
$1(d){var w=this.a
return w.j(new B.bUt(w,d))},
$S:20}
B.bUt.prototype={
$0(){return this.a.Q=this.b===!0},
$S:0}
B.bUv.prototype={
$1(d){var w=this.a
return w.j(new B.bUs(w,d))},
$S:20}
B.bUs.prototype={
$0(){return this.a.as=this.b===!0},
$S:0}
B.bUw.prototype={
$0(){var w=0,v=A.p(x.H),u=this,t,s
var $async$$0=A.l(function(d,e){if(d===1)return A.m(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.a
w=2
return A.i(s.RD(s.c.aHP(!0,!0)),$async$$0)
case 2:if(e&&t.c!=null)t.iz()
return A.n(null,v)}})
return A.o($async$$0,v)},
$S:1}
B.bUx.prototype={
$1(d){var w=this.a
return w.j(new B.bUr(w,d))},
$S:3}
B.bUr.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.bUy.prototype={
$1(d){var w=this.a
return w.j(new B.bUq(w,d))},
$S:3}
B.bUq.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.bUz.prototype={
$1(d){var w=this.a
return w.j(new B.bUp(w,d))},
$S:3}
B.bUp.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.bUA.prototype={
$1(d){var w=this.a
return w.j(new B.bUo(w,d))},
$S:3}
B.bUo.prototype={
$0(){return this.a.z=this.b},
$S:0}
B.bUB.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=x.p,a0=A.a([],d),a1=J.aH(a3)
if(a1.ga5(a3)){a1=A.h(a2).e
a1===$&&A.b()
a0.push(new A.bJ(C.a1,A.f(a1,"wellness.henuzFotografYok",e),e,new A.d("body-empty",x.O)))}else{w=f.a
v=w.e
u=v.a
t=f.b.ok
s=A.an(A.c("Kar\u015f\u0131la\u015ft\u0131rmak i\xe7in iki foto\u011fraf se\xe7in ("+u+"/2).",e,e,e,e,e,t.z,e,e,e),1)
u=u===2?new B.bUl(w,a3):e
r=A.h(a2).e
r===$&&A.b()
u=A.ai(A.a([s,A.eE(A.c(A.f(r,"wellness.kosullariKarsilastir",e),e,e,e,e,e,e,e,e,e),D.cr_,u)],d),C.v,e,C.d,C.e,0,e)
r=A.a([],d)
for(a1=a1.gF(a3),s=x.O,q=x.f,p=t.Q,t=t.x;a1.k();){o=a1.gu()
n=o.a
m=o.c
l=o.b
l=A.a([new B.Pr(m,184,e),C.a_,A.c(""+A.af(l)+" "+C.hY[A.a8(l)-1],e,e,e,e,e,t,e,e,e),A.c(A.e(D.a3b.h(0,o.d))+" \xb7 "+A.e(D.a4p.h(0,o.e))+" \xb7 "+A.e(D.a3B.h(0,o.f))+" \xb7 "+A.e(D.a3m.h(0,o.r)),e,e,e,e,e,p,e,e,e)],d)
for(m=o.w,k=m.length,j=0;j<m.length;m.length===k||(0,A.w)(m),++j)l.push(A.c("\u2022 "+m[j],e,e,e,e,e,p,e,e,e))
m=v.l(0,n)
k=a2.C(q)
k=k==null?e:k.f
k=(k==null?$.aO():k).e
k===$&&A.b()
k=A.c(A.f(k,"wellness.sec",e),e,e,e,e,e,e,e,e,e)
i=a2.C(q)
i=i==null?e:i.f
i=(i==null?$.aO():i).e
i===$&&A.b()
l.push(A.ai(A.a([new A.Jq(m,new B.bUm(w,o),e,e,e,e,!1,e,e,e,e,!1,e,e,!1,e,C.adZ,new A.d("body-select-"+n,s)),k,C.fI,A.b8(e,e,e,E.iL,e,e,new A.d("body-delete-"+n,s),new B.bUn(w,o),e,e,e,e,A.f(i,"wellness.sil",e),e)],d),C.v,e,C.d,C.e,0,e))
r.push(new A.aB(200,e,new A.ci(e,e,e,e,C.A,new A.G(C.fj,A.y(l,C.n,e,C.d,C.e,0,C.h),e),new A.d("body-photo-"+n,s)),e))}C.c.A(a0,A.a([u,C.t,A.ah(C.x,r,C.z,e,12,12)],d))}a1=f.a
h=a1.f
if(h!=null){w=f.b.ok
v=w.Q
w=A.a([A.c(h.gm3(),e,e,e,e,e,w.w,e,e,e),C.J,A.c("Foto\u011fraflar aras\u0131nda "+h.c+" g\xfcn var.",e,e,e,e,e,v,e,e,e)],d)
for(u=h.b,t=u.length,j=0;s=u.length,j<s;u.length===t||(0,A.w)(u),++j)w.push(new A.G(C.bC,A.c("\u2022 "+u[j],e,e,e,e,e,e,e,e,e),e))
if(s===0)w.push(D.bt7)
w.push(C.w)
u=A.a([],d)
for(a1=a1.r,t=a1.length,j=0;j<a1.length;a1.length===t||(0,A.w)(a1),++j){g=a1[j]
s=g.b
u.push(A.y(A.a([new B.Pr(g.c,160,e),A.c(""+A.af(s)+" "+C.hY[A.a8(s)-1],e,e,e,e,e,e,e,e,e)],d),C.v,e,C.d,C.e,0,C.h))}w.push(A.ah(C.x,u,C.z,e,0,12))
w.push(C.w)
w.push(A.c(h.d,e,e,e,e,e,v,e,e,e))
if(!h.e)w.push(A.c("Yapay zek\xe2 ile g\xf6rsel ko\u015ful de\u011ferlendirmesi ba\u011fl\u0131 de\u011fil; sonu\xe7 kural tabanl\u0131d\u0131r.",e,e,e,e,e,v,e,e,e))
C.c.A(a0,A.a([C.E,A.bu(new A.G(C.K,A.y(w,C.n,e,C.d,C.e,0,C.h),e),e,e,e,D.c95,C.A,e)],d))}return A.y(a0,C.D,e,C.d,C.e,0,C.h)},
$S:1719}
B.bUl.prototype={
$0(){return this.a.a0j(this.b)},
$S:0}
B.bUm.prototype={
$1(d){var w=this.a
return w.j(new B.bUk(w,d,this.b))},
$S:20}
B.bUk.prototype={
$0(){var w,v=this
if(v.b===!0){w=v.a.e
if(w.a<2)w.L(0,v.c.a)}else v.a.e.T(0,v.c.a)},
$S:0}
B.bUn.prototype={
$0(){return this.a.qe(this.b)},
$S:0}
B.cVN.prototype={
$0(){return this.a},
$S:1720}
B.cVO.prototype={
$0(){return this.a.gke().e?this.b:null},
$S:554}
B.cVM.prototype={
$1(d){var w,v,u,t=null,s=A.h(d).e
s===$&&A.b()
s=A.c(A.f(s,"wellness.tumBeslenmeVerileriniSil",t),t,t,t,t,t,t,t,t,t)
w=A.h(d).e
w===$&&A.b()
w=A.ab(A.c(A.f(w,"wellness.vazgec",t),t,t,t,t,t,t,t,t,t),t,t,t,new B.cVK(d),t,t)
v=A.mC(A.t(d).ax.fy,t,t,t,t,t,t)
u=A.h(d).e
u===$&&A.b()
return A.bc(A.a([w,A.au(!1,A.c(A.f(u,"wellness.kaliciOlarakSil",t),t,t,t,t,t,t,t,t,t),C.p,t,t,D.c6A,t,t,t,new B.cVL(d),t,v)],x.p),D.bTm,t,t,s)},
$S:12}
B.cVK.prototype={
$0(){return A.Q(this.a,!1).V(!1)},
$S:0}
B.cVL.prototype={
$0(){return A.Q(this.a,!1).V(!0)},
$S:0}
B.cVV.prototype={
$1(d){var w=this.a
return w.j(new B.cVU(w,d,this.b))},
$S:2}
B.cVU.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.a,o=p.gke()
if(q.b){w=A.a0(p.gke().a,x.N)
w.push(q.c)}else{w=A.a([],x.s)
for(v=p.gke().a,u=v.length,t=q.c,s=0;s<v.length;v.length===u||(0,A.w)(v),++s){r=v[s]
if(r!==t)w.push(r)}}return p.d=o.bGo(w)},
$S:0}
B.cVW.prototype={
$1(d){var w=this.a
return w.j(new B.cVT(w,d,this.b))},
$S:2}
B.cVT.prototype={
$0(){var w,v,u,t,s,r,q=this,p=q.a,o=p.gke()
if(q.b){w=A.a0(p.gke().b,x.N)
w.push(q.c)}else{w=A.a([],x.s)
for(v=p.gke().b,u=v.length,t=q.c,s=0;s<v.length;v.length===u||(0,A.w)(v),++s){r=v[s]
if(r!==t)w.push(r)}}return p.d=o.bGu(w)},
$S:0}
B.cVX.prototype={
$1(d){var w=this.a
return w.j(new B.cVS(w,d))},
$S:20}
B.cVS.prototype={
$0(){var w=this.a,v=w.gke(),u=this.b===!0
return w.d=v.aHP(u,u&&null)},
$S:0}
B.cVY.prototype={
$1(d){var w=this.a
return w.j(new B.cVR(w,d))},
$S:2}
B.cVR.prototype={
$0(){var w=this.a
return w.d=w.gke().aHK(this.b)},
$S:0}
B.cVZ.prototype={
$1(d){var w=this.a
return w.j(new B.cVQ(w,d))},
$S:2}
B.cVQ.prototype={
$0(){var w=this.a
return w.d=w.gke().bGq(this.b)},
$S:0}
B.cW_.prototype={
$1(d){var w=this.a
return w.j(new B.cVP(w,d))},
$S:54}
B.cVP.prototype={
$0(){var w=this.a
return w.d=w.gke().bH8(this.b)},
$S:0};(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a.installInstanceTearOff
w(B.anb.prototype,"gadx","ZK",4)
var t
v(t=B.amD.prototype,"gB0","iz",1)
w(t,"gb1Z","Ur",5)
u(t,"gb1H",0,0,null,["$1$photo","$0"],["zf","b1I"],6,0,0)
v(t,"gbqD","oQ",0)
v(t,"gb1l","Uo",0)
w(t=B.aht.prototype,"gbCX","Pd",7)
v(t,"gb1F","b1G",1)
v(t,"gPe","nc",0)
v(B.ahv.prototype,"gB0","iz",1)
v(B.aci.prototype,"gB0","iz",1)
v(B.acg.prototype,"gPe","nc",0)
v(t=B.ad2.prototype,"gB0","iz",1)
v(t,"gbC7","AV",0)
v(t=B.alc.prototype,"gPe","nc",0)
v(t,"gb9w","Lm",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.T,[B.Uk,B.x0])
v(B.HI,A.jT)
w(A.C,[B.Ha,B.amC,B.Hw,B.ahu,B.Pr,B.ach,B.Hh,B.ad1,B.alb])
w(A.E,[B.anb,B.amD,B.aht,B.ahv,B.aQZ,B.aci,B.acg,B.ad2,B.alc])
w(A.dJ,[B.da_,B.da2,B.da4,B.da1,B.da0,B.d67,B.d63,B.d64,B.d61,B.d62,B.d6d,B.d6e,B.d68,B.c6d,B.crW,B.crV,B.crX,B.crY,B.cs1,B.cs4,B.cs0,B.cs_,B.cs6,B.crZ,B.cs7,B.csc,B.cs9,B.csa,B.cse,B.csf,B.bL4,B.bL7,B.bL5,B.bKX,B.bKY,B.bL_,B.bKZ,B.bL2,B.bUg,B.bUh,B.bUi,B.bUj,B.bUa,B.bUb,B.bUc,B.bUe,B.bUt,B.bUs,B.bUw,B.bUr,B.bUq,B.bUp,B.bUo,B.bUl,B.bUk,B.bUn,B.cVN,B.cVO,B.cVK,B.cVL,B.cVU,B.cVT,B.cVS,B.cVR,B.cVQ,B.cVP])
w(A.dr,[B.da3,B.d60,B.d65,B.d66,B.d6_,B.d69,B.d6a,B.d6b,B.c6c,B.cs8,B.cs3,B.cs5,B.csb,B.csd,B.cHS,B.bL6,B.bL0,B.bL1,B.bUd,B.bUf,B.bUu,B.bUv,B.bUx,B.bUy,B.bUz,B.bUA,B.bUm,B.cVM,B.cVV,B.cVW,B.cVX,B.cVY,B.cVZ,B.cW_])
w(A.en,[B.d6f,B.d6c,B.cs2,B.csg,B.cHT,B.bL8,B.bUB])
w(A.J,[B.aKA,B.aXA])})()
A.dD(b.typeUniverse,JSON.parse('{"amC":{"C":[],"k":[]},"Hw":{"C":[],"k":[]},"ahu":{"C":[],"k":[]},"Pr":{"C":[],"k":[]},"ach":{"C":[],"k":[]},"Hh":{"C":[],"k":[]},"ad1":{"C":[],"k":[]},"alb":{"C":[],"k":[]},"Ha":{"C":[],"k":[]},"anb":{"E":["Ha"]},"amD":{"E":["amC"]},"aKA":{"J":[],"k":[]},"aXA":{"J":[],"k":[]},"aht":{"E":["Hw"]},"ahv":{"E":["ahu"]},"aQZ":{"E":["Pr"]},"aci":{"E":["ach"]},"acg":{"E":["Hh"]},"ad2":{"E":["ad1"]},"alc":{"E":["alb"]}}'))
var y={b:"Bu b\xf6l\xfcm yaln\u0131zca kendi foto\u011fraflar\u0131n\u0131z\u0131 tarihleriyle saklaman\u0131z ve \xe7ekim ko\u015fullar\u0131n\u0131 (poz, mesafe, kamera y\xfcksekli\u011fi, \u0131\u015f\u0131k, netlik) kar\u015f\u0131la\u015ft\u0131rman\u0131z i\xe7indir. Kilo, ya\u011f oran\u0131, ya\u011f kayb\u0131, beden puan\u0131, ideal v\xfccut kar\u015f\u0131la\u015ft\u0131rmas\u0131 veya g\xf6r\xfcn\xfc\u015f de\u011ferlendirmesi YAPILMAZ. I\u015f\u0131k, a\xe7\u0131 ve duru\u015f fark\u0131 g\xf6r\xfcnt\xfcy\xfc belirgin bi\xe7imde de\u011fi\u015ftirebilir. Foto\u011fraflar\u0131n\u0131z\u0131 yaln\u0131zca siz g\xf6r\xfcrs\xfcn\xfcz ve istedi\u011finiz an silebilirsiniz."}
var x=(function rtii(){var w=A.V
return{f:w("fU"),w:w("a_<j,j>"),r:w("ax<j>"),c:w("ax<A>"),W:w("x<u6>"),I:w("x<ax<j>>"),t:w("x<ax<A>>"),n:w("x<x0>"),s:w("x<j>"),p:w("x<k>"),G:w("x0"),l:w("hN"),K:w("T"),k:w("eK<r<tW>>"),V:w("eK<r<u6>>"),X:w("eK<r<x1>>"),j:w("eK<r<yb>>"),m:w("eK<BY>"),v:w("U<j>"),N:w("j"),O:w("d<j>"),o:w("abW"),y:w("B"),z:w("@"),S:w("A"),E:w("Uk?"),U:w("+(n0,j,Uk)?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.apV=new A.aT(0,720,0,820)
D.aEb=new A.S(61818,"MaterialIcons",!1)
D.Et=new A.S(63165,"MaterialIcons",!1)
D.aFY=new A.S(983193,"MaterialIcons",!1)
D.aGH=new A.S(984725,"MaterialIcons",!1)
D.aDO=new A.S(61352,"MaterialIcons",!1)
D.aHq=new A.aI(D.aDO,null,null,null,null)
D.aFw=new A.S(63160,"MaterialIcons",!1)
D.aHw=new A.aI(D.aFw,null,null,null,null)
D.aHJ=new A.aI(D.Et,null,null,null,null)
D.aGl=new A.S(983659,"MaterialIcons",!1)
D.aIf=new A.aI(D.aGl,null,null,null,null)
D.aKi=new A.c1(null,null,null,"gram",null,null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aNs=w([200,500],A.V("x<A>"))
D.aEW=new A.S(62541,"MaterialIcons",!1)
D.K_=new B.HI("Bug\xfcn",D.aEW,0,"today")
D.cCt=new B.HI("\xd6\u011f\xfcnler",C.hQ,1,"meals")
D.cCr=new B.HI("Hareket",D.Et,2,"activity")
D.cCq=new B.HI("V\xfccut foto\u011fraflar\u0131",C.Eh,3,"body")
D.cCs=new B.HI("Ayarlar",C.EI,4,"settings")
D.b_k=w([D.K_,D.cCt,D.cCr,D.cCq,D.cCs],A.V("x<HI>"))
D.b3U=w([],x.W)
D.b3V=w([],A.V("x<Eg>"))
D.b59=w(["gluten","s\xfct","yumurta","sert kabuklu","yer f\u0131st\u0131\u011f\u0131","susam","bal\u0131k","kabuklu deniz \xfcr\xfcn\xfc","soya","hardal","kereviz"],x.s)
D.b95=w(["vejetaryen","vegan","helal","laktozsuz","glutensiz"],x.s)
D.bmc={breakfast:0,lunch:1,dinner:2,snack:3}
D.a32=new A.a_(D.bmc,["Kahvalt\u0131","\xd6\u011fle","Ak\u015fam","Ara \xf6\u011f\xfcn"],x.w)
D.bpI={light:0,moderate:1,vigorous:2}
D.a39=new A.a_(D.bpI,["Hafif","Orta","Yo\u011fun"],x.w)
D.bpi={front:0,side:1,back:2}
D.a3b=new A.a_(D.bpi,["\xd6nden","Yandan","Arkadan"],x.w)
D.bpp={daylight:0,indoor:1,mixed:2}
D.a3m=new A.a_(D.bpp,["G\xfcn \u0131\u015f\u0131\u011f\u0131","\u0130\xe7 mek\xe2n \u0131\u015f\u0131\u011f\u0131","Kar\u0131\u015f\u0131k"],x.w)
D.boo={head:0,chest:1,waist:2}
D.a3B=new A.a_(D.boo,["Ba\u015f hizas\u0131","G\xf6\u011f\xfcs hizas\u0131","Bel hizas\u0131"],x.w)
D.bl4={walk:0,run:1,bike:2,swim:3,daily:4,other:5}
D.a3N=new A.a_(D.bl4,["Y\xfcr\xfcy\xfc\u015f","Ko\u015fu","Bisiklet","Y\xfczme","G\xfcnl\xfck hareket","Di\u011fer"],x.w)
D.bnY={near:0,medium:1,far:2}
D.a4p=new A.a_(D.bnY,["Yak\u0131n","Orta","Uzak"],x.w)
D.csY=new A.d("body-limits",x.O)
D.bkr=new A.bJ(C.qE,y.b,null,D.csY)
D.co5=new A.d("wellness-limits",x.O)
D.bkA=new A.bJ(K.w5,"De\u011ferler yakla\u015f\u0131kt\u0131r ve aral\u0131k olarak g\xf6sterilir; laboratuvar \xf6l\xe7\xfcm\xfc de\u011fildir. T\u0131bbi te\u015fhis veya tedavi \xf6nerisi sunulmaz. Kilo verme, ya\u011f yakma, ya\u011f oran\u0131 veya v\xfccut puan\u0131 hesaplanmaz. Sa\u011fl\u0131k sorununuz varsa bir sa\u011fl\u0131k profesyoneline dan\u0131\u015f\u0131n.",null,D.co5)
D.bkC=new A.bJ(C.qE,y.b,null,null)
D.bRB=new A.a3("Beyan edilen poz, mesafe, y\xfckseklik ve \u0131\u015f\u0131k ayn\u0131; \xf6l\xe7\xfclen parlakl\u0131k ve kadraj benzer.",null,null,null,null,null,null,null,null,null,null)
D.bt7=new A.G(C.bC,D.bRB,null)
D.bV6=new A.a3("Foto\u011fraf yaln\u0131zca sizin eri\u015febildi\u011finiz \xf6zel bir alanda saklan\u0131r; platform y\xf6neticileri dahil kimse g\xf6remez. Saklama s\xfcresi dolunca (Ayarlar) otomatik silinir; istedi\u011finiz an silebilirsiniz.\n\nYapay zek\xe2 ile foto\u011fraftan tahmin \u015fu an ba\u011fl\u0131 de\u011fil. Foto\u011fraf\u0131n kalitesi (\u0131\u015f\u0131k, netlik, \xe7\xf6z\xfcn\xfcrl\xfck) \xf6l\xe7\xfcl\xfcr; kalemleri siz se\xe7ersiniz.",null,null,null,null,null,null,null,null,null,null)
D.bJd=new A.aB(520,null,D.bV6,null)
D.bQj=new A.a3("V\xfccut foto\u011fraflar\u0131m\u0131n yaln\u0131zca bana a\xe7\u0131k \xf6zel alanda saklanmas\u0131na izin veriyorum",null,null,null,null,null,null,null,null,null,null)
D.bS2=new A.a3("Bu \xf6zellik 18 ya\u015f alt\u0131 kullan\u0131c\u0131lar i\xe7in kapal\u0131d\u0131r.",null,null,null,null,null,null,null,null,null,null)
D.bTm=new A.a3("\xd6\u011f\xfcnler, su ve hareket kay\u0131tlar\u0131, ki\u015fisel besinler, tercihler ve b\xfct\xfcn foto\u011fraflar (\xf6\u011f\xfcn ve v\xfccut) kal\u0131c\u0131 olarak silinir. Bu i\u015flem geri al\u0131namaz.",null,null,null,null,null,null,null,null,null,null)
D.bUE=new A.a3("18 ya\u015f beyan\u0131 gerekir. \u0130zni kapatmak mevcut foto\u011fraflar\u0131 silmez; silmek i\xe7in V\xfccut foto\u011fraflar\u0131 sekmesini veya a\u015fa\u011f\u0131daki d\xfc\u011fmeyi kullan\u0131n.",null,null,null,null,null,null,null,null,null,null)
D.bYh=new A.d("activity-editor",x.O)
D.bYR=new A.d("act-intensity",x.O)
D.bZu=new A.d("meal-delete-confirm",x.O)
D.c_h=new A.d("activity-add",x.O)
D.c_q=new A.d("wellness-add-activity",x.O)
D.c1j=new A.d("meal-photo-continue",x.O)
D.c2O=new A.d("body-consent-save",x.O)
D.c4j=new A.d("meal-type",x.O)
D.c4Z=new A.d("body-upload",x.O)
D.c5w=new A.d("wellness-prev-day",x.O)
D.c6A=new A.d("wellness-delete-all-confirm",x.O)
D.c6G=new A.d("pref-weight",x.O)
D.c7a=new A.d("wellness-error",x.O)
D.c7Z=new A.d("meal-note",x.O)
D.c80=new A.d("act-duration",x.O)
D.c84=new A.d("body-consent",x.O)
D.c8c=new A.d("meal-manual-add",x.O)
D.c8l=new A.d("wellness-delete-all",x.O)
D.c91=new A.d("pref-retention",x.O)
D.c95=new A.d("body-compare-result",x.O)
D.c98=new A.d("wellness-day",x.O)
D.c9q=new A.d("meal-manual",x.O)
D.c9S=new A.d("act-steps",x.O)
D.cbr=new A.d("meal-editor",x.O)
D.ccp=new A.d("wellness-allergen-warnings",x.O)
D.cdk=new A.d("wellness-view",x.O)
D.cdl=new A.d("wellness-week",x.O)
D.cek=new A.d("act-save",x.O)
D.cff=new A.d("wellness-add-meal",x.O)
D.cgv=new A.d("wellness-photo-meal",x.O)
D.chb=new A.d("body-delete-confirm",x.O)
D.cie=new A.d("pref-body-consent",x.O)
D.cjq=new A.d("meal-save",x.O)
D.cmi=new A.d("act-kind",x.O)
D.cmN=new A.d("meal-food-search",x.O)
D.cnp=new A.d("meal-preview",x.O)
D.cnV=new A.d("body-gate",x.O)
D.cox=new A.d("meal-photo-result",x.O)
D.coO=new A.d("pref-photo-consent",x.O)
D.cpu=new A.d("body-adult",x.O)
D.cqm=new A.d("act-distance",x.O)
D.cqs=new A.d("photo-consent-grant",x.O)
D.cqU=new A.d("pref-water",x.O)
D.cr_=new A.d("body-compare",x.O)
D.crD=new A.d("pref-save",x.O)
D.cs7=new A.d("meal-manual-name",x.O)
D.ct6=new A.d("pref-adult",x.O)
D.cuU=new A.d("wellness-next-day",x.O)
D.cxn=new B.ach(null)})()};
(a=>{a["i2t/TgU31FrT4nvpQg7Ybx4+dXU="]=a.current})($__dart_deferred_initializers__);