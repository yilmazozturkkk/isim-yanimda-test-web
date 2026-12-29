((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
eZH(d){var y=new A.e_O(d)
if(y.$1(C.Uh))return"image/png"
if(y.$1(C.SE))return"image/jpeg"
if(y.$1(C.SW)&&y.$2(C.SX,8))return"image/webp"
if(y.$1(C.TH))return"application/pdf"
return null},
enM(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.BV(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.BV(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.eZH(e)
if(y==null)return new A.BV(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.b.vy(x,".")
q=w<0
v=q?"":C.b.bh(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.ZI.h(0,y)
break}if(!u)return new A.BV(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.evc()
t=C.fv.aTA(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.BV(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.b.a4(d,0,w)
u=B.a3("[^A-Za-z0-9_-]",!0,!1)
s=B.ap(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.b.a4(s,0,40)
return new A.a5O(y,s+"."+B.f(D.ZI.h(0,y)))},
b83:function b83(){},
a5O:function a5O(d,e){this.a=d
this.b=e},
BV:function BV(d){this.a=d},
e_O:function e_O(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[87],A)
D=c[302]
E=c[303]
A.b83.prototype={}
A.a5O.prototype={}
A.BV.prototype={}
var z=a.updateTypes([])
A.e_O.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1948};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.b83,B.R)
x(A.b83,[A.a5O,A.BV])
y(A.e_O,B.cX)})();(function constants(){D.ZI=new B.aF(E.a_Z,["png","jpg","webp","pdf"],B.T("aF<j,j>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"f6r","evc",()=>B.a3("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["jpW09MDiKwbIkGkmrdphtG9Y04E="]=a.current})($__dart_deferred_initializers__);