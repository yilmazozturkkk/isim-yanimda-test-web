((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
evM(d){return new C.Gt(d,null)},
evN(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.fn(x,"fatura")
return w>=0&&w+1<x.length?B.c.gV(x[w+1].split("?")):""},
Gt:function Gt(d,e){this.c=d
this.a=e},
aRL:function aRL(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
csu:function csu(d,e){this.a=d
this.b=e},
css:function css(d){this.a=d},
cst:function cst(d,e){this.a=d
this.b=e},
csr:function csr(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[52],C)
D=c[219]
E=c[92]
F=c[69]
G=c[209]
H=c[130]
C.Gt.prototype={
B(){return new C.aRL(new A.L(B.y,$.F()))}}
C.aRL.prototype={
Y(){var x,w=this
w.a8()
if(w.d==null){x=w.c
x.toString
w.d=E.kZ(x).aWE(w.a.c)}},
q(){var x=this.e
x.F$=$.F()
x.E$=0
this.R()},
p(d){var x=null,w=A.x(d)
return A.ce(A.Ua(x,x,!0,x,x,!1,x,x,x,x,x,B.C7,x,x,x),x,A.fL(!0,A.cw(A.cG(new A.bP(G.Mt,A.bV(new C.csu(this,w),this.d,y.k),x),x,x),x,B.m,x,x,B.L,x,x,B.a3),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.csu.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.j(d).e
x===$&&A.d()
x=new A.hd(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.abD){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.j(d).e
u===$&&A.d()
t=y.e
t=A.y(A.b([new F.Ne(w,s),B.v,A.a4(B.jO,A.b([v,A.c7(H.Fr,D.cFF,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.css(x),s)],t),B.ab,s,8,10)],t),B.B,D.c9g,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.abE){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.j(d).e
u===$&&A.d()
u=A.Z(s,B.k,!1,s,!0,B.j,s,A.a_(),v.e,s,s,s,s,s,2,A.W(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.m,!0,s,s,!0,s,!1,s,B.u,s,s,s,D.c8v,s,B.a7,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.r,s,s,s,s)
t=A.j(d).e
t===$&&A.d()
v=A.y(A.b([x,B.an,u,B.an,new A.b7(B.b_,s,s,A.ap(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.q,s,s,D.cfU,s,s,s,new C.cst(v,d),s,s),s)],y.e),B.B,D.cAX,B.d,B.e,0,B.f)
x=v
break A}x=new A.bs(B.jh,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.cfM)
break A}return x},
$S:1786}
C.css.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.AO(F.ekJ(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.cst.prototype={
$0(){var x=this.a
return x.j(new C.csr(x,this.b))},
$S:0}
C.csr.prototype={
$0(){var x=this.a
x.d=E.kZ(this.b).wi(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Gt,A.E)
x(C.aRL,A.G)
x(C.csu,A.ex)
w(A.dH,[C.css,C.cst,C.csr])})()
A.db(b.typeUniverse,JSON.parse('{"Gt":{"E":[],"r":[]},"aRL":{"G":["Gt"]}}'))
var y={h:A.V("z<l>"),e:A.V("z<r>"),k:A.V("zA"),a:A.V("e<l>")};(function constants(){D.c8v=new A.e("public-invoice-taxid-field",y.a)
D.c9g=new A.e("public-invoice",y.a)
D.cfM=new A.e("public-invoice-missing",y.a)
D.cfU=new A.e("public-invoice-taxid-submit",y.a)
D.cAX=new A.e("public-invoice-taxid",y.a)
D.cFF=new A.e("public-invoice-download",y.a)})()};
(a=>{a["DznekCJ1W2gmgdHjIwemu87ylBU="]=a.current})($__dart_deferred_initializers__);