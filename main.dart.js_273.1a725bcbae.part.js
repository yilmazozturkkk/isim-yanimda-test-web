((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
eBf(d){return new C.Ha(d,null)},
eBg(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.ez(x,"fatura")
return w>=0&&w+1<x.length?B.c.gV(x[w+1].split("?")):""},
Ha:function Ha(d,e){this.c=d
this.a=e},
aOU:function aOU(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
ctb:function ctb(d,e){this.a=d
this.b=e},
ct9:function ct9(d){this.a=d},
cta:function cta(d,e){this.a=d
this.b=e},
ct8:function ct8(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[57],C)
D=c[230]
E=c[99]
F=c[77]
G=c[219]
H=c[142]
C.Ha.prototype={
B(){return new C.aOU(new A.L(B.y,$.H()))}}
C.aOU.prototype={
T(){var x,w=this
w.a5()
if(w.d==null){x=w.c
x.toString
w.d=E.lc(x).aZS(w.a.c)}},
q(){var x=this.e
x.G$=$.H()
x.F$=0
this.N()},
n(d){var x=null,w=A.x(d)
return new A.c6(A.Vc(x,x,!0,x,x,!1,x,x,x,x,x,B.Bt,x,x,x),A.fN(!0,A.cr(A.cD(new A.bQ(G.M6,A.bT(new C.ctb(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.L,x,x,B.a0),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.ctb.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.k(d).e
x===$&&A.d()
x=new A.fT(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.acQ){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.k(d).e
u===$&&A.d()
t=y.e
t=A.y(A.b([new F.O_(w,s),B.v,A.a4(B.jC,A.b([v,A.c7(H.EQ,D.cx2,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.ct9(x),s)],t),B.a9,s,8,10)],t),B.B,D.c_y,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.acR){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.k(d).e
u===$&&A.d()
u=A.Z(s,B.k,!1,s,!0,B.n,s,A.a0(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.bZO,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.q,s,s,s,s)
t=A.k(d).e
t===$&&A.d()
v=A.y(A.b([x,B.aj,u,B.aj,new A.b3(B.aZ,s,s,A.aC(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.t,s,s,D.c6x,s,s,s,new C.cta(v,d),s,s),s)],y.e),B.B,D.csd,B.d,B.e,0,B.f)
x=v
break A}x=new A.bp(B.ja,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.c6n)
break A}return x},
$S:1865}
C.ct9.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.Bo(F.epQ(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.cta.prototype={
$0(){var x=this.a
return x.j(new C.ct8(x,this.b))},
$S:0}
C.ct8.prototype={
$0(){var x=this.a
x.d=E.lc(this.b).vM(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Ha,A.D)
x(C.aOU,A.F)
x(C.ctb,A.el)
w(A.ds,[C.ct9,C.cta,C.ct8])})()
A.cW(b.typeUniverse,JSON.parse('{"Ha":{"D":[],"r":[]},"aOU":{"F":["Ha"]}}'))
var y={h:A.T("z<j>"),e:A.T("z<r>"),k:A.T("Ac"),a:A.T("e<j>")};(function constants(){D.bZO=new A.e("public-invoice-taxid-field",y.a)
D.c_y=new A.e("public-invoice",y.a)
D.c6n=new A.e("public-invoice-missing",y.a)
D.c6x=new A.e("public-invoice-taxid-submit",y.a)
D.csd=new A.e("public-invoice-taxid",y.a)
D.cx2=new A.e("public-invoice-download",y.a)})()};
(a=>{a["4p7b4fLMfSP2NFXo6YZao2siOSA="]=a.current})($__dart_deferred_initializers__);