((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
f6z(d){var y=new A.e6X(d)
if(y.$1(C.Ux))return"image/png"
if(y.$1(C.ST))return"image/jpeg"
if(y.$1(C.Ta)&&y.$2(C.Tb,8))return"image/webp"
if(y.$1(C.TX))return"application/pdf"
return null},
ev8(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.Cc(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.Cc(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.f6z(e)
if(y==null)return new A.Cc(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.b.vI(x,".")
q=w<0
v=q?"":C.b.bh(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.ZY.h(0,y)
break}if(!u)return new A.Cc(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.eCC()
t=C.fz.aVZ(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.Cc(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.b.a5(d,0,w)
u=B.a2("[^A-Za-z0-9_-]",!0,!1)
s=B.at(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.b.a5(s,0,40)
return new A.a6w(y,s+"."+B.f(D.ZY.h(0,y)))},
b9w:function b9w(){},
a6w:function a6w(d,e){this.a=d
this.b=e},
Cc:function Cc(d){this.a=d},
e6X:function e6X(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[92],A)
D=c[311]
E=c[312]
A.b9w.prototype={}
A.a6w.prototype={}
A.Cc.prototype={}
var z=a.updateTypes([])
A.e6X.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1982};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.b9w,B.R)
x(A.b9w,[A.a6w,A.Cc])
y(A.e6X,B.cX)})();(function constants(){D.ZY=new B.aE(E.a0k,["png","jpg","webp","pdf"],B.S("aE<j,j>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"fel","eCC",()=>B.a2("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["mIPQHIN53soXjb4b4v0RfKWojHc="]=a.current})($__dart_deferred_initializers__);