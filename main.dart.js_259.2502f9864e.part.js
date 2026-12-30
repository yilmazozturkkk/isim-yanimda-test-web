((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
f0w(d){var y=new A.e1u(d)
if(y.$1(C.Um))return"image/png"
if(y.$1(C.SJ))return"image/jpeg"
if(y.$1(C.T0)&&y.$2(C.T1,8))return"image/webp"
if(y.$1(C.TM))return"application/pdf"
return null},
epw(d,e){var y,x,w,v,u,t,s,r=null,q=e.length
if(q===0)return new A.C4(B.a("Dosya bo\u015f.",r))
if(q>5242880)return new A.C4(B.a("Dosya 5 MB s\u0131n\u0131r\u0131n\u0131 a\u015f\u0131yor.",r))
y=A.f0w(e)
if(y==null)return new A.C4(B.a("Yaln\u0131zca PNG, JPEG, WEBP g\xf6rsel ya da PDF y\xfckleyebilirsiniz.",r))
x=d.toLowerCase()
w=C.b.vA(x,".")
q=w<0
v=q?"":C.b.bh(x,w+1)
switch(y){case"image/jpeg":u=v==="jpg"||v==="jpeg"
break
default:u=v===D.ZN.h(0,y)
break}if(!u)return new A.C4(B.a("Dosya uzant\u0131s\u0131 i\xe7eri\u011fiyle uyu\u015fmuyor; dosya y\xfcklenmedi.",r))
if(y==="application/pdf"){u=$.ewX()
t=C.fy.aUc(e,!0)
u=u.b.test(t)}else u=!1
if(u)return new A.C4(B.a("PDF \xe7al\u0131\u015ft\u0131r\u0131labilir i\xe7erik (betik, g\xf6m\xfcl\xfc dosya ya da otomatik eylem) bar\u0131nd\u0131r\u0131yor; g\xfcvenlik nedeniyle y\xfcklenmedi.",r))
q=q?d:C.b.a4(d,0,w)
u=B.a2("[^A-Za-z0-9_-]",!0,!1)
s=B.aq(q,u,"_")
if(s.length===0)s="ek"
if(s.length>40)s=C.b.a4(s,0,40)
return new A.a6_(y,s+"."+B.f(D.ZN.h(0,y)))},
b8v:function b8v(){},
a6_:function a6_(d,e){this.a=d
this.b=e},
C4:function C4(d){this.a=d},
e1u:function e1u(d){this.a=d}},D,E
B=c[0]
C=c[2]
A=a.updateHolder(c[87],A)
D=c[298]
E=c[299]
A.b8v.prototype={}
A.a6_.prototype={}
A.C4.prototype={}
var z=a.updateTypes([])
A.e1u.prototype={
$2(d,e){var y,x=this.a,w=d.length
if(x.length<e+w)return!1
for(y=0;y<w;++y)if(x[e+y]!==d[y])return!1
return!0},
$1(d){return this.$2(d,0)},
$S:1962};(function inheritance(){var y=a.inherit,x=a.inheritMany
y(A.b8v,B.R)
x(A.b8v,[A.a6_,A.C4])
y(A.e1u,B.cY)})();(function constants(){D.ZN=new B.aF(E.a03,["png","jpg","webp","pdf"],B.T("aF<i,i>"))})();(function lazyInitializers(){var y=a.lazyFinal
y($,"f8i","ewX",()=>B.a2("/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA|RichMedia|XFA|SubmitForm)\\b",!0,!1))})()};
(a=>{a["QBC6AG1SRSpjjsb+akHUEb31X2M="]=a.current})($__dart_deferred_initializers__);