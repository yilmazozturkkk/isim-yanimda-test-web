((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
eto(d){return new C.GF(d,null)},
etp(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.ew(x,"fatura")
return w>=0&&w+1<x.length?B.c.gX(x[w+1].split("?")):""},
GF:function GF(d,e){this.c=d
this.a=e},
aNe:function aNe(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
coA:function coA(d,e){this.a=d
this.b=e},
coy:function coy(d){this.a=d},
coz:function coz(d,e){this.a=d
this.b=e},
cox:function cox(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[56],C)
D=c[228]
E=c[95]
F=c[74]
G=c[218]
H=c[137]
C.GF.prototype={
B(){return new C.aNe(new A.M(B.y,$.H()))}}
C.aNe.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=E.l7(x).aXA(w.a.c)}},
q(){var x=this.e
x.H$=$.H()
x.F$=0
this.O()},
n(d){var x=null,w=A.x(d)
return A.c8(A.Uy(x,x,!0,x,x,!1,x,x,x,x,x,B.B3,x,x,x),x,A.fG(!0,A.cq(A.cE(new A.bO(G.LC,A.bV(new C.coA(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.K,x,x,B.Z),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.coA.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.j(d).e
x===$&&A.d()
x=new A.hd(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.abT){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.j(d).e
u===$&&A.d()
t=y.e
t=A.z(A.b([new F.Nr(w,s),B.w,A.a4(B.jt,A.b([v,A.c7(H.Eo,D.ct9,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.coy(x),s)],t),B.a9,s,8,10)],t),B.B,D.bXE,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.abU){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.j(d).e
u===$&&A.d()
u=A.Z(s,B.k,!1,s,!0,B.n,s,A.a_(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.t,s,s,s,D.bWU,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.j(d).e
t===$&&A.d()
v=A.z(A.b([x,B.aj,u,B.aj,new A.b3(B.aX,s,s,A.aC(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.u,s,s,D.c3p,s,s,s,new C.coz(v,d),s,s),s)],y.e),B.B,D.cot,B.d,B.e,0,B.f)
x=v
break A}x=new A.bt(B.iX,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c3f)
break A}return x},
$S:1812}
C.coy.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.B1(F.eic(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.coz.prototype={
$0(){var x=this.a
return x.j(new C.cox(x,this.b))},
$S:0}
C.cox.prototype={
$0(){var x=this.a
x.d=E.l7(this.b).vq(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.GF,A.D)
x(C.aNe,A.F)
x(C.coA,A.ei)
w(A.dn,[C.coy,C.coz,C.cox])})()
A.cV(b.typeUniverse,JSON.parse('{"GF":{"D":[],"r":[]},"aNe":{"F":["GF"]}}'))
var y={h:A.T("y<k>"),e:A.T("y<r>"),k:A.T("zR"),a:A.T("e<k>")};(function constants(){D.bWU=new A.e("public-invoice-taxid-field",y.a)
D.bXE=new A.e("public-invoice",y.a)
D.c3f=new A.e("public-invoice-missing",y.a)
D.c3p=new A.e("public-invoice-taxid-submit",y.a)
D.cot=new A.e("public-invoice-taxid",y.a)
D.ct9=new A.e("public-invoice-download",y.a)})()};
(a=>{a["uaLPgA82jJ9I+0f7boDQeoCFUt8="]=a.current})($__dart_deferred_initializers__);