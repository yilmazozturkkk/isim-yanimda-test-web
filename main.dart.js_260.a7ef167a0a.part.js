((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
eYX(d){var y=new A.e_8(d)
if(y.$1(C.Uf))return"image/png"
if(y.$1(C.SC))return"image/jpeg"
if(y.$1(C.SU)&&y.$2(C.SV,8))return"image/webp"
if(y.$1(C.TF))return"application/pdf"
return null},
en3(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.BV(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.BV(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.eYX(e)
if(y==null)return new A.BV(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.b.vx(x,".")
q=w<0
v=q?"":C.b.bh(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.ZG.h(0,y)
break}if(!u)return new A.BV(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.euu()
t=C.fv.aTo(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.BV(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.b.a4(d,0,w)
u=B.a3("[^A-Za-z0-9_-]",!0,!1)
s=B.ap(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.b.a4(s,0,40)
return new A.a5L(y,s+"."+B.f(D.ZG.h(0,y)))},
b7Q:function b7Q(){},
a5L:function a5L(d,e){this.a=d
this.b=e},
BV:function BV(d){this.a=d},
e_8:function e_8(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[87],A)
D=c[302]
E=c[303]
A.b7Q.prototype={}
A.a5L.prototype={}
A.BV.prototype={}
var z=a.updateTypes([])
A.e_8.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1945};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.b7Q,B.R)
x(A.b7Q,[A.a5L,A.BV])
y(A.e_8,B.cX)})();(function constants(){D.ZG=new B.aF(E.a_V,["png","jpg","webp","pdf"],B.T("aF<k,k>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"f5G","euu",()=>B.a3("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["ueMyZ7bSIlOmJ2qcwm93QHfwZjE="]=a.current})($__dart_deferred_initializers__);