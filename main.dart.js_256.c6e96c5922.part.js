((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
esk(d){return new C.GD(d,null)},
esl(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.ec(x,"fatura")
return w>=0&&w+1<x.length?B.c.gW(x[w+1].split("?")):""},
GD:function GD(d,e){this.c=d
this.a=e},
aN1:function aN1(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
cnY:function cnY(d,e){this.a=d
this.b=e},
cnW:function cnW(d){this.a=d},
cnX:function cnX(d,e){this.a=d
this.b=e},
cnV:function cnV(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[55],C)
D=c[224]
E=c[94]
F=c[71]
G=c[214]
H=c[133]
C.GD.prototype={
B(){return new C.aN1(new A.M(B.y,$.H()))}}
C.aN1.prototype={
V(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=E.l9(x).aXL(w.a.c)}},
q(){var x=this.e
x.H$=$.H()
x.E$=0
this.P()},
n(d){var x=null,w=A.x(d)
return A.ca(A.Us(x,x,!0,x,x,!1,x,x,x,x,x,B.AV,x,x,x),x,A.fM(!0,A.cq(A.cH(new A.bO(G.Lo,A.bV(new C.cnY(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.K,x,x,B.Z),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.cnY.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.j(d).e
x===$&&A.d()
x=new A.hc(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.abM){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.j(d).e
u===$&&A.d()
t=y.e
t=A.y(A.b([new F.Nn(w,s),B.v,A.a5(B.jt,A.b([v,A.c9(H.Ee,D.crY,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.cnW(x),s)],t),B.a9,s,8,10)],t),B.B,D.bWD,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.abN){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.j(d).e
u===$&&A.d()
u=A.Z(s,B.j,!1,s,!0,B.m,s,A.a_(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.t,s,s,s,D.bVU,s,B.a6,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.j(d).e
t===$&&A.d()
v=A.y(A.b([x,B.ak,u,B.ak,new A.b6(B.aY,s,s,A.aB(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.u,s,s,D.c2i,s,s,s,new C.cnX(v,d),s,s),s)],y.e),B.B,D.cnh,B.d,B.e,0,B.f)
x=v
break A}x=new A.bt(B.iW,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c28)
break A}return x},
$S:1812}
C.cnW.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.AZ(F.ehb(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.cnX.prototype={
$0(){var x=this.a
return x.j(new C.cnV(x,this.b))},
$S:0}
C.cnV.prototype={
$0(){var x=this.a
x.d=E.l9(this.b).vp(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.GD,A.D)
x(C.aN1,A.F)
x(C.cnY,A.es)
w(A.dy,[C.cnW,C.cnX,C.cnV])})()
A.d3(b.typeUniverse,JSON.parse('{"GD":{"D":[],"r":[]},"aN1":{"F":["GD"]}}'))
var y={h:A.T("z<k>"),e:A.T("z<r>"),k:A.T("zP"),a:A.T("e<k>")};(function constants(){D.bVU=new A.e("public-invoice-taxid-field",y.a)
D.bWD=new A.e("public-invoice",y.a)
D.c28=new A.e("public-invoice-missing",y.a)
D.c2i=new A.e("public-invoice-taxid-submit",y.a)
D.cnh=new A.e("public-invoice-taxid",y.a)
D.crY=new A.e("public-invoice-download",y.a)})()};
(a=>{a["gmCHXp8OD9QBNEBHLkJydChtjeo="]=a.current})($__dart_deferred_initializers__);