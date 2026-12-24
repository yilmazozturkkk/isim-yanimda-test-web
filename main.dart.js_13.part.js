((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
dSc(d){return new C.DE(d,null)},
dSd(d){var x=A.a((d==null?"":d).split("/"),y.h),w=B.c.fi(x,"fatura")
return w>=0&&w+1<x.length?B.c.gZ(x[w+1].split("?")):""},
DE:function DE(d,e){this.c=d
this.a=e},
aKv:function aKv(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
c8q:function c8q(d,e){this.a=d
this.b=e},
c8o:function c8o(d){this.a=d},
c8p:function c8p(d,e){this.a=d
this.b=e},
c8n:function c8n(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[42],C)
D=c[164]
E=c[68]
F=c[54]
G=c[148]
H=c[87]
C.DE.prototype={
B(){return new C.aKv(new A.L(B.y,$.D()))}}
C.aKv.prototype={
a_(){var x,w=this
w.ab()
if(w.d==null){x=w.c
x.toString
w.d=E.jZ(x).aO_(w.a.c)}},
n(){var x=this.e
x.J$=$.D()
x.H$=0
this.T()},
p(d){var x=null,w=A.t(d)
return A.c4(A.cI(x,x,!0,x,x,!1,x,x,x,x,x,B.p_,x,x),x,A.f0(!0,A.cy(A.cC(new A.bS(G.L_,A.bV(new C.c8q(this,w),this.d,y.k),x),x,x),x,B.m,x,B.K,x,x,B.a3),!0,B.A,!0,!0),x,x,x)}}
var z=a.updateTypes([])
C.c8q.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.i(d).e
x===$&&A.b()
x=new A.i9(A.f(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.a6M){w=r.a
x.a=w
v=A.c("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.i(d).e
u===$&&A.b()
t=y.e
t=A.y(A.a([new F.Kg(w,s),B.w,A.ai(B.zc,A.a([v,A.cD(H.DO,D.crX,A.c(A.f(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.c8o(x),s)],t),B.ap,s,8,10)],t),B.D,D.c1K,B.d,B.e,0,B.h)
x=t
break A}if(r instanceof A.a6N){x=A.c("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.i(d).e
u===$&&A.b()
u=A.Y(s,B.l,!1,s,!0,B.k,s,A.Z(),v.e,s,s,s,s,s,2,A.X(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.f(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.m,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.c10,s,B.a5,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.i(d).e
t===$&&A.b()
v=A.y(A.a([x,B.ah,u,B.ah,new A.bo(B.aX,s,s,A.au(!1,A.c(A.f(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.p,s,s,D.c7f,s,s,s,new C.c8p(v,d),s,s),s)],y.e),B.D,D.coa,B.d,B.e,0,B.h)
x=v
break A}x=D.biP
break A}return x},
$S:1580}
C.c8o.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.Zr(F.dIp(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.c8p.prototype={
$0(){var x=this.a
return x.j(new C.c8n(x,this.b))},
$S:0}
C.c8n.prototype={
$0(){var x=this.a
x.d=E.jZ(this.b).vG(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.DE,A.C)
x(C.aKv,A.F)
x(C.c8q,A.em)
w(A.dI,[C.c8o,C.c8p,C.c8n])})()
A.dD(b.typeUniverse,JSON.parse('{"DE":{"C":[],"j":[]},"aKv":{"F":["DE"]}}'))
var y={h:A.V("w<k>"),e:A.V("w<j>"),k:A.V("x6"),a:A.V("d<k>")};(function constants(){D.c78=new A.d("public-invoice-missing",y.a)
D.biP=new A.bI(B.ir,"Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",null,D.c78)
D.c10=new A.d("public-invoice-taxid-field",y.a)
D.c1K=new A.d("public-invoice",y.a)
D.c7f=new A.d("public-invoice-taxid-submit",y.a)
D.coa=new A.d("public-invoice-taxid",y.a)
D.crX=new A.d("public-invoice-download",y.a)})()};
(a=>{a["1PXHUQQ518Fs/ql43PZhVNEaqtg="]=a.current})($__dart_deferred_initializers__);