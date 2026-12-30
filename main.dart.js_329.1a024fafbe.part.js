((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
b4O(d){var x,w=A.b([],y.x)
y.d.a(d)
x=J.N(d==null?C.K:d)
while(x.k())w.push(A.f(x.gu()))
return w},
egJ(d){var x,w=d.h(0,"bilgi")
A:{if(y.B.b(w)){x=A.ap(w,y.w,y.b)
break A}x=C.a3
break A}return x},
egI(d){var x=d.h(0,"alerjenler")
return B.b4O(x==null?d.h(0,"alerjen"):x)},
ee9(d){var x,w,v,u,t=A.b([],y.x)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.v)(d),++w){v=d[w]
u=B.ayW().h(0,v)
t.push(u==null?v:u)}return C.c.D(t,", ")},
egN(){var x=null,w=y.w
return A.j(["enerji",A.a("Enerji",x),"protein",A.a("Protein",x),"karbonhidrat",A.a("Karbonhidrat",x),"yag",A.a("Ya\u011f",x),"seker",A.a("\u015eeker",x),"tuz",A.a("Tuz",x)],w,w)},
eyb(){var x=y.w
return A.j(["olcum",A.a("\xf6l\xe7\xfcm",null),"uretici",A.a("\xfcretici bilgisi",null),"tahmin",A.a("tahmin, kesin de\u011fil",null)],x,x)},
eyc(d,e){var x,w="deger",v=B.egN().h(0,e.h(0,"ad")),u=A.l(d).e
u===$&&A.d()
x=A.b8(e.h(0,w))
return A.f(v)+" "+E.rN(u,x,J.t(e.h(0,w),C.i.dL(A.b8(e.h(0,w))))?0:1)+" "+A.f(D.a_s.h(0,e.h(0,"ad")))+" ("+A.f(B.eyb().h(0,e.h(0,"kaynak")))+")"},
Yy:function Yy(d,e,f){this.c=d
this.d=e
this.a=f},
ayW(){var x=null,w=y.w
return A.j(["gluten",A.a("Gluten",x),"crustaceans",A.a("Kabuklular",x),"eggs",A.a("Yumurta",x),"fish",A.a("Bal\u0131k",x),"peanuts",A.a("Yer f\u0131st\u0131\u011f\u0131",x),"soy",A.a("Soya",x),"milk",A.a("S\xfct",x),"nuts",A.a("Sert kabuklu yemi\u015f",x),"celery",A.a("Kereviz",x),"mustard",A.a("Hardal",x),"sesame",A.a("Susam",x),"sulphites",A.a("S\xfclfit",x),"lupin",A.a("Ac\u0131 bakla",x),"molluscs",A.a("Yumu\u015fak\xe7alar",x)],w,w)}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[121],B)
D=c[220]
E=c[144]
B.Yy.prototype={
n(d){var x,w,v,u,t=null,s="porsiyon",r=this.c,q=B.egJ(r),p=B.egI(r),o=J.t(q.h(0,"alerjen_dogrulandi"),!0),n=B.b4O(q.h(0,"bulasma")),m=A.b([],y.k),l=y.d.a(q.h(0,"besin"))
l=J.N(l==null?C.K:l)
x=y.B
w=y.w
v=y.b
while(l.k())m.push(A.ap(x.a(l.gu()),w,v))
l=A.b([],y.x)
if(J.t(r.h(0,"vegan"),!0))l.push(A.a("Vegan",t))
else if(J.t(r.h(0,"vejetaryen"),!0))l.push(A.a("Vejetaryen",t))
if(p.length===0&&this.d)l.push(o?A.a("Listedeki alerjenleri i\xe7ermez (i\u015fletme beyan\u0131)",t):A.a("Alerjen bilgisi verilmemi\u015f",t))
if(p.length!==0)l.push(A.a("Alerjen: {x}",A.j(["x",B.ee9(p)],w,y.q)))
if(n.length!==0)l.push(A.a("Bula\u015fma riski: {x}",A.j(["x",B.ee9(n)],w,y.q)))
if(q.h(0,s)!=null)l.push(A.a("Porsiyon: {x}",A.j(["x",q.h(0,s)],w,y.q)))
for(r=m.length,u=0;u<m.length;m.length===r||(0,A.v)(m),++u)l.push(B.eyc(d,m[u]))
if(l.length===0)return C.U
return A.c(C.c.D(l," \xb7 "),t,t,t,t,t,A.x(d).ok.Q,t,t,t)}}
var z=a.updateTypes([]);(function inheritance(){var x=a.inherit
x(B.Yy,A.O)})()
A.cQ(b.typeUniverse,JSON.parse('{"Yy":{"O":[],"r":[]}}'))
var y={k:A.S("z<L<i,@>>"),x:A.S("z<i>"),B:A.S("L<@,@>"),w:A.S("i"),b:A.S("@"),d:A.S("u<@>?"),q:A.S("R?")};(function constants(){D.bjC={enerji:0,protein:1,karbonhidrat:2,yag:3,seker:4,tuz:5}
D.a_s=new A.aE(D.bjC,["kcal","g","g","g","g","g"],A.S("aE<i,i>"))})()};
(a=>{a["I45KUYfKPlpi2AuK67b0P0KhMtI="]=a.current})($__dart_deferred_initializers__);