((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
eIy(d){return new C.Hs(d,null)},
eIz(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.ep(x,"fatura")
return w>=0&&w+1<x.length?B.c.gW(x[w+1].split("?")):""},
Hs:function Hs(d,e){this.c=d
this.a=e},
aQc:function aQc(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
cvN:function cvN(d,e){this.a=d
this.b=e},
cvL:function cvL(d){this.a=d},
cvM:function cvM(d,e){this.a=d
this.b=e},
cvK:function cvK(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[59],C)
D=c[240]
E=c[105]
F=c[81]
G=c[229]
H=c[155]
C.Hs.prototype={
B(){return new C.aQc(new A.M(B.A,$.I()))}}
C.aQc.prototype={
T(){var x,w=this
w.a3()
if(w.d==null){x=w.c
x.toString
w.d=E.ln(x).b13(w.a.c)}},
q(){var x=this.e
x.H$=$.I()
x.E$=0
this.N()},
n(d){var x=null,w=A.x(d)
return new A.c_(A.VO(x,x,!0,x,x,!1,x,x,x,x,x,B.BE,x,x,x),A.fK(!0,A.cy(A.cE(new A.bQ(G.Mm,A.bR(new C.cvN(this,w),this.d,y.k),x),x,x),x,B.m,x,x,B.L,x,x,B.a1),!0,B.B,!0,!0),x,x)}}
var z=a.updateTypes([])
C.cvN.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.l(d).e
x===$&&A.d()
x=new A.fa(A.k(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.adI){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.l(d).e
u===$&&A.d()
t=y.e
t=A.y(A.b([new F.Op(w,s),B.v,A.a5(B.hP,A.b([v,A.bV(H.F3,D.cAs,A.c(A.k(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.cvL(x),s)],t),B.a9,s,8,10)],t),B.z,D.c1L,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.adJ){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.l(d).e
u===$&&A.d()
u=A.a_(s,B.k,!1,s,!0,B.n,s,A.a0(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.k(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.m,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.c1_,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.q,s,s,s,s)
t=A.l(d).e
t===$&&A.d()
v=A.y(A.b([x,B.aj,u,B.aj,new A.aY(B.b1,s,s,A.ax(!1,A.c(A.k(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.r,s,s,D.c93,s,s,s,new C.cvM(v,d),s,s),s)],y.e),B.z,D.cvw,B.d,B.e,0,B.f)
x=v
break A}x=new A.bj(B.hv,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c8U)
break A}return x},
$S:1894}
C.cvL.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.BF(F.ex2(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.cvM.prototype={
$0(){var x=this.a
return x.j(new C.cvK(x,this.b))},
$S:0}
C.cvK.prototype={
$0(){var x=this.a
x.d=E.ln(this.b).vY(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Hs,A.C)
x(C.aQc,A.E)
x(C.cvN,A.e5)
w(A.db,[C.cvL,C.cvM,C.cvK])})()
A.cM(b.typeUniverse,JSON.parse('{"Hs":{"C":[],"r":[]},"aQc":{"E":["Hs"]}}'))
var y={h:A.S("z<i>"),e:A.S("z<r>"),k:A.S("Ar"),a:A.S("e<i>")};(function constants(){D.c1_=new A.e("public-invoice-taxid-field",y.a)
D.c1L=new A.e("public-invoice",y.a)
D.c8U=new A.e("public-invoice-missing",y.a)
D.c93=new A.e("public-invoice-taxid-submit",y.a)
D.cvw=new A.e("public-invoice-taxid",y.a)
D.cAs=new A.e("public-invoice-download",y.a)})()};
(a=>{a["y0MGXPHhvrQVAu+75K0KsBlymC4="]=a.current})($__dart_deferred_initializers__);