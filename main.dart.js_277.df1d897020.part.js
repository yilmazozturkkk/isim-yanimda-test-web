((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
f7o(d){var y=new A.e7C(d)
if(y.$1(C.UD))return"image/png"
if(y.$1(C.T0))return"image/jpeg"
if(y.$1(C.Ti)&&y.$2(C.Tj,8))return"image/webp"
if(y.$1(C.U4))return"application/pdf"
return null},
evQ(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.Ce(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.Ce(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.f7o(e)
if(y==null)return new A.Ce(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.b.vJ(x,".")
q=w<0
v=q?"":C.b.bj(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.a_3.h(0,y)
break}if(!u)return new A.Ce(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.eDi()
t=C.fB.aW_(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.Ce(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.b.a5(d,0,w)
u=B.a1("[^A-Za-z0-9_-]",!0,!1)
s=B.at(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.b.a5(s,0,40)
return new A.a6D(y,s+"."+B.f(D.a_3.h(0,y)))},
b9O:function b9O(){},
a6D:function a6D(d,e){this.a=d
this.b=e},
Ce:function Ce(d){this.a=d},
e7C:function e7C(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[92],A)
D=c[310]
E=c[311]
A.b9O.prototype={}
A.a6D.prototype={}
A.Ce.prototype={}
var z=a.updateTypes([])
A.e7C.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1990};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.b9O,B.R)
x(A.b9O,[A.a6D,A.Ce])
y(A.e7C,B.cX)})();(function constants(){D.a_3=new B.aE(E.a0q,["png","jpg","webp","pdf"],B.S("aE<i,i>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"ffa","eDi",()=>B.a1("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["+DCqCal1wQPurE1PWRBYP+q89l0="]=a.current})($__dart_deferred_initializers__);