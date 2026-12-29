((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
ezG(d){return new C.H4(d,null)},
ezH(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.ez(x,"fatura")
return w>=0&&w+1<x.length?B.c.gX(x[w+1].split("?")):""},
H4:function H4(d,e){this.c=d
this.a=e},
aOA:function aOA(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
csG:function csG(d,e){this.a=d
this.b=e},
csE:function csE(d){this.a=d},
csF:function csF(d,e){this.a=d
this.b=e},
csD:function csD(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[57],C)
D=c[234]
E=c[99]
F=c[77]
G=c[223]
H=c[143]
C.H4.prototype={
B(){return new C.aOA(new A.L(B.y,$.H()))}}
C.aOA.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=E.l9(x).aZo(w.a.c)}},
q(){var x=this.e
x.G$=$.H()
x.F$=0
this.N()},
m(d){var x=null,w=A.x(d)
return new A.c6(A.V9(x,x,!0,x,x,!1,x,x,x,x,x,B.Bo,x,x,x),A.fL(!0,A.cr(A.cC(new A.bP(G.LX,A.bS(new C.csG(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.K,x,x,B.a_),!0,B.B,!0,!0),x,x)}}
var z=a.updateTypes([])
C.csG.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.j(d).e
x===$&&A.d()
x=new A.fQ(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.acJ){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.j(d).e
u===$&&A.d()
t=y.e
t=A.y(A.b([new F.NV(w,s),B.v,A.a4(B.jz,A.b([v,A.c7(H.EL,D.cvO,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.csE(x),s)],t),B.a9,s,8,10)],t),B.A,D.bZt,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.acK){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.j(d).e
u===$&&A.d()
u=A.Z(s,B.j,!1,s,!0,B.n,s,A.a_(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.t,s,s,s,D.bYJ,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.j(d).e
t===$&&A.d()
v=A.y(A.b([x,B.aj,u,B.aj,new A.b3(B.aY,s,s,A.aC(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.u,s,s,D.c5q,s,s,s,new C.csF(v,d),s,s),s)],y.e),B.A,D.cr1,B.d,B.e,0,B.f)
x=v
break A}x=new A.bp(B.j6,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c5g)
break A}return x},
$S:1851}
C.csE.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.Bj(F.eog(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.csF.prototype={
$0(){var x=this.a
return x.j(new C.csD(x,this.b))},
$S:0}
C.csD.prototype={
$0(){var x=this.a
x.d=E.l9(this.b).vL(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.H4,A.D)
x(C.aOA,A.F)
x(C.csG,A.ek)
w(A.dm,[C.csE,C.csF,C.csD])})()
A.cV(b.typeUniverse,JSON.parse('{"H4":{"D":[],"r":[]},"aOA":{"F":["H4"]}}'))
var y={h:A.T("z<k>"),e:A.T("z<r>"),k:A.T("A5"),a:A.T("e<k>")};(function constants(){D.bYJ=new A.e("public-invoice-taxid-field",y.a)
D.bZt=new A.e("public-invoice",y.a)
D.c5g=new A.e("public-invoice-missing",y.a)
D.c5q=new A.e("public-invoice-taxid-submit",y.a)
D.cr1=new A.e("public-invoice-taxid",y.a)
D.cvO=new A.e("public-invoice-download",y.a)})()};
(a=>{a["9x835t7G6JqbIRTgs4qIg6D3g5s="]=a.current})($__dart_deferred_initializers__);