((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
f9R(d){var y=new A.e9y(d)
if(y.$1(C.Vc))return"image/png"
if(y.$1(C.Ty))return"image/jpeg"
if(y.$1(C.TQ)&&y.$2(C.TR,8))return"image/webp"
if(y.$1(C.UC))return"application/pdf"
return null},
exS(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.Cm(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.Cm(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.f9R(e)
if(y==null)return new A.Cm(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.c.th(x,".")
q=w<0
v=q?"":C.c.bf(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.a_D.h(0,y)
break}if(!u)return new A.Cm(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.eFm()
t=C.fM.aWr(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.Cm(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.c.a5(d,0,w)
u=B.a_("[^A-Za-z0-9_-]",!0,!1)
s=B.at(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.c.a5(s,0,40)
return new A.a6X(y,s+"."+B.f(D.a_D.h(0,y)))},
bap:function bap(){},
a6X:function a6X(d,e){this.a=d
this.b=e},
Cm:function Cm(d){this.a=d},
e9y:function e9y(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[92],A)
D=c[309]
E=c[310]
A.bap.prototype={}
A.a6X.prototype={}
A.Cm.prototype={}
var z=a.updateTypes([])
A.e9y.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1998};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.bap,B.R)
x(A.bap,[A.a6X,A.Cm])
y(A.e9y,B.cY)})();(function constants(){D.a_D=new B.aE(E.a10,["png","jpg","webp","pdf"],B.S("aE<j,j>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"fhG","eFm",()=>B.a_("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["Ymy9U2b5XNzBJQA2sGo0disOWiA="]=a.current})($__dart_deferred_initializers__);