((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
euv(d){return new C.Gq(d,null)},
euw(d){var x=A.b((d==null?"":d).split("/"),y.h),w=B.c.fj(x,"fatura")
return w>=0&&w+1<x.length?B.c.gV(x[w+1].split("?")):""},
Gq:function Gq(d,e){this.c=d
this.a=e},
aRE:function aRE(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
cse:function cse(d,e){this.a=d
this.b=e},
csc:function csc(d){this.a=d},
csd:function csd(d,e){this.a=d
this.b=e},
csb:function csb(d,e){this.a=d
this.b=e}},D,E,F,G,H
A=c[0]
B=c[2]
C=a.updateHolder(c[52],C)
D=c[218]
E=c[92]
F=c[69]
G=c[208]
H=c[129]
C.Gq.prototype={
B(){return new C.aRE(new A.L(B.y,$.G()))}}
C.aRE.prototype={
X(){var x,w=this
w.a8()
if(w.d==null){x=w.c
x.toString
w.d=E.l2(x).aWK(w.a.c)}},
q(){var x=this.e
x.G$=$.G()
x.E$=0
this.P()},
p(d){var x=null,w=A.x(d)
return A.ce(A.U9(x,x,!0,x,x,!1,x,x,x,x,x,B.Cc,x,x,x),x,A.fN(!0,A.cw(A.cG(new A.bO(G.MI,A.bV(new C.cse(this,w),this.d,y.k),x),x,x),x,B.l,x,x,B.K,x,x,B.a2),!0,B.A,!0,!0),x,x)}}
var z=a.updateTypes([])
C.cse.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=e.b
A:{if(r==null){x=A.j(d).e
x===$&&A.d()
x=new A.hf(A.i(x,"einvoice.faturaAciliyor",s),s)
break A}x={}
x.a=null
if(r instanceof A.aby){w=r.a
x.a=w
v=A.c(A.a("Bu sayfa \xc7\u0131nar Yan\u0131mda g\xf6r\xfcnt\xfcleme ba\u011flant\u0131s\u0131d\u0131r; G\u0130B do\u011frulama adresi de\u011fildir. Resm\xee do\u011frulama i\xe7in fatura numaras\u0131 ve ETTN ile G\u0130B e-Ar\u015fiv sorgulama hizmetini veya al\u0131c\u0131 olarak kendi e-Fatura gelen kutunuzu kullan\u0131n.",s),s,s,s,s,s,this.b.ok.Q,s,s,s)
u=A.j(d).e
u===$&&A.d()
t=y.e
t=A.z(A.b([new F.N9(w,s),B.v,A.a4(B.jR,A.b([v,A.c7(H.Fw,D.cFn,A.c(A.i(u,"einvoice.goruntulemeKopyasiniIndir",s),s,s,s,s,s,s,s,s,s),new C.csc(x),s)],t),B.aa,s,8,10)],t),B.B,D.c9i,B.d,B.e,0,B.f)
x=t
break A}if(r instanceof A.abz){x=A.c(A.a("Faturay\u0131 g\xf6rmek i\xe7in al\u0131c\u0131 VKN veya TCKN bilgisini girin.",s),s,s,s,s,s,this.b.ok.w,s,s,s)
v=this.a
u=A.j(d).e
u===$&&A.d()
u=A.Z(s,B.j,!1,s,!0,B.m,s,A.a_(),v.e,s,s,s,s,s,2,A.V(s,s,s,s,s,s,s,s,!0,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.i(u,"einvoice.vknTckn",s),s,!0,!0,!1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),B.l,!0,s,s,!0,s,!1,s,B.t,s,s,s,D.c8z,s,B.a6,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.o,s,B.q,s,s,s,s)
t=A.j(d).e
t===$&&A.d()
v=A.z(A.b([x,B.an,u,B.an,new A.b7(B.b_,s,s,A.aC(!1,A.c(A.i(t,"einvoice.goruntule",s),s,s,s,s,s,s,s,s,s),B.u,s,s,D.cfS,s,s,s,new C.csd(v,d),s,s),s)],y.e),B.B,D.cAJ,B.d,B.e,0,B.f)
x=v
break A}x=new A.br(B.jk,A.a("Fatura bulunamad\u0131. Ba\u011flant\u0131 ge\xe7ersiz, s\xfcresi dolmu\u015f veya d\xfczenleyen taraf\u0131ndan iptal edilmi\u015f olabilir.",s),s,D.cfK)
break A}return x},
$S:1794}
C.csc.prototype={
$0(){var x=this.a.a,w=x.e
if(w==null)w="fatura"
A.AM(F.ejm(x),w+".html","text/html;charset=utf-8")
return!0},
$S:0}
C.csd.prototype={
$0(){var x=this.a
return x.j(new C.csb(x,this.b))},
$S:0}
C.csb.prototype={
$0(){var x=this.a
x.d=E.l2(this.b).wj(x.a.c,B.b.t(x.e.a.a))},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.Gq,A.E)
x(C.aRE,A.F)
x(C.cse,A.ez)
w(A.dG,[C.csc,C.csd,C.csb])})()
A.db(b.typeUniverse,JSON.parse('{"Gq":{"E":[],"r":[]},"aRE":{"F":["Gq"]}}'))
var y={h:A.U("y<l>"),e:A.U("y<r>"),k:A.U("zz"),a:A.U("e<l>")};(function constants(){D.c8z=new A.e("public-invoice-taxid-field",y.a)
D.c9i=new A.e("public-invoice",y.a)
D.cfK=new A.e("public-invoice-missing",y.a)
D.cfS=new A.e("public-invoice-taxid-submit",y.a)
D.cAJ=new A.e("public-invoice-taxid",y.a)
D.cFn=new A.e("public-invoice-download",y.a)})()};
(a=>{a["MwO5v6sQxS03tOzxOCM/q3YXTWA="]=a.current})($__dart_deferred_initializers__);