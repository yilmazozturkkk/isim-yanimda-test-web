((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
f_C(d){var y=new A.e0D(d)
if(y.$1(C.Ul))return"image/png"
if(y.$1(C.SI))return"image/jpeg"
if(y.$1(C.T_)&&y.$2(C.T0,8))return"image/webp"
if(y.$1(C.TL))return"application/pdf"
return null},
eoE(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.BZ(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.BZ(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.f_C(e)
if(y==null)return new A.BZ(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.b.vy(x,".")
q=w<0
v=q?"":C.b.bh(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.ZM.h(0,y)
break}if(!u)return new A.BZ(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.ew2()
t=C.fx.aTS(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.BZ(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.b.a4(d,0,w)
u=B.a2("[^A-Za-z0-9_-]",!0,!1)
s=B.ap(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.b.a4(s,0,40)
return new A.a5S(y,s+"."+B.f(D.ZM.h(0,y)))},
b8g:function b8g(){},
a5S:function a5S(d,e){this.a=d
this.b=e},
BZ:function BZ(d){this.a=d},
e0D:function e0D(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[87],A)
D=c[297]
E=c[298]
A.b8g.prototype={}
A.a5S.prototype={}
A.BZ.prototype={}
var z=a.updateTypes([])
A.e0D.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1960};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.b8g,B.R)
x(A.b8g,[A.a5S,A.BZ])
y(A.e0D,B.d0)})();(function constants(){D.ZM=new B.aF(E.a02,["png","jpg","webp","pdf"],B.T("aF<j,j>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"f7o","ew2",()=>B.a2("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["BGaEHDDdRDywB1LgencCxEsBQBo="]=a.current})($__dart_deferred_initializers__);