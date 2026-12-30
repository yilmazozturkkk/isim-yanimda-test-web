((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
eHR(d){return new C.Hp(d,null)},
eHS(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.ep(x,"fatura")
return w>=0&&w+1<x.length?B.c.gW(x[w+1].split("?")):""},
Hp:function Hp(d,e){this.c=d
this.a=e},
aQ0:function aQ0(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
cvi:function cvi(d,e){this.a=d
this.b=e},
cvg:function cvg(d){this.a=d},
cvh:function cvh(d,e){this.a=d
this.b=e},
cvf:function cvf(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[59],C)
D=c[241]
E=c[105]
F=c[81]
G=c[229]
H=c[150]
C.Hp.prototype={
B(){return new C.aQ0(new A.M(B.A,$.I()))}}
C.aQ0.prototype={
T(){var x,w=this
w.a3()
if(w.d==null){x=w.c
x.toString
w.d=E.ln(x).b1_(w.a.c)}},
q(){var x=this.e
x.F$=$.I()
x.E$=0
this.N()},
n(d){var x=null,w=A.x(d)
return new A.c_(A.VL(x,x,!0,x,x,!1,x,x,x,x,x,B.BA,x,x,x),A.fK(!0,A.cx(A.cE(new A.bQ(G.Mg,A.bR(new C.cvi(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.K,x,x,B.a0),!0,B.B,!0,!0),x,x)}}
var z=a.updateTypes([])
C.cvi.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.l(d).e
x===$&&A.d()
x=new A.fa(A.k(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.adB){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.l(d).e
u===$&&A.d()
t=y.e
t=A.y(A.b([new F.Ol(w,s),B.w,A.a5(B.iK,A.b([v,A.bX(H.EX,D.czW,A.c(A.k(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.cvg(x),s)],t),B.aa,s,8,10)],t),B.z,D.c1m,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.adC){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.l(d).e
u===$&&A.d()
u=A.a_(s,B.k,!1,s,!0,B.n,s,A.a0(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.k(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.c0B,s,B.a6,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.q,s,s,s,s)
t=A.l(d).e
t===$&&A.d()
v=A.y(A.b([x,B.aj,u,B.aj,new A.aY(B.b_,s,s,A.ax(!1,A.c(A.k(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.t,s,s,D.c8E,s,s,s,new C.cvh(v,d),s,s),s)],y.e),B.z,D.cv1,B.d,B.e,0,B.f)
x=v
break A}x=new A.bj(B.jk,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c8u)
break A}return x},
$S:1886}
C.cvg.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.BD(F.ewl(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.cvh.prototype={
$0(){var x=this.a
return x.j(new C.cvf(x,this.b))},
$S:0}
C.cvf.prototype={
$0(){var x=this.a
x.d=E.ln(this.b).vW(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Hp,A.C)
x(C.aQ0,A.E)
x(C.cvi,A.e5)
w(A.db,[C.cvg,C.cvh,C.cvf])})()
A.cM(b.typeUniverse,JSON.parse('{"Hp":{"C":[],"r":[]},"aQ0":{"E":["Hp"]}}'))
var y={h:A.S("z<j>"),e:A.S("z<r>"),k:A.S("Aq"),a:A.S("e<j>")};(function constants(){D.c0B=new A.e("public-invoice-taxid-field",y.a)
D.c1m=new A.e("public-invoice",y.a)
D.c8u=new A.e("public-invoice-missing",y.a)
D.c8E=new A.e("public-invoice-taxid-submit",y.a)
D.cv1=new A.e("public-invoice-taxid",y.a)
D.czW=new A.e("public-invoice-download",y.a)})()};
(a=>{a["QG8mPwyDv8eUcgshyCOTsB+Brv0="]=a.current})($__dart_deferred_initializers__);