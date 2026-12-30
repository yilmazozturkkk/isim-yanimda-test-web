((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
eKG(d){return new C.HD(d,null)},
eKH(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.b.ep(x,"fatura")
return w>=0&&w+1<x.length?B.b.gW(x[w+1].split("?")):""},
HD:function HD(d,e){this.c=d
this.a=e},
aQH:function aQH(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
cwZ:function cwZ(d,e){this.a=d
this.b=e},
cwX:function cwX(d){this.a=d},
cwY:function cwY(d,e){this.a=d
this.b=e},
cwW:function cwW(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[59],C)
D=c[239]
E=c[105]
F=c[81]
G=c[223]
H=c[154]
C.HD.prototype={
B(){return new C.aQH(new A.N(B.B,$.I()))}}
C.aQH.prototype={
U(){var x,w=this
w.a2()
if(w.d==null){x=w.c
x.toString
w.d=E.lq(x).b1v(w.a.c)}},
q(){var x=this.e
x.H$=$.I()
x.F$=0
this.N()},
n(d){var x=null,w=A.x(d)
return new A.bZ(A.W2(x,x,!0,x,x,!1,x,x,x,x,x,B.C4,x,x,x),A.fz(!0,A.cy(A.cE(new A.bO(G.N_,A.bL(new C.cwZ(this,w),this.d,y.k),x),x,x),x,B.m,x,x,B.L,x,x,B.a1),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.cwZ.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.l(d).e
x===$&&A.d()
x=new A.f7(A.k(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.ae4){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.l(d).e
u===$&&A.d()
t=y.e
t=A.y(A.b([new F.OD(w,s),B.v,A.a5(B.hY,A.b([v,A.bV(H.FB,D.cBO,A.c(A.k(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.cwX(x),s)],t),B.a9,s,8,10)],t),B.z,D.c2O,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.ae5){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.l(d).e
u===$&&A.d()
u=A.a1(s,B.k,!1,s,!0,B.n,s,A.a2(),v.e,s,s,s,s,s,2,A.X(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.k(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.m,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.c21,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.q,s,s,s,s)
t=A.l(d).e
t===$&&A.d()
v=A.y(A.b([x,B.ai,u,B.ai,new A.aZ(B.b3,s,s,A.az(!1,A.c(A.k(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.r,s,s,D.ca8,s,s,s,new C.cwY(v,d),s,s),s)],y.e),B.z,D.cwN,B.d,B.e,0,B.f)
x=v
break A}x=new A.bi(B.h1,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c9Z)
break A}return x},
$S:1902}
C.cwX.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.BO(F.ez3(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.cwY.prototype={
$0(){var x=this.a
return x.j(new C.cwW(x,this.b))},
$S:0}
C.cwW.prototype={
$0(){var x=this.a
x.d=E.lq(this.b).vZ(x.a.c,B.c.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.HD,A.C)
x(C.aQH,A.G)
x(C.cwZ,A.e5)
w(A.dc,[C.cwX,C.cwY,C.cwW])})()
A.cR(b.typeUniverse,JSON.parse('{"HD":{"C":[],"r":[]},"aQH":{"G":["HD"]}}'))
var y={h:A.S("z<j>"),e:A.S("z<r>"),k:A.S("Az"),a:A.S("e<j>")};(function constants(){D.c21=new A.e("public-invoice-taxid-field",y.a)
D.c2O=new A.e("public-invoice",y.a)
D.c9Z=new A.e("public-invoice-missing",y.a)
D.ca8=new A.e("public-invoice-taxid-submit",y.a)
D.cwN=new A.e("public-invoice-taxid",y.a)
D.cBO=new A.e("public-invoice-download",y.a)})()};
(a=>{a["BHXXZoV91YMT9xm1hpuAPtr3Fkc="]=a.current})($__dart_deferred_initializers__);