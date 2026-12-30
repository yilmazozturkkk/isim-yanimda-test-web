((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,A={
eNj(d){var x,w,v,u,t=D.cq.ci(d)
for(x=t.length*8,w=1;w<=10;++w){v=C.b5I[w-1]
u=w<=9?8:16
if(4+u+x>v.gaVL()*8)continue
return A.eNd(w,v,A.eNe(t,u,v.gaVL()))}return null},
eNe(d,e,f){var x,w,v,u,t,s,r,q,p=B.b([],y.t),o=new A.bvH(p)
o.$2(4,4)
x=d.length
o.$2(x,e)
for(w=0;w<x;++w)o.$2(d[w],8)
o.$2(0,D.h.bU(f*8-p.length,0,4))
while(x=p.length,D.h.a6(x,8)!==0)p.push(0)
v=new Uint8Array(f)
for(x=x/8|0,u=0;u<x;++u){for(t=u*8,s=0,r=0;r<8;++r)s=(s<<1|p[t+r])>>>0
v[u]=s}for(q=0;u<f;++u,++q)v[u]=(q&1)===0?236:17
return v},
eNd(b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=b6*4+17,b4=y.E,b5=J.jL(b3,b4)
for(x=0;x<b3;++x)b5[x]=new Uint8Array(b3)
w=J.jL(b3,b4)
for(v=0;v<b3;++v)w[v]=new Uint8Array(b3)
u=new A.bvG(b5,w)
for(t=0;t<b3;++t){b4=(t&1)===0
u.$3(6,t,b4)
u.$3(t,6,b4)}s=new A.bvF(b3,u)
s.$2(3,3)
b4=b3-4
s.$2(b4,3)
s.$2(3,b4)
r=C.b64[b6-1]
for(b4=r.length,q=b4-1,t=0;t<b4;++t)for(p=t===0,o=t===q,n=0;n<b4;++n){m=!0
if(!(p&&n===0))if(!(p&&n===q)){l=o&&n===0
m=l}if(m)continue
for(k=-2;k<=2;++k)for(j=Math.abs(k),i=-2;i<=2;++i){h=Math.abs(i)
h=h>j?h:j
u.$3(r[t]+i,r[n]+k,h!==1)}}A.ec2(0,b3,u)
if(b6>=7){for(g=b6,t=0;t<12;++t)g=g<<1^(g>>>11)*7973
f=(b6<<12|g)>>>0
for(b4=b3-11,t=0;t<18;++t){e=(D.h.uM(f,t)&1)===1
d=b4+D.h.a6(t,3)
a0=D.h.aE(t,3)
u.$3(d,a0,e)
u.$3(a0,d,e)}}a1=A.eNf(b8,b7)
for(a2=b3-1,b4=a1.length*8,a3=a2,e=0;a3>=1;a3-=2){if(a3===6)a3=5
for(a4=(a3+1&2)===0,a5=0;a5<b3;++a5)for(a6=a2-a5,n=0;n<2;++n){a7=a3-n
a8=a4?a6:a5
if(w[a8][a7]===0&&e<b4){q=b5[a8]
p=D.h.uN(a1[e>>>3],7-(e&7))
q.$flags&2&&B.bx(q)
q[a7]=p&1;++e}}}for(a9=0,b0=1073741824,b1=0;b1<8;++b1){A.ec1(b1,b5,w)
A.ec2(b1,b3,u)
b2=A.eNg(b5)
if(b2<b0){b0=b2
a9=b1}A.ec1(b1,b5,w)}A.ec1(a9,b5,w)
A.ec2(a9,b3,u)
return new A.bvE(b3,b5)},
ec2(d,e,f){var x,w,v,u,t=d|0
for(x=t,w=0;w<10;++w)x=x<<1^(x>>>9)*1335
v=new A.bvI(((t<<10|x)^21522)>>>0)
for(w=0;w<=5;++w)f.$3(8,w,v.$1(w))
f.$3(8,7,v.$1(6))
f.$3(8,8,v.$1(7))
f.$3(7,8,v.$1(8))
for(w=9;w<15;++w)f.$3(14-w,8,v.$1(w))
for(u=e-1,w=0;w<8;++w)f.$3(u-w,8,v.$1(w))
for(u=e-15,w=8;w<15;++w)f.$3(8,u+w,v.$1(w))
f.$3(8,e-8,!0)},
ec1(d,e,f){var x,w,v,u,t=e.length
for(x=0;x<t;++x)for(w=0;w<t;++w){if(f[x][w]===1)continue
switch(d){case 0:v=D.h.a6(w+x,2)===0
break
case 1:v=D.h.a6(x,2)===0
break
case 2:v=D.h.a6(w,3)===0
break
case 3:v=D.h.a6(w+x,3)===0
break
case 4:v=D.h.a6(D.h.aE(w,3)+D.h.aE(x,2),2)===0
break
case 5:v=w*x
v=D.h.a6(v,2)+D.h.a6(v,3)===0
break
case 6:v=w*x
v=D.h.a6(D.h.a6(v,2)+D.h.a6(v,3),2)===0
break
default:v=D.h.a6(D.h.a6(w+x,2)+D.h.a6(w*x,3),2)===0
break}if(v){v=e[x]
u=v[w]
v.$flags&2&&B.bx(v)
v[w]=u^1}}},
eNg(a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=a7.length
for(x=0,w=0;w<2;++w)for(v=w===0,u=0;u<a6;++u){for(t=1,s=1;s<a6;++s){r=v?a7[u][s]:a7[s][u]
q=s-1
if(r===(v?a7[u][q]:a7[q][u]))++t
else{if(t>=5)x+=3+t-5
t=1}}if(t>=5)x+=3+t-5}for(v=a6-1,p=0;p<v;p=o)for(o=p+1,n=0;n<v;n=l){q=a7[p]
m=q[n]
l=n+1
if(m===q[l]){q=a7[o]
q=m===q[n]&&m===q[l]}else q=!1
if(q)x+=3}for(v=a6-11,u=0;u<a6;++u)for(s=0;s<=v;++s){for(k=!0,j=!0,i=!0,h=!0,g=0;g<11;++g){q=s+g
f=a7[u][q]
e=a7[q][u]
q=C.aSi[g]
if(f!==q)k=!1
d=C.b5o[g]
if(f!==d)j=!1
if(e!==q)i=!1
if(e!==d)h=!1}q=k?1:0
d=j?1:0
a0=i?1:0
a1=h?1:0
x+=40*(q+d+a0+a1)}for(a2=0,a3=0;a3<a6;++a3){f=a7[a3]
for(v=f.length,a4=0;a4<v;++a4)a2+=f[a4]}a5=a6*a6
g=D.h.fH(Math.abs(a2*20-a5*10)+a5-1,a5)-1
return x+(g<0?0:g)*10},
eNf(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=y.a,j=B.b([],k)
for(x=e.b,w=x.length,v=0,u=0;u<w;++u){t=x[u]
s=t.a
r=t.b
for(q=0;q<s;++q,v=p){p=v+r
j.push(B.B9(d,v,p))}}x=e.a
o=A.eNh(x)
k=B.b([],k)
for(w=j.length,u=0;u<j.length;j.length===w||(0,B.v)(j),++u)k.push(A.eNi(j[u],o))
n=B.b([],y.t)
m=new B.aa(j,new A.bvJ(),y.D).ka(0,new A.bvK())
for(q=0;q<m;++q)for(w=j.length,u=0;u<j.length;j.length===w||(0,B.v)(j),++u){l=j[u]
if(q<l.length)n.push(l[q])}for(q=0;q<x;++q)for(w=k.length,u=0;u<k.length;k.length===w||(0,B.v)(k),++u)n.push(k[u][q])
return new Uint8Array(B.lf(n))},
ec3(d,e){var x,w
for(x=0,w=7;w>=0;--w)x=x<<1^(x>>>7)*285^(D.h.uN(e,w)&1)*d
return x&255},
eNh(d){var x,w,v,u,t=new Uint8Array(d)
t[d-1]=1
for(x=1,w=0;w<d;++w){for(v=0;v<d;v=u){t[v]=A.ec3(t[v],x)
u=v+1
if(u<d)t[v]=t[v]^t[u]}x=A.ec3(x,2)}return t},
eNi(d,e){var x,w,v,u,t=B.d2(e.length,0,!0,y.S)
for(x=d.length,w=0;w<x;++w){v=(d[w]^D.c.f6(t,0))>>>0
t.push(0)
for(u=0;u<t.length;++u)t[u]=(t[u]^A.ec3(e[u],v))>>>0}return new Uint8Array(B.lf(t))},
bvE:function bvE(d,e){this.b=d
this.c=e},
bvH:function bvH(d){this.a=d},
bvG:function bvG(d,e){this.a=d
this.b=e},
bvF:function bvF(d,e){this.a=d
this.b=e},
bvI:function bvI(d){this.a=d},
bvJ:function bvJ(){},
bvK:function bvK(){},
ub:function ub(d,e){this.a=d
this.b=e},
dyV:function dyV(){},
adS:function adS(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aWg:function aWg(d,e){this.b=d
this.a=e},
a4S(d){var x=B.j9()
return(x.gdV()==="http"||x.gdV()==="https"?x.gqE():"")+"/#"+d},
EG(d,e){var x=d.e3(y.s)
if(x!=null)B.eq(d).adS(x.f,x.r,e)},
AK:function AK(d,e,f){this.c=d
this.d=e
this.a=f},
bDG:function bDG(d,e){this.a=d
this.b=e},
bDH:function bDH(d,e){this.a=d
this.b=e}},C,E
J=c[1]
B=c[0]
D=c[2]
A=a.updateHolder(c[129],A)
C=c[324]
E=c[175]
A.bvE.prototype={}
A.ub.prototype={
gaVL(){return D.c.cl(this.b,0,new A.dyV())}}
A.adS.prototype={
n(d){var x,w=null,v=A.eNj(this.c)
if(v==null)return D.U
x=this.d
return B.be(w,w,w,B.bB(w,B.iY(w,w,w,new A.aWg(v,w),D.aF),D.r,D.P,w,w,w,x,w,w,w,w,w,x),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,!0,w,w,w,w,this.e,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,D.M,w)}}
A.aWg.prototype={
b1(d,e){var x,w,v,u,t,s,r=this.b,q=r.b,p=e.gfS()/(q+8)
$.b1()
x=B.bO()
x.r=D.Q.gC()
for(r=r.c,w=0;w<q;++w)for(v=(w+4)*p,u=v+p,t=0;t<q;++t)if(r[w][t]===1){s=(t+4)*p
d.fj(new B.ao(s,v,s+p,u),x)}},
ev(d){return d.b!==this.b}}
A.AK.prototype={
n(d){var x,w,v=this,u=null,t=B.x(d),s=v.c,r=B.a("{title} QR kodu",B.j(["title",v.d],y.N,y.X)),q=B.hw(s,u,s,t.ok.Q,D.aW),p=B.l(d).e
p===$&&B.d()
p=B.cB(E.ri,C.clp,B.c(B.k(p,"showcase.baglantiyiKopyala",u),u,u,u,u,u,u,u,u,u),new A.bDG(v,d),u)
x=B.l(d).e
x===$&&B.d()
w=y.p
return B.y(B.b([new A.adS(s,140,r,u),D.o,q,D.o,B.a5(D.iL,B.b([p,B.cB(C.aIB,u,B.c(B.k(x,"showcase.whatsappIlePaylas",u),u,u,u,u,u,u,u,u,u),new A.bDH(v,d),u)],w),D.y,u,8,8)],w),D.w,u,D.d,D.e,0,D.f)}}
var z=a.updateTypes([])
A.bvH.prototype={
$2(d,e){var x,w
for(x=e-1,w=this.a;x>=0;--x)w.push(D.h.NQ(d,x)&1)},
$S:185}
A.bvG.prototype={
$3(d,e,f){var x=this.a[e],w=f?1:0
x.$flags&2&&B.bx(x)
x[d]=w
w=this.b[e]
w.$flags&2&&B.bx(w)
w[d]=1},
$S:1898}
A.bvF.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o
for(x=this.b,w=this.a,v=-4;v<=4;++v)for(u=Math.abs(v),t=e+v,s=t>=0,r=t>=w,q=-4;q<=4;++q){p=d+q
if(p<0||p>=w||!s||r)continue
o=Math.abs(q)
o=o>u?o:u
x.$3(p,t,o!==2&&o!==4)}},
$S:185}
A.bvI.prototype={
$1(d){return(D.h.uM(this.a,d)&1)===1},
$S:56}
A.bvJ.prototype={
$1(d){return d.length},
$S:1899}
A.bvK.prototype={
$2(d,e){return d>e?d:e},
$S:72}
A.dyV.prototype={
$2(d,e){return d+e.a*e.b},
$S:1900}
A.bDG.prototype={
$0(){var x=0,w=B.q(y.H),v=this,u,t
var $async$$0=B.m(function(d,e){if(d===1)return B.n(e,w)
for(;;)switch(x){case 0:t=v.b
A.EG(t,"paylasim")
x=2
return B.h(B.kl(new B.jK(v.a.c)),$async$$0)
case 2:if(t.e!=null){u=B.l(t).e
u===$&&B.d()
B.ac(t,B.k(u,"showcase.baglantiKopyalandi",null))}return B.o(null,w)}})
return B.p($async$$0,w)},
$S:1}
A.bDH.prototype={
$0(){A.EG(this.b,"paylasim")
var x=this.a
B.wo("https://wa.me/?text="+B.kH(1,x.d+" "+x.c,D.aD,!0))},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.R,[A.bvE,A.ub])
x(B.e5,[A.bvH,A.bvF,A.bvK,A.dyV])
x(B.cX,[A.bvG,A.bvI,A.bvJ])
x(B.O,[A.adS,A.AK])
w(A.aWg,B.Hg)
x(B.db,[A.bDG,A.bDH])})()
B.cM(b.typeUniverse,JSON.parse('{"adS":{"O":[],"r":[]},"aWg":{"bs":[]},"Rh":{"bu":[],"bw":[],"r":[]},"AK":{"O":[],"r":[]}}'))
var y=(function rtii(){var x=B.S
return{n:x("z<+(F,F)>"),a:x("z<jw>"),p:x("z<r>"),t:x("z<F>"),D:x("aa<jw,F>"),s:x("Rh"),N:x("i"),E:x("jw"),S:x("F"),X:x("R?"),H:x("~")}})();(function constants(){var x=a.makeConstList
C.aEn=new B.V(62328,"MaterialIcons",!1)
C.aIB=new B.aI(C.aEn,18,null,null,null)
C.aSi=x([1,0,1,1,1,0,1,0,0,0,0],y.t)
C.b5o=x([0,0,0,0,1,0,1,1,1,0,1],y.t)
C.brS=new B.B(1,16)
C.aXa=x([C.brS],y.n)
C.cEm=new A.ub(10,C.aXa)
C.brT=new B.B(1,28)
C.aXb=x([C.brT],y.n)
C.cEf=new A.ub(16,C.aXb)
C.a5g=new B.B(1,44)
C.aXc=x([C.a5g],y.n)
C.cEl=new A.ub(26,C.aXc)
C.bs4=new B.B(2,32)
C.aXd=x([C.bs4],y.n)
C.cEn=new A.ub(18,C.aXd)
C.bs8=new B.B(2,43)
C.aXe=x([C.bs8],y.n)
C.cEh=new A.ub(24,C.aXe)
C.bsh=new B.B(4,27)
C.aXf=x([C.bsh],y.n)
C.cEk=new A.ub(16,C.aXf)
C.bsi=new B.B(4,31)
C.aXg=x([C.bsi],y.n)
C.cEg=new A.ub(18,C.aXg)
C.bs6=new B.B(2,38)
C.bs7=new B.B(2,39)
C.ba2=x([C.bs6,C.bs7],y.n)
C.cEj=new A.ub(22,C.ba2)
C.bse=new B.B(3,36)
C.bs5=new B.B(2,37)
C.aQQ=x([C.bse,C.bs5],y.n)
C.cEe=new A.ub(22,C.aQQ)
C.bsj=new B.B(4,43)
C.aR4=x([C.bsj,C.a5g],y.n)
C.cEi=new A.ub(26,C.aR4)
C.b5I=x([C.cEm,C.cEf,C.cEl,C.cEn,C.cEh,C.cEk,C.cEg,C.cEj,C.cEe,C.cEi],B.S("z<ub>"))
C.b64=x([D.mb,D.T7,D.T8,D.Tb,D.Te,D.Tf,D.T9,D.Ta,D.Tc,D.Td],B.S("z<u<F>>"))
C.clp=new B.e("share-copy",B.S("e<i>"))})()};
(a=>{a["+j50lFbKl6YSEuPQOvXcZeS2JVg="]=a.current})($__dart_deferred_initializers__);