((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
eAU(d){return new C.H6(d,null)},
eAV(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.ez(x,"fatura")
return w>=0&&w+1<x.length?B.c.gV(x[w+1].split("?")):""},
H6:function H6(d,e){this.c=d
this.a=e},
aOS:function aOS(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
ct5:function ct5(d,e){this.a=d
this.b=e},
ct3:function ct3(d){this.a=d},
ct4:function ct4(d,e){this.a=d
this.b=e},
ct2:function ct2(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[57],C)
D=c[230]
E=c[99]
F=c[77]
G=c[219]
H=c[142]
C.H6.prototype={
B(){return new C.aOS(new A.L(B.y,$.H()))}}
C.aOS.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=E.la(x).aZN(w.a.c)}},
q(){var x=this.e
x.G$=$.H()
x.F$=0
this.N()},
n(d){var x=null,w=A.x(d)
return new A.c6(A.Vc(x,x,!0,x,x,!1,x,x,x,x,x,B.Bq,x,x,x),A.fM(!0,A.cr(A.cD(new A.bQ(G.M2,A.bS(new C.ct5(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.L,x,x,B.a0),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.ct5.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.k(d).e
x===$&&A.d()
x=new A.fS(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.acP){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.k(d).e
u===$&&A.d()
t=y.e
t=A.y(A.b([new F.NY(w,s),B.v,A.a4(B.jB,A.b([v,A.c7(H.EP,D.cwa,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.ct3(x),s)],t),B.a9,s,8,10)],t),B.B,D.bZI,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.acQ){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.k(d).e
u===$&&A.d()
u=A.Z(s,B.j,!1,s,!0,B.n,s,A.a0(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.bYY,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.q,s,s,s,s)
t=A.k(d).e
t===$&&A.d()
v=A.y(A.b([x,B.aj,u,B.aj,new A.b3(B.aZ,s,s,A.aC(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.t,s,s,D.c5G,s,s,s,new C.ct4(v,d),s,s),s)],y.e),B.B,D.crl,B.d,B.e,0,B.f)
x=v
break A}x=new A.bp(B.j9,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c5w)
break A}return x},
$S:1861}
C.ct3.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.Bl(F.epu(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.ct4.prototype={
$0(){var x=this.a
return x.j(new C.ct2(x,this.b))},
$S:0}
C.ct2.prototype={
$0(){var x=this.a
x.d=E.la(this.b).vM(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.H6,A.D)
x(C.aOS,A.F)
x(C.ct5,A.el)
w(A.dr,[C.ct3,C.ct4,C.ct2])})()
A.cV(b.typeUniverse,JSON.parse('{"H6":{"D":[],"r":[]},"aOS":{"F":["H6"]}}'))
var y={h:A.T("z<j>"),e:A.T("z<r>"),k:A.T("A9"),a:A.T("e<j>")};(function constants(){D.bYY=new A.e("public-invoice-taxid-field",y.a)
D.bZI=new A.e("public-invoice",y.a)
D.c5w=new A.e("public-invoice-missing",y.a)
D.c5G=new A.e("public-invoice-taxid-submit",y.a)
D.crl=new A.e("public-invoice-taxid",y.a)
D.cwa=new A.e("public-invoice-download",y.a)})()};
(a=>{a["lBy2Y+E8TC5OyDsQ55dFiMEDldI="]=a.current})($__dart_deferred_initializers__);