((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
erS(d){return new C.GA(d,null)},
erT(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.ew(x,"fatura")
return w>=0&&w+1<x.length?B.c.gX(x[w+1].split("?")):""},
GA:function GA(d,e){this.c=d
this.a=e},
aMW:function aMW(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
cnQ:function cnQ(d,e){this.a=d
this.b=e},
cnO:function cnO(d){this.a=d},
cnP:function cnP(d,e){this.a=d
this.b=e},
cnN:function cnN(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[55],C)
D=c[224]
E=c[94]
F=c[72]
G=c[214]
H=c[133]
C.GA.prototype={
B(){return new C.aMW(new A.M(B.y,$.H()))}}
C.aMW.prototype={
V(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=E.l6(x).aXp(w.a.c)}},
q(){var x=this.e
x.H$=$.H()
x.G$=0
this.P()},
n(d){var x=null,w=A.x(d)
return A.ca(A.Uq(x,x,!0,x,x,!1,x,x,x,x,x,B.AV,x,x,x),x,A.fK(!0,A.cp(A.cH(new A.bO(G.Lm,A.bV(new C.cnQ(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.K,x,x,B.Z),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.cnQ.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.j(d).e
x===$&&A.d()
x=new A.hb(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.abJ){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.j(d).e
u===$&&A.d()
t=y.e
t=A.z(A.b([new F.Nj(w,s),B.v,A.a4(B.jt,A.b([v,A.c9(H.Ec,D.crD,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.cnO(x),s)],t),B.a9,s,8,10)],t),B.B,D.bWo,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.abK){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.j(d).e
u===$&&A.d()
u=A.Y(s,B.j,!1,s,!0,B.n,s,A.Z(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.t,s,s,s,D.bVF,s,B.a6,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.j(d).e
t===$&&A.d()
v=A.z(A.b([x,B.aj,u,B.aj,new A.b6(B.aX,s,s,A.aC(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.u,s,s,D.c22,s,s,s,new C.cnP(v,d),s,s),s)],y.e),B.B,D.cmZ,B.d,B.e,0,B.f)
x=v
break A}x=new A.bt(B.iW,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c1T)
break A}return x},
$S:1811}
C.cnO.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.AX(F.egH(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.cnP.prototype={
$0(){var x=this.a
return x.j(new C.cnN(x,this.b))},
$S:0}
C.cnN.prototype={
$0(){var x=this.a
x.d=E.l6(this.b).vo(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.GA,A.D)
x(C.aMW,A.F)
x(C.cnQ,A.ep)
w(A.dx,[C.cnO,C.cnP,C.cnN])})()
A.d1(b.typeUniverse,JSON.parse('{"GA":{"D":[],"r":[]},"aMW":{"F":["GA"]}}'))
var y={h:A.T("y<k>"),e:A.T("y<r>"),k:A.T("zM"),a:A.T("e<k>")};(function constants(){D.bVF=new A.e("public-invoice-taxid-field",y.a)
D.bWo=new A.e("public-invoice",y.a)
D.c1T=new A.e("public-invoice-missing",y.a)
D.c22=new A.e("public-invoice-taxid-submit",y.a)
D.cmZ=new A.e("public-invoice-taxid",y.a)
D.crD=new A.e("public-invoice-download",y.a)})()};
(a=>{a["qVNrl00A0ynyybsjW0rkeB/oQCE="]=a.current})($__dart_deferred_initializers__);