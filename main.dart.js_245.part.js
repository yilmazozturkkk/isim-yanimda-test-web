((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
ewa(d){return new C.Gu(d,null)},
ewb(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.fn(x,"fatura")
return w>=0&&w+1<x.length?B.c.gW(x[w+1].split("?")):""},
Gu:function Gu(d,e){this.c=d
this.a=e},
aRR:function aRR(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
csD:function csD(d,e){this.a=d
this.b=e},
csB:function csB(d){this.a=d},
csC:function csC(d,e){this.a=d
this.b=e},
csA:function csA(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[52],C)
D=c[219]
E=c[92]
F=c[69]
G=c[209]
H=c[130]
C.Gu.prototype={
B(){return new C.aRR(new A.L(B.y,$.F()))}}
C.aRR.prototype={
Y(){var x,w=this
w.a8()
if(w.d==null){x=w.c
x.toString
w.d=E.l1(x).aWH(w.a.c)}},
q(){var x=this.e
x.F$=$.F()
x.E$=0
this.R()},
p(d){var x=null,w=A.x(d)
return A.ce(A.Ue(x,x,!0,x,x,!1,x,x,x,x,x,B.Ca,x,x,x),x,A.fL(!0,A.cw(A.cG(new A.bO(G.My,A.bV(new C.csD(this,w),this.d,y.k),x),x,x),x,B.m,x,x,B.L,x,x,B.a3),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.csD.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.j(d).e
x===$&&A.d()
x=new A.hd(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.abH){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.j(d).e
u===$&&A.d()
t=y.e
t=A.z(A.b([new F.Ng(w,s),B.v,A.a5(B.jP,A.b([v,A.c7(H.Fu,D.cG0,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.csB(x),s)],t),B.ab,s,8,10)],t),B.B,D.c9A,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.abI){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.j(d).e
u===$&&A.d()
u=A.Z(s,B.k,!1,s,!0,B.j,s,A.a_(),v.e,s,s,s,s,s,2,A.X(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.m,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.c8P,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.r,s,s,s,s)
t=A.j(d).e
t===$&&A.d()
v=A.z(A.b([x,B.an,u,B.an,new A.b7(B.b_,s,s,A.ap(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.q,s,s,D.cgf,s,s,s,new C.csC(v,d),s,s),s)],y.e),B.B,D.cBi,B.d,B.e,0,B.f)
x=v
break A}x=new A.bs(B.ji,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.cg7)
break A}return x},
$S:1789}
C.csB.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.AO(F.el2(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.csC.prototype={
$0(){var x=this.a
return x.j(new C.csA(x,this.b))},
$S:0}
C.csA.prototype={
$0(){var x=this.a
x.d=E.l1(this.b).wi(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Gu,A.E)
x(C.aRR,A.G)
x(C.csD,A.ex)
w(A.dH,[C.csB,C.csC,C.csA])})()
A.db(b.typeUniverse,JSON.parse('{"Gu":{"E":[],"r":[]},"aRR":{"G":["Gu"]}}'))
var y={h:A.V("y<l>"),e:A.V("y<r>"),k:A.V("zA"),a:A.V("e<l>")};(function constants(){D.c8P=new A.e("public-invoice-taxid-field",y.a)
D.c9A=new A.e("public-invoice",y.a)
D.cg7=new A.e("public-invoice-missing",y.a)
D.cgf=new A.e("public-invoice-taxid-submit",y.a)
D.cBi=new A.e("public-invoice-taxid",y.a)
D.cG0=new A.e("public-invoice-download",y.a)})()};
(a=>{a["Ppd3HX4LzBjUN2icPKWNVfPAPnw="]=a.current})($__dart_deferred_initializers__);