function Iw(t,e){for(var n=0;n<e.length;n++){const r=e[n];if(typeof r!="string"&&!Array.isArray(r)){for(const i in r)if(i!=="default"&&!(i in t)){const o=Object.getOwnPropertyDescriptor(r,i);o&&Object.defineProperty(t,i,o.get?o:{enumerable:!0,get:()=>r[i]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();function Dw(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}function ri(t){if(t.__esModule)return t;var e=t.default;if(typeof e=="function"){var n=function r(){return this instanceof r?Reflect.construct(e,arguments,this.constructor):e.apply(this,arguments)};n.prototype=e.prototype}else n={};return Object.defineProperty(n,"__esModule",{value:!0}),Object.keys(t).forEach(function(r){var i=Object.getOwnPropertyDescriptor(t,r);Object.defineProperty(n,r,i.get?i:{enumerable:!0,get:function(){return t[r]}})}),n}var p_={exports:{}},Vu={},m_={exports:{}},je={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ll=Symbol.for("react.element"),Nw=Symbol.for("react.portal"),Uw=Symbol.for("react.fragment"),kw=Symbol.for("react.strict_mode"),Ow=Symbol.for("react.profiler"),Fw=Symbol.for("react.provider"),zw=Symbol.for("react.context"),Bw=Symbol.for("react.forward_ref"),Vw=Symbol.for("react.suspense"),Hw=Symbol.for("react.memo"),Gw=Symbol.for("react.lazy"),Cg=Symbol.iterator;function Ww(t){return t===null||typeof t!="object"?null:(t=Cg&&t[Cg]||t["@@iterator"],typeof t=="function"?t:null)}var g_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},v_=Object.assign,y_={};function Vs(t,e,n){this.props=t,this.context=e,this.refs=y_,this.updater=n||g_}Vs.prototype.isReactComponent={};Vs.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Vs.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function __(){}__.prototype=Vs.prototype;function Gp(t,e,n){this.props=t,this.context=e,this.refs=y_,this.updater=n||g_}var Wp=Gp.prototype=new __;Wp.constructor=Gp;v_(Wp,Vs.prototype);Wp.isPureReactComponent=!0;var Ag=Array.isArray,x_=Object.prototype.hasOwnProperty,$p={current:null},S_={key:!0,ref:!0,__self:!0,__source:!0};function w_(t,e,n){var r,i={},o=null,s=null;if(e!=null)for(r in e.ref!==void 0&&(s=e.ref),e.key!==void 0&&(o=""+e.key),e)x_.call(e,r)&&!S_.hasOwnProperty(r)&&(i[r]=e[r]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];i.children=l}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)i[r]===void 0&&(i[r]=a[r]);return{$$typeof:ll,type:t,key:o,ref:s,props:i,_owner:$p.current}}function $w(t,e){return{$$typeof:ll,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function jp(t){return typeof t=="object"&&t!==null&&t.$$typeof===ll}function jw(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Rg=/\/+/g;function tf(t,e){return typeof t=="object"&&t!==null&&t.key!=null?jw(""+t.key):e.toString(36)}function Rc(t,e,n,r,i){var o=typeof t;(o==="undefined"||o==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(o){case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case ll:case Nw:s=!0}}if(s)return s=t,i=i(s),t=r===""?"."+tf(s,0):r,Ag(i)?(n="",t!=null&&(n=t.replace(Rg,"$&/")+"/"),Rc(i,e,n,"",function(c){return c})):i!=null&&(jp(i)&&(i=$w(i,n+(!i.key||s&&s.key===i.key?"":(""+i.key).replace(Rg,"$&/")+"/")+t)),e.push(i)),1;if(s=0,r=r===""?".":r+":",Ag(t))for(var a=0;a<t.length;a++){o=t[a];var l=r+tf(o,a);s+=Rc(o,e,n,l,i)}else if(l=Ww(t),typeof l=="function")for(t=l.call(t),a=0;!(o=t.next()).done;)o=o.value,l=r+tf(o,a++),s+=Rc(o,e,n,l,i);else if(o==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return s}function Dl(t,e,n){if(t==null)return t;var r=[],i=0;return Rc(t,r,"","",function(o){return e.call(n,o,i++)}),r}function Xw(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var mn={current:null},Pc={transition:null},Yw={ReactCurrentDispatcher:mn,ReactCurrentBatchConfig:Pc,ReactCurrentOwner:$p};function M_(){throw Error("act(...) is not supported in production builds of React.")}je.Children={map:Dl,forEach:function(t,e,n){Dl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Dl(t,function(){e++}),e},toArray:function(t){return Dl(t,function(e){return e})||[]},only:function(t){if(!jp(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};je.Component=Vs;je.Fragment=Uw;je.Profiler=Ow;je.PureComponent=Gp;je.StrictMode=kw;je.Suspense=Vw;je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Yw;je.act=M_;je.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=v_({},t.props),i=t.key,o=t.ref,s=t._owner;if(e!=null){if(e.ref!==void 0&&(o=e.ref,s=$p.current),e.key!==void 0&&(i=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)x_.call(e,l)&&!S_.hasOwnProperty(l)&&(r[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];r.children=a}return{$$typeof:ll,type:t.type,key:i,ref:o,props:r,_owner:s}};je.createContext=function(t){return t={$$typeof:zw,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Fw,_context:t},t.Consumer=t};je.createElement=w_;je.createFactory=function(t){var e=w_.bind(null,t);return e.type=t,e};je.createRef=function(){return{current:null}};je.forwardRef=function(t){return{$$typeof:Bw,render:t}};je.isValidElement=jp;je.lazy=function(t){return{$$typeof:Gw,_payload:{_status:-1,_result:t},_init:Xw}};je.memo=function(t,e){return{$$typeof:Hw,type:t,compare:e===void 0?null:e}};je.startTransition=function(t){var e=Pc.transition;Pc.transition={};try{t()}finally{Pc.transition=e}};je.unstable_act=M_;je.useCallback=function(t,e){return mn.current.useCallback(t,e)};je.useContext=function(t){return mn.current.useContext(t)};je.useDebugValue=function(){};je.useDeferredValue=function(t){return mn.current.useDeferredValue(t)};je.useEffect=function(t,e){return mn.current.useEffect(t,e)};je.useId=function(){return mn.current.useId()};je.useImperativeHandle=function(t,e,n){return mn.current.useImperativeHandle(t,e,n)};je.useInsertionEffect=function(t,e){return mn.current.useInsertionEffect(t,e)};je.useLayoutEffect=function(t,e){return mn.current.useLayoutEffect(t,e)};je.useMemo=function(t,e){return mn.current.useMemo(t,e)};je.useReducer=function(t,e,n){return mn.current.useReducer(t,e,n)};je.useRef=function(t){return mn.current.useRef(t)};je.useState=function(t){return mn.current.useState(t)};je.useSyncExternalStore=function(t,e,n){return mn.current.useSyncExternalStore(t,e,n)};je.useTransition=function(){return mn.current.useTransition()};je.version="18.3.1";m_.exports=je;var k=m_.exports;const ao=Dw(k),Sh=Iw({__proto__:null,default:ao},[k]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qw=k,Kw=Symbol.for("react.element"),Zw=Symbol.for("react.fragment"),Qw=Object.prototype.hasOwnProperty,Jw=qw.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,eM={key:!0,ref:!0,__self:!0,__source:!0};function E_(t,e,n){var r,i={},o=null,s=null;n!==void 0&&(o=""+n),e.key!==void 0&&(o=""+e.key),e.ref!==void 0&&(s=e.ref);for(r in e)Qw.call(e,r)&&!eM.hasOwnProperty(r)&&(i[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)i[r]===void 0&&(i[r]=e[r]);return{$$typeof:Kw,type:t,key:o,ref:s,props:i,_owner:Jw.current}}Vu.Fragment=Zw;Vu.jsx=E_;Vu.jsxs=E_;p_.exports=Vu;var q=p_.exports,wh={},T_={exports:{}},Fn={},b_={exports:{}},C_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(P,H){var Y=P.length;P.push(H);e:for(;0<Y;){var ae=Y-1>>>1,ye=P[ae];if(0<i(ye,H))P[ae]=H,P[Y]=ye,Y=ae;else break e}}function n(P){return P.length===0?null:P[0]}function r(P){if(P.length===0)return null;var H=P[0],Y=P.pop();if(Y!==H){P[0]=Y;e:for(var ae=0,ye=P.length,Ue=ye>>>1;ae<Ue;){var z=2*(ae+1)-1,le=P[z],he=z+1,ue=P[he];if(0>i(le,Y))he<ye&&0>i(ue,le)?(P[ae]=ue,P[he]=Y,ae=he):(P[ae]=le,P[z]=Y,ae=z);else if(he<ye&&0>i(ue,Y))P[ae]=ue,P[he]=Y,ae=he;else break e}}return H}function i(P,H){var Y=P.sortIndex-H.sortIndex;return Y!==0?Y:P.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;t.unstable_now=function(){return o.now()}}else{var s=Date,a=s.now();t.unstable_now=function(){return s.now()-a}}var l=[],c=[],u=1,d=null,h=3,p=!1,g=!1,v=!1,m=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,y=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(P){for(var H=n(c);H!==null;){if(H.callback===null)r(c);else if(H.startTime<=P)r(c),H.sortIndex=H.expirationTime,e(l,H);else break;H=n(c)}}function x(P){if(v=!1,_(P),!g)if(n(l)!==null)g=!0,ee(C);else{var H=n(c);H!==null&&Z(x,H.startTime-P)}}function C(P,H){g=!1,v&&(v=!1,f(R),R=-1),p=!0;var Y=h;try{for(_(H),d=n(l);d!==null&&(!(d.expirationTime>H)||P&&!I());){var ae=d.callback;if(typeof ae=="function"){d.callback=null,h=d.priorityLevel;var ye=ae(d.expirationTime<=H);H=t.unstable_now(),typeof ye=="function"?d.callback=ye:d===n(l)&&r(l),_(H)}else r(l);d=n(l)}if(d!==null)var Ue=!0;else{var z=n(c);z!==null&&Z(x,z.startTime-H),Ue=!1}return Ue}finally{d=null,h=Y,p=!1}}var T=!1,M=null,R=-1,E=5,S=-1;function I(){return!(t.unstable_now()-S<E)}function V(){if(M!==null){var P=t.unstable_now();S=P;var H=!0;try{H=M(!0,P)}finally{H?L():(T=!1,M=null)}}else T=!1}var L;if(typeof y=="function")L=function(){y(V)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,G=W.port2;W.port1.onmessage=V,L=function(){G.postMessage(null)}}else L=function(){m(V,0)};function ee(P){M=P,T||(T=!0,L())}function Z(P,H){R=m(function(){P(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(P){P.callback=null},t.unstable_continueExecution=function(){g||p||(g=!0,ee(C))},t.unstable_forceFrameRate=function(P){0>P||125<P?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<P?Math.floor(1e3/P):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(P){switch(h){case 1:case 2:case 3:var H=3;break;default:H=h}var Y=h;h=H;try{return P()}finally{h=Y}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(P,H){switch(P){case 1:case 2:case 3:case 4:case 5:break;default:P=3}var Y=h;h=P;try{return H()}finally{h=Y}},t.unstable_scheduleCallback=function(P,H,Y){var ae=t.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?ae+Y:ae):Y=ae,P){case 1:var ye=-1;break;case 2:ye=250;break;case 5:ye=1073741823;break;case 4:ye=1e4;break;default:ye=5e3}return ye=Y+ye,P={id:u++,callback:H,priorityLevel:P,startTime:Y,expirationTime:ye,sortIndex:-1},Y>ae?(P.sortIndex=Y,e(c,P),n(l)===null&&P===n(c)&&(v?(f(R),R=-1):v=!0,Z(x,Y-ae))):(P.sortIndex=ye,e(l,P),g||p||(g=!0,ee(C))),P},t.unstable_shouldYield=I,t.unstable_wrapCallback=function(P){var H=h;return function(){var Y=h;h=H;try{return P.apply(this,arguments)}finally{h=Y}}}})(C_);b_.exports=C_;var tM=b_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nM=k,On=tM;function ce(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var A_=new Set,Na={};function bo(t,e){As(t,e),As(t+"Capture",e)}function As(t,e){for(Na[t]=e,t=0;t<e.length;t++)A_.add(e[t])}var Kr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Mh=Object.prototype.hasOwnProperty,rM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Pg={},Lg={};function iM(t){return Mh.call(Lg,t)?!0:Mh.call(Pg,t)?!1:rM.test(t)?Lg[t]=!0:(Pg[t]=!0,!1)}function oM(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function sM(t,e,n,r){if(e===null||typeof e>"u"||oM(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function gn(t,e,n,r,i,o,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=o,this.removeEmptyString=s}var Qt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Qt[t]=new gn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Qt[e]=new gn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Qt[t]=new gn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Qt[t]=new gn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Qt[t]=new gn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Qt[t]=new gn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Qt[t]=new gn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Qt[t]=new gn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Qt[t]=new gn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Xp=/[\-:]([a-z])/g;function Yp(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Xp,Yp);Qt[e]=new gn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Xp,Yp);Qt[e]=new gn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Xp,Yp);Qt[e]=new gn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Qt[t]=new gn(t,1,!1,t.toLowerCase(),null,!1,!1)});Qt.xlinkHref=new gn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Qt[t]=new gn(t,1,!1,t.toLowerCase(),null,!0,!0)});function qp(t,e,n,r){var i=Qt.hasOwnProperty(e)?Qt[e]:null;(i!==null?i.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(sM(e,n,i,r)&&(n=null),r||i===null?iM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):i.mustUseProperty?t[i.propertyName]=n===null?i.type===3?!1:"":n:(e=i.attributeName,r=i.attributeNamespace,n===null?t.removeAttribute(e):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var ii=nM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Nl=Symbol.for("react.element"),rs=Symbol.for("react.portal"),is=Symbol.for("react.fragment"),Kp=Symbol.for("react.strict_mode"),Eh=Symbol.for("react.profiler"),R_=Symbol.for("react.provider"),P_=Symbol.for("react.context"),Zp=Symbol.for("react.forward_ref"),Th=Symbol.for("react.suspense"),bh=Symbol.for("react.suspense_list"),Qp=Symbol.for("react.memo"),gi=Symbol.for("react.lazy"),L_=Symbol.for("react.offscreen"),Ig=Symbol.iterator;function na(t){return t===null||typeof t!="object"?null:(t=Ig&&t[Ig]||t["@@iterator"],typeof t=="function"?t:null)}var St=Object.assign,nf;function va(t){if(nf===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);nf=e&&e[1]||""}return`
`+nf+t}var rf=!1;function of(t,e){if(!t||rf)return"";rf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var r=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){r=c}t.call(e.prototype)}else{try{throw Error()}catch(c){r=c}t()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),o=r.stack.split(`
`),s=i.length-1,a=o.length-1;1<=s&&0<=a&&i[s]!==o[a];)a--;for(;1<=s&&0<=a;s--,a--)if(i[s]!==o[a]){if(s!==1||a!==1)do if(s--,a--,0>a||i[s]!==o[a]){var l=`
`+i[s].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=s&&0<=a);break}}}finally{rf=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?va(t):""}function aM(t){switch(t.tag){case 5:return va(t.type);case 16:return va("Lazy");case 13:return va("Suspense");case 19:return va("SuspenseList");case 0:case 2:case 15:return t=of(t.type,!1),t;case 11:return t=of(t.type.render,!1),t;case 1:return t=of(t.type,!0),t;default:return""}}function Ch(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case is:return"Fragment";case rs:return"Portal";case Eh:return"Profiler";case Kp:return"StrictMode";case Th:return"Suspense";case bh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case P_:return(t.displayName||"Context")+".Consumer";case R_:return(t._context.displayName||"Context")+".Provider";case Zp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Qp:return e=t.displayName||null,e!==null?e:Ch(t.type)||"Memo";case gi:e=t._payload,t=t._init;try{return Ch(t(e))}catch{}}return null}function lM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ch(e);case 8:return e===Kp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Oi(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function I_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function cM(t){var e=I_(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(s){r=""+s,o.call(this,s)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ul(t){t._valueTracker||(t._valueTracker=cM(t))}function D_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=I_(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Kc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ah(t,e){var n=e.checked;return St({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Dg(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=Oi(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function N_(t,e){e=e.checked,e!=null&&qp(t,"checked",e,!1)}function Rh(t,e){N_(t,e);var n=Oi(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Ph(t,e.type,n):e.hasOwnProperty("defaultValue")&&Ph(t,e.type,Oi(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Ng(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Ph(t,e,n){(e!=="number"||Kc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ya=Array.isArray;function gs(t,e,n,r){if(t=t.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<t.length;n++)i=e.hasOwnProperty("$"+t[n].value),t[n].selected!==i&&(t[n].selected=i),i&&r&&(t[n].defaultSelected=!0)}else{for(n=""+Oi(n),e=null,i=0;i<t.length;i++){if(t[i].value===n){t[i].selected=!0,r&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Lh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ce(91));return St({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Ug(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ce(92));if(ya(n)){if(1<n.length)throw Error(ce(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Oi(n)}}function U_(t,e){var n=Oi(e.value),r=Oi(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function kg(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function k_(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ih(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?k_(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var kl,O_=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,i){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,i)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(kl=kl||document.createElement("div"),kl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=kl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ua(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ma={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},uM=["Webkit","ms","Moz","O"];Object.keys(Ma).forEach(function(t){uM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ma[e]=Ma[t]})});function F_(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ma.hasOwnProperty(t)&&Ma[t]?(""+e).trim():e+"px"}function z_(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=F_(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,i):t[n]=i}}var dM=St({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Dh(t,e){if(e){if(dM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ce(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ce(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ce(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ce(62))}}function Nh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Uh=null;function Jp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var kh=null,vs=null,ys=null;function Og(t){if(t=dl(t)){if(typeof kh!="function")throw Error(ce(280));var e=t.stateNode;e&&(e=ju(e),kh(t.stateNode,t.type,e))}}function B_(t){vs?ys?ys.push(t):ys=[t]:vs=t}function V_(){if(vs){var t=vs,e=ys;if(ys=vs=null,Og(t),e)for(t=0;t<e.length;t++)Og(e[t])}}function H_(t,e){return t(e)}function G_(){}var sf=!1;function W_(t,e,n){if(sf)return t(e,n);sf=!0;try{return H_(t,e,n)}finally{sf=!1,(vs!==null||ys!==null)&&(G_(),V_())}}function ka(t,e){var n=t.stateNode;if(n===null)return null;var r=ju(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ce(231,e,typeof n));return n}var Oh=!1;if(Kr)try{var ra={};Object.defineProperty(ra,"passive",{get:function(){Oh=!0}}),window.addEventListener("test",ra,ra),window.removeEventListener("test",ra,ra)}catch{Oh=!1}function fM(t,e,n,r,i,o,s,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var Ea=!1,Zc=null,Qc=!1,Fh=null,hM={onError:function(t){Ea=!0,Zc=t}};function pM(t,e,n,r,i,o,s,a,l){Ea=!1,Zc=null,fM.apply(hM,arguments)}function mM(t,e,n,r,i,o,s,a,l){if(pM.apply(this,arguments),Ea){if(Ea){var c=Zc;Ea=!1,Zc=null}else throw Error(ce(198));Qc||(Qc=!0,Fh=c)}}function Co(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function $_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Fg(t){if(Co(t)!==t)throw Error(ce(188))}function gM(t){var e=t.alternate;if(!e){if(e=Co(t),e===null)throw Error(ce(188));return e!==t?null:t}for(var n=t,r=e;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return Fg(i),t;if(o===r)return Fg(i),e;o=o.sibling}throw Error(ce(188))}if(n.return!==r.return)n=i,r=o;else{for(var s=!1,a=i.child;a;){if(a===n){s=!0,n=i,r=o;break}if(a===r){s=!0,r=i,n=o;break}a=a.sibling}if(!s){for(a=o.child;a;){if(a===n){s=!0,n=o,r=i;break}if(a===r){s=!0,r=o,n=i;break}a=a.sibling}if(!s)throw Error(ce(189))}}if(n.alternate!==r)throw Error(ce(190))}if(n.tag!==3)throw Error(ce(188));return n.stateNode.current===n?t:e}function j_(t){return t=gM(t),t!==null?X_(t):null}function X_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=X_(t);if(e!==null)return e;t=t.sibling}return null}var Y_=On.unstable_scheduleCallback,zg=On.unstable_cancelCallback,vM=On.unstable_shouldYield,yM=On.unstable_requestPaint,Tt=On.unstable_now,_M=On.unstable_getCurrentPriorityLevel,em=On.unstable_ImmediatePriority,q_=On.unstable_UserBlockingPriority,Jc=On.unstable_NormalPriority,xM=On.unstable_LowPriority,K_=On.unstable_IdlePriority,Hu=null,br=null;function SM(t){if(br&&typeof br.onCommitFiberRoot=="function")try{br.onCommitFiberRoot(Hu,t,void 0,(t.current.flags&128)===128)}catch{}}var pr=Math.clz32?Math.clz32:EM,wM=Math.log,MM=Math.LN2;function EM(t){return t>>>=0,t===0?32:31-(wM(t)/MM|0)|0}var Ol=64,Fl=4194304;function _a(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function eu(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,i=t.suspendedLanes,o=t.pingedLanes,s=n&268435455;if(s!==0){var a=s&~i;a!==0?r=_a(a):(o&=s,o!==0&&(r=_a(o)))}else s=n&~i,s!==0?r=_a(s):o!==0&&(r=_a(o));if(r===0)return 0;if(e!==0&&e!==r&&!(e&i)&&(i=r&-r,o=e&-e,i>=o||i===16&&(o&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-pr(e),i=1<<n,r|=t[n],e&=~i;return r}function TM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bM(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,i=t.expirationTimes,o=t.pendingLanes;0<o;){var s=31-pr(o),a=1<<s,l=i[s];l===-1?(!(a&n)||a&r)&&(i[s]=TM(a,e)):l<=e&&(t.expiredLanes|=a),o&=~a}}function zh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Z_(){var t=Ol;return Ol<<=1,!(Ol&4194240)&&(Ol=64),t}function af(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function cl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-pr(e),t[e]=n}function CM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var i=31-pr(n),o=1<<i;e[i]=0,r[i]=-1,t[i]=-1,n&=~o}}function tm(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-pr(n),i=1<<r;i&e|t[r]&e&&(t[r]|=e),n&=~i}}var ot=0;function Q_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var J_,nm,ex,tx,nx,Bh=!1,zl=[],Ci=null,Ai=null,Ri=null,Oa=new Map,Fa=new Map,yi=[],AM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Bg(t,e){switch(t){case"focusin":case"focusout":Ci=null;break;case"dragenter":case"dragleave":Ai=null;break;case"mouseover":case"mouseout":Ri=null;break;case"pointerover":case"pointerout":Oa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fa.delete(e.pointerId)}}function ia(t,e,n,r,i,o){return t===null||t.nativeEvent!==o?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},e!==null&&(e=dl(e),e!==null&&nm(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function RM(t,e,n,r,i){switch(e){case"focusin":return Ci=ia(Ci,t,e,n,r,i),!0;case"dragenter":return Ai=ia(Ai,t,e,n,r,i),!0;case"mouseover":return Ri=ia(Ri,t,e,n,r,i),!0;case"pointerover":var o=i.pointerId;return Oa.set(o,ia(Oa.get(o)||null,t,e,n,r,i)),!0;case"gotpointercapture":return o=i.pointerId,Fa.set(o,ia(Fa.get(o)||null,t,e,n,r,i)),!0}return!1}function rx(t){var e=lo(t.target);if(e!==null){var n=Co(e);if(n!==null){if(e=n.tag,e===13){if(e=$_(n),e!==null){t.blockedOn=e,nx(t.priority,function(){ex(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Lc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Vh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Uh=r,n.target.dispatchEvent(r),Uh=null}else return e=dl(n),e!==null&&nm(e),t.blockedOn=n,!1;e.shift()}return!0}function Vg(t,e,n){Lc(t)&&n.delete(e)}function PM(){Bh=!1,Ci!==null&&Lc(Ci)&&(Ci=null),Ai!==null&&Lc(Ai)&&(Ai=null),Ri!==null&&Lc(Ri)&&(Ri=null),Oa.forEach(Vg),Fa.forEach(Vg)}function oa(t,e){t.blockedOn===e&&(t.blockedOn=null,Bh||(Bh=!0,On.unstable_scheduleCallback(On.unstable_NormalPriority,PM)))}function za(t){function e(i){return oa(i,t)}if(0<zl.length){oa(zl[0],t);for(var n=1;n<zl.length;n++){var r=zl[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Ci!==null&&oa(Ci,t),Ai!==null&&oa(Ai,t),Ri!==null&&oa(Ri,t),Oa.forEach(e),Fa.forEach(e),n=0;n<yi.length;n++)r=yi[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<yi.length&&(n=yi[0],n.blockedOn===null);)rx(n),n.blockedOn===null&&yi.shift()}var _s=ii.ReactCurrentBatchConfig,tu=!0;function LM(t,e,n,r){var i=ot,o=_s.transition;_s.transition=null;try{ot=1,rm(t,e,n,r)}finally{ot=i,_s.transition=o}}function IM(t,e,n,r){var i=ot,o=_s.transition;_s.transition=null;try{ot=4,rm(t,e,n,r)}finally{ot=i,_s.transition=o}}function rm(t,e,n,r){if(tu){var i=Vh(t,e,n,r);if(i===null)vf(t,e,r,nu,n),Bg(t,r);else if(RM(i,t,e,n,r))r.stopPropagation();else if(Bg(t,r),e&4&&-1<AM.indexOf(t)){for(;i!==null;){var o=dl(i);if(o!==null&&J_(o),o=Vh(t,e,n,r),o===null&&vf(t,e,r,nu,n),o===i)break;i=o}i!==null&&r.stopPropagation()}else vf(t,e,r,null,n)}}var nu=null;function Vh(t,e,n,r){if(nu=null,t=Jp(r),t=lo(t),t!==null)if(e=Co(t),e===null)t=null;else if(n=e.tag,n===13){if(t=$_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return nu=t,null}function ix(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_M()){case em:return 1;case q_:return 4;case Jc:case xM:return 16;case K_:return 536870912;default:return 16}default:return 16}}var wi=null,im=null,Ic=null;function ox(){if(Ic)return Ic;var t,e=im,n=e.length,r,i="value"in wi?wi.value:wi.textContent,o=i.length;for(t=0;t<n&&e[t]===i[t];t++);var s=n-t;for(r=1;r<=s&&e[n-r]===i[o-r];r++);return Ic=i.slice(t,1<r?1-r:void 0)}function Dc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Bl(){return!0}function Hg(){return!1}function zn(t){function e(n,r,i,o,s){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(o):o[a]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Bl:Hg,this.isPropagationStopped=Hg,this}return St(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Bl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Bl)},persist:function(){},isPersistent:Bl}),e}var Hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},om=zn(Hs),ul=St({},Hs,{view:0,detail:0}),DM=zn(ul),lf,cf,sa,Gu=St({},ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sm,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==sa&&(sa&&t.type==="mousemove"?(lf=t.screenX-sa.screenX,cf=t.screenY-sa.screenY):cf=lf=0,sa=t),lf)},movementY:function(t){return"movementY"in t?t.movementY:cf}}),Gg=zn(Gu),NM=St({},Gu,{dataTransfer:0}),UM=zn(NM),kM=St({},ul,{relatedTarget:0}),uf=zn(kM),OM=St({},Hs,{animationName:0,elapsedTime:0,pseudoElement:0}),FM=zn(OM),zM=St({},Hs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),BM=zn(zM),VM=St({},Hs,{data:0}),Wg=zn(VM),HM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},GM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},WM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $M(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=WM[t])?!!e[t]:!1}function sm(){return $M}var jM=St({},ul,{key:function(t){if(t.key){var e=HM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Dc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?GM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sm,charCode:function(t){return t.type==="keypress"?Dc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Dc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),XM=zn(jM),YM=St({},Gu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$g=zn(YM),qM=St({},ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sm}),KM=zn(qM),ZM=St({},Hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),QM=zn(ZM),JM=St({},Gu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),eE=zn(JM),tE=[9,13,27,32],am=Kr&&"CompositionEvent"in window,Ta=null;Kr&&"documentMode"in document&&(Ta=document.documentMode);var nE=Kr&&"TextEvent"in window&&!Ta,sx=Kr&&(!am||Ta&&8<Ta&&11>=Ta),jg=" ",Xg=!1;function ax(t,e){switch(t){case"keyup":return tE.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function lx(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var os=!1;function rE(t,e){switch(t){case"compositionend":return lx(e);case"keypress":return e.which!==32?null:(Xg=!0,jg);case"textInput":return t=e.data,t===jg&&Xg?null:t;default:return null}}function iE(t,e){if(os)return t==="compositionend"||!am&&ax(t,e)?(t=ox(),Ic=im=wi=null,os=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return sx&&e.locale!=="ko"?null:e.data;default:return null}}var oE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!oE[t.type]:e==="textarea"}function cx(t,e,n,r){B_(r),e=ru(e,"onChange"),0<e.length&&(n=new om("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var ba=null,Ba=null;function sE(t){xx(t,0)}function Wu(t){var e=ls(t);if(D_(e))return t}function aE(t,e){if(t==="change")return e}var ux=!1;if(Kr){var df;if(Kr){var ff="oninput"in document;if(!ff){var qg=document.createElement("div");qg.setAttribute("oninput","return;"),ff=typeof qg.oninput=="function"}df=ff}else df=!1;ux=df&&(!document.documentMode||9<document.documentMode)}function Kg(){ba&&(ba.detachEvent("onpropertychange",dx),Ba=ba=null)}function dx(t){if(t.propertyName==="value"&&Wu(Ba)){var e=[];cx(e,Ba,t,Jp(t)),W_(sE,e)}}function lE(t,e,n){t==="focusin"?(Kg(),ba=e,Ba=n,ba.attachEvent("onpropertychange",dx)):t==="focusout"&&Kg()}function cE(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wu(Ba)}function uE(t,e){if(t==="click")return Wu(e)}function dE(t,e){if(t==="input"||t==="change")return Wu(e)}function fE(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var gr=typeof Object.is=="function"?Object.is:fE;function Va(t,e){if(gr(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Mh.call(e,i)||!gr(t[i],e[i]))return!1}return!0}function Zg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Qg(t,e){var n=Zg(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Zg(n)}}function fx(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?fx(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function hx(){for(var t=window,e=Kc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Kc(t.document)}return e}function lm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function hE(t){var e=hx(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&fx(n.ownerDocument.documentElement,n)){if(r!==null&&lm(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var i=n.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!t.extend&&o>r&&(i=r,r=o,o=i),i=Qg(n,o);var s=Qg(n,r);i&&s&&(t.rangeCount!==1||t.anchorNode!==i.node||t.anchorOffset!==i.offset||t.focusNode!==s.node||t.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(i.node,i.offset),t.removeAllRanges(),o>r?(t.addRange(e),t.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var pE=Kr&&"documentMode"in document&&11>=document.documentMode,ss=null,Hh=null,Ca=null,Gh=!1;function Jg(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gh||ss==null||ss!==Kc(r)||(r=ss,"selectionStart"in r&&lm(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ca&&Va(Ca,r)||(Ca=r,r=ru(Hh,"onSelect"),0<r.length&&(e=new om("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=ss)))}function Vl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var as={animationend:Vl("Animation","AnimationEnd"),animationiteration:Vl("Animation","AnimationIteration"),animationstart:Vl("Animation","AnimationStart"),transitionend:Vl("Transition","TransitionEnd")},hf={},px={};Kr&&(px=document.createElement("div").style,"AnimationEvent"in window||(delete as.animationend.animation,delete as.animationiteration.animation,delete as.animationstart.animation),"TransitionEvent"in window||delete as.transitionend.transition);function $u(t){if(hf[t])return hf[t];if(!as[t])return t;var e=as[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in px)return hf[t]=e[n];return t}var mx=$u("animationend"),gx=$u("animationiteration"),vx=$u("animationstart"),yx=$u("transitionend"),_x=new Map,ev="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Gi(t,e){_x.set(t,e),bo(e,[t])}for(var pf=0;pf<ev.length;pf++){var mf=ev[pf],mE=mf.toLowerCase(),gE=mf[0].toUpperCase()+mf.slice(1);Gi(mE,"on"+gE)}Gi(mx,"onAnimationEnd");Gi(gx,"onAnimationIteration");Gi(vx,"onAnimationStart");Gi("dblclick","onDoubleClick");Gi("focusin","onFocus");Gi("focusout","onBlur");Gi(yx,"onTransitionEnd");As("onMouseEnter",["mouseout","mouseover"]);As("onMouseLeave",["mouseout","mouseover"]);As("onPointerEnter",["pointerout","pointerover"]);As("onPointerLeave",["pointerout","pointerover"]);bo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bo("onBeforeInput",["compositionend","keypress","textInput","paste"]);bo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vE=new Set("cancel close invalid load scroll toggle".split(" ").concat(xa));function tv(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,mM(r,e,void 0,t),t.currentTarget=null}function xx(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],i=r.event;r=r.listeners;e:{var o=void 0;if(e)for(var s=r.length-1;0<=s;s--){var a=r[s],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==o&&i.isPropagationStopped())break e;tv(i,a,c),o=l}else for(s=0;s<r.length;s++){if(a=r[s],l=a.instance,c=a.currentTarget,a=a.listener,l!==o&&i.isPropagationStopped())break e;tv(i,a,c),o=l}}}if(Qc)throw t=Fh,Qc=!1,Fh=null,t}function ht(t,e){var n=e[Yh];n===void 0&&(n=e[Yh]=new Set);var r=t+"__bubble";n.has(r)||(Sx(e,t,2,!1),n.add(r))}function gf(t,e,n){var r=0;e&&(r|=4),Sx(n,t,r,e)}var Hl="_reactListening"+Math.random().toString(36).slice(2);function Ha(t){if(!t[Hl]){t[Hl]=!0,A_.forEach(function(n){n!=="selectionchange"&&(vE.has(n)||gf(n,!1,t),gf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Hl]||(e[Hl]=!0,gf("selectionchange",!1,e))}}function Sx(t,e,n,r){switch(ix(e)){case 1:var i=LM;break;case 4:i=IM;break;default:i=rm}n=i.bind(null,e,n,t),i=void 0,!Oh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),r?i!==void 0?t.addEventListener(e,n,{capture:!0,passive:i}):t.addEventListener(e,n,!0):i!==void 0?t.addEventListener(e,n,{passive:i}):t.addEventListener(e,n,!1)}function vf(t,e,n,r,i){var o=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var a=r.stateNode.containerInfo;if(a===i||a.nodeType===8&&a.parentNode===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===i||l.nodeType===8&&l.parentNode===i))return;s=s.return}for(;a!==null;){if(s=lo(a),s===null)return;if(l=s.tag,l===5||l===6){r=o=s;continue e}a=a.parentNode}}r=r.return}W_(function(){var c=o,u=Jp(n),d=[];e:{var h=_x.get(t);if(h!==void 0){var p=om,g=t;switch(t){case"keypress":if(Dc(n)===0)break e;case"keydown":case"keyup":p=XM;break;case"focusin":g="focus",p=uf;break;case"focusout":g="blur",p=uf;break;case"beforeblur":case"afterblur":p=uf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Gg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=UM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=KM;break;case mx:case gx:case vx:p=FM;break;case yx:p=QM;break;case"scroll":p=DM;break;case"wheel":p=eE;break;case"copy":case"cut":case"paste":p=BM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=$g}var v=(e&4)!==0,m=!v&&t==="scroll",f=v?h!==null?h+"Capture":null:h;v=[];for(var y=c,_;y!==null;){_=y;var x=_.stateNode;if(_.tag===5&&x!==null&&(_=x,f!==null&&(x=ka(y,f),x!=null&&v.push(Ga(y,x,_)))),m)break;y=y.return}0<v.length&&(h=new p(h,g,null,n,u),d.push({event:h,listeners:v}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",h&&n!==Uh&&(g=n.relatedTarget||n.fromElement)&&(lo(g)||g[Zr]))break e;if((p||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(g=n.relatedTarget||n.toElement,p=c,g=g?lo(g):null,g!==null&&(m=Co(g),g!==m||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=c),p!==g)){if(v=Gg,x="onMouseLeave",f="onMouseEnter",y="mouse",(t==="pointerout"||t==="pointerover")&&(v=$g,x="onPointerLeave",f="onPointerEnter",y="pointer"),m=p==null?h:ls(p),_=g==null?h:ls(g),h=new v(x,y+"leave",p,n,u),h.target=m,h.relatedTarget=_,x=null,lo(u)===c&&(v=new v(f,y+"enter",g,n,u),v.target=_,v.relatedTarget=m,x=v),m=x,p&&g)t:{for(v=p,f=g,y=0,_=v;_;_=Io(_))y++;for(_=0,x=f;x;x=Io(x))_++;for(;0<y-_;)v=Io(v),y--;for(;0<_-y;)f=Io(f),_--;for(;y--;){if(v===f||f!==null&&v===f.alternate)break t;v=Io(v),f=Io(f)}v=null}else v=null;p!==null&&nv(d,h,p,v,!1),g!==null&&m!==null&&nv(d,m,g,v,!0)}}e:{if(h=c?ls(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var C=aE;else if(Yg(h))if(ux)C=dE;else{C=cE;var T=lE}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(C=uE);if(C&&(C=C(t,c))){cx(d,C,n,u);break e}T&&T(t,h,c),t==="focusout"&&(T=h._wrapperState)&&T.controlled&&h.type==="number"&&Ph(h,"number",h.value)}switch(T=c?ls(c):window,t){case"focusin":(Yg(T)||T.contentEditable==="true")&&(ss=T,Hh=c,Ca=null);break;case"focusout":Ca=Hh=ss=null;break;case"mousedown":Gh=!0;break;case"contextmenu":case"mouseup":case"dragend":Gh=!1,Jg(d,n,u);break;case"selectionchange":if(pE)break;case"keydown":case"keyup":Jg(d,n,u)}var M;if(am)e:{switch(t){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else os?ax(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(sx&&n.locale!=="ko"&&(os||R!=="onCompositionStart"?R==="onCompositionEnd"&&os&&(M=ox()):(wi=u,im="value"in wi?wi.value:wi.textContent,os=!0)),T=ru(c,R),0<T.length&&(R=new Wg(R,t,null,n,u),d.push({event:R,listeners:T}),M?R.data=M:(M=lx(n),M!==null&&(R.data=M)))),(M=nE?rE(t,n):iE(t,n))&&(c=ru(c,"onBeforeInput"),0<c.length&&(u=new Wg("onBeforeInput","beforeinput",null,n,u),d.push({event:u,listeners:c}),u.data=M))}xx(d,e)})}function Ga(t,e,n){return{instance:t,listener:e,currentTarget:n}}function ru(t,e){for(var n=e+"Capture",r=[];t!==null;){var i=t,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=ka(t,n),o!=null&&r.unshift(Ga(t,o,i)),o=ka(t,e),o!=null&&r.push(Ga(t,o,i))),t=t.return}return r}function Io(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function nv(t,e,n,r,i){for(var o=e._reactName,s=[];n!==null&&n!==r;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===r)break;a.tag===5&&c!==null&&(a=c,i?(l=ka(n,o),l!=null&&s.unshift(Ga(n,l,a))):i||(l=ka(n,o),l!=null&&s.push(Ga(n,l,a)))),n=n.return}s.length!==0&&t.push({event:e,listeners:s})}var yE=/\r\n?/g,_E=/\u0000|\uFFFD/g;function rv(t){return(typeof t=="string"?t:""+t).replace(yE,`
`).replace(_E,"")}function Gl(t,e,n){if(e=rv(e),rv(t)!==e&&n)throw Error(ce(425))}function iu(){}var Wh=null,$h=null;function jh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Xh=typeof setTimeout=="function"?setTimeout:void 0,xE=typeof clearTimeout=="function"?clearTimeout:void 0,iv=typeof Promise=="function"?Promise:void 0,SE=typeof queueMicrotask=="function"?queueMicrotask:typeof iv<"u"?function(t){return iv.resolve(null).then(t).catch(wE)}:Xh;function wE(t){setTimeout(function(){throw t})}function yf(t,e){var n=e,r=0;do{var i=n.nextSibling;if(t.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){t.removeChild(i),za(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);za(e)}function Pi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function ov(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Gs=Math.random().toString(36).slice(2),Mr="__reactFiber$"+Gs,Wa="__reactProps$"+Gs,Zr="__reactContainer$"+Gs,Yh="__reactEvents$"+Gs,ME="__reactListeners$"+Gs,EE="__reactHandles$"+Gs;function lo(t){var e=t[Mr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Zr]||n[Mr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=ov(t);t!==null;){if(n=t[Mr])return n;t=ov(t)}return e}t=n,n=t.parentNode}return null}function dl(t){return t=t[Mr]||t[Zr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ls(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ce(33))}function ju(t){return t[Wa]||null}var qh=[],cs=-1;function Wi(t){return{current:t}}function mt(t){0>cs||(t.current=qh[cs],qh[cs]=null,cs--)}function ft(t,e){cs++,qh[cs]=t.current,t.current=e}var Fi={},cn=Wi(Fi),wn=Wi(!1),yo=Fi;function Rs(t,e){var n=t.type.contextTypes;if(!n)return Fi;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in n)i[o]=e[o];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=i),i}function Mn(t){return t=t.childContextTypes,t!=null}function ou(){mt(wn),mt(cn)}function sv(t,e,n){if(cn.current!==Fi)throw Error(ce(168));ft(cn,e),ft(wn,n)}function wx(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in e))throw Error(ce(108,lM(t)||"Unknown",i));return St({},n,r)}function su(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Fi,yo=cn.current,ft(cn,t),ft(wn,wn.current),!0}function av(t,e,n){var r=t.stateNode;if(!r)throw Error(ce(169));n?(t=wx(t,e,yo),r.__reactInternalMemoizedMergedChildContext=t,mt(wn),mt(cn),ft(cn,t)):mt(wn),ft(wn,n)}var Hr=null,Xu=!1,_f=!1;function Mx(t){Hr===null?Hr=[t]:Hr.push(t)}function TE(t){Xu=!0,Mx(t)}function $i(){if(!_f&&Hr!==null){_f=!0;var t=0,e=ot;try{var n=Hr;for(ot=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Hr=null,Xu=!1}catch(i){throw Hr!==null&&(Hr=Hr.slice(t+1)),Y_(em,$i),i}finally{ot=e,_f=!1}}return null}var us=[],ds=0,au=null,lu=0,jn=[],Xn=0,_o=null,$r=1,jr="";function to(t,e){us[ds++]=lu,us[ds++]=au,au=t,lu=e}function Ex(t,e,n){jn[Xn++]=$r,jn[Xn++]=jr,jn[Xn++]=_o,_o=t;var r=$r;t=jr;var i=32-pr(r)-1;r&=~(1<<i),n+=1;var o=32-pr(e)+i;if(30<o){var s=i-i%5;o=(r&(1<<s)-1).toString(32),r>>=s,i-=s,$r=1<<32-pr(e)+i|n<<i|r,jr=o+t}else $r=1<<o|n<<i|r,jr=t}function cm(t){t.return!==null&&(to(t,1),Ex(t,1,0))}function um(t){for(;t===au;)au=us[--ds],us[ds]=null,lu=us[--ds],us[ds]=null;for(;t===_o;)_o=jn[--Xn],jn[Xn]=null,jr=jn[--Xn],jn[Xn]=null,$r=jn[--Xn],jn[Xn]=null}var Nn=null,In=null,yt=!1,ur=null;function Tx(t,e){var n=qn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function lv(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Nn=t,In=Pi(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Nn=t,In=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=_o!==null?{id:$r,overflow:jr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=qn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Nn=t,In=null,!0):!1;default:return!1}}function Kh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Zh(t){if(yt){var e=In;if(e){var n=e;if(!lv(t,e)){if(Kh(t))throw Error(ce(418));e=Pi(n.nextSibling);var r=Nn;e&&lv(t,e)?Tx(r,n):(t.flags=t.flags&-4097|2,yt=!1,Nn=t)}}else{if(Kh(t))throw Error(ce(418));t.flags=t.flags&-4097|2,yt=!1,Nn=t}}}function cv(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Nn=t}function Wl(t){if(t!==Nn)return!1;if(!yt)return cv(t),yt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!jh(t.type,t.memoizedProps)),e&&(e=In)){if(Kh(t))throw bx(),Error(ce(418));for(;e;)Tx(t,e),e=Pi(e.nextSibling)}if(cv(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ce(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){In=Pi(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}In=null}}else In=Nn?Pi(t.stateNode.nextSibling):null;return!0}function bx(){for(var t=In;t;)t=Pi(t.nextSibling)}function Ps(){In=Nn=null,yt=!1}function dm(t){ur===null?ur=[t]:ur.push(t)}var bE=ii.ReactCurrentBatchConfig;function aa(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ce(309));var r=n.stateNode}if(!r)throw Error(ce(147,t));var i=r,o=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===o?e.ref:(e=function(s){var a=i.refs;s===null?delete a[o]:a[o]=s},e._stringRef=o,e)}if(typeof t!="string")throw Error(ce(284));if(!n._owner)throw Error(ce(290,t))}return t}function $l(t,e){throw t=Object.prototype.toString.call(e),Error(ce(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function uv(t){var e=t._init;return e(t._payload)}function Cx(t){function e(f,y){if(t){var _=f.deletions;_===null?(f.deletions=[y],f.flags|=16):_.push(y)}}function n(f,y){if(!t)return null;for(;y!==null;)e(f,y),y=y.sibling;return null}function r(f,y){for(f=new Map;y!==null;)y.key!==null?f.set(y.key,y):f.set(y.index,y),y=y.sibling;return f}function i(f,y){return f=Ni(f,y),f.index=0,f.sibling=null,f}function o(f,y,_){return f.index=_,t?(_=f.alternate,_!==null?(_=_.index,_<y?(f.flags|=2,y):_):(f.flags|=2,y)):(f.flags|=1048576,y)}function s(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,y,_,x){return y===null||y.tag!==6?(y=bf(_,f.mode,x),y.return=f,y):(y=i(y,_),y.return=f,y)}function l(f,y,_,x){var C=_.type;return C===is?u(f,y,_.props.children,x,_.key):y!==null&&(y.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===gi&&uv(C)===y.type)?(x=i(y,_.props),x.ref=aa(f,y,_),x.return=f,x):(x=Bc(_.type,_.key,_.props,null,f.mode,x),x.ref=aa(f,y,_),x.return=f,x)}function c(f,y,_,x){return y===null||y.tag!==4||y.stateNode.containerInfo!==_.containerInfo||y.stateNode.implementation!==_.implementation?(y=Cf(_,f.mode,x),y.return=f,y):(y=i(y,_.children||[]),y.return=f,y)}function u(f,y,_,x,C){return y===null||y.tag!==7?(y=go(_,f.mode,x,C),y.return=f,y):(y=i(y,_),y.return=f,y)}function d(f,y,_){if(typeof y=="string"&&y!==""||typeof y=="number")return y=bf(""+y,f.mode,_),y.return=f,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Nl:return _=Bc(y.type,y.key,y.props,null,f.mode,_),_.ref=aa(f,null,y),_.return=f,_;case rs:return y=Cf(y,f.mode,_),y.return=f,y;case gi:var x=y._init;return d(f,x(y._payload),_)}if(ya(y)||na(y))return y=go(y,f.mode,_,null),y.return=f,y;$l(f,y)}return null}function h(f,y,_,x){var C=y!==null?y.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return C!==null?null:a(f,y,""+_,x);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Nl:return _.key===C?l(f,y,_,x):null;case rs:return _.key===C?c(f,y,_,x):null;case gi:return C=_._init,h(f,y,C(_._payload),x)}if(ya(_)||na(_))return C!==null?null:u(f,y,_,x,null);$l(f,_)}return null}function p(f,y,_,x,C){if(typeof x=="string"&&x!==""||typeof x=="number")return f=f.get(_)||null,a(y,f,""+x,C);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Nl:return f=f.get(x.key===null?_:x.key)||null,l(y,f,x,C);case rs:return f=f.get(x.key===null?_:x.key)||null,c(y,f,x,C);case gi:var T=x._init;return p(f,y,_,T(x._payload),C)}if(ya(x)||na(x))return f=f.get(_)||null,u(y,f,x,C,null);$l(y,x)}return null}function g(f,y,_,x){for(var C=null,T=null,M=y,R=y=0,E=null;M!==null&&R<_.length;R++){M.index>R?(E=M,M=null):E=M.sibling;var S=h(f,M,_[R],x);if(S===null){M===null&&(M=E);break}t&&M&&S.alternate===null&&e(f,M),y=o(S,y,R),T===null?C=S:T.sibling=S,T=S,M=E}if(R===_.length)return n(f,M),yt&&to(f,R),C;if(M===null){for(;R<_.length;R++)M=d(f,_[R],x),M!==null&&(y=o(M,y,R),T===null?C=M:T.sibling=M,T=M);return yt&&to(f,R),C}for(M=r(f,M);R<_.length;R++)E=p(M,f,R,_[R],x),E!==null&&(t&&E.alternate!==null&&M.delete(E.key===null?R:E.key),y=o(E,y,R),T===null?C=E:T.sibling=E,T=E);return t&&M.forEach(function(I){return e(f,I)}),yt&&to(f,R),C}function v(f,y,_,x){var C=na(_);if(typeof C!="function")throw Error(ce(150));if(_=C.call(_),_==null)throw Error(ce(151));for(var T=C=null,M=y,R=y=0,E=null,S=_.next();M!==null&&!S.done;R++,S=_.next()){M.index>R?(E=M,M=null):E=M.sibling;var I=h(f,M,S.value,x);if(I===null){M===null&&(M=E);break}t&&M&&I.alternate===null&&e(f,M),y=o(I,y,R),T===null?C=I:T.sibling=I,T=I,M=E}if(S.done)return n(f,M),yt&&to(f,R),C;if(M===null){for(;!S.done;R++,S=_.next())S=d(f,S.value,x),S!==null&&(y=o(S,y,R),T===null?C=S:T.sibling=S,T=S);return yt&&to(f,R),C}for(M=r(f,M);!S.done;R++,S=_.next())S=p(M,f,R,S.value,x),S!==null&&(t&&S.alternate!==null&&M.delete(S.key===null?R:S.key),y=o(S,y,R),T===null?C=S:T.sibling=S,T=S);return t&&M.forEach(function(V){return e(f,V)}),yt&&to(f,R),C}function m(f,y,_,x){if(typeof _=="object"&&_!==null&&_.type===is&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Nl:e:{for(var C=_.key,T=y;T!==null;){if(T.key===C){if(C=_.type,C===is){if(T.tag===7){n(f,T.sibling),y=i(T,_.props.children),y.return=f,f=y;break e}}else if(T.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===gi&&uv(C)===T.type){n(f,T.sibling),y=i(T,_.props),y.ref=aa(f,T,_),y.return=f,f=y;break e}n(f,T);break}else e(f,T);T=T.sibling}_.type===is?(y=go(_.props.children,f.mode,x,_.key),y.return=f,f=y):(x=Bc(_.type,_.key,_.props,null,f.mode,x),x.ref=aa(f,y,_),x.return=f,f=x)}return s(f);case rs:e:{for(T=_.key;y!==null;){if(y.key===T)if(y.tag===4&&y.stateNode.containerInfo===_.containerInfo&&y.stateNode.implementation===_.implementation){n(f,y.sibling),y=i(y,_.children||[]),y.return=f,f=y;break e}else{n(f,y);break}else e(f,y);y=y.sibling}y=Cf(_,f.mode,x),y.return=f,f=y}return s(f);case gi:return T=_._init,m(f,y,T(_._payload),x)}if(ya(_))return g(f,y,_,x);if(na(_))return v(f,y,_,x);$l(f,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,y!==null&&y.tag===6?(n(f,y.sibling),y=i(y,_),y.return=f,f=y):(n(f,y),y=bf(_,f.mode,x),y.return=f,f=y),s(f)):n(f,y)}return m}var Ls=Cx(!0),Ax=Cx(!1),cu=Wi(null),uu=null,fs=null,fm=null;function hm(){fm=fs=uu=null}function pm(t){var e=cu.current;mt(cu),t._currentValue=e}function Qh(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function xs(t,e){uu=t,fm=fs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Sn=!0),t.firstContext=null)}function Jn(t){var e=t._currentValue;if(fm!==t)if(t={context:t,memoizedValue:e,next:null},fs===null){if(uu===null)throw Error(ce(308));fs=t,uu.dependencies={lanes:0,firstContext:t}}else fs=fs.next=t;return e}var co=null;function mm(t){co===null?co=[t]:co.push(t)}function Rx(t,e,n,r){var i=e.interleaved;return i===null?(n.next=n,mm(e)):(n.next=i.next,i.next=n),e.interleaved=n,Qr(t,r)}function Qr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var vi=!1;function gm(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Px(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Yr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Li(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,Ze&2){var i=r.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),r.pending=e,Qr(t,n)}return i=r.interleaved,i===null?(e.next=e,mm(r)):(e.next=i.next,i.next=e),r.interleaved=e,Qr(t,n)}function Nc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,tm(t,n)}}function dv(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?i=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?i=o=e:o=o.next=e}else i=o=e;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function du(t,e,n,r){var i=t.updateQueue;vi=!1;var o=i.firstBaseUpdate,s=i.lastBaseUpdate,a=i.shared.pending;if(a!==null){i.shared.pending=null;var l=a,c=l.next;l.next=null,s===null?o=c:s.next=c,s=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==s&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(o!==null){var d=i.baseState;s=0,u=c=l=null,a=o;do{var h=a.lane,p=a.eventTime;if((r&h)===h){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=t,v=a;switch(h=e,p=n,v.tag){case 1:if(g=v.payload,typeof g=="function"){d=g.call(p,d,h);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=v.payload,h=typeof g=="function"?g.call(p,d,h):g,h==null)break e;d=St({},d,h);break e;case 2:vi=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,h=i.effects,h===null?i.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=d):u=u.next=p,s|=h;if(a=a.next,a===null){if(a=i.shared.pending,a===null)break;h=a,a=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);if(u===null&&(l=d),i.baseState=l,i.firstBaseUpdate=c,i.lastBaseUpdate=u,e=i.shared.interleaved,e!==null){i=e;do s|=i.lane,i=i.next;while(i!==e)}else o===null&&(i.shared.lanes=0);So|=s,t.lanes=s,t.memoizedState=d}}function fv(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(ce(191,i));i.call(r)}}}var fl={},Cr=Wi(fl),$a=Wi(fl),ja=Wi(fl);function uo(t){if(t===fl)throw Error(ce(174));return t}function vm(t,e){switch(ft(ja,e),ft($a,t),ft(Cr,fl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Ih(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Ih(e,t)}mt(Cr),ft(Cr,e)}function Is(){mt(Cr),mt($a),mt(ja)}function Lx(t){uo(ja.current);var e=uo(Cr.current),n=Ih(e,t.type);e!==n&&(ft($a,t),ft(Cr,n))}function ym(t){$a.current===t&&(mt(Cr),mt($a))}var _t=Wi(0);function fu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var xf=[];function _m(){for(var t=0;t<xf.length;t++)xf[t]._workInProgressVersionPrimary=null;xf.length=0}var Uc=ii.ReactCurrentDispatcher,Sf=ii.ReactCurrentBatchConfig,xo=0,xt=null,Ut=null,Gt=null,hu=!1,Aa=!1,Xa=0,CE=0;function tn(){throw Error(ce(321))}function xm(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!gr(t[n],e[n]))return!1;return!0}function Sm(t,e,n,r,i,o){if(xo=o,xt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Uc.current=t===null||t.memoizedState===null?LE:IE,t=n(r,i),Aa){o=0;do{if(Aa=!1,Xa=0,25<=o)throw Error(ce(301));o+=1,Gt=Ut=null,e.updateQueue=null,Uc.current=DE,t=n(r,i)}while(Aa)}if(Uc.current=pu,e=Ut!==null&&Ut.next!==null,xo=0,Gt=Ut=xt=null,hu=!1,e)throw Error(ce(300));return t}function wm(){var t=Xa!==0;return Xa=0,t}function _r(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Gt===null?xt.memoizedState=Gt=t:Gt=Gt.next=t,Gt}function er(){if(Ut===null){var t=xt.alternate;t=t!==null?t.memoizedState:null}else t=Ut.next;var e=Gt===null?xt.memoizedState:Gt.next;if(e!==null)Gt=e,Ut=t;else{if(t===null)throw Error(ce(310));Ut=t,t={memoizedState:Ut.memoizedState,baseState:Ut.baseState,baseQueue:Ut.baseQueue,queue:Ut.queue,next:null},Gt===null?xt.memoizedState=Gt=t:Gt=Gt.next=t}return Gt}function Ya(t,e){return typeof e=="function"?e(t):e}function wf(t){var e=er(),n=e.queue;if(n===null)throw Error(ce(311));n.lastRenderedReducer=t;var r=Ut,i=r.baseQueue,o=n.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}r.baseQueue=i=o,n.pending=null}if(i!==null){o=i.next,r=r.baseState;var a=s=null,l=null,c=o;do{var u=c.lane;if((xo&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:t(r,c.action);else{var d={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=d,s=r):l=l.next=d,xt.lanes|=u,So|=u}c=c.next}while(c!==null&&c!==o);l===null?s=r:l.next=a,gr(r,e.memoizedState)||(Sn=!0),e.memoizedState=r,e.baseState=s,e.baseQueue=l,n.lastRenderedState=r}if(t=n.interleaved,t!==null){i=t;do o=i.lane,xt.lanes|=o,So|=o,i=i.next;while(i!==t)}else i===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Mf(t){var e=er(),n=e.queue;if(n===null)throw Error(ce(311));n.lastRenderedReducer=t;var r=n.dispatch,i=n.pending,o=e.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=t(o,s.action),s=s.next;while(s!==i);gr(o,e.memoizedState)||(Sn=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),n.lastRenderedState=o}return[o,r]}function Ix(){}function Dx(t,e){var n=xt,r=er(),i=e(),o=!gr(r.memoizedState,i);if(o&&(r.memoizedState=i,Sn=!0),r=r.queue,Mm(kx.bind(null,n,r,t),[t]),r.getSnapshot!==e||o||Gt!==null&&Gt.memoizedState.tag&1){if(n.flags|=2048,qa(9,Ux.bind(null,n,r,i,e),void 0,null),Wt===null)throw Error(ce(349));xo&30||Nx(n,e,i)}return i}function Nx(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=xt.updateQueue,e===null?(e={lastEffect:null,stores:null},xt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Ux(t,e,n,r){e.value=n,e.getSnapshot=r,Ox(e)&&Fx(t)}function kx(t,e,n){return n(function(){Ox(e)&&Fx(t)})}function Ox(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!gr(t,n)}catch{return!0}}function Fx(t){var e=Qr(t,1);e!==null&&mr(e,t,1,-1)}function hv(t){var e=_r();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:t},e.queue=t,t=t.dispatch=PE.bind(null,xt,t),[e.memoizedState,t]}function qa(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=xt.updateQueue,e===null?(e={lastEffect:null,stores:null},xt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function zx(){return er().memoizedState}function kc(t,e,n,r){var i=_r();xt.flags|=t,i.memoizedState=qa(1|e,n,void 0,r===void 0?null:r)}function Yu(t,e,n,r){var i=er();r=r===void 0?null:r;var o=void 0;if(Ut!==null){var s=Ut.memoizedState;if(o=s.destroy,r!==null&&xm(r,s.deps)){i.memoizedState=qa(e,n,o,r);return}}xt.flags|=t,i.memoizedState=qa(1|e,n,o,r)}function pv(t,e){return kc(8390656,8,t,e)}function Mm(t,e){return Yu(2048,8,t,e)}function Bx(t,e){return Yu(4,2,t,e)}function Vx(t,e){return Yu(4,4,t,e)}function Hx(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Gx(t,e,n){return n=n!=null?n.concat([t]):null,Yu(4,4,Hx.bind(null,e,t),n)}function Em(){}function Wx(t,e){var n=er();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&xm(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function $x(t,e){var n=er();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&xm(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function jx(t,e,n){return xo&21?(gr(n,e)||(n=Z_(),xt.lanes|=n,So|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Sn=!0),t.memoizedState=n)}function AE(t,e){var n=ot;ot=n!==0&&4>n?n:4,t(!0);var r=Sf.transition;Sf.transition={};try{t(!1),e()}finally{ot=n,Sf.transition=r}}function Xx(){return er().memoizedState}function RE(t,e,n){var r=Di(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Yx(t))qx(e,n);else if(n=Rx(t,e,n,r),n!==null){var i=hn();mr(n,t,r,i),Kx(n,e,r)}}function PE(t,e,n){var r=Di(t),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Yx(t))qx(e,i);else{var o=t.alternate;if(t.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var s=e.lastRenderedState,a=o(s,n);if(i.hasEagerState=!0,i.eagerState=a,gr(a,s)){var l=e.interleaved;l===null?(i.next=i,mm(e)):(i.next=l.next,l.next=i),e.interleaved=i;return}}catch{}finally{}n=Rx(t,e,i,r),n!==null&&(i=hn(),mr(n,t,r,i),Kx(n,e,r))}}function Yx(t){var e=t.alternate;return t===xt||e!==null&&e===xt}function qx(t,e){Aa=hu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Kx(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,tm(t,n)}}var pu={readContext:Jn,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useInsertionEffect:tn,useLayoutEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useMutableSource:tn,useSyncExternalStore:tn,useId:tn,unstable_isNewReconciler:!1},LE={readContext:Jn,useCallback:function(t,e){return _r().memoizedState=[t,e===void 0?null:e],t},useContext:Jn,useEffect:pv,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,kc(4194308,4,Hx.bind(null,e,t),n)},useLayoutEffect:function(t,e){return kc(4194308,4,t,e)},useInsertionEffect:function(t,e){return kc(4,2,t,e)},useMemo:function(t,e){var n=_r();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=_r();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=RE.bind(null,xt,t),[r.memoizedState,t]},useRef:function(t){var e=_r();return t={current:t},e.memoizedState=t},useState:hv,useDebugValue:Em,useDeferredValue:function(t){return _r().memoizedState=t},useTransition:function(){var t=hv(!1),e=t[0];return t=AE.bind(null,t[1]),_r().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=xt,i=_r();if(yt){if(n===void 0)throw Error(ce(407));n=n()}else{if(n=e(),Wt===null)throw Error(ce(349));xo&30||Nx(r,e,n)}i.memoizedState=n;var o={value:n,getSnapshot:e};return i.queue=o,pv(kx.bind(null,r,o,t),[t]),r.flags|=2048,qa(9,Ux.bind(null,r,o,n,e),void 0,null),n},useId:function(){var t=_r(),e=Wt.identifierPrefix;if(yt){var n=jr,r=$r;n=(r&~(1<<32-pr(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=Xa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=CE++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},IE={readContext:Jn,useCallback:Wx,useContext:Jn,useEffect:Mm,useImperativeHandle:Gx,useInsertionEffect:Bx,useLayoutEffect:Vx,useMemo:$x,useReducer:wf,useRef:zx,useState:function(){return wf(Ya)},useDebugValue:Em,useDeferredValue:function(t){var e=er();return jx(e,Ut.memoizedState,t)},useTransition:function(){var t=wf(Ya)[0],e=er().memoizedState;return[t,e]},useMutableSource:Ix,useSyncExternalStore:Dx,useId:Xx,unstable_isNewReconciler:!1},DE={readContext:Jn,useCallback:Wx,useContext:Jn,useEffect:Mm,useImperativeHandle:Gx,useInsertionEffect:Bx,useLayoutEffect:Vx,useMemo:$x,useReducer:Mf,useRef:zx,useState:function(){return Mf(Ya)},useDebugValue:Em,useDeferredValue:function(t){var e=er();return Ut===null?e.memoizedState=t:jx(e,Ut.memoizedState,t)},useTransition:function(){var t=Mf(Ya)[0],e=er().memoizedState;return[t,e]},useMutableSource:Ix,useSyncExternalStore:Dx,useId:Xx,unstable_isNewReconciler:!1};function lr(t,e){if(t&&t.defaultProps){e=St({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Jh(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:St({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var qu={isMounted:function(t){return(t=t._reactInternals)?Co(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=hn(),i=Di(t),o=Yr(r,i);o.payload=e,n!=null&&(o.callback=n),e=Li(t,o,i),e!==null&&(mr(e,t,i,r),Nc(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=hn(),i=Di(t),o=Yr(r,i);o.tag=1,o.payload=e,n!=null&&(o.callback=n),e=Li(t,o,i),e!==null&&(mr(e,t,i,r),Nc(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=hn(),r=Di(t),i=Yr(n,r);i.tag=2,e!=null&&(i.callback=e),e=Li(t,i,r),e!==null&&(mr(e,t,r,n),Nc(e,t,r))}};function mv(t,e,n,r,i,o,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,o,s):e.prototype&&e.prototype.isPureReactComponent?!Va(n,r)||!Va(i,o):!0}function Zx(t,e,n){var r=!1,i=Fi,o=e.contextType;return typeof o=="object"&&o!==null?o=Jn(o):(i=Mn(e)?yo:cn.current,r=e.contextTypes,o=(r=r!=null)?Rs(t,i):Fi),e=new e(n,o),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=qu,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=o),e}function gv(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&qu.enqueueReplaceState(e,e.state,null)}function ep(t,e,n,r){var i=t.stateNode;i.props=n,i.state=t.memoizedState,i.refs={},gm(t);var o=e.contextType;typeof o=="object"&&o!==null?i.context=Jn(o):(o=Mn(e)?yo:cn.current,i.context=Rs(t,o)),i.state=t.memoizedState,o=e.getDerivedStateFromProps,typeof o=="function"&&(Jh(t,e,o,n),i.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(e=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),e!==i.state&&qu.enqueueReplaceState(i,i.state,null),du(t,n,i,r),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308)}function Ds(t,e){try{var n="",r=e;do n+=aM(r),r=r.return;while(r);var i=n}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:t,source:e,stack:i,digest:null}}function Ef(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function tp(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var NE=typeof WeakMap=="function"?WeakMap:Map;function Qx(t,e,n){n=Yr(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){gu||(gu=!0,dp=r),tp(t,e)},n}function Jx(t,e,n){n=Yr(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=e.value;n.payload=function(){return r(i)},n.callback=function(){tp(t,e)}}var o=t.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){tp(t,e),typeof r!="function"&&(Ii===null?Ii=new Set([this]):Ii.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),n}function vv(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new NE;var i=new Set;r.set(e,i)}else i=r.get(e),i===void 0&&(i=new Set,r.set(e,i));i.has(n)||(i.add(n),t=YE.bind(null,t,e,n),e.then(t,t))}function yv(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function _v(t,e,n,r,i){return t.mode&1?(t.flags|=65536,t.lanes=i,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Yr(-1,1),e.tag=2,Li(n,e,1))),n.lanes|=1),t)}var UE=ii.ReactCurrentOwner,Sn=!1;function dn(t,e,n,r){e.child=t===null?Ax(e,null,n,r):Ls(e,t.child,n,r)}function xv(t,e,n,r,i){n=n.render;var o=e.ref;return xs(e,i),r=Sm(t,e,n,r,o,i),n=wm(),t!==null&&!Sn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,Jr(t,e,i)):(yt&&n&&cm(e),e.flags|=1,dn(t,e,r,i),e.child)}function Sv(t,e,n,r,i){if(t===null){var o=n.type;return typeof o=="function"&&!Im(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=o,e1(t,e,o,r,i)):(t=Bc(n.type,null,r,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(o=t.child,!(t.lanes&i)){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:Va,n(s,r)&&t.ref===e.ref)return Jr(t,e,i)}return e.flags|=1,t=Ni(o,r),t.ref=e.ref,t.return=e,e.child=t}function e1(t,e,n,r,i){if(t!==null){var o=t.memoizedProps;if(Va(o,r)&&t.ref===e.ref)if(Sn=!1,e.pendingProps=r=o,(t.lanes&i)!==0)t.flags&131072&&(Sn=!0);else return e.lanes=t.lanes,Jr(t,e,i)}return np(t,e,n,r,i)}function t1(t,e,n){var r=e.pendingProps,i=r.children,o=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ft(ps,Pn),Pn|=n;else{if(!(n&1073741824))return t=o!==null?o.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ft(ps,Pn),Pn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,ft(ps,Pn),Pn|=r}else o!==null?(r=o.baseLanes|n,e.memoizedState=null):r=n,ft(ps,Pn),Pn|=r;return dn(t,e,i,n),e.child}function n1(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function np(t,e,n,r,i){var o=Mn(n)?yo:cn.current;return o=Rs(e,o),xs(e,i),n=Sm(t,e,n,r,o,i),r=wm(),t!==null&&!Sn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,Jr(t,e,i)):(yt&&r&&cm(e),e.flags|=1,dn(t,e,n,i),e.child)}function wv(t,e,n,r,i){if(Mn(n)){var o=!0;su(e)}else o=!1;if(xs(e,i),e.stateNode===null)Oc(t,e),Zx(e,n,r),ep(e,n,r,i),r=!0;else if(t===null){var s=e.stateNode,a=e.memoizedProps;s.props=a;var l=s.context,c=n.contextType;typeof c=="object"&&c!==null?c=Jn(c):(c=Mn(n)?yo:cn.current,c=Rs(e,c));var u=n.getDerivedStateFromProps,d=typeof u=="function"||typeof s.getSnapshotBeforeUpdate=="function";d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==r||l!==c)&&gv(e,s,r,c),vi=!1;var h=e.memoizedState;s.state=h,du(e,r,s,i),l=e.memoizedState,a!==r||h!==l||wn.current||vi?(typeof u=="function"&&(Jh(e,n,u,r),l=e.memoizedState),(a=vi||mv(e,n,a,r,h,l,c))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=l),s.props=r,s.state=l,s.context=c,r=a):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{s=e.stateNode,Px(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:lr(e.type,a),s.props=c,d=e.pendingProps,h=s.context,l=n.contextType,typeof l=="object"&&l!==null?l=Jn(l):(l=Mn(n)?yo:cn.current,l=Rs(e,l));var p=n.getDerivedStateFromProps;(u=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==d||h!==l)&&gv(e,s,r,l),vi=!1,h=e.memoizedState,s.state=h,du(e,r,s,i);var g=e.memoizedState;a!==d||h!==g||wn.current||vi?(typeof p=="function"&&(Jh(e,n,p,r),g=e.memoizedState),(c=vi||mv(e,n,c,r,h,g,l)||!1)?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,g,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,g,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=g),s.props=r,s.state=g,s.context=l,r=c):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),r=!1)}return rp(t,e,n,r,o,i)}function rp(t,e,n,r,i,o){n1(t,e);var s=(e.flags&128)!==0;if(!r&&!s)return i&&av(e,n,!1),Jr(t,e,o);r=e.stateNode,UE.current=e;var a=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&s?(e.child=Ls(e,t.child,null,o),e.child=Ls(e,null,a,o)):dn(t,e,a,o),e.memoizedState=r.state,i&&av(e,n,!0),e.child}function r1(t){var e=t.stateNode;e.pendingContext?sv(t,e.pendingContext,e.pendingContext!==e.context):e.context&&sv(t,e.context,!1),vm(t,e.containerInfo)}function Mv(t,e,n,r,i){return Ps(),dm(i),e.flags|=256,dn(t,e,n,r),e.child}var ip={dehydrated:null,treeContext:null,retryLane:0};function op(t){return{baseLanes:t,cachePool:null,transitions:null}}function i1(t,e,n){var r=e.pendingProps,i=_t.current,o=!1,s=(e.flags&128)!==0,a;if((a=s)||(a=t!==null&&t.memoizedState===null?!1:(i&2)!==0),a?(o=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(i|=1),ft(_t,i&1),t===null)return Zh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(s=r.children,t=r.fallback,o?(r=e.mode,o=e.child,s={mode:"hidden",children:s},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=s):o=Qu(s,r,0,null),t=go(t,r,n,null),o.return=e,t.return=e,o.sibling=t,e.child=o,e.child.memoizedState=op(n),e.memoizedState=ip,t):Tm(e,s));if(i=t.memoizedState,i!==null&&(a=i.dehydrated,a!==null))return kE(t,e,s,r,a,i,n);if(o){o=r.fallback,s=e.mode,i=t.child,a=i.sibling;var l={mode:"hidden",children:r.children};return!(s&1)&&e.child!==i?(r=e.child,r.childLanes=0,r.pendingProps=l,e.deletions=null):(r=Ni(i,l),r.subtreeFlags=i.subtreeFlags&14680064),a!==null?o=Ni(a,o):(o=go(o,s,n,null),o.flags|=2),o.return=e,r.return=e,r.sibling=o,e.child=r,r=o,o=e.child,s=t.child.memoizedState,s=s===null?op(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=t.childLanes&~n,e.memoizedState=ip,r}return o=t.child,t=o.sibling,r=Ni(o,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Tm(t,e){return e=Qu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function jl(t,e,n,r){return r!==null&&dm(r),Ls(e,t.child,null,n),t=Tm(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function kE(t,e,n,r,i,o,s){if(n)return e.flags&256?(e.flags&=-257,r=Ef(Error(ce(422))),jl(t,e,s,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(o=r.fallback,i=e.mode,r=Qu({mode:"visible",children:r.children},i,0,null),o=go(o,i,s,null),o.flags|=2,r.return=e,o.return=e,r.sibling=o,e.child=r,e.mode&1&&Ls(e,t.child,null,s),e.child.memoizedState=op(s),e.memoizedState=ip,o);if(!(e.mode&1))return jl(t,e,s,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var a=r.dgst;return r=a,o=Error(ce(419)),r=Ef(o,r,void 0),jl(t,e,s,r)}if(a=(s&t.childLanes)!==0,Sn||a){if(r=Wt,r!==null){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|s)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,Qr(t,i),mr(r,t,i,-1))}return Lm(),r=Ef(Error(ce(421))),jl(t,e,s,r)}return i.data==="$?"?(e.flags|=128,e.child=t.child,e=qE.bind(null,t),i._reactRetry=e,null):(t=o.treeContext,In=Pi(i.nextSibling),Nn=e,yt=!0,ur=null,t!==null&&(jn[Xn++]=$r,jn[Xn++]=jr,jn[Xn++]=_o,$r=t.id,jr=t.overflow,_o=e),e=Tm(e,r.children),e.flags|=4096,e)}function Ev(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Qh(t.return,e,n)}function Tf(t,e,n,r,i){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i)}function o1(t,e,n){var r=e.pendingProps,i=r.revealOrder,o=r.tail;if(dn(t,e,r.children,n),r=_t.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ev(t,n,e);else if(t.tag===19)Ev(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(ft(_t,r),!(e.mode&1))e.memoizedState=null;else switch(i){case"forwards":for(n=e.child,i=null;n!==null;)t=n.alternate,t!==null&&fu(t)===null&&(i=n),n=n.sibling;n=i,n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),Tf(e,!1,i,n,o);break;case"backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&fu(t)===null){e.child=i;break}t=i.sibling,i.sibling=n,n=i,i=t}Tf(e,!0,n,null,o);break;case"together":Tf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Oc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Jr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),So|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ce(153));if(e.child!==null){for(t=e.child,n=Ni(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ni(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function OE(t,e,n){switch(e.tag){case 3:r1(e),Ps();break;case 5:Lx(e);break;case 1:Mn(e.type)&&su(e);break;case 4:vm(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,i=e.memoizedProps.value;ft(cu,r._currentValue),r._currentValue=i;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(ft(_t,_t.current&1),e.flags|=128,null):n&e.child.childLanes?i1(t,e,n):(ft(_t,_t.current&1),t=Jr(t,e,n),t!==null?t.sibling:null);ft(_t,_t.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return o1(t,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ft(_t,_t.current),r)break;return null;case 22:case 23:return e.lanes=0,t1(t,e,n)}return Jr(t,e,n)}var s1,sp,a1,l1;s1=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};sp=function(){};a1=function(t,e,n,r){var i=t.memoizedProps;if(i!==r){t=e.stateNode,uo(Cr.current);var o=null;switch(n){case"input":i=Ah(t,i),r=Ah(t,r),o=[];break;case"select":i=St({},i,{value:void 0}),r=St({},r,{value:void 0}),o=[];break;case"textarea":i=Lh(t,i),r=Lh(t,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=iu)}Dh(n,r);var s;n=null;for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var a=i[c];for(s in a)a.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Na.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in r){var l=r[c];if(a=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(s in a)!a.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in l)l.hasOwnProperty(s)&&a[s]!==l[s]&&(n||(n={}),n[s]=l[s])}else n||(o||(o=[]),o.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(o=o||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Na.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&ht("scroll",t),o||a===l||(o=[])):(o=o||[]).push(c,l))}n&&(o=o||[]).push("style",n);var c=o;(e.updateQueue=c)&&(e.flags|=4)}};l1=function(t,e,n,r){n!==r&&(e.flags|=4)};function la(t,e){if(!yt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function nn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function FE(t,e,n){var r=e.pendingProps;switch(um(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(e),null;case 1:return Mn(e.type)&&ou(),nn(e),null;case 3:return r=e.stateNode,Is(),mt(wn),mt(cn),_m(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Wl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ur!==null&&(pp(ur),ur=null))),sp(t,e),nn(e),null;case 5:ym(e);var i=uo(ja.current);if(n=e.type,t!==null&&e.stateNode!=null)a1(t,e,n,r,i),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(ce(166));return nn(e),null}if(t=uo(Cr.current),Wl(e)){r=e.stateNode,n=e.type;var o=e.memoizedProps;switch(r[Mr]=e,r[Wa]=o,t=(e.mode&1)!==0,n){case"dialog":ht("cancel",r),ht("close",r);break;case"iframe":case"object":case"embed":ht("load",r);break;case"video":case"audio":for(i=0;i<xa.length;i++)ht(xa[i],r);break;case"source":ht("error",r);break;case"img":case"image":case"link":ht("error",r),ht("load",r);break;case"details":ht("toggle",r);break;case"input":Dg(r,o),ht("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},ht("invalid",r);break;case"textarea":Ug(r,o),ht("invalid",r)}Dh(n,o),i=null;for(var s in o)if(o.hasOwnProperty(s)){var a=o[s];s==="children"?typeof a=="string"?r.textContent!==a&&(o.suppressHydrationWarning!==!0&&Gl(r.textContent,a,t),i=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(o.suppressHydrationWarning!==!0&&Gl(r.textContent,a,t),i=["children",""+a]):Na.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&ht("scroll",r)}switch(n){case"input":Ul(r),Ng(r,o,!0);break;case"textarea":Ul(r),kg(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=iu)}r=i,e.updateQueue=r,r!==null&&(e.flags|=4)}else{s=i.nodeType===9?i:i.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=k_(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=s.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=s.createElement(n,{is:r.is}):(t=s.createElement(n),n==="select"&&(s=t,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):t=s.createElementNS(t,n),t[Mr]=e,t[Wa]=r,s1(t,e,!1,!1),e.stateNode=t;e:{switch(s=Nh(n,r),n){case"dialog":ht("cancel",t),ht("close",t),i=r;break;case"iframe":case"object":case"embed":ht("load",t),i=r;break;case"video":case"audio":for(i=0;i<xa.length;i++)ht(xa[i],t);i=r;break;case"source":ht("error",t),i=r;break;case"img":case"image":case"link":ht("error",t),ht("load",t),i=r;break;case"details":ht("toggle",t),i=r;break;case"input":Dg(t,r),i=Ah(t,r),ht("invalid",t);break;case"option":i=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},i=St({},r,{value:void 0}),ht("invalid",t);break;case"textarea":Ug(t,r),i=Lh(t,r),ht("invalid",t);break;default:i=r}Dh(n,i),a=i;for(o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="style"?z_(t,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&O_(t,l)):o==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ua(t,l):typeof l=="number"&&Ua(t,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Na.hasOwnProperty(o)?l!=null&&o==="onScroll"&&ht("scroll",t):l!=null&&qp(t,o,l,s))}switch(n){case"input":Ul(t),Ng(t,r,!1);break;case"textarea":Ul(t),kg(t);break;case"option":r.value!=null&&t.setAttribute("value",""+Oi(r.value));break;case"select":t.multiple=!!r.multiple,o=r.value,o!=null?gs(t,!!r.multiple,o,!1):r.defaultValue!=null&&gs(t,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(t.onclick=iu)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return nn(e),null;case 6:if(t&&e.stateNode!=null)l1(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(ce(166));if(n=uo(ja.current),uo(Cr.current),Wl(e)){if(r=e.stateNode,n=e.memoizedProps,r[Mr]=e,(o=r.nodeValue!==n)&&(t=Nn,t!==null))switch(t.tag){case 3:Gl(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Gl(r.nodeValue,n,(t.mode&1)!==0)}o&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Mr]=e,e.stateNode=r}return nn(e),null;case 13:if(mt(_t),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(yt&&In!==null&&e.mode&1&&!(e.flags&128))bx(),Ps(),e.flags|=98560,o=!1;else if(o=Wl(e),r!==null&&r.dehydrated!==null){if(t===null){if(!o)throw Error(ce(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(ce(317));o[Mr]=e}else Ps(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;nn(e),o=!1}else ur!==null&&(pp(ur),ur=null),o=!0;if(!o)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||_t.current&1?kt===0&&(kt=3):Lm())),e.updateQueue!==null&&(e.flags|=4),nn(e),null);case 4:return Is(),sp(t,e),t===null&&Ha(e.stateNode.containerInfo),nn(e),null;case 10:return pm(e.type._context),nn(e),null;case 17:return Mn(e.type)&&ou(),nn(e),null;case 19:if(mt(_t),o=e.memoizedState,o===null)return nn(e),null;if(r=(e.flags&128)!==0,s=o.rendering,s===null)if(r)la(o,!1);else{if(kt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=fu(t),s!==null){for(e.flags|=128,la(o,!1),r=s.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)o=n,t=r,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=t,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,t=s.dependencies,o.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ft(_t,_t.current&1|2),e.child}t=t.sibling}o.tail!==null&&Tt()>Ns&&(e.flags|=128,r=!0,la(o,!1),e.lanes=4194304)}else{if(!r)if(t=fu(s),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),la(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!yt)return nn(e),null}else 2*Tt()-o.renderingStartTime>Ns&&n!==1073741824&&(e.flags|=128,r=!0,la(o,!1),e.lanes=4194304);o.isBackwards?(s.sibling=e.child,e.child=s):(n=o.last,n!==null?n.sibling=s:e.child=s,o.last=s)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=Tt(),e.sibling=null,n=_t.current,ft(_t,r?n&1|2:n&1),e):(nn(e),null);case 22:case 23:return Pm(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Pn&1073741824&&(nn(e),e.subtreeFlags&6&&(e.flags|=8192)):nn(e),null;case 24:return null;case 25:return null}throw Error(ce(156,e.tag))}function zE(t,e){switch(um(e),e.tag){case 1:return Mn(e.type)&&ou(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Is(),mt(wn),mt(cn),_m(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return ym(e),null;case 13:if(mt(_t),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ce(340));Ps()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return mt(_t),null;case 4:return Is(),null;case 10:return pm(e.type._context),null;case 22:case 23:return Pm(),null;case 24:return null;default:return null}}var Xl=!1,an=!1,BE=typeof WeakSet=="function"?WeakSet:Set,Me=null;function hs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Et(t,e,r)}else n.current=null}function ap(t,e,n){try{n()}catch(r){Et(t,e,r)}}var Tv=!1;function VE(t,e){if(Wh=tu,t=hx(),lm(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,a=-1,l=-1,c=0,u=0,d=t,h=null;t:for(;;){for(var p;d!==n||i!==0&&d.nodeType!==3||(a=s+i),d!==o||r!==0&&d.nodeType!==3||(l=s+r),d.nodeType===3&&(s+=d.nodeValue.length),(p=d.firstChild)!==null;)h=d,d=p;for(;;){if(d===t)break t;if(h===n&&++c===i&&(a=s),h===o&&++u===r&&(l=s),(p=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for($h={focusedElem:t,selectionRange:n},tu=!1,Me=e;Me!==null;)if(e=Me,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Me=t;else for(;Me!==null;){e=Me;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var v=g.memoizedProps,m=g.memoizedState,f=e.stateNode,y=f.getSnapshotBeforeUpdate(e.elementType===e.type?v:lr(e.type,v),m);f.__reactInternalSnapshotBeforeUpdate=y}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ce(163))}}catch(x){Et(e,e.return,x)}if(t=e.sibling,t!==null){t.return=e.return,Me=t;break}Me=e.return}return g=Tv,Tv=!1,g}function Ra(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&t)===t){var o=i.destroy;i.destroy=void 0,o!==void 0&&ap(e,n,o)}i=i.next}while(i!==r)}}function Ku(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function lp(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function c1(t){var e=t.alternate;e!==null&&(t.alternate=null,c1(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Mr],delete e[Wa],delete e[Yh],delete e[ME],delete e[EE])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function u1(t){return t.tag===5||t.tag===3||t.tag===4}function bv(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||u1(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function cp(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=iu));else if(r!==4&&(t=t.child,t!==null))for(cp(t,e,n),t=t.sibling;t!==null;)cp(t,e,n),t=t.sibling}function up(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(up(t,e,n),t=t.sibling;t!==null;)up(t,e,n),t=t.sibling}var Xt=null,cr=!1;function ai(t,e,n){for(n=n.child;n!==null;)d1(t,e,n),n=n.sibling}function d1(t,e,n){if(br&&typeof br.onCommitFiberUnmount=="function")try{br.onCommitFiberUnmount(Hu,n)}catch{}switch(n.tag){case 5:an||hs(n,e);case 6:var r=Xt,i=cr;Xt=null,ai(t,e,n),Xt=r,cr=i,Xt!==null&&(cr?(t=Xt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Xt.removeChild(n.stateNode));break;case 18:Xt!==null&&(cr?(t=Xt,n=n.stateNode,t.nodeType===8?yf(t.parentNode,n):t.nodeType===1&&yf(t,n),za(t)):yf(Xt,n.stateNode));break;case 4:r=Xt,i=cr,Xt=n.stateNode.containerInfo,cr=!0,ai(t,e,n),Xt=r,cr=i;break;case 0:case 11:case 14:case 15:if(!an&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,s=o.destroy;o=o.tag,s!==void 0&&(o&2||o&4)&&ap(n,e,s),i=i.next}while(i!==r)}ai(t,e,n);break;case 1:if(!an&&(hs(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){Et(n,e,a)}ai(t,e,n);break;case 21:ai(t,e,n);break;case 22:n.mode&1?(an=(r=an)||n.memoizedState!==null,ai(t,e,n),an=r):ai(t,e,n);break;default:ai(t,e,n)}}function Cv(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new BE),e.forEach(function(r){var i=KE.bind(null,t,r);n.has(r)||(n.add(r),r.then(i,i))})}}function ir(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var o=t,s=e,a=s;e:for(;a!==null;){switch(a.tag){case 5:Xt=a.stateNode,cr=!1;break e;case 3:Xt=a.stateNode.containerInfo,cr=!0;break e;case 4:Xt=a.stateNode.containerInfo,cr=!0;break e}a=a.return}if(Xt===null)throw Error(ce(160));d1(o,s,i),Xt=null,cr=!1;var l=i.alternate;l!==null&&(l.return=null),i.return=null}catch(c){Et(i,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)f1(e,t),e=e.sibling}function f1(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ir(e,t),yr(t),r&4){try{Ra(3,t,t.return),Ku(3,t)}catch(v){Et(t,t.return,v)}try{Ra(5,t,t.return)}catch(v){Et(t,t.return,v)}}break;case 1:ir(e,t),yr(t),r&512&&n!==null&&hs(n,n.return);break;case 5:if(ir(e,t),yr(t),r&512&&n!==null&&hs(n,n.return),t.flags&32){var i=t.stateNode;try{Ua(i,"")}catch(v){Et(t,t.return,v)}}if(r&4&&(i=t.stateNode,i!=null)){var o=t.memoizedProps,s=n!==null?n.memoizedProps:o,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&o.type==="radio"&&o.name!=null&&N_(i,o),Nh(a,s);var c=Nh(a,o);for(s=0;s<l.length;s+=2){var u=l[s],d=l[s+1];u==="style"?z_(i,d):u==="dangerouslySetInnerHTML"?O_(i,d):u==="children"?Ua(i,d):qp(i,u,d,c)}switch(a){case"input":Rh(i,o);break;case"textarea":U_(i,o);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var p=o.value;p!=null?gs(i,!!o.multiple,p,!1):h!==!!o.multiple&&(o.defaultValue!=null?gs(i,!!o.multiple,o.defaultValue,!0):gs(i,!!o.multiple,o.multiple?[]:"",!1))}i[Wa]=o}catch(v){Et(t,t.return,v)}}break;case 6:if(ir(e,t),yr(t),r&4){if(t.stateNode===null)throw Error(ce(162));i=t.stateNode,o=t.memoizedProps;try{i.nodeValue=o}catch(v){Et(t,t.return,v)}}break;case 3:if(ir(e,t),yr(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{za(e.containerInfo)}catch(v){Et(t,t.return,v)}break;case 4:ir(e,t),yr(t);break;case 13:ir(e,t),yr(t),i=t.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(Am=Tt())),r&4&&Cv(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(an=(c=an)||u,ir(e,t),an=c):ir(e,t),yr(t),r&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(Me=t,u=t.child;u!==null;){for(d=Me=u;Me!==null;){switch(h=Me,p=h.child,h.tag){case 0:case 11:case 14:case 15:Ra(4,h,h.return);break;case 1:hs(h,h.return);var g=h.stateNode;if(typeof g.componentWillUnmount=="function"){r=h,n=h.return;try{e=r,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(v){Et(r,n,v)}}break;case 5:hs(h,h.return);break;case 22:if(h.memoizedState!==null){Rv(d);continue}}p!==null?(p.return=h,Me=p):Rv(d)}u=u.sibling}e:for(u=null,d=t;;){if(d.tag===5){if(u===null){u=d;try{i=d.stateNode,c?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(a=d.stateNode,l=d.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=F_("display",s))}catch(v){Et(t,t.return,v)}}}else if(d.tag===6){if(u===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(v){Et(t,t.return,v)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;u===d&&(u=null),d=d.return}u===d&&(u=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:ir(e,t),yr(t),r&4&&Cv(t);break;case 21:break;default:ir(e,t),yr(t)}}function yr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(u1(n)){var r=n;break e}n=n.return}throw Error(ce(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Ua(i,""),r.flags&=-33);var o=bv(t);up(t,o,i);break;case 3:case 4:var s=r.stateNode.containerInfo,a=bv(t);cp(t,a,s);break;default:throw Error(ce(161))}}catch(l){Et(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function HE(t,e,n){Me=t,h1(t)}function h1(t,e,n){for(var r=(t.mode&1)!==0;Me!==null;){var i=Me,o=i.child;if(i.tag===22&&r){var s=i.memoizedState!==null||Xl;if(!s){var a=i.alternate,l=a!==null&&a.memoizedState!==null||an;a=Xl;var c=an;if(Xl=s,(an=l)&&!c)for(Me=i;Me!==null;)s=Me,l=s.child,s.tag===22&&s.memoizedState!==null?Pv(i):l!==null?(l.return=s,Me=l):Pv(i);for(;o!==null;)Me=o,h1(o),o=o.sibling;Me=i,Xl=a,an=c}Av(t)}else i.subtreeFlags&8772&&o!==null?(o.return=i,Me=o):Av(t)}}function Av(t){for(;Me!==null;){var e=Me;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:an||Ku(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!an)if(n===null)r.componentDidMount();else{var i=e.elementType===e.type?n.memoizedProps:lr(e.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=e.updateQueue;o!==null&&fv(e,o,r);break;case 3:var s=e.updateQueue;if(s!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}fv(e,s,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var d=u.dehydrated;d!==null&&za(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ce(163))}an||e.flags&512&&lp(e)}catch(h){Et(e,e.return,h)}}if(e===t){Me=null;break}if(n=e.sibling,n!==null){n.return=e.return,Me=n;break}Me=e.return}}function Rv(t){for(;Me!==null;){var e=Me;if(e===t){Me=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Me=n;break}Me=e.return}}function Pv(t){for(;Me!==null;){var e=Me;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ku(4,e)}catch(l){Et(e,n,l)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var i=e.return;try{r.componentDidMount()}catch(l){Et(e,i,l)}}var o=e.return;try{lp(e)}catch(l){Et(e,o,l)}break;case 5:var s=e.return;try{lp(e)}catch(l){Et(e,s,l)}}}catch(l){Et(e,e.return,l)}if(e===t){Me=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Me=a;break}Me=e.return}}var GE=Math.ceil,mu=ii.ReactCurrentDispatcher,bm=ii.ReactCurrentOwner,Qn=ii.ReactCurrentBatchConfig,Ze=0,Wt=null,Dt=null,Kt=0,Pn=0,ps=Wi(0),kt=0,Ka=null,So=0,Zu=0,Cm=0,Pa=null,_n=null,Am=0,Ns=1/0,Vr=null,gu=!1,dp=null,Ii=null,Yl=!1,Mi=null,vu=0,La=0,fp=null,Fc=-1,zc=0;function hn(){return Ze&6?Tt():Fc!==-1?Fc:Fc=Tt()}function Di(t){return t.mode&1?Ze&2&&Kt!==0?Kt&-Kt:bE.transition!==null?(zc===0&&(zc=Z_()),zc):(t=ot,t!==0||(t=window.event,t=t===void 0?16:ix(t.type)),t):1}function mr(t,e,n,r){if(50<La)throw La=0,fp=null,Error(ce(185));cl(t,n,r),(!(Ze&2)||t!==Wt)&&(t===Wt&&(!(Ze&2)&&(Zu|=n),kt===4&&_i(t,Kt)),En(t,r),n===1&&Ze===0&&!(e.mode&1)&&(Ns=Tt()+500,Xu&&$i()))}function En(t,e){var n=t.callbackNode;bM(t,e);var r=eu(t,t===Wt?Kt:0);if(r===0)n!==null&&zg(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&zg(n),e===1)t.tag===0?TE(Lv.bind(null,t)):Mx(Lv.bind(null,t)),SE(function(){!(Ze&6)&&$i()}),n=null;else{switch(Q_(r)){case 1:n=em;break;case 4:n=q_;break;case 16:n=Jc;break;case 536870912:n=K_;break;default:n=Jc}n=S1(n,p1.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function p1(t,e){if(Fc=-1,zc=0,Ze&6)throw Error(ce(327));var n=t.callbackNode;if(Ss()&&t.callbackNode!==n)return null;var r=eu(t,t===Wt?Kt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=yu(t,r);else{e=r;var i=Ze;Ze|=2;var o=g1();(Wt!==t||Kt!==e)&&(Vr=null,Ns=Tt()+500,mo(t,e));do try{jE();break}catch(a){m1(t,a)}while(!0);hm(),mu.current=o,Ze=i,Dt!==null?e=0:(Wt=null,Kt=0,e=kt)}if(e!==0){if(e===2&&(i=zh(t),i!==0&&(r=i,e=hp(t,i))),e===1)throw n=Ka,mo(t,0),_i(t,r),En(t,Tt()),n;if(e===6)_i(t,r);else{if(i=t.current.alternate,!(r&30)&&!WE(i)&&(e=yu(t,r),e===2&&(o=zh(t),o!==0&&(r=o,e=hp(t,o))),e===1))throw n=Ka,mo(t,0),_i(t,r),En(t,Tt()),n;switch(t.finishedWork=i,t.finishedLanes=r,e){case 0:case 1:throw Error(ce(345));case 2:no(t,_n,Vr);break;case 3:if(_i(t,r),(r&130023424)===r&&(e=Am+500-Tt(),10<e)){if(eu(t,0)!==0)break;if(i=t.suspendedLanes,(i&r)!==r){hn(),t.pingedLanes|=t.suspendedLanes&i;break}t.timeoutHandle=Xh(no.bind(null,t,_n,Vr),e);break}no(t,_n,Vr);break;case 4:if(_i(t,r),(r&4194240)===r)break;for(e=t.eventTimes,i=-1;0<r;){var s=31-pr(r);o=1<<s,s=e[s],s>i&&(i=s),r&=~o}if(r=i,r=Tt()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*GE(r/1960))-r,10<r){t.timeoutHandle=Xh(no.bind(null,t,_n,Vr),r);break}no(t,_n,Vr);break;case 5:no(t,_n,Vr);break;default:throw Error(ce(329))}}}return En(t,Tt()),t.callbackNode===n?p1.bind(null,t):null}function hp(t,e){var n=Pa;return t.current.memoizedState.isDehydrated&&(mo(t,e).flags|=256),t=yu(t,e),t!==2&&(e=_n,_n=n,e!==null&&pp(e)),t}function pp(t){_n===null?_n=t:_n.push.apply(_n,t)}function WE(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],o=i.getSnapshot;i=i.value;try{if(!gr(o(),i))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function _i(t,e){for(e&=~Cm,e&=~Zu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-pr(e),r=1<<n;t[n]=-1,e&=~r}}function Lv(t){if(Ze&6)throw Error(ce(327));Ss();var e=eu(t,0);if(!(e&1))return En(t,Tt()),null;var n=yu(t,e);if(t.tag!==0&&n===2){var r=zh(t);r!==0&&(e=r,n=hp(t,r))}if(n===1)throw n=Ka,mo(t,0),_i(t,e),En(t,Tt()),n;if(n===6)throw Error(ce(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,no(t,_n,Vr),En(t,Tt()),null}function Rm(t,e){var n=Ze;Ze|=1;try{return t(e)}finally{Ze=n,Ze===0&&(Ns=Tt()+500,Xu&&$i())}}function wo(t){Mi!==null&&Mi.tag===0&&!(Ze&6)&&Ss();var e=Ze;Ze|=1;var n=Qn.transition,r=ot;try{if(Qn.transition=null,ot=1,t)return t()}finally{ot=r,Qn.transition=n,Ze=e,!(Ze&6)&&$i()}}function Pm(){Pn=ps.current,mt(ps)}function mo(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,xE(n)),Dt!==null)for(n=Dt.return;n!==null;){var r=n;switch(um(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ou();break;case 3:Is(),mt(wn),mt(cn),_m();break;case 5:ym(r);break;case 4:Is();break;case 13:mt(_t);break;case 19:mt(_t);break;case 10:pm(r.type._context);break;case 22:case 23:Pm()}n=n.return}if(Wt=t,Dt=t=Ni(t.current,null),Kt=Pn=e,kt=0,Ka=null,Cm=Zu=So=0,_n=Pa=null,co!==null){for(e=0;e<co.length;e++)if(n=co[e],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,o=n.pending;if(o!==null){var s=o.next;o.next=i,r.next=s}n.pending=r}co=null}return t}function m1(t,e){do{var n=Dt;try{if(hm(),Uc.current=pu,hu){for(var r=xt.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}hu=!1}if(xo=0,Gt=Ut=xt=null,Aa=!1,Xa=0,bm.current=null,n===null||n.return===null){kt=1,Ka=e,Dt=null;break}e:{var o=t,s=n.return,a=n,l=e;if(e=Kt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,d=u.tag;if(!(u.mode&1)&&(d===0||d===11||d===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=yv(s);if(p!==null){p.flags&=-257,_v(p,s,a,o,e),p.mode&1&&vv(o,c,e),e=p,l=c;var g=e.updateQueue;if(g===null){var v=new Set;v.add(l),e.updateQueue=v}else g.add(l);break e}else{if(!(e&1)){vv(o,c,e),Lm();break e}l=Error(ce(426))}}else if(yt&&a.mode&1){var m=yv(s);if(m!==null){!(m.flags&65536)&&(m.flags|=256),_v(m,s,a,o,e),dm(Ds(l,a));break e}}o=l=Ds(l,a),kt!==4&&(kt=2),Pa===null?Pa=[o]:Pa.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,e&=-e,o.lanes|=e;var f=Qx(o,l,e);dv(o,f);break e;case 1:a=l;var y=o.type,_=o.stateNode;if(!(o.flags&128)&&(typeof y.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Ii===null||!Ii.has(_)))){o.flags|=65536,e&=-e,o.lanes|=e;var x=Jx(o,a,e);dv(o,x);break e}}o=o.return}while(o!==null)}y1(n)}catch(C){e=C,Dt===n&&n!==null&&(Dt=n=n.return);continue}break}while(!0)}function g1(){var t=mu.current;return mu.current=pu,t===null?pu:t}function Lm(){(kt===0||kt===3||kt===2)&&(kt=4),Wt===null||!(So&268435455)&&!(Zu&268435455)||_i(Wt,Kt)}function yu(t,e){var n=Ze;Ze|=2;var r=g1();(Wt!==t||Kt!==e)&&(Vr=null,mo(t,e));do try{$E();break}catch(i){m1(t,i)}while(!0);if(hm(),Ze=n,mu.current=r,Dt!==null)throw Error(ce(261));return Wt=null,Kt=0,kt}function $E(){for(;Dt!==null;)v1(Dt)}function jE(){for(;Dt!==null&&!vM();)v1(Dt)}function v1(t){var e=x1(t.alternate,t,Pn);t.memoizedProps=t.pendingProps,e===null?y1(t):Dt=e,bm.current=null}function y1(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=zE(n,e),n!==null){n.flags&=32767,Dt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{kt=6,Dt=null;return}}else if(n=FE(n,e,Pn),n!==null){Dt=n;return}if(e=e.sibling,e!==null){Dt=e;return}Dt=e=t}while(e!==null);kt===0&&(kt=5)}function no(t,e,n){var r=ot,i=Qn.transition;try{Qn.transition=null,ot=1,XE(t,e,n,r)}finally{Qn.transition=i,ot=r}return null}function XE(t,e,n,r){do Ss();while(Mi!==null);if(Ze&6)throw Error(ce(327));n=t.finishedWork;var i=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ce(177));t.callbackNode=null,t.callbackPriority=0;var o=n.lanes|n.childLanes;if(CM(t,o),t===Wt&&(Dt=Wt=null,Kt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Yl||(Yl=!0,S1(Jc,function(){return Ss(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Qn.transition,Qn.transition=null;var s=ot;ot=1;var a=Ze;Ze|=4,bm.current=null,VE(t,n),f1(n,t),hE($h),tu=!!Wh,$h=Wh=null,t.current=n,HE(n),yM(),Ze=a,ot=s,Qn.transition=o}else t.current=n;if(Yl&&(Yl=!1,Mi=t,vu=i),o=t.pendingLanes,o===0&&(Ii=null),SM(n.stateNode),En(t,Tt()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)i=e[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(gu)throw gu=!1,t=dp,dp=null,t;return vu&1&&t.tag!==0&&Ss(),o=t.pendingLanes,o&1?t===fp?La++:(La=0,fp=t):La=0,$i(),null}function Ss(){if(Mi!==null){var t=Q_(vu),e=Qn.transition,n=ot;try{if(Qn.transition=null,ot=16>t?16:t,Mi===null)var r=!1;else{if(t=Mi,Mi=null,vu=0,Ze&6)throw Error(ce(331));var i=Ze;for(Ze|=4,Me=t.current;Me!==null;){var o=Me,s=o.child;if(Me.flags&16){var a=o.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Me=c;Me!==null;){var u=Me;switch(u.tag){case 0:case 11:case 15:Ra(8,u,o)}var d=u.child;if(d!==null)d.return=u,Me=d;else for(;Me!==null;){u=Me;var h=u.sibling,p=u.return;if(c1(u),u===c){Me=null;break}if(h!==null){h.return=p,Me=h;break}Me=p}}}var g=o.alternate;if(g!==null){var v=g.child;if(v!==null){g.child=null;do{var m=v.sibling;v.sibling=null,v=m}while(v!==null)}}Me=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,Me=s;else e:for(;Me!==null;){if(o=Me,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Ra(9,o,o.return)}var f=o.sibling;if(f!==null){f.return=o.return,Me=f;break e}Me=o.return}}var y=t.current;for(Me=y;Me!==null;){s=Me;var _=s.child;if(s.subtreeFlags&2064&&_!==null)_.return=s,Me=_;else e:for(s=y;Me!==null;){if(a=Me,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ku(9,a)}}catch(C){Et(a,a.return,C)}if(a===s){Me=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,Me=x;break e}Me=a.return}}if(Ze=i,$i(),br&&typeof br.onPostCommitFiberRoot=="function")try{br.onPostCommitFiberRoot(Hu,t)}catch{}r=!0}return r}finally{ot=n,Qn.transition=e}}return!1}function Iv(t,e,n){e=Ds(n,e),e=Qx(t,e,1),t=Li(t,e,1),e=hn(),t!==null&&(cl(t,1,e),En(t,e))}function Et(t,e,n){if(t.tag===3)Iv(t,t,n);else for(;e!==null;){if(e.tag===3){Iv(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ii===null||!Ii.has(r))){t=Ds(n,t),t=Jx(e,t,1),e=Li(e,t,1),t=hn(),e!==null&&(cl(e,1,t),En(e,t));break}}e=e.return}}function YE(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=hn(),t.pingedLanes|=t.suspendedLanes&n,Wt===t&&(Kt&n)===n&&(kt===4||kt===3&&(Kt&130023424)===Kt&&500>Tt()-Am?mo(t,0):Cm|=n),En(t,e)}function _1(t,e){e===0&&(t.mode&1?(e=Fl,Fl<<=1,!(Fl&130023424)&&(Fl=4194304)):e=1);var n=hn();t=Qr(t,e),t!==null&&(cl(t,e,n),En(t,n))}function qE(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),_1(t,n)}function KE(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,i=t.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(ce(314))}r!==null&&r.delete(e),_1(t,n)}var x1;x1=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||wn.current)Sn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Sn=!1,OE(t,e,n);Sn=!!(t.flags&131072)}else Sn=!1,yt&&e.flags&1048576&&Ex(e,lu,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Oc(t,e),t=e.pendingProps;var i=Rs(e,cn.current);xs(e,n),i=Sm(null,e,r,t,i,n);var o=wm();return e.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Mn(r)?(o=!0,su(e)):o=!1,e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,gm(e),i.updater=qu,e.stateNode=i,i._reactInternals=e,ep(e,r,t,n),e=rp(null,e,r,!0,o,n)):(e.tag=0,yt&&o&&cm(e),dn(null,e,i,n),e=e.child),e;case 16:r=e.elementType;e:{switch(Oc(t,e),t=e.pendingProps,i=r._init,r=i(r._payload),e.type=r,i=e.tag=QE(r),t=lr(r,t),i){case 0:e=np(null,e,r,t,n);break e;case 1:e=wv(null,e,r,t,n);break e;case 11:e=xv(null,e,r,t,n);break e;case 14:e=Sv(null,e,r,lr(r.type,t),n);break e}throw Error(ce(306,r,""))}return e;case 0:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:lr(r,i),np(t,e,r,i,n);case 1:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:lr(r,i),wv(t,e,r,i,n);case 3:e:{if(r1(e),t===null)throw Error(ce(387));r=e.pendingProps,o=e.memoizedState,i=o.element,Px(t,e),du(e,r,null,n);var s=e.memoizedState;if(r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){i=Ds(Error(ce(423)),e),e=Mv(t,e,r,n,i);break e}else if(r!==i){i=Ds(Error(ce(424)),e),e=Mv(t,e,r,n,i);break e}else for(In=Pi(e.stateNode.containerInfo.firstChild),Nn=e,yt=!0,ur=null,n=Ax(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ps(),r===i){e=Jr(t,e,n);break e}dn(t,e,r,n)}e=e.child}return e;case 5:return Lx(e),t===null&&Zh(e),r=e.type,i=e.pendingProps,o=t!==null?t.memoizedProps:null,s=i.children,jh(r,i)?s=null:o!==null&&jh(r,o)&&(e.flags|=32),n1(t,e),dn(t,e,s,n),e.child;case 6:return t===null&&Zh(e),null;case 13:return i1(t,e,n);case 4:return vm(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Ls(e,null,r,n):dn(t,e,r,n),e.child;case 11:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:lr(r,i),xv(t,e,r,i,n);case 7:return dn(t,e,e.pendingProps,n),e.child;case 8:return dn(t,e,e.pendingProps.children,n),e.child;case 12:return dn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,i=e.pendingProps,o=e.memoizedProps,s=i.value,ft(cu,r._currentValue),r._currentValue=s,o!==null)if(gr(o.value,s)){if(o.children===i.children&&!wn.current){e=Jr(t,e,n);break e}}else for(o=e.child,o!==null&&(o.return=e);o!==null;){var a=o.dependencies;if(a!==null){s=o.child;for(var l=a.firstContext;l!==null;){if(l.context===r){if(o.tag===1){l=Yr(-1,n&-n),l.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Qh(o.return,n,e),a.lanes|=n;break}l=l.next}}else if(o.tag===10)s=o.type===e.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(ce(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),Qh(s,n,e),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===e){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}dn(t,e,i.children,n),e=e.child}return e;case 9:return i=e.type,r=e.pendingProps.children,xs(e,n),i=Jn(i),r=r(i),e.flags|=1,dn(t,e,r,n),e.child;case 14:return r=e.type,i=lr(r,e.pendingProps),i=lr(r.type,i),Sv(t,e,r,i,n);case 15:return e1(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:lr(r,i),Oc(t,e),e.tag=1,Mn(r)?(t=!0,su(e)):t=!1,xs(e,n),Zx(e,r,i),ep(e,r,i,n),rp(null,e,r,!0,t,n);case 19:return o1(t,e,n);case 22:return t1(t,e,n)}throw Error(ce(156,e.tag))};function S1(t,e){return Y_(t,e)}function ZE(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,e,n,r){return new ZE(t,e,n,r)}function Im(t){return t=t.prototype,!(!t||!t.isReactComponent)}function QE(t){if(typeof t=="function")return Im(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Zp)return 11;if(t===Qp)return 14}return 2}function Ni(t,e){var n=t.alternate;return n===null?(n=qn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Bc(t,e,n,r,i,o){var s=2;if(r=t,typeof t=="function")Im(t)&&(s=1);else if(typeof t=="string")s=5;else e:switch(t){case is:return go(n.children,i,o,e);case Kp:s=8,i|=8;break;case Eh:return t=qn(12,n,e,i|2),t.elementType=Eh,t.lanes=o,t;case Th:return t=qn(13,n,e,i),t.elementType=Th,t.lanes=o,t;case bh:return t=qn(19,n,e,i),t.elementType=bh,t.lanes=o,t;case L_:return Qu(n,i,o,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case R_:s=10;break e;case P_:s=9;break e;case Zp:s=11;break e;case Qp:s=14;break e;case gi:s=16,r=null;break e}throw Error(ce(130,t==null?t:typeof t,""))}return e=qn(s,n,e,i),e.elementType=t,e.type=r,e.lanes=o,e}function go(t,e,n,r){return t=qn(7,t,r,e),t.lanes=n,t}function Qu(t,e,n,r){return t=qn(22,t,r,e),t.elementType=L_,t.lanes=n,t.stateNode={isHidden:!1},t}function bf(t,e,n){return t=qn(6,t,null,e),t.lanes=n,t}function Cf(t,e,n){return e=qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function JE(t,e,n,r,i){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=af(0),this.expirationTimes=af(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=af(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Dm(t,e,n,r,i,o,s,a,l){return t=new JE(t,e,n,a,l),e===1?(e=1,o===!0&&(e|=8)):e=0,o=qn(3,null,null,e),t.current=o,o.stateNode=t,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},gm(o),t}function eT(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:rs,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function w1(t){if(!t)return Fi;t=t._reactInternals;e:{if(Co(t)!==t||t.tag!==1)throw Error(ce(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Mn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ce(171))}if(t.tag===1){var n=t.type;if(Mn(n))return wx(t,n,e)}return e}function M1(t,e,n,r,i,o,s,a,l){return t=Dm(n,r,!0,t,i,o,s,a,l),t.context=w1(null),n=t.current,r=hn(),i=Di(n),o=Yr(r,i),o.callback=e??null,Li(n,o,i),t.current.lanes=i,cl(t,i,r),En(t,r),t}function Ju(t,e,n,r){var i=e.current,o=hn(),s=Di(i);return n=w1(n),e.context===null?e.context=n:e.pendingContext=n,e=Yr(o,s),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Li(i,e,s),t!==null&&(mr(t,i,s,o),Nc(t,i,s)),s}function _u(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Dv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Nm(t,e){Dv(t,e),(t=t.alternate)&&Dv(t,e)}function tT(){return null}var E1=typeof reportError=="function"?reportError:function(t){console.error(t)};function Um(t){this._internalRoot=t}ed.prototype.render=Um.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ce(409));Ju(t,e,null,null)};ed.prototype.unmount=Um.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;wo(function(){Ju(null,t,null,null)}),e[Zr]=null}};function ed(t){this._internalRoot=t}ed.prototype.unstable_scheduleHydration=function(t){if(t){var e=tx();t={blockedOn:null,target:t,priority:e};for(var n=0;n<yi.length&&e!==0&&e<yi[n].priority;n++);yi.splice(n,0,t),n===0&&rx(t)}};function km(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function td(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Nv(){}function nT(t,e,n,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var c=_u(s);o.call(c)}}var s=M1(e,r,t,0,null,!1,!1,"",Nv);return t._reactRootContainer=s,t[Zr]=s.current,Ha(t.nodeType===8?t.parentNode:t),wo(),s}for(;i=t.lastChild;)t.removeChild(i);if(typeof r=="function"){var a=r;r=function(){var c=_u(l);a.call(c)}}var l=Dm(t,0,!1,null,null,!1,!1,"",Nv);return t._reactRootContainer=l,t[Zr]=l.current,Ha(t.nodeType===8?t.parentNode:t),wo(function(){Ju(e,l,n,r)}),l}function nd(t,e,n,r,i){var o=n._reactRootContainer;if(o){var s=o;if(typeof i=="function"){var a=i;i=function(){var l=_u(s);a.call(l)}}Ju(e,s,t,i)}else s=nT(n,e,t,i,r);return _u(s)}J_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=_a(e.pendingLanes);n!==0&&(tm(e,n|1),En(e,Tt()),!(Ze&6)&&(Ns=Tt()+500,$i()))}break;case 13:wo(function(){var r=Qr(t,1);if(r!==null){var i=hn();mr(r,t,1,i)}}),Nm(t,1)}};nm=function(t){if(t.tag===13){var e=Qr(t,134217728);if(e!==null){var n=hn();mr(e,t,134217728,n)}Nm(t,134217728)}};ex=function(t){if(t.tag===13){var e=Di(t),n=Qr(t,e);if(n!==null){var r=hn();mr(n,t,e,r)}Nm(t,e)}};tx=function(){return ot};nx=function(t,e){var n=ot;try{return ot=t,e()}finally{ot=n}};kh=function(t,e,n){switch(e){case"input":if(Rh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var i=ju(r);if(!i)throw Error(ce(90));D_(r),Rh(r,i)}}}break;case"textarea":U_(t,n);break;case"select":e=n.value,e!=null&&gs(t,!!n.multiple,e,!1)}};H_=Rm;G_=wo;var rT={usingClientEntryPoint:!1,Events:[dl,ls,ju,B_,V_,Rm]},ca={findFiberByHostInstance:lo,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},iT={bundleType:ca.bundleType,version:ca.version,rendererPackageName:ca.rendererPackageName,rendererConfig:ca.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ii.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=j_(t),t===null?null:t.stateNode},findFiberByHostInstance:ca.findFiberByHostInstance||tT,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ql.isDisabled&&ql.supportsFiber)try{Hu=ql.inject(iT),br=ql}catch{}}Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rT;Fn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!km(e))throw Error(ce(200));return eT(t,e,null,n)};Fn.createRoot=function(t,e){if(!km(t))throw Error(ce(299));var n=!1,r="",i=E1;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=Dm(t,1,!1,null,null,n,!1,r,i),t[Zr]=e.current,Ha(t.nodeType===8?t.parentNode:t),new Um(e)};Fn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ce(188)):(t=Object.keys(t).join(","),Error(ce(268,t)));return t=j_(e),t=t===null?null:t.stateNode,t};Fn.flushSync=function(t){return wo(t)};Fn.hydrate=function(t,e,n){if(!td(e))throw Error(ce(200));return nd(null,t,e,!0,n)};Fn.hydrateRoot=function(t,e,n){if(!km(t))throw Error(ce(405));var r=n!=null&&n.hydratedSources||null,i=!1,o="",s=E1;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),e=M1(e,null,t,1,n??null,i,!1,o,s),t[Zr]=e.current,Ha(t),r)for(t=0;t<r.length;t++)n=r[t],i=n._getVersion,i=i(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,i]:e.mutableSourceEagerHydrationData.push(n,i);return new ed(e)};Fn.render=function(t,e,n){if(!td(e))throw Error(ce(200));return nd(null,t,e,!1,n)};Fn.unmountComponentAtNode=function(t){if(!td(t))throw Error(ce(40));return t._reactRootContainer?(wo(function(){nd(null,null,t,!1,function(){t._reactRootContainer=null,t[Zr]=null})}),!0):!1};Fn.unstable_batchedUpdates=Rm;Fn.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!td(n))throw Error(ce(200));if(t==null||t._reactInternals===void 0)throw Error(ce(38));return nd(t,e,n,!1,r)};Fn.version="18.3.1-next-f1338f8080-20240426";function T1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(T1)}catch(t){console.error(t)}}T1(),T_.exports=Fn;var oT=T_.exports,Uv=oT;wh.createRoot=Uv.createRoot,wh.hydrateRoot=Uv.hydrateRoot;var b1={exports:{}},C1={};/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hl=k;function sT(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var aT=typeof Object.is=="function"?Object.is:sT,lT=hl.useSyncExternalStore,cT=hl.useRef,uT=hl.useEffect,dT=hl.useMemo,fT=hl.useDebugValue;C1.useSyncExternalStoreWithSelector=function(t,e,n,r,i){var o=cT(null);if(o.current===null){var s={hasValue:!1,value:null};o.current=s}else s=o.current;o=dT(function(){function l(p){if(!c){if(c=!0,u=p,p=r(p),i!==void 0&&s.hasValue){var g=s.value;if(i(g,p))return d=g}return d=p}if(g=d,aT(u,p))return g;var v=r(p);return i!==void 0&&i(g,v)?(u=p,g):(u=p,d=v)}var c=!1,u,d,h=n===void 0?null:n;return[function(){return l(e())},h===null?void 0:function(){return l(h())}]},[e,n,r,i]);var a=lT(t,o[0],o[1]);return uT(function(){s.hasValue=!0,s.value=a},[a]),fT(a),a};b1.exports=C1;var hT=b1.exports;function pT(t){t()}function mT(){let t=null,e=null;return{clear(){t=null,e=null},notify(){pT(()=>{let n=t;for(;n;)n.callback(),n=n.next})},get(){const n=[];let r=t;for(;r;)n.push(r),r=r.next;return n},subscribe(n){let r=!0;const i=e={callback:n,next:null,prev:e};return i.prev?i.prev.next=i:t=i,function(){!r||t===null||(r=!1,i.next?i.next.prev=i.prev:e=i.prev,i.prev?i.prev.next=i.next:t=i.next)}}}}var kv={notify(){},get:()=>[]};function gT(t,e){let n,r=kv,i=0,o=!1;function s(v){u();const m=r.subscribe(v);let f=!1;return()=>{f||(f=!0,m(),d())}}function a(){r.notify()}function l(){g.onStateChange&&g.onStateChange()}function c(){return o}function u(){i++,n||(n=t.subscribe(l),r=mT())}function d(){i--,n&&i===0&&(n(),n=void 0,r.clear(),r=kv)}function h(){o||(o=!0,u())}function p(){o&&(o=!1,d())}const g={addNestedSub:s,notifyNestedSubs:a,handleChangeWrapper:l,isSubscribed:c,trySubscribe:h,tryUnsubscribe:p,getListeners:()=>r};return g}var vT=()=>typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",yT=vT(),_T=()=>typeof navigator<"u"&&navigator.product==="ReactNative",xT=_T(),ST=()=>yT||xT?k.useLayoutEffect:k.useEffect,wT=ST(),Af=Symbol.for("react-redux-context"),Rf=typeof globalThis<"u"?globalThis:{};function MT(){if(!k.createContext)return{};const t=Rf[Af]??(Rf[Af]=new Map);let e=t.get(k.createContext);return e||(e=k.createContext(null),t.set(k.createContext,e)),e}var zi=MT();function ET(t){const{children:e,context:n,serverState:r,store:i}=t,o=k.useMemo(()=>{const l=gT(i);return{store:i,subscription:l,getServerState:r?()=>r:void 0}},[i,r]),s=k.useMemo(()=>i.getState(),[i]);wT(()=>{const{subscription:l}=o;return l.onStateChange=l.notifyNestedSubs,l.trySubscribe(),s!==i.getState()&&l.notifyNestedSubs(),()=>{l.tryUnsubscribe(),l.onStateChange=void 0}},[o,s]);const a=n||zi;return k.createElement(a.Provider,{value:o},e)}var TT=ET;function Om(t=zi){return function(){return k.useContext(t)}}var A1=Om();function R1(t=zi){const e=t===zi?A1:Om(t),n=()=>{const{store:r}=e();return r};return Object.assign(n,{withTypes:()=>n}),n}var bT=R1();function CT(t=zi){const e=t===zi?bT:R1(t),n=()=>e().dispatch;return Object.assign(n,{withTypes:()=>n}),n}var AT=CT(),RT=(t,e)=>t===e;function PT(t=zi){const e=t===zi?A1:Om(t),n=(r,i={})=>{const{equalityFn:o=RT}=typeof i=="function"?{equalityFn:i}:i,s=e(),{store:a,subscription:l,getServerState:c}=s;k.useRef(!0);const u=k.useCallback({[r.name](h){return r(h)}}[r.name],[r]),d=hT.useSyncExternalStoreWithSelector(l.addNestedSub,a.getState,c||a.getState,u,o);return k.useDebugValue(d),d};return Object.assign(n,{withTypes:()=>n}),n}var LT=PT();const Za={black:"#000",white:"#fff"},Do={300:"#e57373",400:"#ef5350",500:"#f44336",700:"#d32f2f",800:"#c62828"},No={50:"#f3e5f5",200:"#ce93d8",300:"#ba68c8",400:"#ab47bc",500:"#9c27b0",700:"#7b1fa2"},Uo={50:"#e3f2fd",200:"#90caf9",400:"#42a5f5",700:"#1976d2",800:"#1565c0"},ko={300:"#4fc3f7",400:"#29b6f6",500:"#03a9f4",700:"#0288d1",900:"#01579b"},Oo={300:"#81c784",400:"#66bb6a",500:"#4caf50",700:"#388e3c",800:"#2e7d32",900:"#1b5e20"},ua={300:"#ffb74d",400:"#ffa726",500:"#ff9800",700:"#f57c00",900:"#e65100"},IT={50:"#fafafa",100:"#f5f5f5",200:"#eeeeee",300:"#e0e0e0",400:"#bdbdbd",500:"#9e9e9e",600:"#757575",700:"#616161",800:"#424242",900:"#212121",A100:"#f5f5f5",A200:"#eeeeee",A400:"#bdbdbd",A700:"#616161"};function Qa(t){let e="https://mui.com/production-error/?code="+t;for(let n=1;n<arguments.length;n+=1)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified MUI error #"+t+"; visit "+e+" for the full message."}const DT=Object.freeze(Object.defineProperty({__proto__:null,default:Qa},Symbol.toStringTag,{value:"Module"})),Ja="$$material";function K(){return K=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)({}).hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},K.apply(null,arguments)}function bt(t,e){if(t==null)return{};var n={};for(var r in t)if({}.hasOwnProperty.call(t,r)){if(e.indexOf(r)!==-1)continue;n[r]=t[r]}return n}function NT(t){if(t.sheet)return t.sheet;for(var e=0;e<document.styleSheets.length;e++)if(document.styleSheets[e].ownerNode===t)return document.styleSheets[e]}function UT(t){var e=document.createElement("style");return e.setAttribute("data-emotion",t.key),t.nonce!==void 0&&e.setAttribute("nonce",t.nonce),e.appendChild(document.createTextNode("")),e.setAttribute("data-s",""),e}var kT=function(){function t(n){var r=this;this._insertTag=function(i){var o;r.tags.length===0?r.insertionPoint?o=r.insertionPoint.nextSibling:r.prepend?o=r.container.firstChild:o=r.before:o=r.tags[r.tags.length-1].nextSibling,r.container.insertBefore(i,o),r.tags.push(i)},this.isSpeedy=n.speedy===void 0?!0:n.speedy,this.tags=[],this.ctr=0,this.nonce=n.nonce,this.key=n.key,this.container=n.container,this.prepend=n.prepend,this.insertionPoint=n.insertionPoint,this.before=null}var e=t.prototype;return e.hydrate=function(r){r.forEach(this._insertTag)},e.insert=function(r){this.ctr%(this.isSpeedy?65e3:1)===0&&this._insertTag(UT(this));var i=this.tags[this.tags.length-1];if(this.isSpeedy){var o=NT(i);try{o.insertRule(r,o.cssRules.length)}catch{}}else i.appendChild(document.createTextNode(r));this.ctr++},e.flush=function(){this.tags.forEach(function(r){var i;return(i=r.parentNode)==null?void 0:i.removeChild(r)}),this.tags=[],this.ctr=0},t}(),sn="-ms-",xu="-moz-",et="-webkit-",P1="comm",Fm="rule",zm="decl",OT="@import",L1="@keyframes",FT="@layer",zT=Math.abs,rd=String.fromCharCode,BT=Object.assign;function VT(t,e){return Yt(t,0)^45?(((e<<2^Yt(t,0))<<2^Yt(t,1))<<2^Yt(t,2))<<2^Yt(t,3):0}function I1(t){return t.trim()}function HT(t,e){return(t=e.exec(t))?t[0]:t}function tt(t,e,n){return t.replace(e,n)}function mp(t,e){return t.indexOf(e)}function Yt(t,e){return t.charCodeAt(e)|0}function el(t,e,n){return t.slice(e,n)}function xr(t){return t.length}function Bm(t){return t.length}function Kl(t,e){return e.push(t),t}function GT(t,e){return t.map(e).join("")}var id=1,Us=1,D1=0,bn=0,It=0,Ws="";function od(t,e,n,r,i,o,s){return{value:t,root:e,parent:n,type:r,props:i,children:o,line:id,column:Us,length:s,return:""}}function da(t,e){return BT(od("",null,null,"",null,null,0),t,{length:-t.length},e)}function WT(){return It}function $T(){return It=bn>0?Yt(Ws,--bn):0,Us--,It===10&&(Us=1,id--),It}function Un(){return It=bn<D1?Yt(Ws,bn++):0,Us++,It===10&&(Us=1,id++),It}function Ar(){return Yt(Ws,bn)}function Vc(){return bn}function pl(t,e){return el(Ws,t,e)}function tl(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function N1(t){return id=Us=1,D1=xr(Ws=t),bn=0,[]}function U1(t){return Ws="",t}function Hc(t){return I1(pl(bn-1,gp(t===91?t+2:t===40?t+1:t)))}function jT(t){for(;(It=Ar())&&It<33;)Un();return tl(t)>2||tl(It)>3?"":" "}function XT(t,e){for(;--e&&Un()&&!(It<48||It>102||It>57&&It<65||It>70&&It<97););return pl(t,Vc()+(e<6&&Ar()==32&&Un()==32))}function gp(t){for(;Un();)switch(It){case t:return bn;case 34:case 39:t!==34&&t!==39&&gp(It);break;case 40:t===41&&gp(t);break;case 92:Un();break}return bn}function YT(t,e){for(;Un()&&t+It!==57;)if(t+It===84&&Ar()===47)break;return"/*"+pl(e,bn-1)+"*"+rd(t===47?t:Un())}function qT(t){for(;!tl(Ar());)Un();return pl(t,bn)}function KT(t){return U1(Gc("",null,null,null,[""],t=N1(t),0,[0],t))}function Gc(t,e,n,r,i,o,s,a,l){for(var c=0,u=0,d=s,h=0,p=0,g=0,v=1,m=1,f=1,y=0,_="",x=i,C=o,T=r,M=_;m;)switch(g=y,y=Un()){case 40:if(g!=108&&Yt(M,d-1)==58){mp(M+=tt(Hc(y),"&","&\f"),"&\f")!=-1&&(f=-1);break}case 34:case 39:case 91:M+=Hc(y);break;case 9:case 10:case 13:case 32:M+=jT(g);break;case 92:M+=XT(Vc()-1,7);continue;case 47:switch(Ar()){case 42:case 47:Kl(ZT(YT(Un(),Vc()),e,n),l);break;default:M+="/"}break;case 123*v:a[c++]=xr(M)*f;case 125*v:case 59:case 0:switch(y){case 0:case 125:m=0;case 59+u:f==-1&&(M=tt(M,/\f/g,"")),p>0&&xr(M)-d&&Kl(p>32?Fv(M+";",r,n,d-1):Fv(tt(M," ","")+";",r,n,d-2),l);break;case 59:M+=";";default:if(Kl(T=Ov(M,e,n,c,u,i,a,_,x=[],C=[],d),o),y===123)if(u===0)Gc(M,e,T,T,x,o,d,a,C);else switch(h===99&&Yt(M,3)===110?100:h){case 100:case 108:case 109:case 115:Gc(t,T,T,r&&Kl(Ov(t,T,T,0,0,i,a,_,i,x=[],d),C),i,C,d,a,r?x:C);break;default:Gc(M,T,T,T,[""],C,0,a,C)}}c=u=p=0,v=f=1,_=M="",d=s;break;case 58:d=1+xr(M),p=g;default:if(v<1){if(y==123)--v;else if(y==125&&v++==0&&$T()==125)continue}switch(M+=rd(y),y*v){case 38:f=u>0?1:(M+="\f",-1);break;case 44:a[c++]=(xr(M)-1)*f,f=1;break;case 64:Ar()===45&&(M+=Hc(Un())),h=Ar(),u=d=xr(_=M+=qT(Vc())),y++;break;case 45:g===45&&xr(M)==2&&(v=0)}}return o}function Ov(t,e,n,r,i,o,s,a,l,c,u){for(var d=i-1,h=i===0?o:[""],p=Bm(h),g=0,v=0,m=0;g<r;++g)for(var f=0,y=el(t,d+1,d=zT(v=s[g])),_=t;f<p;++f)(_=I1(v>0?h[f]+" "+y:tt(y,/&\f/g,h[f])))&&(l[m++]=_);return od(t,e,n,i===0?Fm:a,l,c,u)}function ZT(t,e,n){return od(t,e,n,P1,rd(WT()),el(t,2,-2),0)}function Fv(t,e,n,r){return od(t,e,n,zm,el(t,0,r),el(t,r+1,-1),r)}function ws(t,e){for(var n="",r=Bm(t),i=0;i<r;i++)n+=e(t[i],i,t,e)||"";return n}function QT(t,e,n,r){switch(t.type){case FT:if(t.children.length)break;case OT:case zm:return t.return=t.return||t.value;case P1:return"";case L1:return t.return=t.value+"{"+ws(t.children,r)+"}";case Fm:t.value=t.props.join(",")}return xr(n=ws(t.children,r))?t.return=t.value+"{"+n+"}":""}function JT(t){var e=Bm(t);return function(n,r,i,o){for(var s="",a=0;a<e;a++)s+=t[a](n,r,i,o)||"";return s}}function eb(t){return function(e){e.root||(e=e.return)&&t(e)}}function k1(t){var e=Object.create(null);return function(n){return e[n]===void 0&&(e[n]=t(n)),e[n]}}var tb=function(e,n,r){for(var i=0,o=0;i=o,o=Ar(),i===38&&o===12&&(n[r]=1),!tl(o);)Un();return pl(e,bn)},nb=function(e,n){var r=-1,i=44;do switch(tl(i)){case 0:i===38&&Ar()===12&&(n[r]=1),e[r]+=tb(bn-1,n,r);break;case 2:e[r]+=Hc(i);break;case 4:if(i===44){e[++r]=Ar()===58?"&\f":"",n[r]=e[r].length;break}default:e[r]+=rd(i)}while(i=Un());return e},rb=function(e,n){return U1(nb(N1(e),n))},zv=new WeakMap,ib=function(e){if(!(e.type!=="rule"||!e.parent||e.length<1)){for(var n=e.value,r=e.parent,i=e.column===r.column&&e.line===r.line;r.type!=="rule";)if(r=r.parent,!r)return;if(!(e.props.length===1&&n.charCodeAt(0)!==58&&!zv.get(r))&&!i){zv.set(e,!0);for(var o=[],s=rb(n,o),a=r.props,l=0,c=0;l<s.length;l++)for(var u=0;u<a.length;u++,c++)e.props[c]=o[l]?s[l].replace(/&\f/g,a[u]):a[u]+" "+s[l]}}},ob=function(e){if(e.type==="decl"){var n=e.value;n.charCodeAt(0)===108&&n.charCodeAt(2)===98&&(e.return="",e.value="")}};function O1(t,e){switch(VT(t,e)){case 5103:return et+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return et+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return et+t+xu+t+sn+t+t;case 6828:case 4268:return et+t+sn+t+t;case 6165:return et+t+sn+"flex-"+t+t;case 5187:return et+t+tt(t,/(\w+).+(:[^]+)/,et+"box-$1$2"+sn+"flex-$1$2")+t;case 5443:return et+t+sn+"flex-item-"+tt(t,/flex-|-self/,"")+t;case 4675:return et+t+sn+"flex-line-pack"+tt(t,/align-content|flex-|-self/,"")+t;case 5548:return et+t+sn+tt(t,"shrink","negative")+t;case 5292:return et+t+sn+tt(t,"basis","preferred-size")+t;case 6060:return et+"box-"+tt(t,"-grow","")+et+t+sn+tt(t,"grow","positive")+t;case 4554:return et+tt(t,/([^-])(transform)/g,"$1"+et+"$2")+t;case 6187:return tt(tt(tt(t,/(zoom-|grab)/,et+"$1"),/(image-set)/,et+"$1"),t,"")+t;case 5495:case 3959:return tt(t,/(image-set\([^]*)/,et+"$1$`$1");case 4968:return tt(tt(t,/(.+:)(flex-)?(.*)/,et+"box-pack:$3"+sn+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+et+t+t;case 4095:case 3583:case 4068:case 2532:return tt(t,/(.+)-inline(.+)/,et+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(xr(t)-1-e>6)switch(Yt(t,e+1)){case 109:if(Yt(t,e+4)!==45)break;case 102:return tt(t,/(.+:)(.+)-([^]+)/,"$1"+et+"$2-$3$1"+xu+(Yt(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~mp(t,"stretch")?O1(tt(t,"stretch","fill-available"),e)+t:t}break;case 4949:if(Yt(t,e+1)!==115)break;case 6444:switch(Yt(t,xr(t)-3-(~mp(t,"!important")&&10))){case 107:return tt(t,":",":"+et)+t;case 101:return tt(t,/(.+:)([^;!]+)(;|!.+)?/,"$1"+et+(Yt(t,14)===45?"inline-":"")+"box$3$1"+et+"$2$3$1"+sn+"$2box$3")+t}break;case 5936:switch(Yt(t,e+11)){case 114:return et+t+sn+tt(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return et+t+sn+tt(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return et+t+sn+tt(t,/[svh]\w+-[tblr]{2}/,"lr")+t}return et+t+sn+t+t}return t}var sb=function(e,n,r,i){if(e.length>-1&&!e.return)switch(e.type){case zm:e.return=O1(e.value,e.length);break;case L1:return ws([da(e,{value:tt(e.value,"@","@"+et)})],i);case Fm:if(e.length)return GT(e.props,function(o){switch(HT(o,/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":return ws([da(e,{props:[tt(o,/:(read-\w+)/,":"+xu+"$1")]})],i);case"::placeholder":return ws([da(e,{props:[tt(o,/:(plac\w+)/,":"+et+"input-$1")]}),da(e,{props:[tt(o,/:(plac\w+)/,":"+xu+"$1")]}),da(e,{props:[tt(o,/:(plac\w+)/,sn+"input-$1")]})],i)}return""})}},ab=[sb],F1=function(e){var n=e.key;if(n==="css"){var r=document.querySelectorAll("style[data-emotion]:not([data-s])");Array.prototype.forEach.call(r,function(v){var m=v.getAttribute("data-emotion");m.indexOf(" ")!==-1&&(document.head.appendChild(v),v.setAttribute("data-s",""))})}var i=e.stylisPlugins||ab,o={},s,a=[];s=e.container||document.head,Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="'+n+' "]'),function(v){for(var m=v.getAttribute("data-emotion").split(" "),f=1;f<m.length;f++)o[m[f]]=!0;a.push(v)});var l,c=[ib,ob];{var u,d=[QT,eb(function(v){u.insert(v)})],h=JT(c.concat(i,d)),p=function(m){return ws(KT(m),h)};l=function(m,f,y,_){u=y,p(m?m+"{"+f.styles+"}":f.styles),_&&(g.inserted[f.name]=!0)}}var g={key:n,sheet:new kT({key:n,container:s,nonce:e.nonce,speedy:e.speedy,prepend:e.prepend,insertionPoint:e.insertionPoint}),nonce:e.nonce,inserted:o,registered:{},insert:l};return g.sheet.hydrate(a),g},z1={exports:{}},st={};/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $t=typeof Symbol=="function"&&Symbol.for,Vm=$t?Symbol.for("react.element"):60103,Hm=$t?Symbol.for("react.portal"):60106,sd=$t?Symbol.for("react.fragment"):60107,ad=$t?Symbol.for("react.strict_mode"):60108,ld=$t?Symbol.for("react.profiler"):60114,cd=$t?Symbol.for("react.provider"):60109,ud=$t?Symbol.for("react.context"):60110,Gm=$t?Symbol.for("react.async_mode"):60111,dd=$t?Symbol.for("react.concurrent_mode"):60111,fd=$t?Symbol.for("react.forward_ref"):60112,hd=$t?Symbol.for("react.suspense"):60113,lb=$t?Symbol.for("react.suspense_list"):60120,pd=$t?Symbol.for("react.memo"):60115,md=$t?Symbol.for("react.lazy"):60116,cb=$t?Symbol.for("react.block"):60121,ub=$t?Symbol.for("react.fundamental"):60117,db=$t?Symbol.for("react.responder"):60118,fb=$t?Symbol.for("react.scope"):60119;function Bn(t){if(typeof t=="object"&&t!==null){var e=t.$$typeof;switch(e){case Vm:switch(t=t.type,t){case Gm:case dd:case sd:case ld:case ad:case hd:return t;default:switch(t=t&&t.$$typeof,t){case ud:case fd:case md:case pd:case cd:return t;default:return e}}case Hm:return e}}}function B1(t){return Bn(t)===dd}st.AsyncMode=Gm;st.ConcurrentMode=dd;st.ContextConsumer=ud;st.ContextProvider=cd;st.Element=Vm;st.ForwardRef=fd;st.Fragment=sd;st.Lazy=md;st.Memo=pd;st.Portal=Hm;st.Profiler=ld;st.StrictMode=ad;st.Suspense=hd;st.isAsyncMode=function(t){return B1(t)||Bn(t)===Gm};st.isConcurrentMode=B1;st.isContextConsumer=function(t){return Bn(t)===ud};st.isContextProvider=function(t){return Bn(t)===cd};st.isElement=function(t){return typeof t=="object"&&t!==null&&t.$$typeof===Vm};st.isForwardRef=function(t){return Bn(t)===fd};st.isFragment=function(t){return Bn(t)===sd};st.isLazy=function(t){return Bn(t)===md};st.isMemo=function(t){return Bn(t)===pd};st.isPortal=function(t){return Bn(t)===Hm};st.isProfiler=function(t){return Bn(t)===ld};st.isStrictMode=function(t){return Bn(t)===ad};st.isSuspense=function(t){return Bn(t)===hd};st.isValidElementType=function(t){return typeof t=="string"||typeof t=="function"||t===sd||t===dd||t===ld||t===ad||t===hd||t===lb||typeof t=="object"&&t!==null&&(t.$$typeof===md||t.$$typeof===pd||t.$$typeof===cd||t.$$typeof===ud||t.$$typeof===fd||t.$$typeof===ub||t.$$typeof===db||t.$$typeof===fb||t.$$typeof===cb)};st.typeOf=Bn;z1.exports=st;var hb=z1.exports,V1=hb,pb={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},mb={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},H1={};H1[V1.ForwardRef]=pb;H1[V1.Memo]=mb;var gb=!0;function G1(t,e,n){var r="";return n.split(" ").forEach(function(i){t[i]!==void 0?e.push(t[i]+";"):i&&(r+=i+" ")}),r}var Wm=function(e,n,r){var i=e.key+"-"+n.name;(r===!1||gb===!1)&&e.registered[i]===void 0&&(e.registered[i]=n.styles)},$m=function(e,n,r){Wm(e,n,r);var i=e.key+"-"+n.name;if(e.inserted[n.name]===void 0){var o=n;do e.insert(n===o?"."+i:"",o,e.sheet,!0),o=o.next;while(o!==void 0)}};function vb(t){for(var e=0,n,r=0,i=t.length;i>=4;++r,i-=4)n=t.charCodeAt(r)&255|(t.charCodeAt(++r)&255)<<8|(t.charCodeAt(++r)&255)<<16|(t.charCodeAt(++r)&255)<<24,n=(n&65535)*1540483477+((n>>>16)*59797<<16),n^=n>>>24,e=(n&65535)*1540483477+((n>>>16)*59797<<16)^(e&65535)*1540483477+((e>>>16)*59797<<16);switch(i){case 3:e^=(t.charCodeAt(r+2)&255)<<16;case 2:e^=(t.charCodeAt(r+1)&255)<<8;case 1:e^=t.charCodeAt(r)&255,e=(e&65535)*1540483477+((e>>>16)*59797<<16)}return e^=e>>>13,e=(e&65535)*1540483477+((e>>>16)*59797<<16),((e^e>>>15)>>>0).toString(36)}var yb={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},_b=/[A-Z]|^ms/g,xb=/_EMO_([^_]+?)_([^]*?)_EMO_/g,W1=function(e){return e.charCodeAt(1)===45},Bv=function(e){return e!=null&&typeof e!="boolean"},Pf=k1(function(t){return W1(t)?t:t.replace(_b,"-$&").toLowerCase()}),Vv=function(e,n){switch(e){case"animation":case"animationName":if(typeof n=="string")return n.replace(xb,function(r,i,o){return Sr={name:i,styles:o,next:Sr},i})}return yb[e]!==1&&!W1(e)&&typeof n=="number"&&n!==0?n+"px":n};function nl(t,e,n){if(n==null)return"";var r=n;if(r.__emotion_styles!==void 0)return r;switch(typeof n){case"boolean":return"";case"object":{var i=n;if(i.anim===1)return Sr={name:i.name,styles:i.styles,next:Sr},i.name;var o=n;if(o.styles!==void 0){var s=o.next;if(s!==void 0)for(;s!==void 0;)Sr={name:s.name,styles:s.styles,next:Sr},s=s.next;var a=o.styles+";";return a}return Sb(t,e,n)}case"function":{if(t!==void 0){var l=Sr,c=n(t);return Sr=l,nl(t,e,c)}break}}var u=n;if(e==null)return u;var d=e[u];return d!==void 0?d:u}function Sb(t,e,n){var r="";if(Array.isArray(n))for(var i=0;i<n.length;i++)r+=nl(t,e,n[i])+";";else for(var o in n){var s=n[o];if(typeof s!="object"){var a=s;e!=null&&e[a]!==void 0?r+=o+"{"+e[a]+"}":Bv(a)&&(r+=Pf(o)+":"+Vv(o,a)+";")}else if(Array.isArray(s)&&typeof s[0]=="string"&&(e==null||e[s[0]]===void 0))for(var l=0;l<s.length;l++)Bv(s[l])&&(r+=Pf(o)+":"+Vv(o,s[l])+";");else{var c=nl(t,e,s);switch(o){case"animation":case"animationName":{r+=Pf(o)+":"+c+";";break}default:r+=o+"{"+c+"}"}}}return r}var Hv=/label:\s*([^\s;{]+)\s*(;|$)/g,Sr;function ml(t,e,n){if(t.length===1&&typeof t[0]=="object"&&t[0]!==null&&t[0].styles!==void 0)return t[0];var r=!0,i="";Sr=void 0;var o=t[0];if(o==null||o.raw===void 0)r=!1,i+=nl(n,e,o);else{var s=o;i+=s[0]}for(var a=1;a<t.length;a++)if(i+=nl(n,e,t[a]),r){var l=o;i+=l[a]}Hv.lastIndex=0;for(var c="",u;(u=Hv.exec(i))!==null;)c+="-"+u[1];var d=vb(i)+c;return{name:d,styles:i,next:Sr}}var wb=function(e){return e()},$1=Sh.useInsertionEffect?Sh.useInsertionEffect:!1,j1=$1||wb,Gv=$1||k.useLayoutEffect,X1=k.createContext(typeof HTMLElement<"u"?F1({key:"css"}):null),Mb=X1.Provider,jm=function(e){return k.forwardRef(function(n,r){var i=k.useContext(X1);return e(n,i,r)})},$s=k.createContext({}),Xm={}.hasOwnProperty,vp="__EMOTION_TYPE_PLEASE_DO_NOT_USE__",Eb=function(e,n){var r={};for(var i in n)Xm.call(n,i)&&(r[i]=n[i]);return r[vp]=e,r},Tb=function(e){var n=e.cache,r=e.serialized,i=e.isStringTag;return Wm(n,r,i),j1(function(){return $m(n,r,i)}),null},bb=jm(function(t,e,n){var r=t.css;typeof r=="string"&&e.registered[r]!==void 0&&(r=e.registered[r]);var i=t[vp],o=[r],s="";typeof t.className=="string"?s=G1(e.registered,o,t.className):t.className!=null&&(s=t.className+" ");var a=ml(o,void 0,k.useContext($s));s+=e.key+"-"+a.name;var l={};for(var c in t)Xm.call(t,c)&&c!=="css"&&c!==vp&&(l[c]=t[c]);return l.className=s,n&&(l.ref=n),k.createElement(k.Fragment,null,k.createElement(Tb,{cache:e,serialized:a,isStringTag:typeof i=="string"}),k.createElement(i,l))}),Cb=bb,Lf={exports:{}},Wv;function Y1(){return Wv||(Wv=1,function(t){function e(){return t.exports=e=Object.assign?Object.assign.bind():function(n){for(var r=1;r<arguments.length;r++){var i=arguments[r];for(var o in i)({}).hasOwnProperty.call(i,o)&&(n[o]=i[o])}return n},t.exports.__esModule=!0,t.exports.default=t.exports,e.apply(null,arguments)}t.exports=e,t.exports.__esModule=!0,t.exports.default=t.exports}(Lf)),Lf.exports}Y1();var $v=function(e,n){var r=arguments;if(n==null||!Xm.call(n,"css"))return k.createElement.apply(void 0,r);var i=r.length,o=new Array(i);o[0]=Cb,o[1]=Eb(e,n);for(var s=2;s<i;s++)o[s]=r[s];return k.createElement.apply(null,o)};(function(t){var e;e||(e=t.JSX||(t.JSX={}))})($v||($v={}));var Ab=jm(function(t,e){var n=t.styles,r=ml([n],void 0,k.useContext($s)),i=k.useRef();return Gv(function(){var o=e.key+"-global",s=new e.sheet.constructor({key:o,nonce:e.sheet.nonce,container:e.sheet.container,speedy:e.sheet.isSpeedy}),a=!1,l=document.querySelector('style[data-emotion="'+o+" "+r.name+'"]');return e.sheet.tags.length&&(s.before=e.sheet.tags[0]),l!==null&&(a=!0,l.setAttribute("data-emotion",o),s.hydrate([l])),i.current=[s,a],function(){s.flush()}},[e]),Gv(function(){var o=i.current,s=o[0],a=o[1];if(a){o[1]=!1;return}if(r.next!==void 0&&$m(e,r.next,!0),s.tags.length){var l=s.tags[s.tags.length-1].nextElementSibling;s.before=l,s.flush()}e.insert("",r,s,!1)},[e,r.name]),null});function gd(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return ml(e)}function js(){var t=gd.apply(void 0,arguments),e="animation-"+t.name;return{name:e,styles:"@keyframes "+e+"{"+t.styles+"}",anim:1,toString:function(){return"_EMO_"+this.name+"_"+this.styles+"_EMO_"}}}var Rb=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,Pb=k1(function(t){return Rb.test(t)||t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)<91}),Lb=Pb,Ib=function(e){return e!=="theme"},jv=function(e){return typeof e=="string"&&e.charCodeAt(0)>96?Lb:Ib},Xv=function(e,n,r){var i;if(n){var o=n.shouldForwardProp;i=e.__emotion_forwardProp&&o?function(s){return e.__emotion_forwardProp(s)&&o(s)}:o}return typeof i!="function"&&r&&(i=e.__emotion_forwardProp),i},Db=function(e){var n=e.cache,r=e.serialized,i=e.isStringTag;return Wm(n,r,i),j1(function(){return $m(n,r,i)}),null},Nb=function t(e,n){var r=e.__emotion_real===e,i=r&&e.__emotion_base||e,o,s;n!==void 0&&(o=n.label,s=n.target);var a=Xv(e,n,r),l=a||jv(i),c=!l("as");return function(){var u=arguments,d=r&&e.__emotion_styles!==void 0?e.__emotion_styles.slice(0):[];if(o!==void 0&&d.push("label:"+o+";"),u[0]==null||u[0].raw===void 0)d.push.apply(d,u);else{var h=u[0];d.push(h[0]);for(var p=u.length,g=1;g<p;g++)d.push(u[g],h[g])}var v=jm(function(m,f,y){var _=c&&m.as||i,x="",C=[],T=m;if(m.theme==null){T={};for(var M in m)T[M]=m[M];T.theme=k.useContext($s)}typeof m.className=="string"?x=G1(f.registered,C,m.className):m.className!=null&&(x=m.className+" ");var R=ml(d.concat(C),f.registered,T);x+=f.key+"-"+R.name,s!==void 0&&(x+=" "+s);var E=c&&a===void 0?jv(_):l,S={};for(var I in m)c&&I==="as"||E(I)&&(S[I]=m[I]);return S.className=x,y&&(S.ref=y),k.createElement(k.Fragment,null,k.createElement(Db,{cache:f,serialized:R,isStringTag:typeof _=="string"}),k.createElement(_,S))});return v.displayName=o!==void 0?o:"Styled("+(typeof i=="string"?i:i.displayName||i.name||"Component")+")",v.defaultProps=e.defaultProps,v.__emotion_real=v,v.__emotion_base=i,v.__emotion_styles=d,v.__emotion_forwardProp=a,Object.defineProperty(v,"toString",{value:function(){return"."+s}}),v.withComponent=function(m,f){var y=t(m,K({},n,f,{shouldForwardProp:Xv(v,f,!0)}));return y.apply(void 0,d)},v}},Ub=["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"],yp=Nb.bind(null);Ub.forEach(function(t){yp[t]=yp(t)});function kb(t,e){const n=F1({key:"css",prepend:t});if(e){const r=n.insert;n.insert=(...i)=>(i[1].styles.match(/^@layer\s+[^{]*$/)||(i[1].styles=`@layer mui {${i[1].styles}}`),r(...i))}return n}const If=new Map;function Ob(t){const{injectFirst:e,enableCssLayer:n,children:r}=t,i=k.useMemo(()=>{const o=`${e}-${n}`;if(typeof document=="object"&&If.has(o))return If.get(o);const s=kb(e,n);return If.set(o,s),s},[e,n]);return e||n?q.jsx(Mb,{value:i,children:r}):r}function Fb(t){return t==null||Object.keys(t).length===0}function q1(t){const{styles:e,defaultTheme:n={}}=t,r=typeof e=="function"?i=>e(Fb(i)?n:i):e;return q.jsx(Ab,{styles:r})}function K1(t,e){return yp(t,e)}const zb=(t,e)=>{Array.isArray(t.__emotion_styles)&&(t.__emotion_styles=e(t.__emotion_styles))},Yv=[];function Z1(t){return Yv[0]=t,ml(Yv)}const Bb=Object.freeze(Object.defineProperty({__proto__:null,GlobalStyles:q1,StyledEngineProvider:Ob,ThemeContext:$s,css:gd,default:K1,internal_processStyles:zb,internal_serializeStyles:Z1,keyframes:js},Symbol.toStringTag,{value:"Module"}));function xi(t){if(typeof t!="object"||t===null)return!1;const e=Object.getPrototypeOf(t);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in t)&&!(Symbol.iterator in t)}function Q1(t){if(k.isValidElement(t)||!xi(t))return t;const e={};return Object.keys(t).forEach(n=>{e[n]=Q1(t[n])}),e}function Rr(t,e,n={clone:!0}){const r=n.clone?K({},t):t;return xi(t)&&xi(e)&&Object.keys(e).forEach(i=>{k.isValidElement(e[i])?r[i]=e[i]:xi(e[i])&&Object.prototype.hasOwnProperty.call(t,i)&&xi(t[i])?r[i]=Rr(t[i],e[i],n):n.clone?r[i]=xi(e[i])?Q1(e[i]):e[i]:r[i]=e[i]}),r}const Vb=Object.freeze(Object.defineProperty({__proto__:null,default:Rr,isPlainObject:xi},Symbol.toStringTag,{value:"Module"})),Hb=["values","unit","step"],Gb=t=>{const e=Object.keys(t).map(n=>({key:n,val:t[n]}))||[];return e.sort((n,r)=>n.val-r.val),e.reduce((n,r)=>K({},n,{[r.key]:r.val}),{})};function J1(t){const{values:e={xs:0,sm:600,md:900,lg:1200,xl:1536},unit:n="px",step:r=5}=t,i=bt(t,Hb),o=Gb(e),s=Object.keys(o);function a(h){return`@media (min-width:${typeof e[h]=="number"?e[h]:h}${n})`}function l(h){return`@media (max-width:${(typeof e[h]=="number"?e[h]:h)-r/100}${n})`}function c(h,p){const g=s.indexOf(p);return`@media (min-width:${typeof e[h]=="number"?e[h]:h}${n}) and (max-width:${(g!==-1&&typeof e[s[g]]=="number"?e[s[g]]:p)-r/100}${n})`}function u(h){return s.indexOf(h)+1<s.length?c(h,s[s.indexOf(h)+1]):a(h)}function d(h){const p=s.indexOf(h);return p===0?a(s[1]):p===s.length-1?l(s[p]):c(h,s[s.indexOf(h)+1]).replace("@media","@media not all and")}return K({keys:s,values:o,up:a,down:l,between:c,only:u,not:d,unit:n},i)}const Wb={borderRadius:4};function Ia(t,e){return e?Rr(t,e,{clone:!1}):t}const Ym={xs:0,sm:600,md:900,lg:1200,xl:1536},qv={keys:["xs","sm","md","lg","xl"],up:t=>`@media (min-width:${Ym[t]}px)`};function ei(t,e,n){const r=t.theme||{};if(Array.isArray(e)){const o=r.breakpoints||qv;return e.reduce((s,a,l)=>(s[o.up(o.keys[l])]=n(e[l]),s),{})}if(typeof e=="object"){const o=r.breakpoints||qv;return Object.keys(e).reduce((s,a)=>{if(Object.keys(o.values||Ym).indexOf(a)!==-1){const l=o.up(a);s[l]=n(e[a],a)}else{const l=a;s[l]=e[l]}return s},{})}return n(e)}function $b(t={}){var e;return((e=t.keys)==null?void 0:e.reduce((r,i)=>{const o=t.up(i);return r[o]={},r},{}))||{}}function Kv(t,e){return t.reduce((n,r)=>{const i=n[r];return(!i||Object.keys(i).length===0)&&delete n[r],n},e)}function we(t){if(typeof t!="string")throw new Error(Qa(7));return t.charAt(0).toUpperCase()+t.slice(1)}const jb=Object.freeze(Object.defineProperty({__proto__:null,default:we},Symbol.toStringTag,{value:"Module"}));function vd(t,e,n=!0){if(!e||typeof e!="string")return null;if(t&&t.vars&&n){const r=`vars.${e}`.split(".").reduce((i,o)=>i&&i[o]?i[o]:null,t);if(r!=null)return r}return e.split(".").reduce((r,i)=>r&&r[i]!=null?r[i]:null,t)}function Su(t,e,n,r=n){let i;return typeof t=="function"?i=t(n):Array.isArray(t)?i=t[n]||r:i=vd(t,n)||r,e&&(i=e(i,r,t)),i}function Ct(t){const{prop:e,cssProperty:n=t.prop,themeKey:r,transform:i}=t,o=s=>{if(s[e]==null)return null;const a=s[e],l=s.theme,c=vd(l,r)||{};return ei(s,a,d=>{let h=Su(c,i,d);return d===h&&typeof d=="string"&&(h=Su(c,i,`${e}${d==="default"?"":we(d)}`,d)),n===!1?h:{[n]:h}})};return o.propTypes={},o.filterProps=[e],o}function Xb(t){const e={};return n=>(e[n]===void 0&&(e[n]=t(n)),e[n])}const Yb={m:"margin",p:"padding"},qb={t:"Top",r:"Right",b:"Bottom",l:"Left",x:["Left","Right"],y:["Top","Bottom"]},Zv={marginX:"mx",marginY:"my",paddingX:"px",paddingY:"py"},Kb=Xb(t=>{if(t.length>2)if(Zv[t])t=Zv[t];else return[t];const[e,n]=t.split(""),r=Yb[e],i=qb[n]||"";return Array.isArray(i)?i.map(o=>r+o):[r+i]}),qm=["m","mt","mr","mb","ml","mx","my","margin","marginTop","marginRight","marginBottom","marginLeft","marginX","marginY","marginInline","marginInlineStart","marginInlineEnd","marginBlock","marginBlockStart","marginBlockEnd"],Km=["p","pt","pr","pb","pl","px","py","padding","paddingTop","paddingRight","paddingBottom","paddingLeft","paddingX","paddingY","paddingInline","paddingInlineStart","paddingInlineEnd","paddingBlock","paddingBlockStart","paddingBlockEnd"];[...qm,...Km];function gl(t,e,n,r){var i;const o=(i=vd(t,e,!1))!=null?i:n;return typeof o=="number"?s=>typeof s=="string"?s:o*s:Array.isArray(o)?s=>typeof s=="string"?s:o[s]:typeof o=="function"?o:()=>{}}function eS(t){return gl(t,"spacing",8)}function vl(t,e){if(typeof e=="string"||e==null)return e;const n=Math.abs(e),r=t(n);return e>=0?r:typeof r=="number"?-r:`-${r}`}function Zb(t,e){return n=>t.reduce((r,i)=>(r[i]=vl(e,n),r),{})}function Qb(t,e,n,r){if(e.indexOf(n)===-1)return null;const i=Kb(n),o=Zb(i,r),s=t[n];return ei(t,s,o)}function tS(t,e){const n=eS(t.theme);return Object.keys(t).map(r=>Qb(t,e,r,n)).reduce(Ia,{})}function wt(t){return tS(t,qm)}wt.propTypes={};wt.filterProps=qm;function Mt(t){return tS(t,Km)}Mt.propTypes={};Mt.filterProps=Km;function Jb(t=8){if(t.mui)return t;const e=eS({spacing:t}),n=(...r)=>(r.length===0?[1]:r).map(o=>{const s=e(o);return typeof s=="number"?`${s}px`:s}).join(" ");return n.mui=!0,n}function yd(...t){const e=t.reduce((r,i)=>(i.filterProps.forEach(o=>{r[o]=i}),r),{}),n=r=>Object.keys(r).reduce((i,o)=>e[o]?Ia(i,e[o](r)):i,{});return n.propTypes={},n.filterProps=t.reduce((r,i)=>r.concat(i.filterProps),[]),n}function Yn(t){return typeof t!="number"?t:`${t}px solid`}function nr(t,e){return Ct({prop:t,themeKey:"borders",transform:e})}const e2=nr("border",Yn),t2=nr("borderTop",Yn),n2=nr("borderRight",Yn),r2=nr("borderBottom",Yn),i2=nr("borderLeft",Yn),o2=nr("borderColor"),s2=nr("borderTopColor"),a2=nr("borderRightColor"),l2=nr("borderBottomColor"),c2=nr("borderLeftColor"),u2=nr("outline",Yn),d2=nr("outlineColor"),_d=t=>{if(t.borderRadius!==void 0&&t.borderRadius!==null){const e=gl(t.theme,"shape.borderRadius",4),n=r=>({borderRadius:vl(e,r)});return ei(t,t.borderRadius,n)}return null};_d.propTypes={};_d.filterProps=["borderRadius"];yd(e2,t2,n2,r2,i2,o2,s2,a2,l2,c2,_d,u2,d2);const xd=t=>{if(t.gap!==void 0&&t.gap!==null){const e=gl(t.theme,"spacing",8),n=r=>({gap:vl(e,r)});return ei(t,t.gap,n)}return null};xd.propTypes={};xd.filterProps=["gap"];const Sd=t=>{if(t.columnGap!==void 0&&t.columnGap!==null){const e=gl(t.theme,"spacing",8),n=r=>({columnGap:vl(e,r)});return ei(t,t.columnGap,n)}return null};Sd.propTypes={};Sd.filterProps=["columnGap"];const wd=t=>{if(t.rowGap!==void 0&&t.rowGap!==null){const e=gl(t.theme,"spacing",8),n=r=>({rowGap:vl(e,r)});return ei(t,t.rowGap,n)}return null};wd.propTypes={};wd.filterProps=["rowGap"];const f2=Ct({prop:"gridColumn"}),h2=Ct({prop:"gridRow"}),p2=Ct({prop:"gridAutoFlow"}),m2=Ct({prop:"gridAutoColumns"}),g2=Ct({prop:"gridAutoRows"}),v2=Ct({prop:"gridTemplateColumns"}),y2=Ct({prop:"gridTemplateRows"}),_2=Ct({prop:"gridTemplateAreas"}),x2=Ct({prop:"gridArea"});yd(xd,Sd,wd,f2,h2,p2,m2,g2,v2,y2,_2,x2);function Ms(t,e){return e==="grey"?e:t}const S2=Ct({prop:"color",themeKey:"palette",transform:Ms}),w2=Ct({prop:"bgcolor",cssProperty:"backgroundColor",themeKey:"palette",transform:Ms}),M2=Ct({prop:"backgroundColor",themeKey:"palette",transform:Ms});yd(S2,w2,M2);function Ln(t){return t<=1&&t!==0?`${t*100}%`:t}const E2=Ct({prop:"width",transform:Ln}),Zm=t=>{if(t.maxWidth!==void 0&&t.maxWidth!==null){const e=n=>{var r,i;const o=((r=t.theme)==null||(r=r.breakpoints)==null||(r=r.values)==null?void 0:r[n])||Ym[n];return o?((i=t.theme)==null||(i=i.breakpoints)==null?void 0:i.unit)!=="px"?{maxWidth:`${o}${t.theme.breakpoints.unit}`}:{maxWidth:o}:{maxWidth:Ln(n)}};return ei(t,t.maxWidth,e)}return null};Zm.filterProps=["maxWidth"];const T2=Ct({prop:"minWidth",transform:Ln}),b2=Ct({prop:"height",transform:Ln}),C2=Ct({prop:"maxHeight",transform:Ln}),A2=Ct({prop:"minHeight",transform:Ln});Ct({prop:"size",cssProperty:"width",transform:Ln});Ct({prop:"size",cssProperty:"height",transform:Ln});const R2=Ct({prop:"boxSizing"});yd(E2,Zm,T2,b2,C2,A2,R2);const yl={border:{themeKey:"borders",transform:Yn},borderTop:{themeKey:"borders",transform:Yn},borderRight:{themeKey:"borders",transform:Yn},borderBottom:{themeKey:"borders",transform:Yn},borderLeft:{themeKey:"borders",transform:Yn},borderColor:{themeKey:"palette"},borderTopColor:{themeKey:"palette"},borderRightColor:{themeKey:"palette"},borderBottomColor:{themeKey:"palette"},borderLeftColor:{themeKey:"palette"},outline:{themeKey:"borders",transform:Yn},outlineColor:{themeKey:"palette"},borderRadius:{themeKey:"shape.borderRadius",style:_d},color:{themeKey:"palette",transform:Ms},bgcolor:{themeKey:"palette",cssProperty:"backgroundColor",transform:Ms},backgroundColor:{themeKey:"palette",transform:Ms},p:{style:Mt},pt:{style:Mt},pr:{style:Mt},pb:{style:Mt},pl:{style:Mt},px:{style:Mt},py:{style:Mt},padding:{style:Mt},paddingTop:{style:Mt},paddingRight:{style:Mt},paddingBottom:{style:Mt},paddingLeft:{style:Mt},paddingX:{style:Mt},paddingY:{style:Mt},paddingInline:{style:Mt},paddingInlineStart:{style:Mt},paddingInlineEnd:{style:Mt},paddingBlock:{style:Mt},paddingBlockStart:{style:Mt},paddingBlockEnd:{style:Mt},m:{style:wt},mt:{style:wt},mr:{style:wt},mb:{style:wt},ml:{style:wt},mx:{style:wt},my:{style:wt},margin:{style:wt},marginTop:{style:wt},marginRight:{style:wt},marginBottom:{style:wt},marginLeft:{style:wt},marginX:{style:wt},marginY:{style:wt},marginInline:{style:wt},marginInlineStart:{style:wt},marginInlineEnd:{style:wt},marginBlock:{style:wt},marginBlockStart:{style:wt},marginBlockEnd:{style:wt},displayPrint:{cssProperty:!1,transform:t=>({"@media print":{display:t}})},display:{},overflow:{},textOverflow:{},visibility:{},whiteSpace:{},flexBasis:{},flexDirection:{},flexWrap:{},justifyContent:{},alignItems:{},alignContent:{},order:{},flex:{},flexGrow:{},flexShrink:{},alignSelf:{},justifyItems:{},justifySelf:{},gap:{style:xd},rowGap:{style:wd},columnGap:{style:Sd},gridColumn:{},gridRow:{},gridAutoFlow:{},gridAutoColumns:{},gridAutoRows:{},gridTemplateColumns:{},gridTemplateRows:{},gridTemplateAreas:{},gridArea:{},position:{},zIndex:{themeKey:"zIndex"},top:{},right:{},bottom:{},left:{},boxShadow:{themeKey:"shadows"},width:{transform:Ln},maxWidth:{style:Zm},minWidth:{transform:Ln},height:{transform:Ln},maxHeight:{transform:Ln},minHeight:{transform:Ln},boxSizing:{},fontFamily:{themeKey:"typography"},fontSize:{themeKey:"typography"},fontStyle:{themeKey:"typography"},fontWeight:{themeKey:"typography"},letterSpacing:{},textTransform:{},lineHeight:{},textAlign:{},typography:{cssProperty:!1,themeKey:"typography"}};function P2(...t){const e=t.reduce((r,i)=>r.concat(Object.keys(i)),[]),n=new Set(e);return t.every(r=>n.size===Object.keys(r).length)}function L2(t,e){return typeof t=="function"?t(e):t}function nS(){function t(n,r,i,o){const s={[n]:r,theme:i},a=o[n];if(!a)return{[n]:r};const{cssProperty:l=n,themeKey:c,transform:u,style:d}=a;if(r==null)return null;if(c==="typography"&&r==="inherit")return{[n]:r};const h=vd(i,c)||{};return d?d(s):ei(s,r,g=>{let v=Su(h,u,g);return g===v&&typeof g=="string"&&(v=Su(h,u,`${n}${g==="default"?"":we(g)}`,g)),l===!1?v:{[l]:v}})}function e(n){var r;const{sx:i,theme:o={},nested:s}=n||{};if(!i)return null;const a=(r=o.unstable_sxConfig)!=null?r:yl;function l(c){let u=c;if(typeof c=="function")u=c(o);else if(typeof c!="object")return c;if(!u)return null;const d=$b(o.breakpoints),h=Object.keys(d);let p=d;return Object.keys(u).forEach(g=>{const v=L2(u[g],o);if(v!=null)if(typeof v=="object")if(a[g])p=Ia(p,t(g,v,o,a));else{const m=ei({theme:o},v,f=>({[g]:f}));P2(m,v)?p[g]=e({sx:v,theme:o,nested:!0}):p=Ia(p,m)}else p=Ia(p,t(g,v,o,a))}),!s&&o.modularCssLayers?{"@layer sx":Kv(h,p)}:Kv(h,p)}return Array.isArray(i)?i.map(l):l(i)}return e}const _l=nS();_l.filterProps=["sx"];function rS(t,e){const n=this;return n.vars&&typeof n.getColorSchemeSelector=="function"?{[n.getColorSchemeSelector(t).replace(/(\[[^\]]+\])/,"*:where($1)")]:e}:n.palette.mode===t?e:{}}const I2=["breakpoints","palette","spacing","shape"];function Qm(t={},...e){const{breakpoints:n={},palette:r={},spacing:i,shape:o={}}=t,s=bt(t,I2),a=J1(n),l=Jb(i);let c=Rr({breakpoints:a,direction:"ltr",components:{},palette:K({mode:"light"},r),spacing:l,shape:K({},Wb,o)},s);return c.applyStyles=rS,c=e.reduce((u,d)=>Rr(u,d),c),c.unstable_sxConfig=K({},yl,s==null?void 0:s.unstable_sxConfig),c.unstable_sx=function(d){return _l({sx:d,theme:this})},c}const D2=Object.freeze(Object.defineProperty({__proto__:null,default:Qm,private_createBreakpoints:J1,unstable_applyStyles:rS},Symbol.toStringTag,{value:"Module"}));function N2(t){return Object.keys(t).length===0}function Jm(t=null){const e=k.useContext($s);return!e||N2(e)?t:e}const U2=Qm();function iS(t=U2){return Jm(t)}function Df(t){const e=Z1(t);return t!==e&&e.styles?(e.styles.match(/^@layer\s+[^{]*$/)||(e.styles=`@layer global{${e.styles}}`),e):t}function oS({styles:t,themeId:e,defaultTheme:n={}}){const r=iS(n),i=e&&r[e]||r;let o=typeof t=="function"?t(i):t;return i.modularCssLayers&&(Array.isArray(o)?o=o.map(s=>Df(typeof s=="function"?s(i):s)):o=Df(o)),q.jsx(q1,{styles:o})}const k2=["sx"],O2=t=>{var e,n;const r={systemProps:{},otherProps:{}},i=(e=t==null||(n=t.theme)==null?void 0:n.unstable_sxConfig)!=null?e:yl;return Object.keys(t).forEach(o=>{i[o]?r.systemProps[o]=t[o]:r.otherProps[o]=t[o]}),r};function eg(t){const{sx:e}=t,n=bt(t,k2),{systemProps:r,otherProps:i}=O2(n);let o;return Array.isArray(e)?o=[r,...e]:typeof e=="function"?o=(...s)=>{const a=e(...s);return xi(a)?K({},r,a):r}:o=K({},r,e),K({},i,{sx:o})}const F2=Object.freeze(Object.defineProperty({__proto__:null,default:_l,extendSxProp:eg,unstable_createStyleFunctionSx:nS,unstable_defaultSxConfig:yl},Symbol.toStringTag,{value:"Module"})),Qv=t=>t,z2=()=>{let t=Qv;return{configure(e){t=e},generate(e){return t(e)},reset(){t=Qv}}},tg=z2();function sS(t){var e,n,r="";if(typeof t=="string"||typeof t=="number")r+=t;else if(typeof t=="object")if(Array.isArray(t)){var i=t.length;for(e=0;e<i;e++)t[e]&&(n=sS(t[e]))&&(r&&(r+=" "),r+=n)}else for(n in t)t[n]&&(r&&(r+=" "),r+=n);return r}function nt(){for(var t,e,n=0,r="",i=arguments.length;n<i;n++)(t=arguments[n])&&(e=sS(t))&&(r&&(r+=" "),r+=e);return r}const B2=["className","component"];function V2(t={}){const{themeId:e,defaultTheme:n,defaultClassName:r="MuiBox-root",generateClassName:i}=t,o=K1("div",{shouldForwardProp:a=>a!=="theme"&&a!=="sx"&&a!=="as"})(_l);return k.forwardRef(function(l,c){const u=iS(n),d=eg(l),{className:h,component:p="div"}=d,g=bt(d,B2);return q.jsx(o,K({as:p,ref:c,className:nt(h,i?i(r):r),theme:e&&u[e]||u},g))})}const H2={active:"active",checked:"checked",completed:"completed",disabled:"disabled",error:"error",expanded:"expanded",focused:"focused",focusVisible:"focusVisible",open:"open",readOnly:"readOnly",required:"required",selected:"selected"};function oi(t,e,n="Mui"){const r=H2[e];return r?`${n}-${r}`:`${tg.generate(t)}-${e}`}function Ir(t,e,n="Mui"){const r={};return e.forEach(i=>{r[i]=oi(t,i,n)}),r}var aS={exports:{}},ut={};/**
 * @license React
 * react-is.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ng=Symbol.for("react.transitional.element"),rg=Symbol.for("react.portal"),Md=Symbol.for("react.fragment"),Ed=Symbol.for("react.strict_mode"),Td=Symbol.for("react.profiler"),bd=Symbol.for("react.consumer"),Cd=Symbol.for("react.context"),Ad=Symbol.for("react.forward_ref"),Rd=Symbol.for("react.suspense"),Pd=Symbol.for("react.suspense_list"),Ld=Symbol.for("react.memo"),Id=Symbol.for("react.lazy"),G2=Symbol.for("react.view_transition"),W2=Symbol.for("react.client.reference");function rr(t){if(typeof t=="object"&&t!==null){var e=t.$$typeof;switch(e){case ng:switch(t=t.type,t){case Md:case Td:case Ed:case Rd:case Pd:case G2:return t;default:switch(t=t&&t.$$typeof,t){case Cd:case Ad:case Id:case Ld:return t;case bd:return t;default:return e}}case rg:return e}}}ut.ContextConsumer=bd;ut.ContextProvider=Cd;ut.Element=ng;ut.ForwardRef=Ad;ut.Fragment=Md;ut.Lazy=Id;ut.Memo=Ld;ut.Portal=rg;ut.Profiler=Td;ut.StrictMode=Ed;ut.Suspense=Rd;ut.SuspenseList=Pd;ut.isContextConsumer=function(t){return rr(t)===bd};ut.isContextProvider=function(t){return rr(t)===Cd};ut.isElement=function(t){return typeof t=="object"&&t!==null&&t.$$typeof===ng};ut.isForwardRef=function(t){return rr(t)===Ad};ut.isFragment=function(t){return rr(t)===Md};ut.isLazy=function(t){return rr(t)===Id};ut.isMemo=function(t){return rr(t)===Ld};ut.isPortal=function(t){return rr(t)===rg};ut.isProfiler=function(t){return rr(t)===Td};ut.isStrictMode=function(t){return rr(t)===Ed};ut.isSuspense=function(t){return rr(t)===Rd};ut.isSuspenseList=function(t){return rr(t)===Pd};ut.isValidElementType=function(t){return typeof t=="string"||typeof t=="function"||t===Md||t===Td||t===Ed||t===Rd||t===Pd||typeof t=="object"&&t!==null&&(t.$$typeof===Id||t.$$typeof===Ld||t.$$typeof===Cd||t.$$typeof===bd||t.$$typeof===Ad||t.$$typeof===W2||t.getModuleId!==void 0)};ut.typeOf=rr;aS.exports=ut;var Jv=aS.exports;const $2=/^\s*function(?:\s|\s*\/\*.*\*\/\s*)+([^(\s/]*)\s*/;function lS(t){const e=`${t}`.match($2);return e&&e[1]||""}function cS(t,e=""){return t.displayName||t.name||lS(t)||e}function e0(t,e,n){const r=cS(e);return t.displayName||(r!==""?`${n}(${r})`:n)}function j2(t){if(t!=null){if(typeof t=="string")return t;if(typeof t=="function")return cS(t,"Component");if(typeof t=="object")switch(t.$$typeof){case Jv.ForwardRef:return e0(t,t.render,"ForwardRef");case Jv.Memo:return e0(t,t.type,"memo");default:return}}}const X2=Object.freeze(Object.defineProperty({__proto__:null,default:j2,getFunctionName:lS},Symbol.toStringTag,{value:"Module"}));function wu(t,e){const n=K({},e);return Object.keys(t).forEach(r=>{if(r.toString().match(/^(components|slots)$/))n[r]=K({},t[r],n[r]);else if(r.toString().match(/^(componentsProps|slotProps)$/)){const i=t[r]||{},o=e[r];n[r]={},!o||!Object.keys(o)?n[r]=i:!i||!Object.keys(i)?n[r]=o:(n[r]=K({},o),Object.keys(i).forEach(s=>{n[r][s]=wu(i[s],o[s])}))}else n[r]===void 0&&(n[r]=t[r])}),n}const Dd=typeof window<"u"?k.useLayoutEffect:k.useEffect;function ts(t,e=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(e,Math.min(t,n))}const Y2=Object.freeze(Object.defineProperty({__proto__:null,default:ts},Symbol.toStringTag,{value:"Module"}));function q2(...t){return t.reduce((e,n)=>n==null?e:function(...i){e.apply(this,i),n.apply(this,i)},()=>{})}function K2(t,e=166){let n;function r(...i){const o=()=>{t.apply(this,i)};clearTimeout(n),n=setTimeout(o,e)}return r.clear=()=>{clearTimeout(n)},r}function Z2(t,e){return()=>null}function Q2(t,e){var n,r;return k.isValidElement(t)&&e.indexOf((n=t.type.muiName)!=null?n:(r=t.type)==null||(r=r._payload)==null||(r=r.value)==null?void 0:r.muiName)!==-1}function Es(t){return t&&t.ownerDocument||document}function J2(t){return Es(t).defaultView||window}function eC(t,e){return()=>null}function uS(t,e){typeof t=="function"?t(e):t&&(t.current=e)}let t0=0;function tC(t){const[e,n]=k.useState(t),r=t||e;return k.useEffect(()=>{e==null&&(t0+=1,n(`mui-${t0}`))},[e]),r}const n0=Sh.useId;function dS(t){if(n0!==void 0){const e=n0();return t??e}return tC(t)}function nC(t,e,n,r,i){return null}function fS({controlled:t,default:e,name:n,state:r="value"}){const{current:i}=k.useRef(t!==void 0),[o,s]=k.useState(e),a=i?t:o,l=k.useCallback(c=>{i||s(c)},[]);return[a,l]}function Ei(t){const e=k.useRef(t);return Dd(()=>{e.current=t}),k.useRef((...n)=>(0,e.current)(...n)).current}function Mo(...t){return k.useMemo(()=>t.every(e=>e==null)?null:e=>{t.forEach(n=>{uS(n,e)})},t)}const r0={};function rC(t,e){const n=k.useRef(r0);return n.current===r0&&(n.current=t(e)),n}const iC=[];function oC(t){k.useEffect(t,iC)}class Nd{constructor(){this.currentId=null,this.clear=()=>{this.currentId!==null&&(clearTimeout(this.currentId),this.currentId=null)},this.disposeEffect=()=>this.clear}static create(){return new Nd}start(e,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=null,n()},e)}}function sC(){const t=rC(Nd.create).current;return oC(t.disposeEffect),t}let Ud=!0,_p=!1;const aC=new Nd,lC={text:!0,search:!0,url:!0,tel:!0,email:!0,password:!0,number:!0,date:!0,month:!0,week:!0,time:!0,datetime:!0,"datetime-local":!0};function cC(t){const{type:e,tagName:n}=t;return!!(n==="INPUT"&&lC[e]&&!t.readOnly||n==="TEXTAREA"&&!t.readOnly||t.isContentEditable)}function uC(t){t.metaKey||t.altKey||t.ctrlKey||(Ud=!0)}function Nf(){Ud=!1}function dC(){this.visibilityState==="hidden"&&_p&&(Ud=!0)}function fC(t){t.addEventListener("keydown",uC,!0),t.addEventListener("mousedown",Nf,!0),t.addEventListener("pointerdown",Nf,!0),t.addEventListener("touchstart",Nf,!0),t.addEventListener("visibilitychange",dC,!0)}function hC(t){const{target:e}=t;try{return e.matches(":focus-visible")}catch{}return Ud||cC(e)}function ig(){const t=k.useCallback(i=>{i!=null&&fC(i.ownerDocument)},[]),e=k.useRef(!1);function n(){return e.current?(_p=!0,aC.start(100,()=>{_p=!1}),e.current=!1,!0):!1}function r(i){return hC(i)?(e.current=!0,!0):!1}return{isFocusVisibleRef:e,onFocus:r,onBlur:n,ref:t}}const pC={border:0,clip:"rect(0 0 0 0)",height:"1px",margin:"-1px",overflow:"hidden",padding:0,position:"absolute",whiteSpace:"nowrap",width:"1px"};function ji(t,e,n=void 0){const r={};return Object.keys(t).forEach(i=>{r[i]=t[i].reduce((o,s)=>{if(s){const a=e(s);a!==""&&o.push(a),n&&n[s]&&o.push(n[s])}return o},[]).join(" ")}),r}function Da(t){return typeof t=="string"}function mC(t,e,n){return t===void 0||Da(t)?e:K({},e,{ownerState:K({},e.ownerState,n)})}function Wc(t,e=[]){if(t===void 0)return{};const n={};return Object.keys(t).filter(r=>r.match(/^on[A-Z]/)&&typeof t[r]=="function"&&!e.includes(r)).forEach(r=>{n[r]=t[r]}),n}function i0(t){if(t===void 0)return{};const e={};return Object.keys(t).filter(n=>!(n.match(/^on[A-Z]/)&&typeof t[n]=="function")).forEach(n=>{e[n]=t[n]}),e}function gC(t){const{getSlotProps:e,additionalProps:n,externalSlotProps:r,externalForwardedProps:i,className:o}=t;if(!e){const p=nt(n==null?void 0:n.className,o,i==null?void 0:i.className,r==null?void 0:r.className),g=K({},n==null?void 0:n.style,i==null?void 0:i.style,r==null?void 0:r.style),v=K({},n,i,r);return p.length>0&&(v.className=p),Object.keys(g).length>0&&(v.style=g),{props:v,internalRef:void 0}}const s=Wc(K({},i,r)),a=i0(r),l=i0(i),c=e(s),u=nt(c==null?void 0:c.className,n==null?void 0:n.className,o,i==null?void 0:i.className,r==null?void 0:r.className),d=K({},c==null?void 0:c.style,n==null?void 0:n.style,i==null?void 0:i.style,r==null?void 0:r.style),h=K({},c,n,l,a);return u.length>0&&(h.className=u),Object.keys(d).length>0&&(h.style=d),{props:h,internalRef:c.ref}}function vC(t,e,n){return typeof t=="function"?t(e,n):t}const yC=["elementType","externalSlotProps","ownerState","skipResolvingSlotProps"];function li(t){var e;const{elementType:n,externalSlotProps:r,ownerState:i,skipResolvingSlotProps:o=!1}=t,s=bt(t,yC),a=o?{}:vC(r,i),{props:l,internalRef:c}=gC(K({},s,{externalSlotProps:a})),u=Mo(c,a==null?void 0:a.ref,(e=t.additionalProps)==null?void 0:e.ref);return mC(n,K({},l,{ref:u}),i)}const hS=k.createContext(null);function pS(){return k.useContext(hS)}const _C=typeof Symbol=="function"&&Symbol.for,xC=_C?Symbol.for("mui.nested"):"__THEME_NESTED__";function SC(t,e){return typeof e=="function"?e(t):K({},t,e)}function wC(t){const{children:e,theme:n}=t,r=pS(),i=k.useMemo(()=>{const o=r===null?n:SC(r,n);return o!=null&&(o[xC]=r!==null),o},[n,r]);return q.jsx(hS.Provider,{value:i,children:e})}const MC=["value"],mS=k.createContext();function EC(t){let{value:e}=t,n=bt(t,MC);return q.jsx(mS.Provider,K({value:e??!0},n))}const TC=()=>{const t=k.useContext(mS);return t??!1},gS=k.createContext(void 0);function bC({value:t,children:e}){return q.jsx(gS.Provider,{value:t,children:e})}function CC(t){const{theme:e,name:n,props:r}=t;if(!e||!e.components||!e.components[n])return r;const i=e.components[n];return i.defaultProps?wu(i.defaultProps,r):!i.styleOverrides&&!i.variants?wu(i,r):r}function AC({props:t,name:e}){const n=k.useContext(gS);return CC({props:t,name:e,theme:{components:n}})}function RC(t){const e=Jm(),n=dS()||"",{modularCssLayers:r}=t;let i="mui.global, mui.components, mui.theme, mui.custom, mui.sx";return!r||e!==null?i="":typeof r=="string"?i=r.replace(/mui(?!\.)/g,i):i=`@layer ${i};`,Dd(()=>{const o=document.querySelector("head");if(!o)return;const s=o.firstChild;if(i){var a;if(s&&(a=s.hasAttribute)!=null&&a.call(s,"data-mui-layer-order")&&s.getAttribute("data-mui-layer-order")===n)return;const c=document.createElement("style");c.setAttribute("data-mui-layer-order",n),c.textContent=i,o.prepend(c)}else{var l;(l=o.querySelector(`style[data-mui-layer-order="${n}"]`))==null||l.remove()}},[i,n]),i?q.jsx(oS,{styles:i}):null}const o0={};function s0(t,e,n,r=!1){return k.useMemo(()=>{const i=t&&e[t]||e;if(typeof n=="function"){const o=n(i),s=t?K({},e,{[t]:o}):o;return r?()=>s:s}return t?K({},e,{[t]:n}):K({},e,n)},[t,e,n,r])}function PC(t){const{children:e,theme:n,themeId:r}=t,i=Jm(o0),o=pS()||o0,s=s0(r,i,n),a=s0(r,o,n,!0),l=s.direction==="rtl",c=RC(s);return q.jsx(wC,{theme:a,children:q.jsx($s.Provider,{value:s,children:q.jsx(EC,{value:l,children:q.jsxs(bC,{value:s==null?void 0:s.components,children:[c,e]})})})})}function LC(t,e){return K({toolbar:{minHeight:56,[t.up("xs")]:{"@media (orientation: landscape)":{minHeight:48}},[t.up("sm")]:{minHeight:64}}},e)}var At={},vS={exports:{}};(function(t){function e(n){return n&&n.__esModule?n:{default:n}}t.exports=e,t.exports.__esModule=!0,t.exports.default=t.exports})(vS);var Xs=vS.exports;const IC=ri(DT),DC=ri(Y2);var yS=Xs;Object.defineProperty(At,"__esModule",{value:!0});var Ht=At.alpha=wS;At.blend=WC;At.colorChannel=void 0;var xp=At.darken=sg;At.decomposeColor=tr;At.emphasize=MS;var NC=At.getContrastRatio=zC;At.getLuminance=Mu;At.hexToRgb=_S;At.hslToRgb=SS;var Sp=At.lighten=ag;At.private_safeAlpha=BC;At.private_safeColorChannel=void 0;At.private_safeDarken=VC;At.private_safeEmphasize=GC;At.private_safeLighten=HC;At.recomposeColor=Ys;At.rgbToHex=FC;var a0=yS(IC),UC=yS(DC);function og(t,e=0,n=1){return(0,UC.default)(t,e,n)}function _S(t){t=t.slice(1);const e=new RegExp(`.{1,${t.length>=6?2:1}}`,"g");let n=t.match(e);return n&&n[0].length===1&&(n=n.map(r=>r+r)),n?`rgb${n.length===4?"a":""}(${n.map((r,i)=>i<3?parseInt(r,16):Math.round(parseInt(r,16)/255*1e3)/1e3).join(", ")})`:""}function kC(t){const e=t.toString(16);return e.length===1?`0${e}`:e}function tr(t){if(t.type)return t;if(t.charAt(0)==="#")return tr(_S(t));const e=t.indexOf("("),n=t.substring(0,e);if(["rgb","rgba","hsl","hsla","color"].indexOf(n)===-1)throw new Error((0,a0.default)(9,t));let r=t.substring(e+1,t.length-1),i;if(n==="color"){if(r=r.split(" "),i=r.shift(),r.length===4&&r[3].charAt(0)==="/"&&(r[3]=r[3].slice(1)),["srgb","display-p3","a98-rgb","prophoto-rgb","rec-2020"].indexOf(i)===-1)throw new Error((0,a0.default)(10,i))}else r=r.split(",");return r=r.map(o=>parseFloat(o)),{type:n,values:r,colorSpace:i}}const xS=t=>{const e=tr(t);return e.values.slice(0,3).map((n,r)=>e.type.indexOf("hsl")!==-1&&r!==0?`${n}%`:n).join(" ")};At.colorChannel=xS;const OC=(t,e)=>{try{return xS(t)}catch{return t}};At.private_safeColorChannel=OC;function Ys(t){const{type:e,colorSpace:n}=t;let{values:r}=t;return e.indexOf("rgb")!==-1?r=r.map((i,o)=>o<3?parseInt(i,10):i):e.indexOf("hsl")!==-1&&(r[1]=`${r[1]}%`,r[2]=`${r[2]}%`),e.indexOf("color")!==-1?r=`${n} ${r.join(" ")}`:r=`${r.join(", ")}`,`${e}(${r})`}function FC(t){if(t.indexOf("#")===0)return t;const{values:e}=tr(t);return`#${e.map((n,r)=>kC(r===3?Math.round(255*n):n)).join("")}`}function SS(t){t=tr(t);const{values:e}=t,n=e[0],r=e[1]/100,i=e[2]/100,o=r*Math.min(i,1-i),s=(c,u=(c+n/30)%12)=>i-o*Math.max(Math.min(u-3,9-u,1),-1);let a="rgb";const l=[Math.round(s(0)*255),Math.round(s(8)*255),Math.round(s(4)*255)];return t.type==="hsla"&&(a+="a",l.push(e[3])),Ys({type:a,values:l})}function Mu(t){t=tr(t);let e=t.type==="hsl"||t.type==="hsla"?tr(SS(t)).values:t.values;return e=e.map(n=>(t.type!=="color"&&(n/=255),n<=.03928?n/12.92:((n+.055)/1.055)**2.4)),Number((.2126*e[0]+.7152*e[1]+.0722*e[2]).toFixed(3))}function zC(t,e){const n=Mu(t),r=Mu(e);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)}function wS(t,e){return t=tr(t),e=og(e),(t.type==="rgb"||t.type==="hsl")&&(t.type+="a"),t.type==="color"?t.values[3]=`/${e}`:t.values[3]=e,Ys(t)}function BC(t,e,n){try{return wS(t,e)}catch{return t}}function sg(t,e){if(t=tr(t),e=og(e),t.type.indexOf("hsl")!==-1)t.values[2]*=1-e;else if(t.type.indexOf("rgb")!==-1||t.type.indexOf("color")!==-1)for(let n=0;n<3;n+=1)t.values[n]*=1-e;return Ys(t)}function VC(t,e,n){try{return sg(t,e)}catch{return t}}function ag(t,e){if(t=tr(t),e=og(e),t.type.indexOf("hsl")!==-1)t.values[2]+=(100-t.values[2])*e;else if(t.type.indexOf("rgb")!==-1)for(let n=0;n<3;n+=1)t.values[n]+=(255-t.values[n])*e;else if(t.type.indexOf("color")!==-1)for(let n=0;n<3;n+=1)t.values[n]+=(1-t.values[n])*e;return Ys(t)}function HC(t,e,n){try{return ag(t,e)}catch{return t}}function MS(t,e=.15){return Mu(t)>.5?sg(t,e):ag(t,e)}function GC(t,e,n){try{return MS(t,e)}catch{return t}}function WC(t,e,n,r=1){const i=(l,c)=>Math.round((l**(1/r)*(1-n)+c**(1/r)*n)**r),o=tr(t),s=tr(e),a=[i(o.values[0],s.values[0]),i(o.values[1],s.values[1]),i(o.values[2],s.values[2])];return Ys({type:"rgb",values:a})}const $C=["mode","contrastThreshold","tonalOffset"],l0={text:{primary:"rgba(0, 0, 0, 0.87)",secondary:"rgba(0, 0, 0, 0.6)",disabled:"rgba(0, 0, 0, 0.38)"},divider:"rgba(0, 0, 0, 0.12)",background:{paper:Za.white,default:Za.white},action:{active:"rgba(0, 0, 0, 0.54)",hover:"rgba(0, 0, 0, 0.04)",hoverOpacity:.04,selected:"rgba(0, 0, 0, 0.08)",selectedOpacity:.08,disabled:"rgba(0, 0, 0, 0.26)",disabledBackground:"rgba(0, 0, 0, 0.12)",disabledOpacity:.38,focus:"rgba(0, 0, 0, 0.12)",focusOpacity:.12,activatedOpacity:.12}},Uf={text:{primary:Za.white,secondary:"rgba(255, 255, 255, 0.7)",disabled:"rgba(255, 255, 255, 0.5)",icon:"rgba(255, 255, 255, 0.5)"},divider:"rgba(255, 255, 255, 0.12)",background:{paper:"#121212",default:"#121212"},action:{active:Za.white,hover:"rgba(255, 255, 255, 0.08)",hoverOpacity:.08,selected:"rgba(255, 255, 255, 0.16)",selectedOpacity:.16,disabled:"rgba(255, 255, 255, 0.3)",disabledBackground:"rgba(255, 255, 255, 0.12)",disabledOpacity:.38,focus:"rgba(255, 255, 255, 0.12)",focusOpacity:.12,activatedOpacity:.24}};function c0(t,e,n,r){const i=r.light||r,o=r.dark||r*1.5;t[e]||(t.hasOwnProperty(n)?t[e]=t[n]:e==="light"?t.light=Sp(t.main,i):e==="dark"&&(t.dark=xp(t.main,o)))}function jC(t="light"){return t==="dark"?{main:Uo[200],light:Uo[50],dark:Uo[400]}:{main:Uo[700],light:Uo[400],dark:Uo[800]}}function XC(t="light"){return t==="dark"?{main:No[200],light:No[50],dark:No[400]}:{main:No[500],light:No[300],dark:No[700]}}function YC(t="light"){return t==="dark"?{main:Do[500],light:Do[300],dark:Do[700]}:{main:Do[700],light:Do[400],dark:Do[800]}}function qC(t="light"){return t==="dark"?{main:ko[400],light:ko[300],dark:ko[700]}:{main:ko[700],light:ko[500],dark:ko[900]}}function KC(t="light"){return t==="dark"?{main:Oo[400],light:Oo[300],dark:Oo[700]}:{main:Oo[800],light:Oo[500],dark:Oo[900]}}function ZC(t="light"){return t==="dark"?{main:ua[400],light:ua[300],dark:ua[700]}:{main:"#ed6c02",light:ua[500],dark:ua[900]}}function QC(t){const{mode:e="light",contrastThreshold:n=3,tonalOffset:r=.2}=t,i=bt(t,$C),o=t.primary||jC(e),s=t.secondary||XC(e),a=t.error||YC(e),l=t.info||qC(e),c=t.success||KC(e),u=t.warning||ZC(e);function d(v){return NC(v,Uf.text.primary)>=n?Uf.text.primary:l0.text.primary}const h=({color:v,name:m,mainShade:f=500,lightShade:y=300,darkShade:_=700})=>{if(v=K({},v),!v.main&&v[f]&&(v.main=v[f]),!v.hasOwnProperty("main"))throw new Error(Qa(11,m?` (${m})`:"",f));if(typeof v.main!="string")throw new Error(Qa(12,m?` (${m})`:"",JSON.stringify(v.main)));return c0(v,"light",y,r),c0(v,"dark",_,r),v.contrastText||(v.contrastText=d(v.main)),v},p={dark:Uf,light:l0};return Rr(K({common:K({},Za),mode:e,primary:h({color:o,name:"primary"}),secondary:h({color:s,name:"secondary",mainShade:"A400",lightShade:"A200",darkShade:"A700"}),error:h({color:a,name:"error"}),warning:h({color:u,name:"warning"}),info:h({color:l,name:"info"}),success:h({color:c,name:"success"}),grey:IT,contrastThreshold:n,getContrastText:d,augmentColor:h,tonalOffset:r},p[e]),i)}const JC=["fontFamily","fontSize","fontWeightLight","fontWeightRegular","fontWeightMedium","fontWeightBold","htmlFontSize","allVariants","pxToRem"];function eA(t){return Math.round(t*1e5)/1e5}const u0={textTransform:"uppercase"},d0='"Roboto", "Helvetica", "Arial", sans-serif';function tA(t,e){const n=typeof e=="function"?e(t):e,{fontFamily:r=d0,fontSize:i=14,fontWeightLight:o=300,fontWeightRegular:s=400,fontWeightMedium:a=500,fontWeightBold:l=700,htmlFontSize:c=16,allVariants:u,pxToRem:d}=n,h=bt(n,JC),p=i/14,g=d||(f=>`${f/c*p}rem`),v=(f,y,_,x,C)=>K({fontFamily:r,fontWeight:f,fontSize:g(y),lineHeight:_},r===d0?{letterSpacing:`${eA(x/y)}em`}:{},C,u),m={h1:v(o,96,1.167,-1.5),h2:v(o,60,1.2,-.5),h3:v(s,48,1.167,0),h4:v(s,34,1.235,.25),h5:v(s,24,1.334,0),h6:v(a,20,1.6,.15),subtitle1:v(s,16,1.75,.15),subtitle2:v(a,14,1.57,.1),body1:v(s,16,1.5,.15),body2:v(s,14,1.43,.15),button:v(a,14,1.75,.4,u0),caption:v(s,12,1.66,.4),overline:v(s,12,2.66,1,u0),inherit:{fontFamily:"inherit",fontWeight:"inherit",fontSize:"inherit",lineHeight:"inherit",letterSpacing:"inherit"}};return Rr(K({htmlFontSize:c,pxToRem:g,fontFamily:r,fontSize:i,fontWeightLight:o,fontWeightRegular:s,fontWeightMedium:a,fontWeightBold:l},m),h,{clone:!1})}const nA=.2,rA=.14,iA=.12;function vt(...t){return[`${t[0]}px ${t[1]}px ${t[2]}px ${t[3]}px rgba(0,0,0,${nA})`,`${t[4]}px ${t[5]}px ${t[6]}px ${t[7]}px rgba(0,0,0,${rA})`,`${t[8]}px ${t[9]}px ${t[10]}px ${t[11]}px rgba(0,0,0,${iA})`].join(",")}const oA=["none",vt(0,2,1,-1,0,1,1,0,0,1,3,0),vt(0,3,1,-2,0,2,2,0,0,1,5,0),vt(0,3,3,-2,0,3,4,0,0,1,8,0),vt(0,2,4,-1,0,4,5,0,0,1,10,0),vt(0,3,5,-1,0,5,8,0,0,1,14,0),vt(0,3,5,-1,0,6,10,0,0,1,18,0),vt(0,4,5,-2,0,7,10,1,0,2,16,1),vt(0,5,5,-3,0,8,10,1,0,3,14,2),vt(0,5,6,-3,0,9,12,1,0,3,16,2),vt(0,6,6,-3,0,10,14,1,0,4,18,3),vt(0,6,7,-4,0,11,15,1,0,4,20,3),vt(0,7,8,-4,0,12,17,2,0,5,22,4),vt(0,7,8,-4,0,13,19,2,0,5,24,4),vt(0,7,9,-4,0,14,21,2,0,5,26,4),vt(0,8,9,-5,0,15,22,2,0,6,28,5),vt(0,8,10,-5,0,16,24,2,0,6,30,5),vt(0,8,11,-5,0,17,26,2,0,6,32,5),vt(0,9,11,-5,0,18,28,2,0,7,34,6),vt(0,9,12,-6,0,19,29,2,0,7,36,6),vt(0,10,13,-6,0,20,31,3,0,8,38,7),vt(0,10,13,-6,0,21,33,3,0,8,40,7),vt(0,10,14,-6,0,22,35,3,0,8,42,7),vt(0,11,14,-7,0,23,36,3,0,9,44,8),vt(0,11,15,-7,0,24,38,3,0,9,46,8)],sA=["duration","easing","delay"],aA={easeInOut:"cubic-bezier(0.4, 0, 0.2, 1)",easeOut:"cubic-bezier(0.0, 0, 0.2, 1)",easeIn:"cubic-bezier(0.4, 0, 1, 1)",sharp:"cubic-bezier(0.4, 0, 0.6, 1)"},lA={shortest:150,shorter:200,short:250,standard:300,complex:375,enteringScreen:225,leavingScreen:195};function f0(t){return`${Math.round(t)}ms`}function cA(t){if(!t)return 0;const e=t/36;return Math.round((4+15*e**.25+e/5)*10)}function uA(t){const e=K({},aA,t.easing),n=K({},lA,t.duration);return K({getAutoHeightDuration:cA,create:(i=["all"],o={})=>{const{duration:s=n.standard,easing:a=e.easeInOut,delay:l=0}=o;return bt(o,sA),(Array.isArray(i)?i:[i]).map(c=>`${c} ${typeof s=="string"?s:f0(s)} ${a} ${typeof l=="string"?l:f0(l)}`).join(",")}},t,{easing:e,duration:n})}const dA={mobileStepper:1e3,fab:1050,speedDial:1050,appBar:1100,drawer:1200,modal:1300,snackbar:1400,tooltip:1500},fA=["breakpoints","mixins","spacing","palette","transitions","typography","shape"];function lg(t={},...e){const{mixins:n={},palette:r={},transitions:i={},typography:o={}}=t,s=bt(t,fA);if(t.vars&&t.generateCssVars===void 0)throw new Error(Qa(18));const a=QC(r),l=Qm(t);let c=Rr(l,{mixins:LC(l.breakpoints,n),palette:a,shadows:oA.slice(),typography:tA(a,o),transitions:uA(i),zIndex:K({},dA)});return c=Rr(c,s),c=e.reduce((u,d)=>Rr(u,d),c),c.unstable_sxConfig=K({},yl,s==null?void 0:s.unstable_sxConfig),c.unstable_sx=function(d){return _l({sx:d,theme:this})},c}const ES=lg();var xl={},kf={exports:{}},h0;function hA(){return h0||(h0=1,function(t){function e(n,r){if(n==null)return{};var i={};for(var o in n)if({}.hasOwnProperty.call(n,o)){if(r.indexOf(o)!==-1)continue;i[o]=n[o]}return i}t.exports=e,t.exports.__esModule=!0,t.exports.default=t.exports}(kf)),kf.exports}const pA=ri(Bb),mA=ri(Vb),gA=ri(jb),vA=ri(X2),yA=ri(D2),_A=ri(F2);var qs=Xs;Object.defineProperty(xl,"__esModule",{value:!0});var xA=xl.default=DA;xl.shouldForwardProp=$c;xl.systemDefaultTheme=void 0;var Gn=qs(Y1()),wp=qs(hA()),Eu=CA(pA),SA=mA;qs(gA);qs(vA);var wA=qs(yA),MA=qs(_A);const EA=["ownerState"],TA=["variants"],bA=["name","slot","skipVariantsResolver","skipSx","overridesResolver"];function TS(t){if(typeof WeakMap!="function")return null;var e=new WeakMap,n=new WeakMap;return(TS=function(r){return r?n:e})(t)}function CA(t,e){if(t&&t.__esModule)return t;if(t===null||typeof t!="object"&&typeof t!="function")return{default:t};var n=TS(e);if(n&&n.has(t))return n.get(t);var r={__proto__:null},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if(o!=="default"&&Object.prototype.hasOwnProperty.call(t,o)){var s=i?Object.getOwnPropertyDescriptor(t,o):null;s&&(s.get||s.set)?Object.defineProperty(r,o,s):r[o]=t[o]}return r.default=t,n&&n.set(t,r),r}function AA(t){return Object.keys(t).length===0}function RA(t){return typeof t=="string"&&t.charCodeAt(0)>96}function $c(t){return t!=="ownerState"&&t!=="theme"&&t!=="sx"&&t!=="as"}function p0(t,e){return e&&t&&typeof t=="object"&&t.styles&&!t.styles.startsWith("@layer")&&(t.styles=`@layer ${e}{${String(t.styles)}}`),t}const PA=xl.systemDefaultTheme=(0,wA.default)(),LA=t=>t&&t.charAt(0).toLowerCase()+t.slice(1);function Zl({defaultTheme:t,theme:e,themeId:n}){return AA(e)?t:e[n]||e}function IA(t){return t?(e,n)=>n[t]:null}function jc(t,e,n){let{ownerState:r}=e,i=(0,wp.default)(e,EA);const o=typeof t=="function"?t((0,Gn.default)({ownerState:r},i)):t;if(Array.isArray(o))return o.flatMap(s=>jc(s,(0,Gn.default)({ownerState:r},i),n));if(o&&typeof o=="object"&&Array.isArray(o.variants)){const{variants:s=[]}=o;let l=(0,wp.default)(o,TA);return s.forEach(c=>{let u=!0;if(typeof c.props=="function"?u=c.props((0,Gn.default)({ownerState:r},i,r)):Object.keys(c.props).forEach(d=>{(r==null?void 0:r[d])!==c.props[d]&&i[d]!==c.props[d]&&(u=!1)}),u){Array.isArray(l)||(l=[l]);const d=typeof c.style=="function"?c.style((0,Gn.default)({ownerState:r},i,r)):c.style;l.push(n?p0((0,Eu.internal_serializeStyles)(d),n):d)}}),l}return n?p0((0,Eu.internal_serializeStyles)(o),n):o}function DA(t={}){const{themeId:e,defaultTheme:n=PA,rootShouldForwardProp:r=$c,slotShouldForwardProp:i=$c}=t,o=s=>(0,MA.default)((0,Gn.default)({},s,{theme:Zl((0,Gn.default)({},s,{defaultTheme:n,themeId:e}))}));return o.__mui_systemSx=!0,(s,a={})=>{(0,Eu.internal_processStyles)(s,T=>T.filter(M=>!(M!=null&&M.__mui_systemSx)));const{name:l,slot:c,skipVariantsResolver:u,skipSx:d,overridesResolver:h=IA(LA(c))}=a,p=(0,wp.default)(a,bA),g=l&&l.startsWith("Mui")||c?"components":"custom",v=u!==void 0?u:c&&c!=="Root"&&c!=="root"||!1,m=d||!1;let f,y=$c;c==="Root"||c==="root"?y=r:c?y=i:RA(s)&&(y=void 0);const _=(0,Eu.default)(s,(0,Gn.default)({shouldForwardProp:y,label:f},p)),x=T=>typeof T=="function"&&T.__emotion_real!==T||(0,SA.isPlainObject)(T)?M=>{const R=Zl({theme:M.theme,defaultTheme:n,themeId:e});return jc(T,(0,Gn.default)({},M,{theme:R}),R.modularCssLayers?g:void 0)}:T,C=(T,...M)=>{let R=x(T);const E=M?M.map(x):[];l&&h&&E.push(V=>{const L=Zl((0,Gn.default)({},V,{defaultTheme:n,themeId:e}));if(!L.components||!L.components[l]||!L.components[l].styleOverrides)return null;const W=L.components[l].styleOverrides,G={};return Object.entries(W).forEach(([ee,Z])=>{G[ee]=jc(Z,(0,Gn.default)({},V,{theme:L}),L.modularCssLayers?"theme":void 0)}),h(V,G)}),l&&!v&&E.push(V=>{var L;const W=Zl((0,Gn.default)({},V,{defaultTheme:n,themeId:e})),G=W==null||(L=W.components)==null||(L=L[l])==null?void 0:L.variants;return jc({variants:G},(0,Gn.default)({},V,{theme:W}),W.modularCssLayers?"theme":void 0)}),m||E.push(o);const S=E.length-M.length;if(Array.isArray(T)&&S>0){const V=new Array(S).fill("");R=[...T,...V],R.raw=[...T.raw,...V]}const I=_(R,...E);return s.muiName&&(I.muiName=s.muiName),I};return _.withConfig&&(C.withConfig=_.withConfig),C}}function cg(t){return t!=="ownerState"&&t!=="theme"&&t!=="sx"&&t!=="as"}const bS=t=>cg(t)&&t!=="classes",Rt=xA({themeId:Ja,defaultTheme:ES,rootShouldForwardProp:bS}),NA=["theme"];function UA(t){let{theme:e}=t,n=bt(t,NA);const r=e[Ja];let i=r||e;return typeof e!="function"&&(r&&!r.vars?i=K({},r,{vars:null}):e&&!e.vars&&(i=K({},e,{vars:null}))),q.jsx(PC,K({},n,{themeId:r?Ja:void 0,theme:i}))}function Dr(t){return AC(t)}function kA(t){return oi("MuiSvgIcon",t)}Ir("MuiSvgIcon",["root","colorPrimary","colorSecondary","colorAction","colorError","colorDisabled","fontSizeInherit","fontSizeSmall","fontSizeMedium","fontSizeLarge"]);const OA=["children","className","color","component","fontSize","htmlColor","inheritViewBox","titleAccess","viewBox"],FA=t=>{const{color:e,fontSize:n,classes:r}=t,i={root:["root",e!=="inherit"&&`color${we(e)}`,`fontSize${we(n)}`]};return ji(i,kA,r)},zA=Rt("svg",{name:"MuiSvgIcon",slot:"Root",overridesResolver:(t,e)=>{const{ownerState:n}=t;return[e.root,n.color!=="inherit"&&e[`color${we(n.color)}`],e[`fontSize${we(n.fontSize)}`]]}})(({theme:t,ownerState:e})=>{var n,r,i,o,s,a,l,c,u,d,h,p,g;return{userSelect:"none",width:"1em",height:"1em",display:"inline-block",fill:e.hasSvgAsChild?void 0:"currentColor",flexShrink:0,transition:(n=t.transitions)==null||(r=n.create)==null?void 0:r.call(n,"fill",{duration:(i=t.transitions)==null||(i=i.duration)==null?void 0:i.shorter}),fontSize:{inherit:"inherit",small:((o=t.typography)==null||(s=o.pxToRem)==null?void 0:s.call(o,20))||"1.25rem",medium:((a=t.typography)==null||(l=a.pxToRem)==null?void 0:l.call(a,24))||"1.5rem",large:((c=t.typography)==null||(u=c.pxToRem)==null?void 0:u.call(c,35))||"2.1875rem"}[e.fontSize],color:(d=(h=(t.vars||t).palette)==null||(h=h[e.color])==null?void 0:h.main)!=null?d:{action:(p=(t.vars||t).palette)==null||(p=p.action)==null?void 0:p.active,disabled:(g=(t.vars||t).palette)==null||(g=g.action)==null?void 0:g.disabled,inherit:void 0}[e.color]}}),Mp=k.forwardRef(function(e,n){const r=Dr({props:e,name:"MuiSvgIcon"}),{children:i,className:o,color:s="inherit",component:a="svg",fontSize:l="medium",htmlColor:c,inheritViewBox:u=!1,titleAccess:d,viewBox:h="0 0 24 24"}=r,p=bt(r,OA),g=k.isValidElement(i)&&i.type==="svg",v=K({},r,{color:s,component:a,fontSize:l,instanceFontSize:e.fontSize,inheritViewBox:u,viewBox:h,hasSvgAsChild:g}),m={};u||(m.viewBox=h);const f=FA(v);return q.jsxs(zA,K({as:a,className:nt(f.root,o),focusable:"false",color:c,"aria-hidden":d?void 0:!0,role:d?"img":void 0,ref:n},m,p,g&&i.props,{ownerState:v,children:[g?i.props.children:i,d?q.jsx("title",{children:d}):null]}))});Mp.muiName="SvgIcon";function CS(t,e){function n(r,i){return q.jsx(Mp,K({"data-testid":`${e}Icon`,ref:i},r,{children:t}))}return n.muiName=Mp.muiName,k.memo(k.forwardRef(n))}const BA={configure:t=>{tg.configure(t)}},VA=Object.freeze(Object.defineProperty({__proto__:null,capitalize:we,createChainedFunction:q2,createSvgIcon:CS,debounce:K2,deprecatedPropType:Z2,isMuiElement:Q2,ownerDocument:Es,ownerWindow:J2,requirePropFactory:eC,setRef:uS,unstable_ClassNameGenerator:BA,unstable_useEnhancedEffect:Dd,unstable_useId:dS,unsupportedProp:nC,useControlled:fS,useEventCallback:Ei,useForkRef:Mo,useIsFocusVisible:ig},Symbol.toStringTag,{value:"Module"}));function Ep(t,e){return Ep=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,r){return n.__proto__=r,n},Ep(t,e)}function HA(t,e){t.prototype=Object.create(e.prototype),t.prototype.constructor=t,Ep(t,e)}const m0=ao.createContext(null);function GA(t){if(t===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function ug(t,e){var n=function(o){return e&&k.isValidElement(o)?e(o):o},r=Object.create(null);return t&&k.Children.map(t,function(i){return i}).forEach(function(i){r[i.key]=n(i)}),r}function WA(t,e){t=t||{},e=e||{};function n(u){return u in e?e[u]:t[u]}var r=Object.create(null),i=[];for(var o in t)o in e?i.length&&(r[o]=i,i=[]):i.push(o);var s,a={};for(var l in e){if(r[l])for(s=0;s<r[l].length;s++){var c=r[l][s];a[r[l][s]]=n(c)}a[l]=n(l)}for(s=0;s<i.length;s++)a[i[s]]=n(i[s]);return a}function fo(t,e,n){return n[e]!=null?n[e]:t.props[e]}function $A(t,e){return ug(t.children,function(n){return k.cloneElement(n,{onExited:e.bind(null,n),in:!0,appear:fo(n,"appear",t),enter:fo(n,"enter",t),exit:fo(n,"exit",t)})})}function jA(t,e,n){var r=ug(t.children),i=WA(e,r);return Object.keys(i).forEach(function(o){var s=i[o];if(k.isValidElement(s)){var a=o in e,l=o in r,c=e[o],u=k.isValidElement(c)&&!c.props.in;l&&(!a||u)?i[o]=k.cloneElement(s,{onExited:n.bind(null,s),in:!0,exit:fo(s,"exit",t),enter:fo(s,"enter",t)}):!l&&a&&!u?i[o]=k.cloneElement(s,{in:!1}):l&&a&&k.isValidElement(c)&&(i[o]=k.cloneElement(s,{onExited:n.bind(null,s),in:c.props.in,exit:fo(s,"exit",t),enter:fo(s,"enter",t)}))}}),i}var XA=Object.values||function(t){return Object.keys(t).map(function(e){return t[e]})},YA={component:"div",childFactory:function(e){return e}},dg=function(t){HA(e,t);function e(r,i){var o;o=t.call(this,r,i)||this;var s=o.handleExited.bind(GA(o));return o.state={contextValue:{isMounting:!0},handleExited:s,firstRender:!0},o}var n=e.prototype;return n.componentDidMount=function(){this.mounted=!0,this.setState({contextValue:{isMounting:!1}})},n.componentWillUnmount=function(){this.mounted=!1},e.getDerivedStateFromProps=function(i,o){var s=o.children,a=o.handleExited,l=o.firstRender;return{children:l?$A(i,a):jA(i,s,a),firstRender:!1}},n.handleExited=function(i,o){var s=ug(this.props.children);i.key in s||(i.props.onExited&&i.props.onExited(o),this.mounted&&this.setState(function(a){var l=K({},a.children);return delete l[i.key],{children:l}}))},n.render=function(){var i=this.props,o=i.component,s=i.childFactory,a=bt(i,["component","childFactory"]),l=this.state.contextValue,c=XA(this.state.children).map(s);return delete a.appear,delete a.enter,delete a.exit,o===null?ao.createElement(m0.Provider,{value:l},c):ao.createElement(m0.Provider,{value:l},ao.createElement(o,a,c))},e}(ao.Component);dg.propTypes={};dg.defaultProps=YA;function qA(t){const{className:e,classes:n,pulsate:r=!1,rippleX:i,rippleY:o,rippleSize:s,in:a,onExited:l,timeout:c}=t,[u,d]=k.useState(!1),h=nt(e,n.ripple,n.rippleVisible,r&&n.ripplePulsate),p={width:s,height:s,top:-(s/2)+o,left:-(s/2)+i},g=nt(n.child,u&&n.childLeaving,r&&n.childPulsate);return!a&&!u&&d(!0),k.useEffect(()=>{if(!a&&l!=null){const v=setTimeout(l,c);return()=>{clearTimeout(v)}}},[l,a,c]),q.jsx("span",{className:h,style:p,children:q.jsx("span",{className:g})})}const Wn=Ir("MuiTouchRipple",["root","ripple","rippleVisible","ripplePulsate","child","childLeaving","childPulsate"]),KA=["center","classes","className"];let kd=t=>t,g0,v0,y0,_0;const Tp=550,ZA=80,QA=js(g0||(g0=kd`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`)),JA=js(v0||(v0=kd`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`)),eR=js(y0||(y0=kd`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`)),tR=Rt("span",{name:"MuiTouchRipple",slot:"Root"})({overflow:"hidden",pointerEvents:"none",position:"absolute",zIndex:0,top:0,right:0,bottom:0,left:0,borderRadius:"inherit"}),nR=Rt(qA,{name:"MuiTouchRipple",slot:"Ripple"})(_0||(_0=kd`
  opacity: 0;
  position: absolute;

  &.${0} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  &.${0} {
    animation-duration: ${0}ms;
  }

  & .${0} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${0} {
    opacity: 0;
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  & .${0} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${0};
    animation-duration: 2500ms;
    animation-timing-function: ${0};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`),Wn.rippleVisible,QA,Tp,({theme:t})=>t.transitions.easing.easeInOut,Wn.ripplePulsate,({theme:t})=>t.transitions.duration.shorter,Wn.child,Wn.childLeaving,JA,Tp,({theme:t})=>t.transitions.easing.easeInOut,Wn.childPulsate,eR,({theme:t})=>t.transitions.easing.easeInOut),rR=k.forwardRef(function(e,n){const r=Dr({props:e,name:"MuiTouchRipple"}),{center:i=!1,classes:o={},className:s}=r,a=bt(r,KA),[l,c]=k.useState([]),u=k.useRef(0),d=k.useRef(null);k.useEffect(()=>{d.current&&(d.current(),d.current=null)},[l]);const h=k.useRef(!1),p=sC(),g=k.useRef(null),v=k.useRef(null),m=k.useCallback(x=>{const{pulsate:C,rippleX:T,rippleY:M,rippleSize:R,cb:E}=x;c(S=>[...S,q.jsx(nR,{classes:{ripple:nt(o.ripple,Wn.ripple),rippleVisible:nt(o.rippleVisible,Wn.rippleVisible),ripplePulsate:nt(o.ripplePulsate,Wn.ripplePulsate),child:nt(o.child,Wn.child),childLeaving:nt(o.childLeaving,Wn.childLeaving),childPulsate:nt(o.childPulsate,Wn.childPulsate)},timeout:Tp,pulsate:C,rippleX:T,rippleY:M,rippleSize:R},u.current)]),u.current+=1,d.current=E},[o]),f=k.useCallback((x={},C={},T=()=>{})=>{const{pulsate:M=!1,center:R=i||C.pulsate,fakeElement:E=!1}=C;if((x==null?void 0:x.type)==="mousedown"&&h.current){h.current=!1;return}(x==null?void 0:x.type)==="touchstart"&&(h.current=!0);const S=E?null:v.current,I=S?S.getBoundingClientRect():{width:0,height:0,left:0,top:0};let V,L,W;if(R||x===void 0||x.clientX===0&&x.clientY===0||!x.clientX&&!x.touches)V=Math.round(I.width/2),L=Math.round(I.height/2);else{const{clientX:G,clientY:ee}=x.touches&&x.touches.length>0?x.touches[0]:x;V=Math.round(G-I.left),L=Math.round(ee-I.top)}if(R)W=Math.sqrt((2*I.width**2+I.height**2)/3),W%2===0&&(W+=1);else{const G=Math.max(Math.abs((S?S.clientWidth:0)-V),V)*2+2,ee=Math.max(Math.abs((S?S.clientHeight:0)-L),L)*2+2;W=Math.sqrt(G**2+ee**2)}x!=null&&x.touches?g.current===null&&(g.current=()=>{m({pulsate:M,rippleX:V,rippleY:L,rippleSize:W,cb:T})},p.start(ZA,()=>{g.current&&(g.current(),g.current=null)})):m({pulsate:M,rippleX:V,rippleY:L,rippleSize:W,cb:T})},[i,m,p]),y=k.useCallback(()=>{f({},{pulsate:!0})},[f]),_=k.useCallback((x,C)=>{if(p.clear(),(x==null?void 0:x.type)==="touchend"&&g.current){g.current(),g.current=null,p.start(0,()=>{_(x,C)});return}g.current=null,c(T=>T.length>0?T.slice(1):T),d.current=C},[p]);return k.useImperativeHandle(n,()=>({pulsate:y,start:f,stop:_}),[y,f,_]),q.jsx(tR,K({className:nt(Wn.root,o.root,s),ref:v},a,{children:q.jsx(dg,{component:null,exit:!0,children:l})}))});function iR(t){return oi("MuiButtonBase",t)}const oR=Ir("MuiButtonBase",["root","disabled","focusVisible"]),sR=["action","centerRipple","children","className","component","disabled","disableRipple","disableTouchRipple","focusRipple","focusVisibleClassName","LinkComponent","onBlur","onClick","onContextMenu","onDragLeave","onFocus","onFocusVisible","onKeyDown","onKeyUp","onMouseDown","onMouseLeave","onMouseUp","onTouchEnd","onTouchMove","onTouchStart","tabIndex","TouchRippleProps","touchRippleRef","type"],aR=t=>{const{disabled:e,focusVisible:n,focusVisibleClassName:r,classes:i}=t,s=ji({root:["root",e&&"disabled",n&&"focusVisible"]},iR,i);return n&&r&&(s.root+=` ${r}`),s},lR=Rt("button",{name:"MuiButtonBase",slot:"Root",overridesResolver:(t,e)=>e.root})({display:"inline-flex",alignItems:"center",justifyContent:"center",position:"relative",boxSizing:"border-box",WebkitTapHighlightColor:"transparent",backgroundColor:"transparent",outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:"pointer",userSelect:"none",verticalAlign:"middle",MozAppearance:"none",WebkitAppearance:"none",textDecoration:"none",color:"inherit","&::-moz-focus-inner":{borderStyle:"none"},[`&.${oR.disabled}`]:{pointerEvents:"none",cursor:"default"},"@media print":{colorAdjust:"exact"}}),Tu=k.forwardRef(function(e,n){const r=Dr({props:e,name:"MuiButtonBase"}),{action:i,centerRipple:o=!1,children:s,className:a,component:l="button",disabled:c=!1,disableRipple:u=!1,disableTouchRipple:d=!1,focusRipple:h=!1,LinkComponent:p="a",onBlur:g,onClick:v,onContextMenu:m,onDragLeave:f,onFocus:y,onFocusVisible:_,onKeyDown:x,onKeyUp:C,onMouseDown:T,onMouseLeave:M,onMouseUp:R,onTouchEnd:E,onTouchMove:S,onTouchStart:I,tabIndex:V=0,TouchRippleProps:L,touchRippleRef:W,type:G}=r,ee=bt(r,sR),Z=k.useRef(null),P=k.useRef(null),H=Mo(P,W),{isFocusVisibleRef:Y,onFocus:ae,onBlur:ye,ref:Ue}=ig(),[z,le]=k.useState(!1);c&&z&&le(!1),k.useImperativeHandle(i,()=>({focusVisible:()=>{le(!0),Z.current.focus()}}),[]);const[he,ue]=k.useState(!1);k.useEffect(()=>{ue(!0)},[]);const Fe=he&&!u&&!c;k.useEffect(()=>{z&&h&&!u&&he&&P.current.pulsate()},[u,h,z,he]);function De(D,ne,Se=d){return Ei(de=>(ne&&ne(de),!Se&&P.current&&P.current[D](de),!0))}const O=De("start",T),Je=De("stop",m),Ae=De("stop",f),We=De("stop",R),_e=De("stop",D=>{z&&D.preventDefault(),M&&M(D)}),Te=De("start",I),Re=De("stop",E),Oe=De("stop",S),Xe=De("stop",D=>{ye(D),Y.current===!1&&le(!1),g&&g(D)},!1),A=Ei(D=>{Z.current||(Z.current=D.currentTarget),ae(D),Y.current===!0&&(le(!0),_&&_(D)),y&&y(D)}),w=()=>{const D=Z.current;return l&&l!=="button"&&!(D.tagName==="A"&&D.href)},$=k.useRef(!1),te=Ei(D=>{h&&!$.current&&z&&P.current&&D.key===" "&&($.current=!0,P.current.stop(D,()=>{P.current.start(D)})),D.target===D.currentTarget&&w()&&D.key===" "&&D.preventDefault(),x&&x(D),D.target===D.currentTarget&&w()&&D.key==="Enter"&&!c&&(D.preventDefault(),v&&v(D))}),oe=Ei(D=>{h&&D.key===" "&&P.current&&z&&!D.defaultPrevented&&($.current=!1,P.current.stop(D,()=>{P.current.pulsate(D)})),C&&C(D),v&&D.target===D.currentTarget&&w()&&D.key===" "&&!D.defaultPrevented&&v(D)});let ie=l;ie==="button"&&(ee.href||ee.to)&&(ie=p);const Ee={};ie==="button"?(Ee.type=G===void 0?"button":G,Ee.disabled=c):(!ee.href&&!ee.to&&(Ee.role="button"),c&&(Ee["aria-disabled"]=c));const pe=Mo(n,Ue,Z),fe=K({},r,{centerRipple:o,component:l,disabled:c,disableRipple:u,disableTouchRipple:d,focusRipple:h,tabIndex:V,focusVisible:z}),Q=aR(fe);return q.jsxs(lR,K({as:ie,className:nt(Q.root,a),ownerState:fe,onBlur:Xe,onClick:v,onContextMenu:Je,onFocus:A,onKeyDown:te,onKeyUp:oe,onMouseDown:O,onMouseLeave:_e,onMouseUp:We,onDragLeave:Ae,onTouchEnd:Re,onTouchMove:Oe,onTouchStart:Te,ref:pe,tabIndex:c?-1:V,type:G},Ee,ee,{children:[s,Fe?q.jsx(rR,K({ref:H,center:o},L)):null]}))});function cR(t){return oi("MuiIconButton",t)}const uR=Ir("MuiIconButton",["root","disabled","colorInherit","colorPrimary","colorSecondary","colorError","colorInfo","colorSuccess","colorWarning","edgeStart","edgeEnd","sizeSmall","sizeMedium","sizeLarge"]),dR=["edge","children","className","color","disabled","disableFocusRipple","size"],fR=t=>{const{classes:e,disabled:n,color:r,edge:i,size:o}=t,s={root:["root",n&&"disabled",r!=="default"&&`color${we(r)}`,i&&`edge${we(i)}`,`size${we(o)}`]};return ji(s,cR,e)},hR=Rt(Tu,{name:"MuiIconButton",slot:"Root",overridesResolver:(t,e)=>{const{ownerState:n}=t;return[e.root,n.color!=="default"&&e[`color${we(n.color)}`],n.edge&&e[`edge${we(n.edge)}`],e[`size${we(n.size)}`]]}})(({theme:t,ownerState:e})=>K({textAlign:"center",flex:"0 0 auto",fontSize:t.typography.pxToRem(24),padding:8,borderRadius:"50%",overflow:"visible",color:(t.vars||t).palette.action.active,transition:t.transitions.create("background-color",{duration:t.transitions.duration.shortest})},!e.disableRipple&&{"&:hover":{backgroundColor:t.vars?`rgba(${t.vars.palette.action.activeChannel} / ${t.vars.palette.action.hoverOpacity})`:Ht(t.palette.action.active,t.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:"transparent"}}},e.edge==="start"&&{marginLeft:e.size==="small"?-3:-12},e.edge==="end"&&{marginRight:e.size==="small"?-3:-12}),({theme:t,ownerState:e})=>{var n;const r=(n=(t.vars||t).palette)==null?void 0:n[e.color];return K({},e.color==="inherit"&&{color:"inherit"},e.color!=="inherit"&&e.color!=="default"&&K({color:r==null?void 0:r.main},!e.disableRipple&&{"&:hover":K({},r&&{backgroundColor:t.vars?`rgba(${r.mainChannel} / ${t.vars.palette.action.hoverOpacity})`:Ht(r.main,t.palette.action.hoverOpacity)},{"@media (hover: none)":{backgroundColor:"transparent"}})}),e.size==="small"&&{padding:5,fontSize:t.typography.pxToRem(18)},e.size==="large"&&{padding:12,fontSize:t.typography.pxToRem(28)},{[`&.${uR.disabled}`]:{backgroundColor:"transparent",color:(t.vars||t).palette.action.disabled}})}),pR=k.forwardRef(function(e,n){const r=Dr({props:e,name:"MuiIconButton"}),{edge:i=!1,children:o,className:s,color:a="default",disabled:l=!1,disableFocusRipple:c=!1,size:u="medium"}=r,d=bt(r,dR),h=K({},r,{edge:i,color:a,disabled:l,disableFocusRipple:c,size:u}),p=fR(h);return q.jsx(hR,K({className:nt(p.root,s),centerRipple:!0,focusRipple:!c,disabled:l,ref:n},d,{ownerState:h,children:o}))});function mR(t){return oi("MuiTypography",t)}Ir("MuiTypography",["root","h1","h2","h3","h4","h5","h6","subtitle1","subtitle2","body1","body2","inherit","button","caption","overline","alignLeft","alignRight","alignCenter","alignJustify","noWrap","gutterBottom","paragraph"]);const gR=["align","className","component","gutterBottom","noWrap","paragraph","variant","variantMapping"],vR=t=>{const{align:e,gutterBottom:n,noWrap:r,paragraph:i,variant:o,classes:s}=t,a={root:["root",o,t.align!=="inherit"&&`align${we(e)}`,n&&"gutterBottom",r&&"noWrap",i&&"paragraph"]};return ji(a,mR,s)},yR=Rt("span",{name:"MuiTypography",slot:"Root",overridesResolver:(t,e)=>{const{ownerState:n}=t;return[e.root,n.variant&&e[n.variant],n.align!=="inherit"&&e[`align${we(n.align)}`],n.noWrap&&e.noWrap,n.gutterBottom&&e.gutterBottom,n.paragraph&&e.paragraph]}})(({theme:t,ownerState:e})=>K({margin:0},e.variant==="inherit"&&{font:"inherit"},e.variant!=="inherit"&&t.typography[e.variant],e.align!=="inherit"&&{textAlign:e.align},e.noWrap&&{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},e.gutterBottom&&{marginBottom:"0.35em"},e.paragraph&&{marginBottom:16})),x0={h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",h6:"h6",subtitle1:"h6",subtitle2:"h6",body1:"p",body2:"p",inherit:"p"},_R={primary:"primary.main",textPrimary:"text.primary",secondary:"secondary.main",textSecondary:"text.secondary",error:"error.main"},xR=t=>_R[t]||t,Pr=k.forwardRef(function(e,n){const r=Dr({props:e,name:"MuiTypography"}),i=xR(r.color),o=eg(K({},r,{color:i})),{align:s="inherit",className:a,component:l,gutterBottom:c=!1,noWrap:u=!1,paragraph:d=!1,variant:h="body1",variantMapping:p=x0}=o,g=bt(o,gR),v=K({},o,{align:s,color:i,className:a,component:l,gutterBottom:c,noWrap:u,paragraph:d,variant:h,variantMapping:p}),m=l||(d?"p":p[h]||x0[h])||"span",f=vR(v);return q.jsx(yR,K({as:m,ref:n,ownerState:v,className:nt(f.root,a)},g))}),SR=CS(q.jsx("path",{d:"M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"}),"Cancel");function wR(t){return oi("MuiChip",t)}const Qe=Ir("MuiChip",["root","sizeSmall","sizeMedium","colorError","colorInfo","colorPrimary","colorSecondary","colorSuccess","colorWarning","disabled","clickable","clickableColorPrimary","clickableColorSecondary","deletable","deletableColorPrimary","deletableColorSecondary","outlined","filled","outlinedPrimary","outlinedSecondary","filledPrimary","filledSecondary","avatar","avatarSmall","avatarMedium","avatarColorPrimary","avatarColorSecondary","icon","iconSmall","iconMedium","iconColorPrimary","iconColorSecondary","label","labelSmall","labelMedium","deleteIcon","deleteIconSmall","deleteIconMedium","deleteIconColorPrimary","deleteIconColorSecondary","deleteIconOutlinedColorPrimary","deleteIconOutlinedColorSecondary","deleteIconFilledColorPrimary","deleteIconFilledColorSecondary","focusVisible"]),MR=["avatar","className","clickable","color","component","deleteIcon","disabled","icon","label","onClick","onDelete","onKeyDown","onKeyUp","size","variant","tabIndex","skipFocusWhenDisabled"],ER=t=>{const{classes:e,disabled:n,size:r,color:i,iconColor:o,onDelete:s,clickable:a,variant:l}=t,c={root:["root",l,n&&"disabled",`size${we(r)}`,`color${we(i)}`,a&&"clickable",a&&`clickableColor${we(i)}`,s&&"deletable",s&&`deletableColor${we(i)}`,`${l}${we(i)}`],label:["label",`label${we(r)}`],avatar:["avatar",`avatar${we(r)}`,`avatarColor${we(i)}`],icon:["icon",`icon${we(r)}`,`iconColor${we(o)}`],deleteIcon:["deleteIcon",`deleteIcon${we(r)}`,`deleteIconColor${we(i)}`,`deleteIcon${we(l)}Color${we(i)}`]};return ji(c,wR,e)},TR=Rt("div",{name:"MuiChip",slot:"Root",overridesResolver:(t,e)=>{const{ownerState:n}=t,{color:r,iconColor:i,clickable:o,onDelete:s,size:a,variant:l}=n;return[{[`& .${Qe.avatar}`]:e.avatar},{[`& .${Qe.avatar}`]:e[`avatar${we(a)}`]},{[`& .${Qe.avatar}`]:e[`avatarColor${we(r)}`]},{[`& .${Qe.icon}`]:e.icon},{[`& .${Qe.icon}`]:e[`icon${we(a)}`]},{[`& .${Qe.icon}`]:e[`iconColor${we(i)}`]},{[`& .${Qe.deleteIcon}`]:e.deleteIcon},{[`& .${Qe.deleteIcon}`]:e[`deleteIcon${we(a)}`]},{[`& .${Qe.deleteIcon}`]:e[`deleteIconColor${we(r)}`]},{[`& .${Qe.deleteIcon}`]:e[`deleteIcon${we(l)}Color${we(r)}`]},e.root,e[`size${we(a)}`],e[`color${we(r)}`],o&&e.clickable,o&&r!=="default"&&e[`clickableColor${we(r)})`],s&&e.deletable,s&&r!=="default"&&e[`deletableColor${we(r)}`],e[l],e[`${l}${we(r)}`]]}})(({theme:t,ownerState:e})=>{const n=t.palette.mode==="light"?t.palette.grey[700]:t.palette.grey[300];return K({maxWidth:"100%",fontFamily:t.typography.fontFamily,fontSize:t.typography.pxToRem(13),display:"inline-flex",alignItems:"center",justifyContent:"center",height:32,color:(t.vars||t).palette.text.primary,backgroundColor:(t.vars||t).palette.action.selected,borderRadius:32/2,whiteSpace:"nowrap",transition:t.transitions.create(["background-color","box-shadow"]),cursor:"unset",outline:0,textDecoration:"none",border:0,padding:0,verticalAlign:"middle",boxSizing:"border-box",[`&.${Qe.disabled}`]:{opacity:(t.vars||t).palette.action.disabledOpacity,pointerEvents:"none"},[`& .${Qe.avatar}`]:{marginLeft:5,marginRight:-6,width:24,height:24,color:t.vars?t.vars.palette.Chip.defaultAvatarColor:n,fontSize:t.typography.pxToRem(12)},[`& .${Qe.avatarColorPrimary}`]:{color:(t.vars||t).palette.primary.contrastText,backgroundColor:(t.vars||t).palette.primary.dark},[`& .${Qe.avatarColorSecondary}`]:{color:(t.vars||t).palette.secondary.contrastText,backgroundColor:(t.vars||t).palette.secondary.dark},[`& .${Qe.avatarSmall}`]:{marginLeft:4,marginRight:-4,width:18,height:18,fontSize:t.typography.pxToRem(10)},[`& .${Qe.icon}`]:K({marginLeft:5,marginRight:-6},e.size==="small"&&{fontSize:18,marginLeft:4,marginRight:-4},e.iconColor===e.color&&K({color:t.vars?t.vars.palette.Chip.defaultIconColor:n},e.color!=="default"&&{color:"inherit"})),[`& .${Qe.deleteIcon}`]:K({WebkitTapHighlightColor:"transparent",color:t.vars?`rgba(${t.vars.palette.text.primaryChannel} / 0.26)`:Ht(t.palette.text.primary,.26),fontSize:22,cursor:"pointer",margin:"0 5px 0 -6px","&:hover":{color:t.vars?`rgba(${t.vars.palette.text.primaryChannel} / 0.4)`:Ht(t.palette.text.primary,.4)}},e.size==="small"&&{fontSize:16,marginRight:4,marginLeft:-4},e.color!=="default"&&{color:t.vars?`rgba(${t.vars.palette[e.color].contrastTextChannel} / 0.7)`:Ht(t.palette[e.color].contrastText,.7),"&:hover, &:active":{color:(t.vars||t).palette[e.color].contrastText}})},e.size==="small"&&{height:24},e.color!=="default"&&{backgroundColor:(t.vars||t).palette[e.color].main,color:(t.vars||t).palette[e.color].contrastText},e.onDelete&&{[`&.${Qe.focusVisible}`]:{backgroundColor:t.vars?`rgba(${t.vars.palette.action.selectedChannel} / calc(${t.vars.palette.action.selectedOpacity} + ${t.vars.palette.action.focusOpacity}))`:Ht(t.palette.action.selected,t.palette.action.selectedOpacity+t.palette.action.focusOpacity)}},e.onDelete&&e.color!=="default"&&{[`&.${Qe.focusVisible}`]:{backgroundColor:(t.vars||t).palette[e.color].dark}})},({theme:t,ownerState:e})=>K({},e.clickable&&{userSelect:"none",WebkitTapHighlightColor:"transparent",cursor:"pointer","&:hover":{backgroundColor:t.vars?`rgba(${t.vars.palette.action.selectedChannel} / calc(${t.vars.palette.action.selectedOpacity} + ${t.vars.palette.action.hoverOpacity}))`:Ht(t.palette.action.selected,t.palette.action.selectedOpacity+t.palette.action.hoverOpacity)},[`&.${Qe.focusVisible}`]:{backgroundColor:t.vars?`rgba(${t.vars.palette.action.selectedChannel} / calc(${t.vars.palette.action.selectedOpacity} + ${t.vars.palette.action.focusOpacity}))`:Ht(t.palette.action.selected,t.palette.action.selectedOpacity+t.palette.action.focusOpacity)},"&:active":{boxShadow:(t.vars||t).shadows[1]}},e.clickable&&e.color!=="default"&&{[`&:hover, &.${Qe.focusVisible}`]:{backgroundColor:(t.vars||t).palette[e.color].dark}}),({theme:t,ownerState:e})=>K({},e.variant==="outlined"&&{backgroundColor:"transparent",border:t.vars?`1px solid ${t.vars.palette.Chip.defaultBorder}`:`1px solid ${t.palette.mode==="light"?t.palette.grey[400]:t.palette.grey[700]}`,[`&.${Qe.clickable}:hover`]:{backgroundColor:(t.vars||t).palette.action.hover},[`&.${Qe.focusVisible}`]:{backgroundColor:(t.vars||t).palette.action.focus},[`& .${Qe.avatar}`]:{marginLeft:4},[`& .${Qe.avatarSmall}`]:{marginLeft:2},[`& .${Qe.icon}`]:{marginLeft:4},[`& .${Qe.iconSmall}`]:{marginLeft:2},[`& .${Qe.deleteIcon}`]:{marginRight:5},[`& .${Qe.deleteIconSmall}`]:{marginRight:3}},e.variant==="outlined"&&e.color!=="default"&&{color:(t.vars||t).palette[e.color].main,border:`1px solid ${t.vars?`rgba(${t.vars.palette[e.color].mainChannel} / 0.7)`:Ht(t.palette[e.color].main,.7)}`,[`&.${Qe.clickable}:hover`]:{backgroundColor:t.vars?`rgba(${t.vars.palette[e.color].mainChannel} / ${t.vars.palette.action.hoverOpacity})`:Ht(t.palette[e.color].main,t.palette.action.hoverOpacity)},[`&.${Qe.focusVisible}`]:{backgroundColor:t.vars?`rgba(${t.vars.palette[e.color].mainChannel} / ${t.vars.palette.action.focusOpacity})`:Ht(t.palette[e.color].main,t.palette.action.focusOpacity)},[`& .${Qe.deleteIcon}`]:{color:t.vars?`rgba(${t.vars.palette[e.color].mainChannel} / 0.7)`:Ht(t.palette[e.color].main,.7),"&:hover, &:active":{color:(t.vars||t).palette[e.color].main}}})),bR=Rt("span",{name:"MuiChip",slot:"Label",overridesResolver:(t,e)=>{const{ownerState:n}=t,{size:r}=n;return[e.label,e[`label${we(r)}`]]}})(({ownerState:t})=>K({overflow:"hidden",textOverflow:"ellipsis",paddingLeft:12,paddingRight:12,whiteSpace:"nowrap"},t.variant==="outlined"&&{paddingLeft:11,paddingRight:11},t.size==="small"&&{paddingLeft:8,paddingRight:8},t.size==="small"&&t.variant==="outlined"&&{paddingLeft:7,paddingRight:7}));function S0(t){return t.key==="Backspace"||t.key==="Delete"}const CR=k.forwardRef(function(e,n){const r=Dr({props:e,name:"MuiChip"}),{avatar:i,className:o,clickable:s,color:a="default",component:l,deleteIcon:c,disabled:u=!1,icon:d,label:h,onClick:p,onDelete:g,onKeyDown:v,onKeyUp:m,size:f="medium",variant:y="filled",tabIndex:_,skipFocusWhenDisabled:x=!1}=r,C=bt(r,MR),T=k.useRef(null),M=Mo(T,n),R=H=>{H.stopPropagation(),g&&g(H)},E=H=>{H.currentTarget===H.target&&S0(H)&&H.preventDefault(),v&&v(H)},S=H=>{H.currentTarget===H.target&&(g&&S0(H)?g(H):H.key==="Escape"&&T.current&&T.current.blur()),m&&m(H)},I=s!==!1&&p?!0:s,V=I||g?Tu:l||"div",L=K({},r,{component:V,disabled:u,size:f,color:a,iconColor:k.isValidElement(d)&&d.props.color||a,onDelete:!!g,clickable:I,variant:y}),W=ER(L),G=V===Tu?K({component:l||"div",focusVisibleClassName:W.focusVisible},g&&{disableRipple:!0}):{};let ee=null;g&&(ee=c&&k.isValidElement(c)?k.cloneElement(c,{className:nt(c.props.className,W.deleteIcon),onClick:R}):q.jsx(SR,{className:nt(W.deleteIcon),onClick:R}));let Z=null;i&&k.isValidElement(i)&&(Z=k.cloneElement(i,{className:nt(W.avatar,i.props.className)}));let P=null;return d&&k.isValidElement(d)&&(P=k.cloneElement(d,{className:nt(W.icon,d.props.className)})),q.jsxs(TR,K({as:V,className:nt(W.root,o),disabled:I&&u?!0:void 0,onClick:p,onKeyDown:E,onKeyUp:S,ref:M,tabIndex:x&&u?-1:_,ownerState:L},G,C,{children:[Z||P,q.jsx(bR,{className:nt(W.label),ownerState:L,children:h}),ee]}))});function AR(t){return q.jsx(oS,K({},t,{defaultTheme:ES,themeId:Ja}))}const RR=Ir("MuiBox",["root"]),PR=lg(),qe=V2({themeId:Ja,defaultTheme:PR,defaultClassName:RR.root,generateClassName:tg.generate});function LR(t){return oi("MuiButton",t)}const Ql=Ir("MuiButton",["root","text","textInherit","textPrimary","textSecondary","textSuccess","textError","textInfo","textWarning","outlined","outlinedInherit","outlinedPrimary","outlinedSecondary","outlinedSuccess","outlinedError","outlinedInfo","outlinedWarning","contained","containedInherit","containedPrimary","containedSecondary","containedSuccess","containedError","containedInfo","containedWarning","disableElevation","focusVisible","disabled","colorInherit","colorPrimary","colorSecondary","colorSuccess","colorError","colorInfo","colorWarning","textSizeSmall","textSizeMedium","textSizeLarge","outlinedSizeSmall","outlinedSizeMedium","outlinedSizeLarge","containedSizeSmall","containedSizeMedium","containedSizeLarge","sizeMedium","sizeSmall","sizeLarge","fullWidth","startIcon","endIcon","icon","iconSizeSmall","iconSizeMedium","iconSizeLarge"]),IR=k.createContext({}),DR=k.createContext(void 0),NR=["children","color","component","className","disabled","disableElevation","disableFocusRipple","endIcon","focusVisibleClassName","fullWidth","size","startIcon","type","variant"],UR=t=>{const{color:e,disableElevation:n,fullWidth:r,size:i,variant:o,classes:s}=t,a={root:["root",o,`${o}${we(e)}`,`size${we(i)}`,`${o}Size${we(i)}`,`color${we(e)}`,n&&"disableElevation",r&&"fullWidth"],label:["label"],startIcon:["icon","startIcon",`iconSize${we(i)}`],endIcon:["icon","endIcon",`iconSize${we(i)}`]},l=ji(a,LR,s);return K({},s,l)},AS=t=>K({},t.size==="small"&&{"& > *:nth-of-type(1)":{fontSize:18}},t.size==="medium"&&{"& > *:nth-of-type(1)":{fontSize:20}},t.size==="large"&&{"& > *:nth-of-type(1)":{fontSize:22}}),kR=Rt(Tu,{shouldForwardProp:t=>bS(t)||t==="classes",name:"MuiButton",slot:"Root",overridesResolver:(t,e)=>{const{ownerState:n}=t;return[e.root,e[n.variant],e[`${n.variant}${we(n.color)}`],e[`size${we(n.size)}`],e[`${n.variant}Size${we(n.size)}`],n.color==="inherit"&&e.colorInherit,n.disableElevation&&e.disableElevation,n.fullWidth&&e.fullWidth]}})(({theme:t,ownerState:e})=>{var n,r;const i=t.palette.mode==="light"?t.palette.grey[300]:t.palette.grey[800],o=t.palette.mode==="light"?t.palette.grey.A100:t.palette.grey[700];return K({},t.typography.button,{minWidth:64,padding:"6px 16px",borderRadius:(t.vars||t).shape.borderRadius,transition:t.transitions.create(["background-color","box-shadow","border-color","color"],{duration:t.transitions.duration.short}),"&:hover":K({textDecoration:"none",backgroundColor:t.vars?`rgba(${t.vars.palette.text.primaryChannel} / ${t.vars.palette.action.hoverOpacity})`:Ht(t.palette.text.primary,t.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:"transparent"}},e.variant==="text"&&e.color!=="inherit"&&{backgroundColor:t.vars?`rgba(${t.vars.palette[e.color].mainChannel} / ${t.vars.palette.action.hoverOpacity})`:Ht(t.palette[e.color].main,t.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:"transparent"}},e.variant==="outlined"&&e.color!=="inherit"&&{border:`1px solid ${(t.vars||t).palette[e.color].main}`,backgroundColor:t.vars?`rgba(${t.vars.palette[e.color].mainChannel} / ${t.vars.palette.action.hoverOpacity})`:Ht(t.palette[e.color].main,t.palette.action.hoverOpacity),"@media (hover: none)":{backgroundColor:"transparent"}},e.variant==="contained"&&{backgroundColor:t.vars?t.vars.palette.Button.inheritContainedHoverBg:o,boxShadow:(t.vars||t).shadows[4],"@media (hover: none)":{boxShadow:(t.vars||t).shadows[2],backgroundColor:(t.vars||t).palette.grey[300]}},e.variant==="contained"&&e.color!=="inherit"&&{backgroundColor:(t.vars||t).palette[e.color].dark,"@media (hover: none)":{backgroundColor:(t.vars||t).palette[e.color].main}}),"&:active":K({},e.variant==="contained"&&{boxShadow:(t.vars||t).shadows[8]}),[`&.${Ql.focusVisible}`]:K({},e.variant==="contained"&&{boxShadow:(t.vars||t).shadows[6]}),[`&.${Ql.disabled}`]:K({color:(t.vars||t).palette.action.disabled},e.variant==="outlined"&&{border:`1px solid ${(t.vars||t).palette.action.disabledBackground}`},e.variant==="contained"&&{color:(t.vars||t).palette.action.disabled,boxShadow:(t.vars||t).shadows[0],backgroundColor:(t.vars||t).palette.action.disabledBackground})},e.variant==="text"&&{padding:"6px 8px"},e.variant==="text"&&e.color!=="inherit"&&{color:(t.vars||t).palette[e.color].main},e.variant==="outlined"&&{padding:"5px 15px",border:"1px solid currentColor"},e.variant==="outlined"&&e.color!=="inherit"&&{color:(t.vars||t).palette[e.color].main,border:t.vars?`1px solid rgba(${t.vars.palette[e.color].mainChannel} / 0.5)`:`1px solid ${Ht(t.palette[e.color].main,.5)}`},e.variant==="contained"&&{color:t.vars?t.vars.palette.text.primary:(n=(r=t.palette).getContrastText)==null?void 0:n.call(r,t.palette.grey[300]),backgroundColor:t.vars?t.vars.palette.Button.inheritContainedBg:i,boxShadow:(t.vars||t).shadows[2]},e.variant==="contained"&&e.color!=="inherit"&&{color:(t.vars||t).palette[e.color].contrastText,backgroundColor:(t.vars||t).palette[e.color].main},e.color==="inherit"&&{color:"inherit",borderColor:"currentColor"},e.size==="small"&&e.variant==="text"&&{padding:"4px 5px",fontSize:t.typography.pxToRem(13)},e.size==="large"&&e.variant==="text"&&{padding:"8px 11px",fontSize:t.typography.pxToRem(15)},e.size==="small"&&e.variant==="outlined"&&{padding:"3px 9px",fontSize:t.typography.pxToRem(13)},e.size==="large"&&e.variant==="outlined"&&{padding:"7px 21px",fontSize:t.typography.pxToRem(15)},e.size==="small"&&e.variant==="contained"&&{padding:"4px 10px",fontSize:t.typography.pxToRem(13)},e.size==="large"&&e.variant==="contained"&&{padding:"8px 22px",fontSize:t.typography.pxToRem(15)},e.fullWidth&&{width:"100%"})},({ownerState:t})=>t.disableElevation&&{boxShadow:"none","&:hover":{boxShadow:"none"},[`&.${Ql.focusVisible}`]:{boxShadow:"none"},"&:active":{boxShadow:"none"},[`&.${Ql.disabled}`]:{boxShadow:"none"}}),OR=Rt("span",{name:"MuiButton",slot:"StartIcon",overridesResolver:(t,e)=>{const{ownerState:n}=t;return[e.startIcon,e[`iconSize${we(n.size)}`]]}})(({ownerState:t})=>K({display:"inherit",marginRight:8,marginLeft:-4},t.size==="small"&&{marginLeft:-2},AS(t))),FR=Rt("span",{name:"MuiButton",slot:"EndIcon",overridesResolver:(t,e)=>{const{ownerState:n}=t;return[e.endIcon,e[`iconSize${we(n.size)}`]]}})(({ownerState:t})=>K({display:"inherit",marginRight:-4,marginLeft:8},t.size==="small"&&{marginRight:-2},AS(t))),w0=k.forwardRef(function(e,n){const r=k.useContext(IR),i=k.useContext(DR),o=wu(r,e),s=Dr({props:o,name:"MuiButton"}),{children:a,color:l="primary",component:c="button",className:u,disabled:d=!1,disableElevation:h=!1,disableFocusRipple:p=!1,endIcon:g,focusVisibleClassName:v,fullWidth:m=!1,size:f="medium",startIcon:y,type:_,variant:x="text"}=s,C=bt(s,NR),T=K({},s,{color:l,component:c,disabled:d,disableElevation:h,disableFocusRipple:p,fullWidth:m,size:f,type:_,variant:x}),M=UR(T),R=y&&q.jsx(OR,{className:M.startIcon,ownerState:T,children:y}),E=g&&q.jsx(FR,{className:M.endIcon,ownerState:T,children:g}),S=i||"";return q.jsxs(kR,K({ownerState:T,className:nt(r.className,M.root,u,S),component:c,disabled:d,focusRipple:!p,focusVisibleClassName:nt(M.focusVisible,v),ref:n,type:_},C,{classes:M,children:[R,a,E]}))});function zR(t){return oi("MuiCircularProgress",t)}Ir("MuiCircularProgress",["root","determinate","indeterminate","colorPrimary","colorSecondary","svg","circle","circleDeterminate","circleIndeterminate","circleDisableShrink"]);const BR=["className","color","disableShrink","size","style","thickness","value","variant"];let Od=t=>t,M0,E0,T0,b0;const ci=44,VR=js(M0||(M0=Od`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`)),HR=js(E0||(E0=Od`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -125px;
  }
`)),GR=t=>{const{classes:e,variant:n,color:r,disableShrink:i}=t,o={root:["root",n,`color${we(r)}`],svg:["svg"],circle:["circle",`circle${we(n)}`,i&&"circleDisableShrink"]};return ji(o,zR,e)},WR=Rt("span",{name:"MuiCircularProgress",slot:"Root",overridesResolver:(t,e)=>{const{ownerState:n}=t;return[e.root,e[n.variant],e[`color${we(n.color)}`]]}})(({ownerState:t,theme:e})=>K({display:"inline-block"},t.variant==="determinate"&&{transition:e.transitions.create("transform")},t.color!=="inherit"&&{color:(e.vars||e).palette[t.color].main}),({ownerState:t})=>t.variant==="indeterminate"&&gd(T0||(T0=Od`
      animation: ${0} 1.4s linear infinite;
    `),VR)),$R=Rt("svg",{name:"MuiCircularProgress",slot:"Svg",overridesResolver:(t,e)=>e.svg})({display:"block"}),jR=Rt("circle",{name:"MuiCircularProgress",slot:"Circle",overridesResolver:(t,e)=>{const{ownerState:n}=t;return[e.circle,e[`circle${we(n.variant)}`],n.disableShrink&&e.circleDisableShrink]}})(({ownerState:t,theme:e})=>K({stroke:"currentColor"},t.variant==="determinate"&&{transition:e.transitions.create("stroke-dashoffset")},t.variant==="indeterminate"&&{strokeDasharray:"80px, 200px",strokeDashoffset:0}),({ownerState:t})=>t.variant==="indeterminate"&&!t.disableShrink&&gd(b0||(b0=Od`
      animation: ${0} 1.4s ease-in-out infinite;
    `),HR)),XR=k.forwardRef(function(e,n){const r=Dr({props:e,name:"MuiCircularProgress"}),{className:i,color:o="primary",disableShrink:s=!1,size:a=40,style:l,thickness:c=3.6,value:u=0,variant:d="indeterminate"}=r,h=bt(r,BR),p=K({},r,{color:o,disableShrink:s,size:a,thickness:c,value:u,variant:d}),g=GR(p),v={},m={},f={};if(d==="determinate"){const y=2*Math.PI*((ci-c)/2);v.strokeDasharray=y.toFixed(3),f["aria-valuenow"]=Math.round(u),v.strokeDashoffset=`${((100-u)/100*y).toFixed(3)}px`,m.transform="rotate(-90deg)"}return q.jsx(WR,K({className:nt(g.root,i),style:K({width:a,height:a},m,l),ownerState:p,ref:n,role:"progressbar"},f,h,{children:q.jsx($R,{className:g.svg,ownerState:p,viewBox:`${ci/2} ${ci/2} ${ci} ${ci}`,children:q.jsx(jR,{className:g.circle,style:v,ownerState:p,cx:ci,cy:ci,r:(ci-c)/2,fill:"none",strokeWidth:c})})}))}),YR=(t,e)=>K({WebkitFontSmoothing:"antialiased",MozOsxFontSmoothing:"grayscale",boxSizing:"border-box",WebkitTextSizeAdjust:"100%"},e&&!t.vars&&{colorScheme:t.palette.mode}),qR=t=>K({color:(t.vars||t).palette.text.primary},t.typography.body1,{backgroundColor:(t.vars||t).palette.background.default,"@media print":{backgroundColor:(t.vars||t).palette.common.white}}),KR=(t,e=!1)=>{var n;const r={};e&&t.colorSchemes&&Object.entries(t.colorSchemes).forEach(([s,a])=>{var l;r[t.getColorSchemeSelector(s).replace(/\s*&/,"")]={colorScheme:(l=a.palette)==null?void 0:l.mode}});let i=K({html:YR(t,e),"*, *::before, *::after":{boxSizing:"inherit"},"strong, b":{fontWeight:t.typography.fontWeightBold},body:K({margin:0},qR(t),{"&::backdrop":{backgroundColor:(t.vars||t).palette.background.default}})},r);const o=(n=t.components)==null||(n=n.MuiCssBaseline)==null?void 0:n.styleOverrides;return o&&(i=[i,o]),i};function ZR(t){const e=Dr({props:t,name:"MuiCssBaseline"}),{children:n,enableColorScheme:r=!1}=e;return q.jsxs(k.Fragment,{children:[q.jsx(AR,{styles:i=>KR(i,r)}),n]})}function QR(t,e,n=(r,i)=>r===i){return t.length===e.length&&t.every((r,i)=>n(r,e[i]))}const JR=2;function RS(t,e){return t-e}function C0(t,e){var n;const{index:r}=(n=t.reduce((i,o,s)=>{const a=Math.abs(e-o);return i===null||a<i.distance||a===i.distance?{distance:a,index:s}:i},null))!=null?n:{};return r}function Jl(t,e){if(e.current!==void 0&&t.changedTouches){const n=t;for(let r=0;r<n.changedTouches.length;r+=1){const i=n.changedTouches[r];if(i.identifier===e.current)return{x:i.clientX,y:i.clientY}}return!1}return{x:t.clientX,y:t.clientY}}function bu(t,e,n){return(t-e)*100/(n-e)}function eP(t,e,n){return(n-e)*t+e}function tP(t){if(Math.abs(t)<1){const n=t.toExponential().split("e-"),r=n[0].split(".")[1];return(r?r.length:0)+parseInt(n[1],10)}const e=t.toString().split(".")[1];return e?e.length:0}function nP(t,e,n){const r=Math.round((t-n)/e)*e+n;return Number(r.toFixed(tP(e)))}function A0({values:t,newValue:e,index:n}){const r=t.slice();return r[n]=e,r.sort(RS)}function ec({sliderRef:t,activeIndex:e,setActive:n}){var r,i;const o=Es(t.current);if(!((r=t.current)!=null&&r.contains(o.activeElement))||Number(o==null||(i=o.activeElement)==null?void 0:i.getAttribute("data-index"))!==e){var s;(s=t.current)==null||s.querySelector(`[type="range"][data-index="${e}"]`).focus()}n&&n(e)}function tc(t,e){return typeof t=="number"&&typeof e=="number"?t===e:typeof t=="object"&&typeof e=="object"?QR(t,e):!1}const rP={horizontal:{offset:t=>({left:`${t}%`}),leap:t=>({width:`${t}%`})},"horizontal-reverse":{offset:t=>({right:`${t}%`}),leap:t=>({width:`${t}%`})},vertical:{offset:t=>({bottom:`${t}%`}),leap:t=>({height:`${t}%`})}},iP=t=>t;let nc;function R0(){return nc===void 0&&(typeof CSS<"u"&&typeof CSS.supports=="function"?nc=CSS.supports("touch-action","none"):nc=!0),nc}function oP(t){const{"aria-labelledby":e,defaultValue:n,disabled:r=!1,disableSwap:i=!1,isRtl:o=!1,marks:s=!1,max:a=100,min:l=0,name:c,onChange:u,onChangeCommitted:d,orientation:h="horizontal",rootRef:p,scale:g=iP,step:v=1,shiftStep:m=10,tabIndex:f,value:y}=t,_=k.useRef(void 0),[x,C]=k.useState(-1),[T,M]=k.useState(-1),[R,E]=k.useState(!1),S=k.useRef(0),[I,V]=fS({controlled:y,default:n??l,name:"Slider"}),L=u&&((Q,D,ne)=>{const Se=Q.nativeEvent||Q,de=new Se.constructor(Se.type,Se);Object.defineProperty(de,"target",{writable:!0,value:{value:D,name:c}}),u(de,D,ne)}),W=Array.isArray(I);let G=W?I.slice().sort(RS):[I];G=G.map(Q=>Q==null?l:ts(Q,l,a));const ee=s===!0&&v!==null?[...Array(Math.floor((a-l)/v)+1)].map((Q,D)=>({value:l+v*D})):s||[],Z=ee.map(Q=>Q.value),{isFocusVisibleRef:P,onBlur:H,onFocus:Y,ref:ae}=ig(),[ye,Ue]=k.useState(-1),z=k.useRef(null),le=Mo(ae,z),he=Mo(p,le),ue=Q=>D=>{var ne;const Se=Number(D.currentTarget.getAttribute("data-index"));Y(D),P.current===!0&&Ue(Se),M(Se),Q==null||(ne=Q.onFocus)==null||ne.call(Q,D)},Fe=Q=>D=>{var ne;H(D),P.current===!1&&Ue(-1),M(-1),Q==null||(ne=Q.onBlur)==null||ne.call(Q,D)},De=(Q,D)=>{const ne=Number(Q.currentTarget.getAttribute("data-index")),Se=G[ne],de=Z.indexOf(Se);let se=D;if(ee&&v==null){const Le=Z[Z.length-1];se>Le?se=Le:se<Z[0]?se=Z[0]:se=se<Se?Z[de-1]:Z[de+1]}if(se=ts(se,l,a),W){i&&(se=ts(se,G[ne-1]||-1/0,G[ne+1]||1/0));const Le=se;se=A0({values:G,newValue:se,index:ne});let ke=ne;i||(ke=se.indexOf(Le)),ec({sliderRef:z,activeIndex:ke})}V(se),Ue(ne),L&&!tc(se,I)&&L(Q,se,ne),d&&d(Q,se)},O=Q=>D=>{var ne;if(v!==null){const Se=Number(D.currentTarget.getAttribute("data-index")),de=G[Se];let se=null;(D.key==="ArrowLeft"||D.key==="ArrowDown")&&D.shiftKey||D.key==="PageDown"?se=Math.max(de-m,l):((D.key==="ArrowRight"||D.key==="ArrowUp")&&D.shiftKey||D.key==="PageUp")&&(se=Math.min(de+m,a)),se!==null&&(De(D,se),D.preventDefault())}Q==null||(ne=Q.onKeyDown)==null||ne.call(Q,D)};Dd(()=>{if(r&&z.current.contains(document.activeElement)){var Q;(Q=document.activeElement)==null||Q.blur()}},[r]),r&&x!==-1&&C(-1),r&&ye!==-1&&Ue(-1);const Je=Q=>D=>{var ne;(ne=Q.onChange)==null||ne.call(Q,D),De(D,D.target.valueAsNumber)},Ae=k.useRef(void 0);let We=h;o&&h==="horizontal"&&(We+="-reverse");const _e=({finger:Q,move:D=!1})=>{const{current:ne}=z,{width:Se,height:de,bottom:se,left:Le}=ne.getBoundingClientRect();let ke;We.indexOf("vertical")===0?ke=(se-Q.y)/de:ke=(Q.x-Le)/Se,We.indexOf("-reverse")!==-1&&(ke=1-ke);let Ie;if(Ie=eP(ke,l,a),v)Ie=nP(Ie,v,l);else{const N=C0(Z,Ie);Ie=Z[N]}Ie=ts(Ie,l,a);let Pe=0;if(W){D?Pe=Ae.current:Pe=C0(G,Ie),i&&(Ie=ts(Ie,G[Pe-1]||-1/0,G[Pe+1]||1/0));const N=Ie;Ie=A0({values:G,newValue:Ie,index:Pe}),i&&D||(Pe=Ie.indexOf(N),Ae.current=Pe)}return{newValue:Ie,activeIndex:Pe}},Te=Ei(Q=>{const D=Jl(Q,_);if(!D)return;if(S.current+=1,Q.type==="mousemove"&&Q.buttons===0){Re(Q);return}const{newValue:ne,activeIndex:Se}=_e({finger:D,move:!0});ec({sliderRef:z,activeIndex:Se,setActive:C}),V(ne),!R&&S.current>JR&&E(!0),L&&!tc(ne,I)&&L(Q,ne,Se)}),Re=Ei(Q=>{const D=Jl(Q,_);if(E(!1),!D)return;const{newValue:ne}=_e({finger:D,move:!0});C(-1),Q.type==="touchend"&&M(-1),d&&d(Q,ne),_.current=void 0,Xe()}),Oe=Ei(Q=>{if(r)return;R0()||Q.preventDefault();const D=Q.changedTouches[0];D!=null&&(_.current=D.identifier);const ne=Jl(Q,_);if(ne!==!1){const{newValue:de,activeIndex:se}=_e({finger:ne});ec({sliderRef:z,activeIndex:se,setActive:C}),V(de),L&&!tc(de,I)&&L(Q,de,se)}S.current=0;const Se=Es(z.current);Se.addEventListener("touchmove",Te,{passive:!0}),Se.addEventListener("touchend",Re,{passive:!0})}),Xe=k.useCallback(()=>{const Q=Es(z.current);Q.removeEventListener("mousemove",Te),Q.removeEventListener("mouseup",Re),Q.removeEventListener("touchmove",Te),Q.removeEventListener("touchend",Re)},[Re,Te]);k.useEffect(()=>{const{current:Q}=z;return Q.addEventListener("touchstart",Oe,{passive:R0()}),()=>{Q.removeEventListener("touchstart",Oe),Xe()}},[Xe,Oe]),k.useEffect(()=>{r&&Xe()},[r,Xe]);const A=Q=>D=>{var ne;if((ne=Q.onMouseDown)==null||ne.call(Q,D),r||D.defaultPrevented||D.button!==0)return;D.preventDefault();const Se=Jl(D,_);if(Se!==!1){const{newValue:se,activeIndex:Le}=_e({finger:Se});ec({sliderRef:z,activeIndex:Le,setActive:C}),V(se),L&&!tc(se,I)&&L(D,se,Le)}S.current=0;const de=Es(z.current);de.addEventListener("mousemove",Te,{passive:!0}),de.addEventListener("mouseup",Re)},w=bu(W?G[0]:l,l,a),$=bu(G[G.length-1],l,a)-w,te=(Q={})=>{const D=Wc(Q),ne={onMouseDown:A(D||{})},Se=K({},D,ne);return K({},Q,{ref:he},Se)},oe=Q=>D=>{var ne;(ne=Q.onMouseOver)==null||ne.call(Q,D);const Se=Number(D.currentTarget.getAttribute("data-index"));M(Se)},ie=Q=>D=>{var ne;(ne=Q.onMouseLeave)==null||ne.call(Q,D),M(-1)};return{active:x,axis:We,axisProps:rP,dragging:R,focusedThumbIndex:ye,getHiddenInputProps:(Q={})=>{var D;const ne=Wc(Q),Se={onChange:Je(ne||{}),onFocus:ue(ne||{}),onBlur:Fe(ne||{}),onKeyDown:O(ne||{})},de=K({},ne,Se);return K({tabIndex:f,"aria-labelledby":e,"aria-orientation":h,"aria-valuemax":g(a),"aria-valuemin":g(l),name:c,type:"range",min:t.min,max:t.max,step:t.step===null&&t.marks?"any":(D=t.step)!=null?D:void 0,disabled:r},Q,de,{style:K({},pC,{direction:o?"rtl":"ltr",width:"100%",height:"100%"})})},getRootProps:te,getThumbProps:(Q={})=>{const D=Wc(Q),ne={onMouseOver:oe(D||{}),onMouseLeave:ie(D||{})};return K({},Q,D,ne)},marks:ee,open:T,range:W,rootRef:he,trackLeap:$,trackOffset:w,values:G,getThumbStyle:Q=>({pointerEvents:x!==-1&&x!==Q?"none":void 0})}}const sP=t=>!t||!Da(t);function aP(t){return oi("MuiSlider",t)}const Kn=Ir("MuiSlider",["root","active","colorPrimary","colorSecondary","colorError","colorInfo","colorSuccess","colorWarning","disabled","dragging","focusVisible","mark","markActive","marked","markLabel","markLabelActive","rail","sizeSmall","thumb","thumbColorPrimary","thumbColorSecondary","thumbColorError","thumbColorSuccess","thumbColorInfo","thumbColorWarning","track","trackInverted","trackFalse","thumbSizeSmall","valueLabel","valueLabelOpen","valueLabelCircle","valueLabelLabel","vertical"]),lP=t=>{const{open:e}=t;return{offset:nt(e&&Kn.valueLabelOpen),circle:Kn.valueLabelCircle,label:Kn.valueLabelLabel}};function cP(t){const{children:e,className:n,value:r}=t,i=lP(t);return e?k.cloneElement(e,{className:nt(e.props.className)},q.jsxs(k.Fragment,{children:[e.props.children,q.jsx("span",{className:nt(i.offset,n),"aria-hidden":!0,children:q.jsx("span",{className:i.circle,children:q.jsx("span",{className:i.label,children:r})})})]})):null}const uP=["aria-label","aria-valuetext","aria-labelledby","component","components","componentsProps","color","classes","className","disableSwap","disabled","getAriaLabel","getAriaValueText","marks","max","min","name","onChange","onChangeCommitted","orientation","shiftStep","size","step","scale","slotProps","slots","tabIndex","track","value","valueLabelDisplay","valueLabelFormat"];function P0(t){return t}const dP=Rt("span",{name:"MuiSlider",slot:"Root",overridesResolver:(t,e)=>{const{ownerState:n}=t;return[e.root,e[`color${we(n.color)}`],n.size!=="medium"&&e[`size${we(n.size)}`],n.marked&&e.marked,n.orientation==="vertical"&&e.vertical,n.track==="inverted"&&e.trackInverted,n.track===!1&&e.trackFalse]}})(({theme:t})=>{var e;return{borderRadius:12,boxSizing:"content-box",display:"inline-block",position:"relative",cursor:"pointer",touchAction:"none",WebkitTapHighlightColor:"transparent","@media print":{colorAdjust:"exact"},[`&.${Kn.disabled}`]:{pointerEvents:"none",cursor:"default",color:(t.vars||t).palette.grey[400]},[`&.${Kn.dragging}`]:{[`& .${Kn.thumb}, & .${Kn.track}`]:{transition:"none"}},variants:[...Object.keys(((e=t.vars)!=null?e:t).palette).filter(n=>{var r;return((r=t.vars)!=null?r:t).palette[n].main}).map(n=>({props:{color:n},style:{color:(t.vars||t).palette[n].main}})),{props:{orientation:"horizontal"},style:{height:4,width:"100%",padding:"13px 0","@media (pointer: coarse)":{padding:"20px 0"}}},{props:{orientation:"horizontal",size:"small"},style:{height:2}},{props:{orientation:"horizontal",marked:!0},style:{marginBottom:20}},{props:{orientation:"vertical"},style:{height:"100%",width:4,padding:"0 13px","@media (pointer: coarse)":{padding:"0 20px"}}},{props:{orientation:"vertical",size:"small"},style:{width:2}},{props:{orientation:"vertical",marked:!0},style:{marginRight:44}}]}}),fP=Rt("span",{name:"MuiSlider",slot:"Rail",overridesResolver:(t,e)=>e.rail})({display:"block",position:"absolute",borderRadius:"inherit",backgroundColor:"currentColor",opacity:.38,variants:[{props:{orientation:"horizontal"},style:{width:"100%",height:"inherit",top:"50%",transform:"translateY(-50%)"}},{props:{orientation:"vertical"},style:{height:"100%",width:"inherit",left:"50%",transform:"translateX(-50%)"}},{props:{track:"inverted"},style:{opacity:1}}]}),hP=Rt("span",{name:"MuiSlider",slot:"Track",overridesResolver:(t,e)=>e.track})(({theme:t})=>{var e;return{display:"block",position:"absolute",borderRadius:"inherit",border:"1px solid currentColor",backgroundColor:"currentColor",transition:t.transitions.create(["left","width","bottom","height"],{duration:t.transitions.duration.shortest}),variants:[{props:{size:"small"},style:{border:"none"}},{props:{orientation:"horizontal"},style:{height:"inherit",top:"50%",transform:"translateY(-50%)"}},{props:{orientation:"vertical"},style:{width:"inherit",left:"50%",transform:"translateX(-50%)"}},{props:{track:!1},style:{display:"none"}},...Object.keys(((e=t.vars)!=null?e:t).palette).filter(n=>{var r;return((r=t.vars)!=null?r:t).palette[n].main}).map(n=>({props:{color:n,track:"inverted"},style:K({},t.vars?{backgroundColor:t.vars.palette.Slider[`${n}Track`],borderColor:t.vars.palette.Slider[`${n}Track`]}:K({backgroundColor:Sp(t.palette[n].main,.62),borderColor:Sp(t.palette[n].main,.62)},t.applyStyles("dark",{backgroundColor:xp(t.palette[n].main,.5)}),t.applyStyles("dark",{borderColor:xp(t.palette[n].main,.5)})))}))]}}),pP=Rt("span",{name:"MuiSlider",slot:"Thumb",overridesResolver:(t,e)=>{const{ownerState:n}=t;return[e.thumb,e[`thumbColor${we(n.color)}`],n.size!=="medium"&&e[`thumbSize${we(n.size)}`]]}})(({theme:t})=>{var e;return{position:"absolute",width:20,height:20,boxSizing:"border-box",borderRadius:"50%",outline:0,backgroundColor:"currentColor",display:"flex",alignItems:"center",justifyContent:"center",transition:t.transitions.create(["box-shadow","left","bottom"],{duration:t.transitions.duration.shortest}),"&::before":{position:"absolute",content:'""',borderRadius:"inherit",width:"100%",height:"100%",boxShadow:(t.vars||t).shadows[2]},"&::after":{position:"absolute",content:'""',borderRadius:"50%",width:42,height:42,top:"50%",left:"50%",transform:"translate(-50%, -50%)"},[`&.${Kn.disabled}`]:{"&:hover":{boxShadow:"none"}},variants:[{props:{size:"small"},style:{width:12,height:12,"&::before":{boxShadow:"none"}}},{props:{orientation:"horizontal"},style:{top:"50%",transform:"translate(-50%, -50%)"}},{props:{orientation:"vertical"},style:{left:"50%",transform:"translate(-50%, 50%)"}},...Object.keys(((e=t.vars)!=null?e:t).palette).filter(n=>{var r;return((r=t.vars)!=null?r:t).palette[n].main}).map(n=>({props:{color:n},style:{[`&:hover, &.${Kn.focusVisible}`]:K({},t.vars?{boxShadow:`0px 0px 0px 8px rgba(${t.vars.palette[n].mainChannel} / 0.16)`}:{boxShadow:`0px 0px 0px 8px ${Ht(t.palette[n].main,.16)}`},{"@media (hover: none)":{boxShadow:"none"}}),[`&.${Kn.active}`]:K({},t.vars?{boxShadow:`0px 0px 0px 14px rgba(${t.vars.palette[n].mainChannel} / 0.16)`}:{boxShadow:`0px 0px 0px 14px ${Ht(t.palette[n].main,.16)}`})}}))]}}),mP=Rt(cP,{name:"MuiSlider",slot:"ValueLabel",overridesResolver:(t,e)=>e.valueLabel})(({theme:t})=>K({zIndex:1,whiteSpace:"nowrap"},t.typography.body2,{fontWeight:500,transition:t.transitions.create(["transform"],{duration:t.transitions.duration.shortest}),position:"absolute",backgroundColor:(t.vars||t).palette.grey[600],borderRadius:2,color:(t.vars||t).palette.common.white,display:"flex",alignItems:"center",justifyContent:"center",padding:"0.25rem 0.75rem",variants:[{props:{orientation:"horizontal"},style:{transform:"translateY(-100%) scale(0)",top:"-10px",transformOrigin:"bottom center","&::before":{position:"absolute",content:'""',width:8,height:8,transform:"translate(-50%, 50%) rotate(45deg)",backgroundColor:"inherit",bottom:0,left:"50%"},[`&.${Kn.valueLabelOpen}`]:{transform:"translateY(-100%) scale(1)"}}},{props:{orientation:"vertical"},style:{transform:"translateY(-50%) scale(0)",right:"30px",top:"50%",transformOrigin:"right center","&::before":{position:"absolute",content:'""',width:8,height:8,transform:"translate(-50%, -50%) rotate(45deg)",backgroundColor:"inherit",right:-8,top:"50%"},[`&.${Kn.valueLabelOpen}`]:{transform:"translateY(-50%) scale(1)"}}},{props:{size:"small"},style:{fontSize:t.typography.pxToRem(12),padding:"0.25rem 0.5rem"}},{props:{orientation:"vertical",size:"small"},style:{right:"20px"}}]})),gP=Rt("span",{name:"MuiSlider",slot:"Mark",shouldForwardProp:t=>cg(t)&&t!=="markActive",overridesResolver:(t,e)=>{const{markActive:n}=t;return[e.mark,n&&e.markActive]}})(({theme:t})=>({position:"absolute",width:2,height:2,borderRadius:1,backgroundColor:"currentColor",variants:[{props:{orientation:"horizontal"},style:{top:"50%",transform:"translate(-1px, -50%)"}},{props:{orientation:"vertical"},style:{left:"50%",transform:"translate(-50%, 1px)"}},{props:{markActive:!0},style:{backgroundColor:(t.vars||t).palette.background.paper,opacity:.8}}]})),vP=Rt("span",{name:"MuiSlider",slot:"MarkLabel",shouldForwardProp:t=>cg(t)&&t!=="markLabelActive",overridesResolver:(t,e)=>e.markLabel})(({theme:t})=>K({},t.typography.body2,{color:(t.vars||t).palette.text.secondary,position:"absolute",whiteSpace:"nowrap",variants:[{props:{orientation:"horizontal"},style:{top:30,transform:"translateX(-50%)","@media (pointer: coarse)":{top:40}}},{props:{orientation:"vertical"},style:{left:36,transform:"translateY(50%)","@media (pointer: coarse)":{left:44}}},{props:{markLabelActive:!0},style:{color:(t.vars||t).palette.text.primary}}]})),yP=t=>{const{disabled:e,dragging:n,marked:r,orientation:i,track:o,classes:s,color:a,size:l}=t,c={root:["root",e&&"disabled",n&&"dragging",r&&"marked",i==="vertical"&&"vertical",o==="inverted"&&"trackInverted",o===!1&&"trackFalse",a&&`color${we(a)}`,l&&`size${we(l)}`],rail:["rail"],track:["track"],mark:["mark"],markActive:["markActive"],markLabel:["markLabel"],markLabelActive:["markLabelActive"],valueLabel:["valueLabel"],thumb:["thumb",e&&"disabled",l&&`thumbSize${we(l)}`,a&&`thumbColor${we(a)}`],active:["active"],disabled:["disabled"],focusVisible:["focusVisible"]};return ji(c,aP,s)},_P=({children:t})=>t,L0=k.forwardRef(function(e,n){var r,i,o,s,a,l,c,u,d,h,p,g,v,m,f,y,_,x,C,T,M,R,E,S;const I=Dr({props:e,name:"MuiSlider"}),V=TC(),{"aria-label":L,"aria-valuetext":W,"aria-labelledby":G,component:ee="span",components:Z={},componentsProps:P={},color:H="primary",classes:Y,className:ae,disableSwap:ye=!1,disabled:Ue=!1,getAriaLabel:z,getAriaValueText:le,marks:he=!1,max:ue=100,min:Fe=0,orientation:De="horizontal",shiftStep:O=10,size:Je="medium",step:Ae=1,scale:We=P0,slotProps:_e,slots:Te,track:Re="normal",valueLabelDisplay:Oe="off",valueLabelFormat:Xe=P0}=I,A=bt(I,uP),w=K({},I,{isRtl:V,max:ue,min:Fe,classes:Y,disabled:Ue,disableSwap:ye,orientation:De,marks:he,color:H,size:Je,step:Ae,shiftStep:O,scale:We,track:Re,valueLabelDisplay:Oe,valueLabelFormat:Xe}),{axisProps:$,getRootProps:te,getHiddenInputProps:oe,getThumbProps:ie,open:Ee,active:pe,axis:fe,focusedThumbIndex:Q,range:D,dragging:ne,marks:Se,values:de,trackOffset:se,trackLeap:Le,getThumbStyle:ke}=oP(K({},w,{rootRef:n}));w.marked=Se.length>0&&Se.some(b=>b.label),w.dragging=ne,w.focusedThumbIndex=Q;const Ie=yP(w),Pe=(r=(i=Te==null?void 0:Te.root)!=null?i:Z.Root)!=null?r:dP,N=(o=(s=Te==null?void 0:Te.rail)!=null?s:Z.Rail)!=null?o:fP,re=(a=(l=Te==null?void 0:Te.track)!=null?l:Z.Track)!=null?a:hP,J=(c=(u=Te==null?void 0:Te.thumb)!=null?u:Z.Thumb)!=null?c:pP,me=(d=(h=Te==null?void 0:Te.valueLabel)!=null?h:Z.ValueLabel)!=null?d:mP,xe=(p=(g=Te==null?void 0:Te.mark)!=null?g:Z.Mark)!=null?p:gP,Ye=(v=(m=Te==null?void 0:Te.markLabel)!=null?m:Z.MarkLabel)!=null?v:vP,at=(f=(y=Te==null?void 0:Te.input)!=null?y:Z.Input)!=null?f:"input",dt=(_=_e==null?void 0:_e.root)!=null?_:P.root,Bt=(x=_e==null?void 0:_e.rail)!=null?x:P.rail,Ke=(C=_e==null?void 0:_e.track)!=null?C:P.track,vn=(T=_e==null?void 0:_e.thumb)!=null?T:P.thumb,Nt=(M=_e==null?void 0:_e.valueLabel)!=null?M:P.valueLabel,Al=(R=_e==null?void 0:_e.mark)!=null?R:P.mark,Rl=(E=_e==null?void 0:_e.markLabel)!=null?E:P.markLabel,Pl=(S=_e==null?void 0:_e.input)!=null?S:P.input,Ro=li({elementType:Pe,getSlotProps:te,externalSlotProps:dt,externalForwardedProps:A,additionalProps:K({},sP(Pe)&&{as:ee}),ownerState:K({},w,dt==null?void 0:dt.ownerState),className:[Ie.root,ae]}),Ll=li({elementType:N,externalSlotProps:Bt,ownerState:w,className:Ie.rail}),Po=li({elementType:re,externalSlotProps:Ke,additionalProps:{style:K({},$[fe].offset(se),$[fe].leap(Le))},ownerState:K({},w,Ke==null?void 0:Ke.ownerState),className:Ie.track}),Lo=li({elementType:J,getSlotProps:ie,externalSlotProps:vn,ownerState:K({},w,vn==null?void 0:vn.ownerState),className:Ie.thumb}),Il=li({elementType:me,externalSlotProps:Nt,ownerState:K({},w,Nt==null?void 0:Nt.ownerState),className:Ie.valueLabel}),Qs=li({elementType:xe,externalSlotProps:Al,ownerState:w,className:Ie.mark}),Js=li({elementType:Ye,externalSlotProps:Rl,ownerState:w,className:Ie.markLabel}),Zd=li({elementType:at,getSlotProps:oe,externalSlotProps:Pl,ownerState:w});return q.jsxs(Pe,K({},Ro,{children:[q.jsx(N,K({},Ll)),q.jsx(re,K({},Po)),Se.filter(b=>b.value>=Fe&&b.value<=ue).map((b,U)=>{const j=bu(b.value,Fe,ue),B=$[fe].offset(j);let F;return Re===!1?F=de.indexOf(b.value)!==-1:F=Re==="normal"&&(D?b.value>=de[0]&&b.value<=de[de.length-1]:b.value<=de[0])||Re==="inverted"&&(D?b.value<=de[0]||b.value>=de[de.length-1]:b.value>=de[0]),q.jsxs(k.Fragment,{children:[q.jsx(xe,K({"data-index":U},Qs,!Da(xe)&&{markActive:F},{style:K({},B,Qs.style),className:nt(Qs.className,F&&Ie.markActive)})),b.label!=null?q.jsx(Ye,K({"aria-hidden":!0,"data-index":U},Js,!Da(Ye)&&{markLabelActive:F},{style:K({},B,Js.style),className:nt(Ie.markLabel,Js.className,F&&Ie.markLabelActive),children:b.label})):null]},U)}),de.map((b,U)=>{const j=bu(b,Fe,ue),B=$[fe].offset(j),F=Oe==="off"?_P:me;return q.jsx(F,K({},!Da(F)&&{valueLabelFormat:Xe,valueLabelDisplay:Oe,value:typeof Xe=="function"?Xe(We(b),U):Xe,index:U,open:Ee===U||pe===U||Oe==="on",disabled:Ue},Il,{children:q.jsx(J,K({"data-index":U},Lo,{className:nt(Ie.thumb,Lo.className,pe===U&&Ie.active,Q===U&&Ie.focusVisible),style:K({},B,ke(U),Lo.style),children:q.jsx(at,K({"data-index":U,"aria-label":z?z(U):L,"aria-valuenow":We(b),"aria-labelledby":G,"aria-valuetext":le?le(We(b),U):W,value:de[U]},Zd))}))}),U)})]}))});function jt(t){return`Minified Redux error #${t}; visit https://redux.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}var xP=typeof Symbol=="function"&&Symbol.observable||"@@observable",I0=xP,Of=()=>Math.random().toString(36).substring(7).split("").join("."),SP={INIT:`@@redux/INIT${Of()}`,REPLACE:`@@redux/REPLACE${Of()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Of()}`},Cu=SP;function fg(t){if(typeof t!="object"||t===null)return!1;let e=t;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(t)===e||Object.getPrototypeOf(t)===null}function PS(t,e,n){if(typeof t!="function")throw new Error(jt(2));if(typeof e=="function"&&typeof n=="function"||typeof n=="function"&&typeof arguments[3]=="function")throw new Error(jt(0));if(typeof e=="function"&&typeof n>"u"&&(n=e,e=void 0),typeof n<"u"){if(typeof n!="function")throw new Error(jt(1));return n(PS)(t,e)}let r=t,i=e,o=new Map,s=o,a=0,l=!1;function c(){s===o&&(s=new Map,o.forEach((m,f)=>{s.set(f,m)}))}function u(){if(l)throw new Error(jt(3));return i}function d(m){if(typeof m!="function")throw new Error(jt(4));if(l)throw new Error(jt(5));let f=!0;c();const y=a++;return s.set(y,m),function(){if(f){if(l)throw new Error(jt(6));f=!1,c(),s.delete(y),o=null}}}function h(m){if(!fg(m))throw new Error(jt(7));if(typeof m.type>"u")throw new Error(jt(8));if(typeof m.type!="string")throw new Error(jt(17));if(l)throw new Error(jt(9));try{l=!0,i=r(i,m)}finally{l=!1}return(o=s).forEach(y=>{y()}),m}function p(m){if(typeof m!="function")throw new Error(jt(10));r=m,h({type:Cu.REPLACE})}function g(){const m=d;return{subscribe(f){if(typeof f!="object"||f===null)throw new Error(jt(11));function y(){const x=f;x.next&&x.next(u())}return y(),{unsubscribe:m(y)}},[I0](){return this}}}return h({type:Cu.INIT}),{dispatch:h,subscribe:d,getState:u,replaceReducer:p,[I0]:g}}function wP(t){Object.keys(t).forEach(e=>{const n=t[e];if(typeof n(void 0,{type:Cu.INIT})>"u")throw new Error(jt(12));if(typeof n(void 0,{type:Cu.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(jt(13))})}function MP(t){const e=Object.keys(t),n={};for(let o=0;o<e.length;o++){const s=e[o];typeof t[s]=="function"&&(n[s]=t[s])}const r=Object.keys(n);let i;try{wP(n)}catch(o){i=o}return function(s={},a){if(i)throw i;let l=!1;const c={};for(let u=0;u<r.length;u++){const d=r[u],h=n[d],p=s[d],g=h(p,a);if(typeof g>"u")throw a&&a.type,new Error(jt(14));c[d]=g,l=l||g!==p}return l=l||r.length!==Object.keys(s).length,l?c:s}}function Au(...t){return t.length===0?e=>e:t.length===1?t[0]:t.reduce((e,n)=>(...r)=>e(n(...r)))}function EP(...t){return e=>(n,r)=>{const i=e(n,r);let o=()=>{throw new Error(jt(15))};const s={getState:i.getState,dispatch:(l,...c)=>o(l,...c)},a=t.map(l=>l(s));return o=Au(...a)(i.dispatch),{...i,dispatch:o}}}function TP(t){return fg(t)&&"type"in t&&typeof t.type=="string"}var LS=Symbol.for("immer-nothing"),D0=Symbol.for("immer-draftable"),pn=Symbol.for("immer-state");function fr(t,...e){throw new Error(`[Immer] minified error nr: ${t}. Full error at: https://bit.ly/3cXEKWf`)}var Dn=Object,ks=Dn.getPrototypeOf,Ru="constructor",Fd="prototype",bp="configurable",Pu="enumerable",Xc="writable",rl="value",ti=t=>!!t&&!!t[pn];function vr(t){var e;return t?IS(t)||Bd(t)||!!t[D0]||!!((e=t[Ru])!=null&&e[D0])||Vd(t)||Hd(t):!1}var bP=Dn[Fd][Ru].toString(),N0=new WeakMap;function IS(t){if(!t||!hg(t))return!1;const e=ks(t);if(e===null||e===Dn[Fd])return!0;const n=Dn.hasOwnProperty.call(e,Ru)&&e[Ru];if(n===Object)return!0;if(!ns(n))return!1;let r=N0.get(n);return r===void 0&&(r=Function.toString.call(n),N0.set(n,r)),r===bP}function zd(t,e,n=!0){Sl(t)===0?(n?Reflect.ownKeys(t):Dn.keys(t)).forEach(i=>{e(i,t[i],t)}):t.forEach((r,i)=>e(i,r,t))}function Sl(t){const e=t[pn];return e?e.type_:Bd(t)?1:Vd(t)?2:Hd(t)?3:0}var U0=(t,e,n=Sl(t))=>n===2?t.has(e):Dn[Fd].hasOwnProperty.call(t,e),Cp=(t,e,n=Sl(t))=>n===2?t.get(e):t[e],Lu=(t,e,n,r=Sl(t))=>{r===2?t.set(e,n):r===3?t.add(n):t[e]=n};function CP(t,e){return t===e?t!==0||1/t===1/e:t!==t&&e!==e}var Bd=Array.isArray,Vd=t=>t instanceof Map,Hd=t=>t instanceof Set,hg=t=>typeof t=="object",ns=t=>typeof t=="function",Ff=t=>typeof t=="boolean";function AP(t){const e=+t;return Number.isInteger(e)&&String(e)===t}var Gr=t=>t.copy_||t.base_,pg=t=>t.modified_?t.copy_:t.base_;function Ap(t,e){if(Vd(t))return new Map(t);if(Hd(t))return new Set(t);if(Bd(t))return Array[Fd].slice.call(t);const n=IS(t);if(e===!0||e==="class_only"&&!n){const r=Dn.getOwnPropertyDescriptors(t);delete r[pn];let i=Reflect.ownKeys(r);for(let o=0;o<i.length;o++){const s=i[o],a=r[s];a[Xc]===!1&&(a[Xc]=!0,a[bp]=!0),(a.get||a.set)&&(r[s]={[bp]:!0,[Xc]:!0,[Pu]:a[Pu],[rl]:t[s]})}return Dn.create(ks(t),r)}else{const r=ks(t);if(r!==null&&n)return{...t};const i=Dn.create(r);return Dn.assign(i,t)}}function mg(t,e=!1){return Gd(t)||ti(t)||!vr(t)||(Sl(t)>1&&Dn.defineProperties(t,{set:rc,add:rc,clear:rc,delete:rc}),Dn.freeze(t),e&&zd(t,(n,r)=>{mg(r,!0)},!1)),t}function RP(){fr(2)}var rc={[rl]:RP};function Gd(t){return t===null||!hg(t)?!0:Dn.isFrozen(t)}var Iu="MapSet",Rp="Patches",k0="ArrayMethods",DS={};function Eo(t){const e=DS[t];return e||fr(0,t),e}var O0=t=>!!DS[t],il,NS=()=>il,PP=(t,e)=>({drafts_:[],parent_:t,immer_:e,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:O0(Iu)?Eo(Iu):void 0,arrayMethodsPlugin_:O0(k0)?Eo(k0):void 0});function F0(t,e){e&&(t.patchPlugin_=Eo(Rp),t.patches_=[],t.inversePatches_=[],t.patchListener_=e)}function Pp(t){Lp(t),t.drafts_.forEach(LP),t.drafts_=null}function Lp(t){t===il&&(il=t.parent_)}var z0=t=>il=PP(il,t);function LP(t){const e=t[pn];e.type_===0||e.type_===1?e.revoke_():e.revoked_=!0}function B0(t,e){e.unfinalizedDrafts_=e.drafts_.length;const n=e.drafts_[0];if(t!==void 0&&t!==n){n[pn].modified_&&(Pp(e),fr(4)),vr(t)&&(t=V0(e,t));const{patchPlugin_:i}=e;i&&i.generateReplacementPatches_(n[pn].base_,t,e)}else t=V0(e,n);return IP(e,t,!0),Pp(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),t!==LS?t:void 0}function V0(t,e){if(Gd(e))return e;const n=e[pn];if(!n)return Du(e,t.handledSet_,t);if(!Wd(n,t))return e;if(!n.modified_)return n.base_;if(!n.finalized_){const{callbacks_:r}=n;if(r)for(;r.length>0;)r.pop()(t);OS(n,t)}return n.copy_}function IP(t,e,n=!1){!t.parent_&&t.immer_.autoFreeze_&&t.canAutoFreeze_&&mg(e,n)}function US(t){t.finalized_=!0,t.scope_.unfinalizedDrafts_--}var Wd=(t,e)=>t.scope_===e,DP=[];function kS(t,e,n,r){const i=Gr(t),o=t.type_;if(r!==void 0&&Cp(i,r,o)===e){Lu(i,r,n,o);return}if(!t.draftLocations_){const a=t.draftLocations_=new Map;zd(i,(l,c)=>{if(ti(c)){const u=a.get(c)||[];u.push(l),a.set(c,u)}})}const s=t.draftLocations_.get(e)??DP;for(const a of s)Lu(i,a,n,o)}function NP(t,e,n){t.callbacks_.push(function(i){var a;const o=e;if(!o||!Wd(o,i))return;(a=i.mapSetPlugin_)==null||a.fixSetContents(o);const s=pg(o);kS(t,o.draft_??o,s,n),OS(o,i)})}function OS(t,e){var r;if(t.modified_&&!t.finalized_&&(t.type_===3||t.type_===1&&t.allIndicesReassigned_||(((r=t.assigned_)==null?void 0:r.size)??0)>0)){const{patchPlugin_:i}=e;if(i){const o=i.getPath(t);o&&i.generatePatches_(t,o,e)}US(t)}}function UP(t,e,n){const{scope_:r}=t;if(ti(n)){const i=n[pn];Wd(i,r)&&i.callbacks_.push(function(){Yc(t);const s=pg(i);kS(t,n,s,e)})}else vr(n)&&t.callbacks_.push(function(){const o=Gr(t);t.type_===3?o.has(n)&&Du(n,r.handledSet_,r):Cp(o,e,t.type_)===n&&r.drafts_.length>1&&(t.assigned_.get(e)??!1)===!0&&t.copy_&&Du(Cp(t.copy_,e,t.type_),r.handledSet_,r)})}function Du(t,e,n){return!n.immer_.autoFreeze_&&n.unfinalizedDrafts_<1||ti(t)||e.has(t)||!vr(t)||Gd(t)||(e.add(t),zd(t,(r,i)=>{if(ti(i)){const o=i[pn];if(Wd(o,n)){const s=pg(o);Lu(t,r,s,t.type_),US(o)}}else vr(i)&&Du(i,e,n)})),t}function kP(t,e){const n=Bd(t),r={type_:n?1:0,scope_:e?e.scope_:NS(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:t,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0};let i=r,o=Nu;n&&(i=[r],o=ol);const{revoke:s,proxy:a}=Proxy.revocable(i,o);return r.draft_=a,r.revoke_=s,[a,r]}var Nu={get(t,e){if(e===pn)return t;let n=t.scope_.arrayMethodsPlugin_;const r=t.type_===1&&typeof e=="string";if(r&&n!=null&&n.isArrayOperationMethod(e))return n.createMethodInterceptor(t,e);const i=Gr(t);if(!U0(i,e,t.type_))return OP(t,i,e);const o=i[e];if(t.finalized_||!vr(o)||r&&t.operationMethod&&(n!=null&&n.isMutatingArrayMethod(t.operationMethod))&&AP(e))return o;if(o===zf(t.base_,e)){Yc(t);const s=t.type_===1?+e:e,a=Dp(t.scope_,o,t,s);return t.copy_[s]=a}return o},has(t,e){return e in Gr(t)},ownKeys(t){return Reflect.ownKeys(Gr(t))},set(t,e,n){const r=FS(Gr(t),e);if(r!=null&&r.set)return r.set.call(t.draft_,n),!0;if(!t.modified_){const i=zf(Gr(t),e),o=i==null?void 0:i[pn];if(o&&o.base_===n)return t.copy_[e]=n,t.assigned_.set(e,!1),!0;if(CP(n,i)&&(n!==void 0||U0(t.base_,e,t.type_)))return!0;Yc(t),Ip(t)}return t.copy_[e]===n&&(n!==void 0||e in t.copy_)||Number.isNaN(n)&&Number.isNaN(t.copy_[e])||(t.copy_[e]=n,t.assigned_.set(e,!0),UP(t,e,n)),!0},deleteProperty(t,e){return Yc(t),zf(t.base_,e)!==void 0||e in t.base_?(t.assigned_.set(e,!1),Ip(t)):t.assigned_.delete(e),t.copy_&&delete t.copy_[e],!0},getOwnPropertyDescriptor(t,e){const n=Gr(t),r=Reflect.getOwnPropertyDescriptor(n,e);return r&&{[Xc]:!0,[bp]:t.type_!==1||e!=="length",[Pu]:r[Pu],[rl]:n[e]}},defineProperty(){fr(11)},getPrototypeOf(t){return ks(t.base_)},setPrototypeOf(){fr(12)}},ol={};for(let t in Nu){let e=Nu[t];ol[t]=function(){const n=arguments;return n[0]=n[0][0],e.apply(this,n)}}ol.deleteProperty=function(t,e){return ol.set.call(this,t,e,void 0)};ol.set=function(t,e,n){return Nu.set.call(this,t[0],e,n,t[0])};function zf(t,e){const n=t[pn];return(n?Gr(n):t)[e]}function OP(t,e,n){var i;const r=FS(e,n);return r?rl in r?r[rl]:(i=r.get)==null?void 0:i.call(t.draft_):void 0}function FS(t,e){if(!(e in t))return;let n=ks(t);for(;n;){const r=Object.getOwnPropertyDescriptor(n,e);if(r)return r;n=ks(n)}}function Ip(t){t.modified_||(t.modified_=!0,t.parent_&&Ip(t.parent_))}function Yc(t){t.copy_||(t.assigned_=new Map,t.copy_=Ap(t.base_,t.scope_.immer_.useStrictShallowCopy_))}var FP=class{constructor(t){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,n,r)=>{if(ns(e)&&!ns(n)){const o=n;n=e;const s=this;return function(l=o,...c){return s.produce(l,u=>n.call(this,u,...c))}}ns(n)||fr(6),r!==void 0&&!ns(r)&&fr(7);let i;if(vr(e)){const o=z0(this),s=Dp(o,e,void 0);let a=!0;try{i=n(s),a=!1}finally{a?Pp(o):Lp(o)}return F0(o,r),B0(i,o)}else if(!e||!hg(e)){if(i=n(e),i===void 0&&(i=e),i===LS&&(i=void 0),this.autoFreeze_&&mg(i,!0),r){const o=[],s=[];Eo(Rp).generateReplacementPatches_(e,i,{patches_:o,inversePatches_:s}),r(o,s)}return i}else fr(1,e)},this.produceWithPatches=(e,n)=>{if(ns(e))return(s,...a)=>this.produceWithPatches(s,l=>e(l,...a));let r,i;return[this.produce(e,n,(s,a)=>{r=s,i=a}),r,i]},Ff(t==null?void 0:t.autoFreeze)&&this.setAutoFreeze(t.autoFreeze),Ff(t==null?void 0:t.useStrictShallowCopy)&&this.setUseStrictShallowCopy(t.useStrictShallowCopy),Ff(t==null?void 0:t.useStrictIteration)&&this.setUseStrictIteration(t.useStrictIteration)}createDraft(t){vr(t)||fr(8),ti(t)&&(t=zP(t));const e=z0(this),n=Dp(e,t,void 0);return n[pn].isManual_=!0,Lp(e),n}finishDraft(t,e){const n=t&&t[pn];(!n||!n.isManual_)&&fr(9);const{scope_:r}=n;return F0(r,e),B0(void 0,r)}setAutoFreeze(t){this.autoFreeze_=t}setUseStrictShallowCopy(t){this.useStrictShallowCopy_=t}setUseStrictIteration(t){this.useStrictIteration_=t}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(t,e){let n;for(n=e.length-1;n>=0;n--){const i=e[n];if(i.path.length===0&&i.op==="replace"){t=i.value;break}}n>-1&&(e=e.slice(n+1));const r=Eo(Rp).applyPatches_;return ti(t)?r(t,e):this.produce(t,i=>r(i,e))}};function Dp(t,e,n,r){const[i,o]=Vd(e)?Eo(Iu).proxyMap_(e,n):Hd(e)?Eo(Iu).proxySet_(e,n):kP(e,n);return((n==null?void 0:n.scope_)??NS()).drafts_.push(i),o.callbacks_=(n==null?void 0:n.callbacks_)??[],o.key_=r,n&&r!==void 0?NP(n,o,r):o.callbacks_.push(function(l){var u;(u=l.mapSetPlugin_)==null||u.fixSetContents(o);const{patchPlugin_:c}=l;o.modified_&&c&&c.generatePatches_(o,[],l)}),i}function zP(t){return ti(t)||fr(10,t),zS(t)}function zS(t){if(!vr(t)||Gd(t))return t;const e=t[pn];let n,r=!0;if(e){if(!e.modified_)return e.base_;e.finalized_=!0,n=Ap(t,e.scope_.immer_.useStrictShallowCopy_),r=e.scope_.immer_.shouldUseStrictIteration()}else n=Ap(t,!0);return zd(n,(i,o)=>{Lu(n,i,zS(o))},r),e&&(e.finalized_=!1),n}var BP=new FP,BS=BP.produce;function VS(t){return({dispatch:n,getState:r})=>i=>o=>typeof o=="function"?o(n,r,t):i(o)}var VP=VS(),HP=VS,GP=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Au:Au.apply(null,arguments)};function H0(t,e){function n(...r){if(e){let i=e(...r);if(!i)throw new Error(qr(0));return{type:t,payload:i.payload,..."meta"in i&&{meta:i.meta},..."error"in i&&{error:i.error}}}return{type:t,payload:r[0]}}return n.toString=()=>`${t}`,n.type=t,n.match=r=>TP(r)&&r.type===t,n}var HS=class Sa extends Array{constructor(...e){super(...e),Object.setPrototypeOf(this,Sa.prototype)}static get[Symbol.species](){return Sa}concat(...e){return super.concat.apply(this,e)}prepend(...e){return e.length===1&&Array.isArray(e[0])?new Sa(...e[0].concat(this)):new Sa(...e.concat(this))}};function G0(t){return vr(t)?BS(t,()=>{}):t}function ic(t,e,n){return t.has(e)?t.get(e):t.set(e,n(e)).get(e)}function WP(t){return typeof t=="boolean"}var $P=()=>function(e){const{thunk:n=!0,immutableCheck:r=!0,serializableCheck:i=!0,actionCreatorCheck:o=!0}=e??{};let s=new HS;return n&&(WP(n)?s.push(VP):s.push(HP(n.extraArgument))),s},jP="RTK_autoBatch",W0=t=>e=>{setTimeout(e,t)},XP=(t={type:"raf"})=>e=>(...n)=>{const r=e(...n);let i=!0,o=!1,s=!1;const a=new Set,l=t.type==="tick"?queueMicrotask:t.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:W0(10):t.type==="callback"?t.queueNotification:W0(t.timeout),c=()=>{s=!1,o&&(o=!1,a.forEach(u=>u()))};return Object.assign({},r,{subscribe(u){const d=()=>i&&u(),h=r.subscribe(d);return a.add(u),()=>{h(),a.delete(u)}},dispatch(u){var d;try{return i=!((d=u==null?void 0:u.meta)!=null&&d[jP]),o=!i,o&&(s||(s=!0,l(c))),r.dispatch(u)}finally{i=!0}}})},YP=t=>function(n){const{autoBatch:r=!0}=n??{};let i=new HS(t);return r&&i.push(XP(typeof r=="object"?r:void 0)),i};function qP(t){const e=$P(),{reducer:n=void 0,middleware:r,devTools:i=!0,preloadedState:o=void 0,enhancers:s=void 0}=t||{};let a;if(typeof n=="function")a=n;else if(fg(n))a=MP(n);else throw new Error(qr(1));let l;typeof r=="function"?l=r(e):l=e();let c=Au;i&&(c=GP({trace:!1,...typeof i=="object"&&i}));const u=EP(...l),d=YP(u);let h=typeof s=="function"?s(d):d();const p=c(...h);return PS(a,o,p)}function GS(t){const e={},n=[];let r;const i={addCase(o,s){const a=typeof o=="string"?o:o.type;if(!a)throw new Error(qr(28));if(a in e)throw new Error(qr(29));return e[a]=s,i},addAsyncThunk(o,s){return s.pending&&(e[o.pending.type]=s.pending),s.rejected&&(e[o.rejected.type]=s.rejected),s.fulfilled&&(e[o.fulfilled.type]=s.fulfilled),s.settled&&n.push({matcher:o.settled,reducer:s.settled}),i},addMatcher(o,s){return n.push({matcher:o,reducer:s}),i},addDefaultCase(o){return r=o,i}};return t(i),[e,n,r]}function KP(t){return typeof t=="function"}function ZP(t,e){let[n,r,i]=GS(e),o;if(KP(t))o=()=>G0(t());else{const a=G0(t);o=()=>a}function s(a=o(),l){let c=[n[l.type],...r.filter(({matcher:u})=>u(l)).map(({reducer:u})=>u)];return c.filter(u=>!!u).length===0&&(c=[i]),c.reduce((u,d)=>{if(d)if(ti(u)){const p=d(u,l);return p===void 0?u:p}else{if(vr(u))return BS(u,h=>d(h,l));{const h=d(u,l);if(h===void 0){if(u===null)return u;throw Error("A case reducer on a non-draftable value must not return undefined")}return h}}return u},a)}return s.getInitialState=o,s}var QP=Symbol.for("rtk-slice-createasyncthunk");function JP(t,e){return`${t}/${e}`}function e3({creators:t}={}){var n;const e=(n=t==null?void 0:t.asyncThunk)==null?void 0:n[QP];return function(i){const{name:o,reducerPath:s=o}=i;if(!o)throw new Error(qr(11));const a=(typeof i.reducers=="function"?i.reducers(r3()):i.reducers)||{},l=Object.keys(a),c={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},u={addCase(x,C){const T=typeof x=="string"?x:x.type;if(!T)throw new Error(qr(12));if(T in c.sliceCaseReducersByType)throw new Error(qr(13));return c.sliceCaseReducersByType[T]=C,u},addMatcher(x,C){return c.sliceMatchers.push({matcher:x,reducer:C}),u},exposeAction(x,C){return c.actionCreators[x]=C,u},exposeCaseReducer(x,C){return c.sliceCaseReducersByName[x]=C,u}};l.forEach(x=>{const C=a[x],T={reducerName:x,type:JP(o,x),createNotation:typeof i.reducers=="function"};o3(C)?a3(T,C,u,e):i3(T,C,u)});function d(){const[x={},C=[],T=void 0]=typeof i.extraReducers=="function"?GS(i.extraReducers):[i.extraReducers],M={...x,...c.sliceCaseReducersByType};return ZP(i.initialState,R=>{for(let E in M)R.addCase(E,M[E]);for(let E of c.sliceMatchers)R.addMatcher(E.matcher,E.reducer);for(let E of C)R.addMatcher(E.matcher,E.reducer);T&&R.addDefaultCase(T)})}const h=x=>x,p=new Map,g=new WeakMap;let v;function m(x,C){return v||(v=d()),v(x,C)}function f(){return v||(v=d()),v.getInitialState()}function y(x,C=!1){function T(R){let E=R[x];return typeof E>"u"&&C&&(E=ic(g,T,f)),E}function M(R=h){const E=ic(p,C,()=>new WeakMap);return ic(E,R,()=>{const S={};for(const[I,V]of Object.entries(i.selectors??{}))S[I]=t3(V,R,()=>ic(g,R,f),C);return S})}return{reducerPath:x,getSelectors:M,get selectors(){return M(T)},selectSlice:T}}const _={name:o,reducer:m,actions:c.actionCreators,caseReducers:c.sliceCaseReducersByName,getInitialState:f,...y(s),injectInto(x,{reducerPath:C,...T}={}){const M=C??s;return x.inject({reducerPath:M,reducer:m},T),{..._,...y(M,!0)}}};return _}}function t3(t,e,n,r){function i(o,...s){let a=e(o);return typeof a>"u"&&r&&(a=n()),t(a,...s)}return i.unwrapped=t,i}var n3=e3();function r3(){function t(e,n){return{_reducerDefinitionType:"asyncThunk",payloadCreator:e,...n}}return t.withTypes=()=>t,{reducer(e){return Object.assign({[e.name](...n){return e(...n)}}[e.name],{_reducerDefinitionType:"reducer"})},preparedReducer(e,n){return{_reducerDefinitionType:"reducerWithPrepare",prepare:e,reducer:n}},asyncThunk:t}}function i3({type:t,reducerName:e,createNotation:n},r,i){let o,s;if("reducer"in r){if(n&&!s3(r))throw new Error(qr(17));o=r.reducer,s=r.prepare}else o=r;i.addCase(t,o).exposeCaseReducer(e,o).exposeAction(e,s?H0(t,s):H0(t))}function o3(t){return t._reducerDefinitionType==="asyncThunk"}function s3(t){return t._reducerDefinitionType==="reducerWithPrepare"}function a3({type:t,reducerName:e},n,r,i){if(!i)throw new Error(qr(18));const{payloadCreator:o,fulfilled:s,pending:a,rejected:l,settled:c,options:u}=n,d=i(t,o,u);r.exposeAction(e,d),s&&r.addCase(d.fulfilled,s),a&&r.addCase(d.pending,a),l&&r.addCase(d.rejected,l),c&&r.addMatcher(d.settled,c),r.exposeCaseReducer(e,{fulfilled:s||oc,pending:a||oc,rejected:l||oc,settled:c||oc})}function oc(){}function qr(t){return`Minified Redux Toolkit error #${t}; visit https://redux-toolkit.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}const l3={currentTime:0,isPlaying:!1,duration:0,padding:8,rounding:16,skippedWordIds:[],selectedWordIds:[]},WS=n3({name:"player",initialState:l3,reducers:{setDuration(t,e){t.duration=e.payload},setCurrentTime(t,e){t.currentTime=Math.max(0,Math.min(t.duration||1/0,e.payload))},setIsPlaying(t,e){t.isPlaying=e.payload},togglePlay(t){t.isPlaying=!t.isPlaying},seekTo(t,e){t.currentTime=Math.max(0,Math.min(t.duration||1/0,e.payload))},setPadding(t,e){t.padding=e.payload},setRounding(t,e){t.rounding=e.payload},skipWords(t,e){const n=e.payload.filter(r=>!t.skippedWordIds.includes(r));t.skippedWordIds.push(...n),t.selectedWordIds=[]},unskipWords(t,e){const n=new Set(e.payload);t.skippedWordIds=t.skippedWordIds.filter(r=>!n.has(r)),t.selectedWordIds=[]},toggleWordSelect(t,e){const n=t.selectedWordIds.indexOf(e.payload);n>=0?t.selectedWordIds.splice(n,1):t.selectedWordIds.push(e.payload)},clearSelection(t){t.selectedWordIds=[]},resetPlayer(t){t.currentTime=0,t.isPlaying=!1}}}),{setDuration:c3,setCurrentTime:Np,setIsPlaying:u3,togglePlay:d3,seekTo:$S,setPadding:f3,setRounding:h3,skipWords:p3,unskipWords:m3,toggleWordSelect:g3,clearSelection:ck,resetPlayer:uk}=WS.actions,v3=WS.reducer,y3=qP({reducer:{player:v3}});/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gg="164",_3=0,$0=1,x3=2,jS=1,S3=2,Br=3,Bi=0,Tn=1,Wr=2,Ui=0,Ts=1,j0=2,X0=3,Y0=4,w3=5,oo=100,M3=101,E3=102,T3=103,b3=104,C3=200,A3=201,R3=202,P3=203,Up=204,kp=205,L3=206,I3=207,D3=208,N3=209,U3=210,k3=211,O3=212,F3=213,z3=214,B3=0,V3=1,H3=2,Uu=3,G3=4,W3=5,$3=6,j3=7,XS=0,X3=1,Y3=2,ki=0,q3=1,K3=2,Z3=3,Q3=4,J3=5,eL=6,tL=7,YS=300,Os=301,Fs=302,Op=303,Fp=304,$d=306,zp=1e3,ho=1001,Bp=1002,Zn=1003,nL=1004,sc=1005,fn=1006,Bf=1007,po=1008,Vi=1009,rL=1010,iL=1011,qS=1012,KS=1013,zs=1014,Ti=1015,jd=1016,ZS=1017,QS=1018,wl=1020,oL=35902,sL=1021,aL=1022,Tr=1023,lL=1024,cL=1025,bs=1026,sl=1027,uL=1028,JS=1029,dL=1030,ew=1031,tw=1033,Vf=33776,Hf=33777,Gf=33778,Wf=33779,q0=35840,K0=35841,Z0=35842,Q0=35843,J0=36196,ey=37492,ty=37496,ny=37808,ry=37809,iy=37810,oy=37811,sy=37812,ay=37813,ly=37814,cy=37815,uy=37816,dy=37817,fy=37818,hy=37819,py=37820,my=37821,$f=36492,gy=36494,vy=36495,fL=36283,yy=36284,_y=36285,xy=36286,hL=3200,pL=3201,mL=0,gL=1,Si="",$n="srgb",Xi="srgb-linear",vg="display-p3",Xd="display-p3-linear",ku="linear",pt="srgb",Ou="rec709",Fu="p3",Fo=7680,Sy=519,vL=512,yL=513,_L=514,nw=515,xL=516,SL=517,wL=518,ML=519,wy=35044,My="300 es",Xr=2e3,zu=2001;class Ks{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const o=i.indexOf(n);o!==-1&&i.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const i=r.slice(0);for(let o=0,s=i.length;o<s;o++)i[o].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jf=Math.PI/180,Vp=180/Math.PI;function Ml(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(rn[t&255]+rn[t>>8&255]+rn[t>>16&255]+rn[t>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[n&63|128]+rn[n>>8&255]+"-"+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function xn(t,e,n){return Math.max(e,Math.min(n,t))}function EL(t,e){return(t%e+e)%e}function Xf(t,e,n){return(1-n)*t+n*e}function fa(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function yn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}class it{constructor(e=0,n=0){it.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,i=e.elements;return this.x=i[0]*n+i[3]*r+i[6],this.y=i[1]*n+i[4]*r+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(xn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),i=Math.sin(n),o=this.x-e.x,s=this.y-e.y;return this.x=o*r-s*i+e.x,this.y=o*i+s*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,n,r,i,o,s,a,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,i,o,s,a,l,c)}set(e,n,r,i,o,s,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=n,u[4]=o,u[5]=l,u[6]=r,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,i=n.elements,o=this.elements,s=r[0],a=r[3],l=r[6],c=r[1],u=r[4],d=r[7],h=r[2],p=r[5],g=r[8],v=i[0],m=i[3],f=i[6],y=i[1],_=i[4],x=i[7],C=i[2],T=i[5],M=i[8];return o[0]=s*v+a*y+l*C,o[3]=s*m+a*_+l*T,o[6]=s*f+a*x+l*M,o[1]=c*v+u*y+d*C,o[4]=c*m+u*_+d*T,o[7]=c*f+u*x+d*M,o[2]=h*v+p*y+g*C,o[5]=h*m+p*_+g*T,o[8]=h*f+p*x+g*M,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],i=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*s*u-n*a*c-r*o*u+r*a*l+i*o*c-i*s*l}invert(){const e=this.elements,n=e[0],r=e[1],i=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*s-a*c,h=a*l-u*o,p=c*o-s*l,g=n*d+r*h+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=d*v,e[1]=(i*c-u*r)*v,e[2]=(a*r-i*s)*v,e[3]=h*v,e[4]=(u*n-i*l)*v,e[5]=(i*o-a*n)*v,e[6]=p*v,e[7]=(r*l-c*n)*v,e[8]=(s*n-r*o)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,i,o,s,a){const l=Math.cos(o),c=Math.sin(o);return this.set(r*l,r*c,-r*(l*s+c*a)+s+e,-i*c,i*l,-i*(-c*s+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Yf.makeScale(e,n)),this}rotate(e){return this.premultiply(Yf.makeRotation(-e)),this}translate(e,n){return this.premultiply(Yf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let i=0;i<9;i++)if(n[i]!==r[i])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yf=new Ge;function rw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function al(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function TL(){const t=al("canvas");return t.style.display="block",t}const Ey={};function bL(t){t in Ey||(Ey[t]=!0,console.warn(t))}const Ty=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),by=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ac={[Xi]:{transfer:ku,primaries:Ou,toReference:t=>t,fromReference:t=>t},[$n]:{transfer:pt,primaries:Ou,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[Xd]:{transfer:ku,primaries:Fu,toReference:t=>t.applyMatrix3(by),fromReference:t=>t.applyMatrix3(Ty)},[vg]:{transfer:pt,primaries:Fu,toReference:t=>t.convertSRGBToLinear().applyMatrix3(by),fromReference:t=>t.applyMatrix3(Ty).convertLinearToSRGB()}},CL=new Set([Xi,Xd]),lt={enabled:!0,_workingColorSpace:Xi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!CL.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;const r=ac[e].toReference,i=ac[n].fromReference;return i(r(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return ac[t].primaries},getTransfer:function(t){return t===Si?ku:ac[t].transfer}};function Cs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function qf(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let zo;class AL{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zo===void 0&&(zo=al("canvas")),zo.width=e.width,zo.height=e.height;const r=zo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=zo}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=al("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const i=r.getImageData(0,0,e.width,e.height),o=i.data;for(let s=0;s<o.length;s++)o[s]=Cs(o[s]/255)*255;return r.putImageData(i,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(Cs(n[r]/255)*255):n[r]=Cs(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let RL=0;class iw{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:RL++}),this.uuid=Ml(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let s=0,a=i.length;s<a;s++)i[s].isDataTexture?o.push(Kf(i[s].image)):o.push(Kf(i[s]))}else o=Kf(i);r.url=o}return n||(e.images[this.uuid]=r),r}}function Kf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?AL.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let PL=0;class Zt extends Ks{constructor(e=Zt.DEFAULT_IMAGE,n=Zt.DEFAULT_MAPPING,r=ho,i=ho,o=fn,s=po,a=Tr,l=Vi,c=Zt.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:PL++}),this.uuid=Ml(),this.name="",this.source=new iw(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==YS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zp:e.x=e.x-Math.floor(e.x);break;case ho:e.x=e.x<0?0:1;break;case Bp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zp:e.y=e.y-Math.floor(e.y);break;case ho:e.y=e.y<0?0:1;break;case Bp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=YS;Zt.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,n=0,r=0,i=1){qt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,i){return this.x=e,this.y=n,this.z=r,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,i=this.z,o=this.w,s=e.elements;return this.x=s[0]*n+s[4]*r+s[8]*i+s[12]*o,this.y=s[1]*n+s[5]*r+s[9]*i+s[13]*o,this.z=s[2]*n+s[6]*r+s[10]*i+s[14]*o,this.w=s[3]*n+s[7]*r+s[11]*i+s[15]*o,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,i,o;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(c+1)/2,x=(p+1)/2,C=(f+1)/2,T=(u+h)/4,M=(d+v)/4,R=(g+m)/4;return _>x&&_>C?_<.01?(r=0,i=.707106781,o=.707106781):(r=Math.sqrt(_),i=T/r,o=M/r):x>C?x<.01?(r=.707106781,i=0,o=.707106781):(i=Math.sqrt(x),r=T/i,o=R/i):C<.01?(r=.707106781,i=.707106781,o=0):(o=Math.sqrt(C),r=M/o,i=R/o),this.set(r,i,o,n),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class LL extends Ks{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new qt(0,0,e,n),this.scissorTest=!1,this.viewport=new qt(0,0,e,n);const i={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const o=new Zt(i,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);o.flipY=!1,o.generateMipmaps=r.generateMipmaps,o.internalFormat=r.internalFormat,this.textures=[];const s=r.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=e,this.textures[i].image.height=n,this.textures[i].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,i=e.textures.length;r<i;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new iw(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class To extends LL{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class ow extends Zt{constructor(e=null,n=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:i},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=ho,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class IL extends Zt{constructor(e=null,n=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:i},this.magFilter=Zn,this.minFilter=Zn,this.wrapR=ho,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class El{constructor(e=0,n=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=i}static slerpFlat(e,n,r,i,o,s,a){let l=r[i+0],c=r[i+1],u=r[i+2],d=r[i+3];const h=o[s+0],p=o[s+1],g=o[s+2],v=o[s+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d;return}if(a===1){e[n+0]=h,e[n+1]=p,e[n+2]=g,e[n+3]=v;return}if(d!==v||l!==h||c!==p||u!==g){let m=1-a;const f=l*h+c*p+u*g+d*v,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const C=Math.sqrt(_),T=Math.atan2(C,f*y);m=Math.sin(m*T)/C,a=Math.sin(a*T)/C}const x=a*y;if(l=l*m+h*x,c=c*m+p*x,u=u*m+g*x,d=d*m+v*x,m===1-a){const C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,r,i,o,s){const a=r[i],l=r[i+1],c=r[i+2],u=r[i+3],d=o[s],h=o[s+1],p=o[s+2],g=o[s+3];return e[n]=a*g+u*d+l*p-c*h,e[n+1]=l*g+u*h+c*d-a*p,e[n+2]=c*g+u*p+a*h-l*d,e[n+3]=u*g-a*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,i){return this._x=e,this._y=n,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,i=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(r/2),u=a(i/2),d=a(o/2),h=l(r/2),p=l(i/2),g=l(o/2);switch(s){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],i=n[4],o=n[8],s=n[1],a=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=r+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(o-c)*p,this._z=(s-i)*p}else if(r>a&&r>d){const p=2*Math.sqrt(1+r-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(o+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-r-d);this._w=(o-c)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-r-a);this._w=(s-i)/p,this._x=(o+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const i=Math.min(1,n/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,i=e._y,o=e._z,s=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=r*u+s*a+i*c-o*l,this._y=i*u+s*l+o*a-r*c,this._z=o*u+s*c+r*l-i*a,this._w=s*u-r*a-i*l-o*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,i=this._y,o=this._z,s=this._w;let a=s*e._w+r*e._x+i*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=r,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*s+n*this._w,this._x=p*r+n*this._x,this._y=p*i+n*this._y,this._z=p*o+n*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-n)*u)/c,h=Math.sin(n*u)/c;return this._w=s*d+this._w*h,this._x=r*d+this._x*h,this._y=i*d+this._y*h,this._z=o*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),o=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),o*Math.sin(n),o*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,n=0,r=0){X.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Cy.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Cy.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,i=this.z,o=e.elements;return this.x=o[0]*n+o[3]*r+o[6]*i,this.y=o[1]*n+o[4]*r+o[7]*i,this.z=o[2]*n+o[5]*r+o[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,i=this.z,o=e.elements,s=1/(o[3]*n+o[7]*r+o[11]*i+o[15]);return this.x=(o[0]*n+o[4]*r+o[8]*i+o[12])*s,this.y=(o[1]*n+o[5]*r+o[9]*i+o[13])*s,this.z=(o[2]*n+o[6]*r+o[10]*i+o[14])*s,this}applyQuaternion(e){const n=this.x,r=this.y,i=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*i-a*r),u=2*(a*n-o*i),d=2*(o*r-s*n);return this.x=n+l*c+s*d-a*u,this.y=r+l*u+a*c-o*d,this.z=i+l*d+o*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,i=this.z,o=e.elements;return this.x=o[0]*n+o[4]*r+o[8]*i,this.y=o[1]*n+o[5]*r+o[9]*i,this.z=o[2]*n+o[6]*r+o[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,i=e.y,o=e.z,s=n.x,a=n.y,l=n.z;return this.x=i*l-o*a,this.y=o*s-r*l,this.z=r*a-i*s,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Zf.copy(this).projectOnVector(e),this.sub(Zf)}reflect(e){return this.sub(Zf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(xn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,i=this.z-e.z;return n*n+r*r+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const i=Math.sin(n)*e;return this.x=i*Math.sin(r),this.y=Math.cos(n)*e,this.z=i*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=i,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zf=new X,Cy=new El;class Tl{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(or.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(or.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=or.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const o=r.getAttribute("position");if(n===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,or):or.fromBufferAttribute(o,s),or.applyMatrix4(e.matrixWorld),this.expandByPoint(or);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),lc.copy(r.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}const i=e.children;for(let o=0,s=i.length;o<s;o++)this.expandByObject(i[o],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,or),or.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),cc.subVectors(this.max,ha),Bo.subVectors(e.a,ha),Vo.subVectors(e.b,ha),Ho.subVectors(e.c,ha),ui.subVectors(Vo,Bo),di.subVectors(Ho,Vo),qi.subVectors(Bo,Ho);let n=[0,-ui.z,ui.y,0,-di.z,di.y,0,-qi.z,qi.y,ui.z,0,-ui.x,di.z,0,-di.x,qi.z,0,-qi.x,-ui.y,ui.x,0,-di.y,di.x,0,-qi.y,qi.x,0];return!Qf(n,Bo,Vo,Ho,cc)||(n=[1,0,0,0,1,0,0,0,1],!Qf(n,Bo,Vo,Ho,cc))?!1:(uc.crossVectors(ui,di),n=[uc.x,uc.y,uc.z],Qf(n,Bo,Vo,Ho,cc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ur=[new X,new X,new X,new X,new X,new X,new X,new X],or=new X,lc=new Tl,Bo=new X,Vo=new X,Ho=new X,ui=new X,di=new X,qi=new X,ha=new X,cc=new X,uc=new X,Ki=new X;function Qf(t,e,n,r,i){for(let o=0,s=t.length-3;o<=s;o+=3){Ki.fromArray(t,o);const a=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),l=e.dot(Ki),c=n.dot(Ki),u=r.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const DL=new Tl,pa=new X,Jf=new X;class yg{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):DL.setFromPoints(e).getCenter(r);let i=0;for(let o=0,s=e.length;o<s;o++)i=Math.max(i,r.distanceToSquared(e[o]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);const n=pa.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),i=(r-this.radius)*.5;this.center.addScaledVector(pa,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Jf)),this.expandByPoint(pa.copy(e.center).sub(Jf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kr=new X,eh=new X,dc=new X,fi=new X,th=new X,fc=new X,nh=new X;class NL{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=kr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(kr.copy(this.origin).addScaledVector(this.direction,n),kr.distanceToSquared(e))}distanceSqToSegment(e,n,r,i){eh.copy(e).add(n).multiplyScalar(.5),dc.copy(n).sub(e).normalize(),fi.copy(this.origin).sub(eh);const o=e.distanceTo(n)*.5,s=-this.direction.dot(dc),a=fi.dot(this.direction),l=-fi.dot(dc),c=fi.lengthSq(),u=Math.abs(1-s*s);let d,h,p,g;if(u>0)if(d=s*l-a,h=s*a-l,g=o*u,d>=0)if(h>=-g)if(h<=g){const v=1/u;d*=v,h*=v,p=d*(d+s*h+2*a)+h*(s*d+h+2*l)+c}else h=o,d=Math.max(0,-(s*h+a)),p=-d*d+h*(h+2*l)+c;else h=-o,d=Math.max(0,-(s*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-s*o+a)),h=d>0?-o:Math.min(Math.max(-o,-l),o),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-o,-l),o),p=h*(h+2*l)+c):(d=Math.max(0,-(s*o+a)),h=d>0?o:Math.min(Math.max(-o,-l),o),p=-d*d+h*(h+2*l)+c);else h=s>0?-o:o,d=Math.max(0,-(s*h+a)),p=-d*d+h*(h+2*l)+c;return r&&r.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(eh).addScaledVector(dc,h),p}intersectSphere(e,n){kr.subVectors(e.center,this.origin);const r=kr.dot(this.direction),i=kr.dot(kr)-r*r,o=e.radius*e.radius;if(i>o)return null;const s=Math.sqrt(o-i),a=r-s,l=r+s;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,i,o,s,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(r=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(r=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(o=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(o=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),r>s||o>i||((o>r||isNaN(r))&&(r=o),(s<i||isNaN(i))&&(i=s),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),r>l||a>i)||((a>r||r!==r)&&(r=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(r>=0?r:i,n)}intersectsBox(e){return this.intersectBox(e,kr)!==null}intersectTriangle(e,n,r,i,o){th.subVectors(n,e),fc.subVectors(r,e),nh.crossVectors(th,fc);let s=this.direction.dot(nh),a;if(s>0){if(i)return null;a=1}else if(s<0)a=-1,s=-s;else return null;fi.subVectors(this.origin,e);const l=a*this.direction.dot(fc.crossVectors(fi,fc));if(l<0)return null;const c=a*this.direction.dot(th.cross(fi));if(c<0||l+c>s)return null;const u=-a*fi.dot(nh);return u<0?null:this.at(u/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(e,n,r,i,o,s,a,l,c,u,d,h,p,g,v,m){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,i,o,s,a,l,c,u,d,h,p,g,v,m)}set(e,n,r,i,o,s,a,l,c,u,d,h,p,g,v,m){const f=this.elements;return f[0]=e,f[4]=n,f[8]=r,f[12]=i,f[1]=o,f[5]=s,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,i=1/Go.setFromMatrixColumn(e,0).length(),o=1/Go.setFromMatrixColumn(e,1).length(),s=1/Go.setFromMatrixColumn(e,2).length();return n[0]=r[0]*i,n[1]=r[1]*i,n[2]=r[2]*i,n[3]=0,n[4]=r[4]*o,n[5]=r[5]*o,n[6]=r[6]*o,n[7]=0,n[8]=r[8]*s,n[9]=r[9]*s,n[10]=r[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,i=e.y,o=e.z,s=Math.cos(r),a=Math.sin(r),l=Math.cos(i),c=Math.sin(i),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const h=s*u,p=s*d,g=a*u,v=a*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=p+g*c,n[5]=h-v*c,n[9]=-a*l,n[2]=v-h*c,n[6]=g+p*c,n[10]=s*l}else if(e.order==="YXZ"){const h=l*u,p=l*d,g=c*u,v=c*d;n[0]=h+v*a,n[4]=g*a-p,n[8]=s*c,n[1]=s*d,n[5]=s*u,n[9]=-a,n[2]=p*a-g,n[6]=v+h*a,n[10]=s*l}else if(e.order==="ZXY"){const h=l*u,p=l*d,g=c*u,v=c*d;n[0]=h-v*a,n[4]=-s*d,n[8]=g+p*a,n[1]=p+g*a,n[5]=s*u,n[9]=v-h*a,n[2]=-s*c,n[6]=a,n[10]=s*l}else if(e.order==="ZYX"){const h=s*u,p=s*d,g=a*u,v=a*d;n[0]=l*u,n[4]=g*c-p,n[8]=h*c+v,n[1]=l*d,n[5]=v*c+h,n[9]=p*c-g,n[2]=-c,n[6]=a*l,n[10]=s*l}else if(e.order==="YZX"){const h=s*l,p=s*c,g=a*l,v=a*c;n[0]=l*u,n[4]=v-h*d,n[8]=g*d+p,n[1]=d,n[5]=s*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*d+g,n[10]=h-v*d}else if(e.order==="XZY"){const h=s*l,p=s*c,g=a*l,v=a*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+v,n[5]=s*u,n[9]=p*d-g,n[2]=g*d-p,n[6]=a*u,n[10]=v*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(UL,e,kL)}lookAt(e,n,r){const i=this.elements;return An.subVectors(e,n),An.lengthSq()===0&&(An.z=1),An.normalize(),hi.crossVectors(r,An),hi.lengthSq()===0&&(Math.abs(r.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),hi.crossVectors(r,An)),hi.normalize(),hc.crossVectors(An,hi),i[0]=hi.x,i[4]=hc.x,i[8]=An.x,i[1]=hi.y,i[5]=hc.y,i[9]=An.y,i[2]=hi.z,i[6]=hc.z,i[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,i=n.elements,o=this.elements,s=r[0],a=r[4],l=r[8],c=r[12],u=r[1],d=r[5],h=r[9],p=r[13],g=r[2],v=r[6],m=r[10],f=r[14],y=r[3],_=r[7],x=r[11],C=r[15],T=i[0],M=i[4],R=i[8],E=i[12],S=i[1],I=i[5],V=i[9],L=i[13],W=i[2],G=i[6],ee=i[10],Z=i[14],P=i[3],H=i[7],Y=i[11],ae=i[15];return o[0]=s*T+a*S+l*W+c*P,o[4]=s*M+a*I+l*G+c*H,o[8]=s*R+a*V+l*ee+c*Y,o[12]=s*E+a*L+l*Z+c*ae,o[1]=u*T+d*S+h*W+p*P,o[5]=u*M+d*I+h*G+p*H,o[9]=u*R+d*V+h*ee+p*Y,o[13]=u*E+d*L+h*Z+p*ae,o[2]=g*T+v*S+m*W+f*P,o[6]=g*M+v*I+m*G+f*H,o[10]=g*R+v*V+m*ee+f*Y,o[14]=g*E+v*L+m*Z+f*ae,o[3]=y*T+_*S+x*W+C*P,o[7]=y*M+_*I+x*G+C*H,o[11]=y*R+_*V+x*ee+C*Y,o[15]=y*E+_*L+x*Z+C*ae,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],i=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+o*l*d-i*c*d-o*a*h+r*c*h+i*a*p-r*l*p)+v*(+n*l*p-n*c*h+o*s*h-i*s*p+i*c*u-o*l*u)+m*(+n*c*d-n*a*p-o*s*d+r*s*p+o*a*u-r*c*u)+f*(-i*a*u-n*l*d+n*a*h+i*s*d-r*s*h+r*l*u)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=n,i[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],i=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],y=d*m*c-v*h*c+v*l*p-a*m*p-d*l*f+a*h*f,_=g*h*c-u*m*c-g*l*p+s*m*p+u*l*f-s*h*f,x=u*v*c-g*d*c+g*a*p-s*v*p-u*a*f+s*d*f,C=g*d*l-u*v*l-g*a*h+s*v*h+u*a*m-s*d*m,T=n*y+r*_+i*x+o*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const M=1/T;return e[0]=y*M,e[1]=(v*h*o-d*m*o-v*i*p+r*m*p+d*i*f-r*h*f)*M,e[2]=(a*m*o-v*l*o+v*i*c-r*m*c-a*i*f+r*l*f)*M,e[3]=(d*l*o-a*h*o-d*i*c+r*h*c+a*i*p-r*l*p)*M,e[4]=_*M,e[5]=(u*m*o-g*h*o+g*i*p-n*m*p-u*i*f+n*h*f)*M,e[6]=(g*l*o-s*m*o-g*i*c+n*m*c+s*i*f-n*l*f)*M,e[7]=(s*h*o-u*l*o+u*i*c-n*h*c-s*i*p+n*l*p)*M,e[8]=x*M,e[9]=(g*d*o-u*v*o-g*r*p+n*v*p+u*r*f-n*d*f)*M,e[10]=(s*v*o-g*a*o+g*r*c-n*v*c-s*r*f+n*a*f)*M,e[11]=(u*a*o-s*d*o-u*r*c+n*d*c+s*r*p-n*a*p)*M,e[12]=C*M,e[13]=(u*v*i-g*d*i+g*r*h-n*v*h-u*r*m+n*d*m)*M,e[14]=(g*a*i-s*v*i-g*r*l+n*v*l+s*r*m-n*a*m)*M,e[15]=(s*d*i-u*a*i+u*r*l-n*d*l-s*r*h+n*a*h)*M,this}scale(e){const n=this.elements,r=e.x,i=e.y,o=e.z;return n[0]*=r,n[4]*=i,n[8]*=o,n[1]*=r,n[5]*=i,n[9]*=o,n[2]*=r,n[6]*=i,n[10]*=o,n[3]*=r,n[7]*=i,n[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,i))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),i=Math.sin(n),o=1-r,s=e.x,a=e.y,l=e.z,c=o*s,u=o*a;return this.set(c*s+r,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+r,u*l-i*s,0,c*l-i*a,u*l+i*s,o*l*l+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,i,o,s){return this.set(1,r,o,0,e,1,s,0,n,i,1,0,0,0,0,1),this}compose(e,n,r){const i=this.elements,o=n._x,s=n._y,a=n._z,l=n._w,c=o+o,u=s+s,d=a+a,h=o*c,p=o*u,g=o*d,v=s*u,m=s*d,f=a*d,y=l*c,_=l*u,x=l*d,C=r.x,T=r.y,M=r.z;return i[0]=(1-(v+f))*C,i[1]=(p+x)*C,i[2]=(g-_)*C,i[3]=0,i[4]=(p-x)*T,i[5]=(1-(h+f))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(g+_)*M,i[9]=(m-y)*M,i[10]=(1-(h+v))*M,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,n,r){const i=this.elements;let o=Go.set(i[0],i[1],i[2]).length();const s=Go.set(i[4],i[5],i[6]).length(),a=Go.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),e.x=i[12],e.y=i[13],e.z=i[14],sr.copy(this);const c=1/o,u=1/s,d=1/a;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=u,sr.elements[5]*=u,sr.elements[6]*=u,sr.elements[8]*=d,sr.elements[9]*=d,sr.elements[10]*=d,n.setFromRotationMatrix(sr),r.x=o,r.y=s,r.z=a,this}makePerspective(e,n,r,i,o,s,a=Xr){const l=this.elements,c=2*o/(n-e),u=2*o/(r-i),d=(n+e)/(n-e),h=(r+i)/(r-i);let p,g;if(a===Xr)p=-(s+o)/(s-o),g=-2*s*o/(s-o);else if(a===zu)p=-s/(s-o),g=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,r,i,o,s,a=Xr){const l=this.elements,c=1/(n-e),u=1/(r-i),d=1/(s-o),h=(n+e)*c,p=(r+i)*u;let g,v;if(a===Xr)g=(s+o)*d,v=-2*d;else if(a===zu)g=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let i=0;i<16;i++)if(n[i]!==r[i])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Go=new X,sr=new Ot,UL=new X(0,0,0),kL=new X(1,1,1),hi=new X,hc=new X,An=new X,Ay=new Ot,Ry=new El;class ni{constructor(e=0,n=0,r=0,i=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,i=this._order){return this._x=e,this._y=n,this._z=r,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const i=e.elements,o=i[0],s=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],p=i[10];switch(n){case"XYZ":this._y=Math.asin(xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-xn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-xn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return Ay.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ay,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Ry.setFromEuler(this),this.setFromQuaternion(Ry,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class sw{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let OL=0;const Py=new X,Wo=new El,Or=new Ot,pc=new X,ma=new X,FL=new X,zL=new El,Ly=new X(1,0,0),Iy=new X(0,1,0),Dy=new X(0,0,1),Ny={type:"added"},BL={type:"removed"},$o={type:"childadded",child:null},rh={type:"childremoved",child:null};class kn extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:OL++}),this.uuid=Ml(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const e=new X,n=new ni,r=new El,i=new X(1,1,1);function o(){r.setFromEuler(n,!1)}function s(){n.setFromQuaternion(r,void 0,!1)}n._onChange(o),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Ge}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sw,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Wo.setFromAxisAngle(e,n),this.quaternion.multiply(Wo),this}rotateOnWorldAxis(e,n){return Wo.setFromAxisAngle(e,n),this.quaternion.premultiply(Wo),this}rotateX(e){return this.rotateOnAxis(Ly,e)}rotateY(e){return this.rotateOnAxis(Iy,e)}rotateZ(e){return this.rotateOnAxis(Dy,e)}translateOnAxis(e,n){return Py.copy(e).applyQuaternion(this.quaternion),this.position.add(Py.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ly,e)}translateY(e){return this.translateOnAxis(Iy,e)}translateZ(e){return this.translateOnAxis(Dy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?pc.copy(e):pc.set(e,n,r);const i=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(ma,pc,this.up):Or.lookAt(pc,ma,this.up),this.quaternion.setFromRotationMatrix(Or),i&&(Or.extractRotation(i.matrixWorld),Wo.setFromRotationMatrix(Or),this.quaternion.premultiply(Wo.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ny),$o.child=e,this.dispatchEvent($o),$o.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(BL),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Or.multiply(e.parent.matrixWorld)),e.applyMatrix4(Or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ny),$o.child=e,this.dispatchEvent($o),$o.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,i=this.children.length;r<i;r++){const s=this.children[r].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const i=this.children;for(let o=0,s=i.length;o<s;o++)i[o].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,FL),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,zL,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,i=n.length;r<i;r++){const o=n[r];(o.matrixWorldAutoUpdate===!0||e===!0)&&o.updateMatrixWorld(e)}}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){const i=this.children;for(let o=0,s=i.length;o<s;o++){const a=i[o];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];o(e.shapes,d)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));i.material=a}else i.material=o(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(e.animations,l))}}if(n){const a=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),h=s(e.skeletons),p=s(e.animations),g=s(e.nodes);a.length>0&&(r.geometries=a),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),u.length>0&&(r.images=u),d.length>0&&(r.shapes=d),h.length>0&&(r.skeletons=h),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=i,r;function s(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const i=e.children[r];this.add(i.clone())}return this}}kn.DEFAULT_UP=new X(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ar=new X,Fr=new X,ih=new X,zr=new X,jo=new X,Xo=new X,Uy=new X,oh=new X,sh=new X,ah=new X;class Er{constructor(e=new X,n=new X,r=new X){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,i){i.subVectors(r,n),ar.subVectors(e,n),i.cross(ar);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(e,n,r,i,o){ar.subVectors(i,n),Fr.subVectors(r,n),ih.subVectors(e,n);const s=ar.dot(ar),a=ar.dot(Fr),l=ar.dot(ih),c=Fr.dot(Fr),u=Fr.dot(ih),d=s*c-a*a;if(d===0)return o.set(0,0,0),null;const h=1/d,p=(c*l-a*u)*h,g=(s*u-a*l)*h;return o.set(1-p-g,g,p)}static containsPoint(e,n,r,i){return this.getBarycoord(e,n,r,i,zr)===null?!1:zr.x>=0&&zr.y>=0&&zr.x+zr.y<=1}static getInterpolation(e,n,r,i,o,s,a,l){return this.getBarycoord(e,n,r,i,zr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,zr.x),l.addScaledVector(s,zr.y),l.addScaledVector(a,zr.z),l)}static isFrontFacing(e,n,r,i){return ar.subVectors(r,n),Fr.subVectors(e,n),ar.cross(Fr).dot(i)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,i){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,n,r,i){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ar.subVectors(this.c,this.b),Fr.subVectors(this.a,this.b),ar.cross(Fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Er.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Er.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,i,o){return Er.getInterpolation(e,this.a,this.b,this.c,n,r,i,o)}containsPoint(e){return Er.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Er.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,i=this.b,o=this.c;let s,a;jo.subVectors(i,r),Xo.subVectors(o,r),oh.subVectors(e,r);const l=jo.dot(oh),c=Xo.dot(oh);if(l<=0&&c<=0)return n.copy(r);sh.subVectors(e,i);const u=jo.dot(sh),d=Xo.dot(sh);if(u>=0&&d<=u)return n.copy(i);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return s=l/(l-u),n.copy(r).addScaledVector(jo,s);ah.subVectors(e,o);const p=jo.dot(ah),g=Xo.dot(ah);if(g>=0&&p<=g)return n.copy(o);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(r).addScaledVector(Xo,a);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Uy.subVectors(o,i),a=(d-u)/(d-u+(p-g)),n.copy(i).addScaledVector(Uy,a);const f=1/(m+v+h);return s=v*f,a=h*f,n.copy(r).addScaledVector(jo,s).addScaledVector(Xo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const aw={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},mc={h:0,s:0,l:0};function lh(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ct{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,i=lt.workingColorSpace){return this.r=e,this.g=n,this.b=r,lt.toWorkingColorSpace(this,i),this}setHSL(e,n,r,i=lt.workingColorSpace){if(e=EL(e,1),n=xn(n,0,1),r=xn(r,0,1),n===0)this.r=this.g=this.b=r;else{const o=r<=.5?r*(1+n):r+n-r*n,s=2*r-o;this.r=lh(s,o,e+1/3),this.g=lh(s,o,e),this.b=lh(s,o,e-1/3)}return lt.toWorkingColorSpace(this,i),this}setStyle(e,n=$n){function r(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return r(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return r(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return r(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=i[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=$n){const r=aw[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=qf(e.r),this.g=qf(e.g),this.b=qf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return lt.fromWorkingColorSpace(on.copy(this),e),Math.round(xn(on.r*255,0,255))*65536+Math.round(xn(on.g*255,0,255))*256+Math.round(xn(on.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=lt.workingColorSpace){lt.fromWorkingColorSpace(on.copy(this),n);const r=on.r,i=on.g,o=on.b,s=Math.max(r,i,o),a=Math.min(r,i,o);let l,c;const u=(a+s)/2;if(a===s)l=0,c=0;else{const d=s-a;switch(c=u<=.5?d/(s+a):d/(2-s-a),s){case r:l=(i-o)/d+(i<o?6:0);break;case i:l=(o-r)/d+2;break;case o:l=(r-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=lt.workingColorSpace){return lt.fromWorkingColorSpace(on.copy(this),n),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=$n){lt.fromWorkingColorSpace(on.copy(this),e);const n=on.r,r=on.g,i=on.b;return e!==$n?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,n,r){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+n,pi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(pi),e.getHSL(mc);const r=Xf(pi.h,mc.h,n),i=Xf(pi.s,mc.s,n),o=Xf(pi.l,mc.l,n);return this.setHSL(r,i,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,i=this.b,o=e.elements;return this.r=o[0]*n+o[3]*r+o[6]*i,this.g=o[1]*n+o[4]*r+o[7]*i,this.b=o[2]*n+o[5]*r+o[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new ct;ct.NAMES=aw;let VL=0;class Yd extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:VL++}),this.uuid=Ml(),this.name="",this.type="Material",this.blending=Ts,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Up,this.blendDst=kp,this.blendEquation=oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Uu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const i=this[n];if(i===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(r.blending=this.blending),this.side!==Bi&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Up&&(r.blendSrc=this.blendSrc),this.blendDst!==kp&&(r.blendDst=this.blendDst),this.blendEquation!==oo&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Uu&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sy&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fo&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Fo&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Fo&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(o){const s=[];for(const a in o){const l=o[a];delete l.metadata,s.push(l)}return s}if(n){const o=i(e.textures),s=i(e.images);o.length>0&&(r.textures=o),s.length>0&&(r.images=s)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const i=n.length;r=new Array(i);for(let o=0;o!==i;++o)r[o]=n[o].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Bu extends Yd{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=XS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Lt=new X,gc=new it;class Lr{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=wy,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return bL("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[e+i]=n.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)gc.fromBufferAttribute(this,n),gc.applyMatrix3(e),this.setXY(n,gc.x,gc.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Lt.fromBufferAttribute(this,n),Lt.applyMatrix3(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Lt.fromBufferAttribute(this,n),Lt.applyMatrix4(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Lt.fromBufferAttribute(this,n),Lt.applyNormalMatrix(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Lt.fromBufferAttribute(this,n),Lt.transformDirection(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=fa(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=yn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=fa(n,this.array)),n}setX(e,n){return this.normalized&&(n=yn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=fa(n,this.array)),n}setY(e,n){return this.normalized&&(n=yn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=fa(n,this.array)),n}setZ(e,n){return this.normalized&&(n=yn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=fa(n,this.array)),n}setW(e,n){return this.normalized&&(n=yn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=yn(n,this.array),r=yn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,i){return e*=this.itemSize,this.normalized&&(n=yn(n,this.array),r=yn(r,this.array),i=yn(i,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,n,r,i,o){return e*=this.itemSize,this.normalized&&(n=yn(n,this.array),r=yn(r,this.array),i=yn(i,this.array),o=yn(o,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wy&&(e.usage=this.usage),e}}class lw extends Lr{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class cw extends Lr{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class vo extends Lr{constructor(e,n,r){super(new Float32Array(e),n,r)}}let HL=0;const Hn=new Ot,ch=new kn,Yo=new X,Rn=new Tl,ga=new Tl,Vt=new X;class Ao extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HL++}),this.uuid=Ml(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rw(e)?cw:lw)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const o=new Ge().getNormalMatrix(e);r.applyNormalMatrix(o),r.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,n,r){return Hn.makeTranslation(e,n,r),this.applyMatrix4(Hn),this}scale(e,n,r){return Hn.makeScale(e,n,r),this.applyMatrix4(Hn),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yo).negate(),this.translate(Yo.x,Yo.y,Yo.z),this}setFromPoints(e){const n=[];for(let r=0,i=e.length;r<i;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new vo(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,i=n.length;r<i;r++){const o=n[r];Rn.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yg);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const r=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),n)for(let o=0,s=n.length;o<s;o++){const a=n[o];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(Rn.min,ga.min),Rn.expandByPoint(Vt),Vt.addVectors(Rn.max,ga.max),Rn.expandByPoint(Vt)):(Rn.expandByPoint(ga.min),Rn.expandByPoint(ga.max))}Rn.getCenter(r);let i=0;for(let o=0,s=e.count;o<s;o++)Vt.fromBufferAttribute(e,o),i=Math.max(i,r.distanceToSquared(Vt));if(n)for(let o=0,s=n.length;o<s;o++){const a=n[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Vt.fromBufferAttribute(a,c),l&&(Yo.fromBufferAttribute(e,c),Vt.add(Yo)),i=Math.max(i,r.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,i=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lr(new Float32Array(4*r.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<r.count;R++)a[R]=new X,l[R]=new X;const c=new X,u=new X,d=new X,h=new it,p=new it,g=new it,v=new X,m=new X;function f(R,E,S){c.fromBufferAttribute(r,R),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,S),h.fromBufferAttribute(o,R),p.fromBufferAttribute(o,E),g.fromBufferAttribute(o,S),u.sub(c),d.sub(c),p.sub(h),g.sub(h);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),a[R].add(v),a[E].add(v),a[S].add(v),l[R].add(m),l[E].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,E=y.length;R<E;++R){const S=y[R],I=S.start,V=S.count;for(let L=I,W=I+V;L<W;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const _=new X,x=new X,C=new X,T=new X;function M(R){C.fromBufferAttribute(i,R),T.copy(C);const E=a[R];_.copy(E),_.sub(C.multiplyScalar(C.dot(E))).normalize(),x.crossVectors(T,E);const I=x.dot(l[R])<0?-1:1;s.setXYZW(R,_.x,_.y,_.z,I)}for(let R=0,E=y.length;R<E;++R){const S=y[R],I=S.start,V=S.count;for(let L=I,W=I+V;L<W;L+=3)M(e.getX(L+0)),M(e.getX(L+1)),M(e.getX(L+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Lr(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let h=0,p=r.count;h<p;h++)r.setXYZ(h,0,0,0);const i=new X,o=new X,s=new X,a=new X,l=new X,c=new X,u=new X,d=new X;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(n,g),o.fromBufferAttribute(n,v),s.fromBufferAttribute(n,m),u.subVectors(s,o),d.subVectors(i,o),u.cross(d),a.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),c.fromBufferAttribute(r,m),a.add(u),l.add(u),c.add(u),r.setXYZ(g,a.x,a.y,a.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)i.fromBufferAttribute(n,h+0),o.fromBufferAttribute(n,h+1),s.fromBufferAttribute(n,h+2),u.subVectors(s,o),d.subVectors(i,o),u.cross(d),r.setXYZ(h+0,u.x,u.y,u.z),r.setXYZ(h+1,u.x,u.y,u.z),r.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)Vt.fromBufferAttribute(e,n),Vt.normalize(),e.setXYZ(n,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new Lr(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ao,r=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,r);n.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,r);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const c=s[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const l in r){const c=r[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,o=!0)}o&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(n))}const o=e.morphAttributes;for(const c in o){const u=[],d=o[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ky=new Ot,Zi=new NL,vc=new yg,Oy=new X,qo=new X,Ko=new X,Zo=new X,uh=new X,yc=new X,_c=new it,xc=new it,Sc=new it,Fy=new X,zy=new X,By=new X,wc=new X,Mc=new X;class hr extends kn{constructor(e=new Ao,n=new Bu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const i=n[r[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=i.length;o<s;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,n){const r=this.geometry,i=r.attributes.position,o=r.morphAttributes.position,s=r.morphTargetsRelative;n.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(o&&a){yc.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=a[l],d=o[l];u!==0&&(uh.fromBufferAttribute(d,e),s?yc.addScaledVector(uh,u):yc.addScaledVector(uh.sub(n),u))}n.add(yc)}return n}raycast(e,n){const r=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),vc.copy(r.boundingSphere),vc.applyMatrix4(o),Zi.copy(e.ray).recast(e.near),!(vc.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(vc,Oy)===null||Zi.origin.distanceToSquared(Oy)>(e.far-e.near)**2))&&(ky.copy(o).invert(),Zi.copy(e.ray).applyMatrix4(ky),!(r.boundingBox!==null&&Zi.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Zi)))}_computeIntersections(e,n,r){let i;const o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,h=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,v=h.length;g<v;g++){const m=h[g],f=s[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,C=_;x<C;x+=3){const T=a.getX(x),M=a.getX(x+1),R=a.getX(x+2);i=Ec(this,f,e,r,c,u,d,T,M,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,n.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);i=Ec(this,s,e,r,c,u,d,y,_,x),i&&(i.faceIndex=Math.floor(m/3),n.push(i))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,v=h.length;g<v;g++){const m=h[g],f=s[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,C=_;x<C;x+=3){const T=x,M=x+1,R=x+2;i=Ec(this,f,e,r,c,u,d,T,M,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,n.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const y=m,_=m+1,x=m+2;i=Ec(this,s,e,r,c,u,d,y,_,x),i&&(i.faceIndex=Math.floor(m/3),n.push(i))}}}}function GL(t,e,n,r,i,o,s,a){let l;if(e.side===Tn?l=r.intersectTriangle(s,o,i,!0,a):l=r.intersectTriangle(i,o,s,e.side===Bi,a),l===null)return null;Mc.copy(a),Mc.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Mc);return c<n.near||c>n.far?null:{distance:c,point:Mc.clone(),object:t}}function Ec(t,e,n,r,i,o,s,a,l,c){t.getVertexPosition(a,qo),t.getVertexPosition(l,Ko),t.getVertexPosition(c,Zo);const u=GL(t,e,n,r,qo,Ko,Zo,wc);if(u){i&&(_c.fromBufferAttribute(i,a),xc.fromBufferAttribute(i,l),Sc.fromBufferAttribute(i,c),u.uv=Er.getInterpolation(wc,qo,Ko,Zo,_c,xc,Sc,new it)),o&&(_c.fromBufferAttribute(o,a),xc.fromBufferAttribute(o,l),Sc.fromBufferAttribute(o,c),u.uv1=Er.getInterpolation(wc,qo,Ko,Zo,_c,xc,Sc,new it)),s&&(Fy.fromBufferAttribute(s,a),zy.fromBufferAttribute(s,l),By.fromBufferAttribute(s,c),u.normal=Er.getInterpolation(wc,qo,Ko,Zo,Fy,zy,By,new X),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new X,materialIndex:0};Er.getNormal(qo,Ko,Zo,d.normal),u.face=d}return u}class bl extends Ao{constructor(e=1,n=1,r=1,i=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:i,heightSegments:o,depthSegments:s};const a=this;i=Math.floor(i),o=Math.floor(o),s=Math.floor(s);const l=[],c=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,r,n,e,s,o,0),g("z","y","x",1,-1,r,n,-e,s,o,1),g("x","z","y",1,1,e,r,n,i,s,2),g("x","z","y",1,-1,e,r,-n,i,s,3),g("x","y","z",1,-1,e,n,r,i,o,4),g("x","y","z",-1,-1,e,n,-r,i,o,5),this.setIndex(l),this.setAttribute("position",new vo(c,3)),this.setAttribute("normal",new vo(u,3)),this.setAttribute("uv",new vo(d,2));function g(v,m,f,y,_,x,C,T,M,R,E){const S=x/M,I=C/R,V=x/2,L=C/2,W=T/2,G=M+1,ee=R+1;let Z=0,P=0;const H=new X;for(let Y=0;Y<ee;Y++){const ae=Y*I-L;for(let ye=0;ye<G;ye++){const Ue=ye*S-V;H[v]=Ue*y,H[m]=ae*_,H[f]=W,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[f]=T>0?1:-1,u.push(H.x,H.y,H.z),d.push(ye/M),d.push(1-Y/R),Z+=1}}for(let Y=0;Y<R;Y++)for(let ae=0;ae<M;ae++){const ye=h+ae+G*Y,Ue=h+ae+G*(Y+1),z=h+(ae+1)+G*(Y+1),le=h+(ae+1)+G*Y;l.push(ye,Ue,le),l.push(Ue,z,le),P+=6}a.addGroup(p,P,E),p+=P,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Bs(t){const e={};for(const n in t){e[n]={};for(const r in t[n]){const i=t[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=i.clone():Array.isArray(i)?e[n][r]=i.slice():e[n][r]=i}}return e}function un(t){const e={};for(let n=0;n<t.length;n++){const r=Bs(t[n]);for(const i in r)e[i]=r[i]}return e}function WL(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function uw(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const $L={clone:Bs,merge:un};var jL=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XL=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hi extends Yd{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jL,this.fragmentShader=XL,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=WL(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const i in this.uniforms){const s=this.uniforms[i].value;s&&s.isTexture?n.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[i]={type:"m4",value:s.toArray()}:n.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class dw extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Xr}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new X,Vy=new it,Hy=new it;class dr extends dw{constructor(e=50,n=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Vp*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vp*2*Math.atan(Math.tan(jf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,n){return this.getViewBounds(e,Vy,Hy),n.subVectors(Hy,Vy)}setViewOffset(e,n,r,i,o,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=i,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(jf*.5*this.fov)/this.zoom,r=2*n,i=this.aspect*r,o=-.5*i;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*i/l,n-=s.offsetY*r/c,i*=s.width/l,r*=s.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Qo=-90,Jo=1;class YL extends kn{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new dr(Qo,Jo,e,n);i.layers=this.layers,this.add(i);const o=new dr(Qo,Jo,e,n);o.layers=this.layers,this.add(o);const s=new dr(Qo,Jo,e,n);s.layers=this.layers,this.add(s);const a=new dr(Qo,Jo,e,n);a.layers=this.layers,this.add(a);const l=new dr(Qo,Jo,e,n);l.layers=this.layers,this.add(l);const c=new dr(Qo,Jo,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,i,o,s,a,l]=n;for(const c of n)this.remove(c);if(e===Xr)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zu)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,i),e.render(n,o),e.setRenderTarget(r,1,i),e.render(n,s),e.setRenderTarget(r,2,i),e.render(n,a),e.setRenderTarget(r,3,i),e.render(n,l),e.setRenderTarget(r,4,i),e.render(n,c),r.texture.generateMipmaps=v,e.setRenderTarget(r,5,i),e.render(n,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,r.texture.needsPMREMUpdate=!0}}class fw extends Zt{constructor(e,n,r,i,o,s,a,l,c,u){e=e!==void 0?e:[],n=n!==void 0?n:Os,super(e,n,r,i,o,s,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qL extends To{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new fw(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:fn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new bl(5,5,5),o=new Hi({name:"CubemapFromEquirect",uniforms:Bs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Tn,blending:Ui});o.uniforms.tEquirect.value=n;const s=new hr(i,o),a=n.minFilter;return n.minFilter===po&&(n.minFilter=fn),new YL(1,10,this).update(e,s),n.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,n,r,i){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,r,i);e.setRenderTarget(o)}}const dh=new X,KL=new X,ZL=new Ge;class ro{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,i){return this.normal.set(e,n,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const i=dh.subVectors(r,n).cross(KL.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(dh),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||ZL.getNormalMatrix(e),i=this.coplanarPoint(dh).applyMatrix4(e),o=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new yg,Tc=new X;class hw{constructor(e=new ro,n=new ro,r=new ro,i=new ro,o=new ro,s=new ro){this.planes=[e,n,r,i,o,s]}set(e,n,r,i,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(r),a[3].copy(i),a[4].copy(o),a[5].copy(s),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Xr){const r=this.planes,i=e.elements,o=i[0],s=i[1],a=i[2],l=i[3],c=i[4],u=i[5],d=i[6],h=i[7],p=i[8],g=i[9],v=i[10],m=i[11],f=i[12],y=i[13],_=i[14],x=i[15];if(r[0].setComponents(l-o,h-c,m-p,x-f).normalize(),r[1].setComponents(l+o,h+c,m+p,x+f).normalize(),r[2].setComponents(l+s,h+u,m+g,x+y).normalize(),r[3].setComponents(l-s,h-u,m-g,x-y).normalize(),r[4].setComponents(l-a,h-d,m-v,x-_).normalize(),n===Xr)r[5].setComponents(l+a,h+d,m+v,x+_).normalize();else if(n===zu)r[5].setComponents(a,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Qi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){const n=this.planes,r=e.center,i=-e.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const i=n[r];if(Tc.x=i.normal.x>0?e.max.x:e.min.x,Tc.y=i.normal.y>0?e.max.y:e.min.y,Tc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function pw(){let t=null,e=!1,n=null,r=null;function i(o,s){n(o,s),r=t.requestAnimationFrame(i)}return{start:function(){e!==!0&&n!==null&&(r=t.requestAnimationFrame(i),e=!0)},stop:function(){t.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(o){n=o},setContext:function(o){t=o}}}function QL(t){const e=new WeakMap;function n(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function r(a,l,c){const u=l.array,d=l._updateRange,h=l.updateRanges;if(t.bindBuffer(c,a),d.count===-1&&h.length===0&&t.bufferSubData(c,0,u),h.length!==0){for(let p=0,g=h.length;p<g;p++){const v=h[p];t.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}d.count!==-1&&(t.bufferSubData(c,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count),d.count=-1),l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:s}}class bi extends Ao{constructor(e=1,n=1,r=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:i};const o=e/2,s=n/2,a=Math.floor(r),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=n/l,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){const y=f*h-s;for(let _=0;_<c;_++){const x=_*d-o;g.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){const _=y+c*f,x=y+c*(f+1),C=y+1+c*(f+1),T=y+1+c*f;p.push(_,x,T),p.push(x,C,T)}this.setIndex(p),this.setAttribute("position",new vo(g,3)),this.setAttribute("normal",new vo(v,3)),this.setAttribute("uv",new vo(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.widthSegments,e.heightSegments)}}var JL=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eI=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tI=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nI=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rI=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iI=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oI=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sI=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aI=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lI=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,cI=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uI=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dI=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fI=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hI=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pI=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,mI=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gI=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vI=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yI=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_I=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xI=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,SI=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,wI=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,MI=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,EI=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,TI=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bI=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,CI=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AI=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RI="gl_FragColor = linearToOutputTexel( gl_FragColor );",PI=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,LI=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,II=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,DI=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,NI=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,UI=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kI=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,OI=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FI=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zI=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BI=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,VI=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HI=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GI=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WI=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$I=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,jI=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XI=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YI=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qI=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KI=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ZI=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,QI=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,JI=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,eD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tD=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nD=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rD=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iD=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lD=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fD=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,pD=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
			uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		#endif
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,mD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,gD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vD=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_D=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,SD=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ED=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TD=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bD=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CD=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,AD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ID=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ND=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return shadow;
	}
#endif`,UD=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,OD=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,FD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zD=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,BD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VD=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,HD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$D=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jD=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,XD=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,YD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,KD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ZD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const QD=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JD=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tN=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iN=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,oN=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,sN=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,aN=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uN=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dN=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fN=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,hN=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pN=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mN=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gN=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vN=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yN=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_N=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xN=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SN=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wN=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,MN=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EN=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,TN=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bN=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,CN=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,AN=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RN=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,PN=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,LN=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:JL,alphahash_pars_fragment:eI,alphamap_fragment:tI,alphamap_pars_fragment:nI,alphatest_fragment:rI,alphatest_pars_fragment:iI,aomap_fragment:oI,aomap_pars_fragment:sI,batching_pars_vertex:aI,batching_vertex:lI,begin_vertex:cI,beginnormal_vertex:uI,bsdfs:dI,iridescence_fragment:fI,bumpmap_pars_fragment:hI,clipping_planes_fragment:pI,clipping_planes_pars_fragment:mI,clipping_planes_pars_vertex:gI,clipping_planes_vertex:vI,color_fragment:yI,color_pars_fragment:_I,color_pars_vertex:xI,color_vertex:SI,common:wI,cube_uv_reflection_fragment:MI,defaultnormal_vertex:EI,displacementmap_pars_vertex:TI,displacementmap_vertex:bI,emissivemap_fragment:CI,emissivemap_pars_fragment:AI,colorspace_fragment:RI,colorspace_pars_fragment:PI,envmap_fragment:LI,envmap_common_pars_fragment:II,envmap_pars_fragment:DI,envmap_pars_vertex:NI,envmap_physical_pars_fragment:$I,envmap_vertex:UI,fog_vertex:kI,fog_pars_vertex:OI,fog_fragment:FI,fog_pars_fragment:zI,gradientmap_pars_fragment:BI,lightmap_pars_fragment:VI,lights_lambert_fragment:HI,lights_lambert_pars_fragment:GI,lights_pars_begin:WI,lights_toon_fragment:jI,lights_toon_pars_fragment:XI,lights_phong_fragment:YI,lights_phong_pars_fragment:qI,lights_physical_fragment:KI,lights_physical_pars_fragment:ZI,lights_fragment_begin:QI,lights_fragment_maps:JI,lights_fragment_end:eD,logdepthbuf_fragment:tD,logdepthbuf_pars_fragment:nD,logdepthbuf_pars_vertex:rD,logdepthbuf_vertex:iD,map_fragment:oD,map_pars_fragment:sD,map_particle_fragment:aD,map_particle_pars_fragment:lD,metalnessmap_fragment:cD,metalnessmap_pars_fragment:uD,morphinstance_vertex:dD,morphcolor_vertex:fD,morphnormal_vertex:hD,morphtarget_pars_vertex:pD,morphtarget_vertex:mD,normal_fragment_begin:gD,normal_fragment_maps:vD,normal_pars_fragment:yD,normal_pars_vertex:_D,normal_vertex:xD,normalmap_pars_fragment:SD,clearcoat_normal_fragment_begin:wD,clearcoat_normal_fragment_maps:MD,clearcoat_pars_fragment:ED,iridescence_pars_fragment:TD,opaque_fragment:bD,packing:CD,premultiplied_alpha_fragment:AD,project_vertex:RD,dithering_fragment:PD,dithering_pars_fragment:LD,roughnessmap_fragment:ID,roughnessmap_pars_fragment:DD,shadowmap_pars_fragment:ND,shadowmap_pars_vertex:UD,shadowmap_vertex:kD,shadowmask_pars_fragment:OD,skinbase_vertex:FD,skinning_pars_vertex:zD,skinning_vertex:BD,skinnormal_vertex:VD,specularmap_fragment:HD,specularmap_pars_fragment:GD,tonemapping_fragment:WD,tonemapping_pars_fragment:$D,transmission_fragment:jD,transmission_pars_fragment:XD,uv_pars_fragment:YD,uv_pars_vertex:qD,uv_vertex:KD,worldpos_vertex:ZD,background_vert:QD,background_frag:JD,backgroundCube_vert:eN,backgroundCube_frag:tN,cube_vert:nN,cube_frag:rN,depth_vert:iN,depth_frag:oN,distanceRGBA_vert:sN,distanceRGBA_frag:aN,equirect_vert:lN,equirect_frag:cN,linedashed_vert:uN,linedashed_frag:dN,meshbasic_vert:fN,meshbasic_frag:hN,meshlambert_vert:pN,meshlambert_frag:mN,meshmatcap_vert:gN,meshmatcap_frag:vN,meshnormal_vert:yN,meshnormal_frag:_N,meshphong_vert:xN,meshphong_frag:SN,meshphysical_vert:wN,meshphysical_frag:MN,meshtoon_vert:EN,meshtoon_frag:TN,points_vert:bN,points_frag:CN,shadow_vert:AN,shadow_frag:RN,sprite_vert:PN,sprite_frag:LN},ge={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},wr={basic:{uniforms:un([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:un([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ct(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:un([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:un([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:un([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ct(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:un([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:un([ge.points,ge.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:un([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:un([ge.common,ge.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:un([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:un([ge.sprite,ge.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:un([ge.common,ge.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:un([ge.lights,ge.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};wr.physical={uniforms:un([wr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const bc={r:0,b:0,g:0},Ji=new ni,IN=new Ot;function DN(t,e,n,r,i,o,s){const a=new ct(0);let l=o===!0?0:1,c,u,d=null,h=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?n:e).get(_)),_}function v(y){let _=!1;const x=g(y);x===null?f(a,l):x&&x.isColor&&(f(x,1),_=!0);const C=t.xr.getEnvironmentBlendMode();C==="additive"?r.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(t.autoClear||_)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function m(y,_){const x=g(_);x&&(x.isCubeTexture||x.mapping===$d)?(u===void 0&&(u=new hr(new bl(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Bs(wr.backgroundCube.uniforms),vertexShader:wr.backgroundCube.vertexShader,fragmentShader:wr.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ji.copy(_.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(IN.makeRotationFromEuler(Ji)),u.material.toneMapped=lt.getTransfer(x.colorSpace)!==pt,(d!==x||h!==x.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,p=t.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new hr(new bi(2,2),new Hi({name:"BackgroundMaterial",uniforms:Bs(wr.background.uniforms),vertexShader:wr.background.vertexShader,fragmentShader:wr.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=lt.getTransfer(x.colorSpace)!==pt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,p=t.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,_){y.getRGB(bc,uw(t)),r.buffers.color.setClear(bc.r,bc.g,bc.b,_,s)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:v,addToRenderList:m}}function NN(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},i=h(null);let o=i,s=!1;function a(S,I,V,L,W){let G=!1;const ee=d(L,V,I);o!==ee&&(o=ee,c(o.object)),G=p(S,L,V,W),G&&g(S,L,V,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(G||s)&&(s=!1,x(S,I,V,L),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function u(S){return t.deleteVertexArray(S)}function d(S,I,V){const L=V.wireframe===!0;let W=r[S.id];W===void 0&&(W={},r[S.id]=W);let G=W[I.id];G===void 0&&(G={},W[I.id]=G);let ee=G[L];return ee===void 0&&(ee=h(l()),G[L]=ee),ee}function h(S){const I=[],V=[],L=[];for(let W=0;W<n;W++)I[W]=0,V[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:L,object:S,attributes:{},index:null}}function p(S,I,V,L){const W=o.attributes,G=I.attributes;let ee=0;const Z=V.getAttributes();for(const P in Z)if(Z[P].location>=0){const Y=W[P];let ae=G[P];if(ae===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),Y===void 0||Y.attribute!==ae||ae&&Y.data!==ae.data)return!0;ee++}return o.attributesNum!==ee||o.index!==L}function g(S,I,V,L){const W={},G=I.attributes;let ee=0;const Z=V.getAttributes();for(const P in Z)if(Z[P].location>=0){let Y=G[P];Y===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));const ae={};ae.attribute=Y,Y&&Y.data&&(ae.data=Y.data),W[P]=ae,ee++}o.attributes=W,o.attributesNum=ee,o.index=L}function v(){const S=o.newAttributes;for(let I=0,V=S.length;I<V;I++)S[I]=0}function m(S){f(S,0)}function f(S,I){const V=o.newAttributes,L=o.enabledAttributes,W=o.attributeDivisors;V[S]=1,L[S]===0&&(t.enableVertexAttribArray(S),L[S]=1),W[S]!==I&&(t.vertexAttribDivisor(S,I),W[S]=I)}function y(){const S=o.newAttributes,I=o.enabledAttributes;for(let V=0,L=I.length;V<L;V++)I[V]!==S[V]&&(t.disableVertexAttribArray(V),I[V]=0)}function _(S,I,V,L,W,G,ee){ee===!0?t.vertexAttribIPointer(S,I,V,W,G):t.vertexAttribPointer(S,I,V,L,W,G)}function x(S,I,V,L){v();const W=L.attributes,G=V.getAttributes(),ee=I.defaultAttributeValues;for(const Z in G){const P=G[Z];if(P.location>=0){let H=W[Z];if(H===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){const Y=H.normalized,ae=H.itemSize,ye=e.get(H);if(ye===void 0)continue;const Ue=ye.buffer,z=ye.type,le=ye.bytesPerElement,he=z===t.INT||z===t.UNSIGNED_INT||H.gpuType===KS;if(H.isInterleavedBufferAttribute){const ue=H.data,Fe=ue.stride,De=H.offset;if(ue.isInstancedInterleavedBuffer){for(let O=0;O<P.locationSize;O++)f(P.location+O,ue.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let O=0;O<P.locationSize;O++)m(P.location+O);t.bindBuffer(t.ARRAY_BUFFER,Ue);for(let O=0;O<P.locationSize;O++)_(P.location+O,ae/P.locationSize,z,Y,Fe*le,(De+ae/P.locationSize*O)*le,he)}else{if(H.isInstancedBufferAttribute){for(let ue=0;ue<P.locationSize;ue++)f(P.location+ue,H.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ue=0;ue<P.locationSize;ue++)m(P.location+ue);t.bindBuffer(t.ARRAY_BUFFER,Ue);for(let ue=0;ue<P.locationSize;ue++)_(P.location+ue,ae/P.locationSize,z,Y,ae*le,ae/P.locationSize*ue*le,he)}}else if(ee!==void 0){const Y=ee[Z];if(Y!==void 0)switch(Y.length){case 2:t.vertexAttrib2fv(P.location,Y);break;case 3:t.vertexAttrib3fv(P.location,Y);break;case 4:t.vertexAttrib4fv(P.location,Y);break;default:t.vertexAttrib1fv(P.location,Y)}}}}y()}function C(){R();for(const S in r){const I=r[S];for(const V in I){const L=I[V];for(const W in L)u(L[W].object),delete L[W];delete I[V]}delete r[S]}}function T(S){if(r[S.id]===void 0)return;const I=r[S.id];for(const V in I){const L=I[V];for(const W in L)u(L[W].object),delete L[W];delete I[V]}delete r[S.id]}function M(S){for(const I in r){const V=r[I];if(V[S.id]===void 0)continue;const L=V[S.id];for(const W in L)u(L[W].object),delete L[W];delete V[S.id]}}function R(){E(),s=!0,o!==i&&(o=i,c(o.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function UN(t,e,n){let r;function i(c){r=c}function o(c,u){t.drawArrays(r,c,u),n.update(u,r,1)}function s(c,u,d){d!==0&&(t.drawArraysInstanced(r,c,u,d),n.update(u,r,d))}function a(c,u,d){if(d===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<d;p++)this.render(c[p],u[p]);else{h.multiDrawArraysWEBGL(r,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];n.update(p,r,1)}}function l(c,u,d,h){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)s(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(r,c,0,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=u[v];for(let v=0;v<h.length;v++)n.update(g,r,h[v])}}this.setMode=i,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kN(t,e,n,r){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(T){return!(T!==Tr&&r.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const M=T===jd&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Vi&&r.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ti&&!M)}function l(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=n.logarithmicDepthBuffer===!0,h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),f=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),x=p>0,C=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:f,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:x,maxSamples:C}}function ON(t){const e=this;let n=null,r=0,i=!1,o=!1;const s=new ro,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||r!==0||i;return i=h,r=d.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=t.get(d);if(!i||g===null||g.length===0||o&&!m)o?u(null):c();else{const y=o?0:r,_=y*4;let x=f.clippingState||null;l.value=x,x=u(g,h,_,p);for(let C=0;C!==_;++C)x[C]=n[C];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function u(d,h,p,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,x=p;_!==v;++_,x+=4)s.copy(d[_]).applyMatrix4(y,a),s.normal.toArray(m,x),m[x+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function FN(t){let e=new WeakMap;function n(s,a){return a===Op?s.mapping=Os:a===Fp&&(s.mapping=Fs),s}function r(s){if(s&&s.isTexture){const a=s.mapping;if(a===Op||a===Fp)if(e.has(s)){const l=e.get(s).texture;return n(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new qL(l.height);return c.fromEquirectangularTexture(t,s),e.set(s,c),s.addEventListener("dispose",i),n(c.texture,s.mapping)}else return null}}return s}function i(s){const a=s.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:r,dispose:o}}class mw extends dw{constructor(e=-1,n=1,r=1,i=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=i,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,i,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=i,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=r-e,s=r+e,a=i+n,l=i-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const ms=4,Gy=[.125,.215,.35,.446,.526,.582],so=20,fh=new mw,Wy=new ct;let hh=null,ph=0,mh=0,gh=!1;const io=(1+Math.sqrt(5))/2,es=1/io,$y=[new X(-io,es,0),new X(io,es,0),new X(-es,0,io),new X(es,0,io),new X(0,io,-es),new X(0,io,es),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class jy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,i=100){hh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,r,i,o),n>0&&this._blur(o,0,0,n),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hh,ph,mh),this._renderer.xr.enabled=gh,e.scissorTest=!1,Cc(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Os||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:jd,format:Tr,colorSpace:Xi,depthBuffer:!1},i=Xy(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xy(e,n,r);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zN(o)),this._blurMaterial=BN(o,e,n)}return i}_compileMaterial(e){const n=new hr(this._lodPlanes[0],e);this._renderer.compile(n,fh)}_sceneToCubeUV(e,n,r,i){const a=new dr(90,1,n,r),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Wy),u.toneMapping=ki,u.autoClear=!1;const p=new Bu({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new hr(new bl,p);let v=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Wy),v=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):y===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const _=this._cubeSize;Cc(i,y*_,f>2?_:0,_,_),u.setRenderTarget(i),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=m}_textureToCubeUV(e,n){const r=this._renderer,i=e.mapping===Os||e.mapping===Fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yy());const o=i?this._cubemapMaterial:this._equirectMaterial,s=new hr(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;Cc(n,0,0,3*l,2*l),r.setRenderTarget(n),r.render(s,fh)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=$y[(i-o-1)%$y.length];this._blur(e,o-1,o,s,a)}n.autoClear=r}_blur(e,n,r,i,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,n,r,i,"latitudinal",o),this._halfBlur(s,e,r,r,i,"longitudinal",o)}_halfBlur(e,n,r,i,o,s,a){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new hr(this._lodPlanes[i],c),h=c.uniforms,p=this._sizeLods[r]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*so-1),v=o/g,m=isFinite(o)?1+Math.floor(u*v):so;m>so&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${so}`);const f=[];let y=0;for(let M=0;M<so;++M){const R=M/v,E=Math.exp(-R*R/2);f.push(E),M===0?y+=E:M<m&&(y+=2*E)}for(let M=0;M<f.length;M++)f[M]=f[M]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=s==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-r;const x=this._sizeLods[i],C=3*x*(i>_-ms?i-_+ms:0),T=4*(this._cubeSize-x);Cc(n,C,T,3*x,2*x),l.setRenderTarget(n),l.render(d,fh)}}function zN(t){const e=[],n=[],r=[];let i=t;const o=t-ms+1+Gy.length;for(let s=0;s<o;s++){const a=Math.pow(2,i);n.push(a);let l=1/a;s>t-ms?l=Gy[s-t+ms-1]:s===0&&(l=0),r.push(l);const c=1/(a-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,v=3,m=2,f=1,y=new Float32Array(v*g*p),_=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let T=0;T<p;T++){const M=T%3*2/3-1,R=T>2?0:-1,E=[M,R,0,M+2/3,R,0,M+2/3,R+1,0,M,R,0,M+2/3,R+1,0,M,R+1,0];y.set(E,v*g*T),_.set(h,m*g*T);const S=[T,T,T,T,T,T];x.set(S,f*g*T)}const C=new Ao;C.setAttribute("position",new Lr(y,v)),C.setAttribute("uv",new Lr(_,m)),C.setAttribute("faceIndex",new Lr(x,f)),e.push(C),i>ms&&i--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Xy(t,e,n){const r=new To(t,e,n);return r.texture.mapping=$d,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Cc(t,e,n,r,i){t.viewport.set(e,n,r,i),t.scissor.set(e,n,r,i)}function BN(t,e,n){const r=new Float32Array(so),i=new X(0,1,0);return new Hi({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_g(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Yy(){return new Hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_g(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function qy(){return new Hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_g(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function _g(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function VN(t){let e=new WeakMap,n=null;function r(a){if(a&&a.isTexture){const l=a.mapping,c=l===Op||l===Fp,u=l===Os||l===Fs;if(c||u){let d=e.get(a);const h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return n===null&&(n=new jy(t)),d=c?n.fromEquirectangular(a,d):n.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&i(p)?(n===null&&(n=new jy(t)),d=c?n.fromEquirectangular(a):n.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:s}}function HN(t){const e={};function n(r){if(e[r]!==void 0)return e[r];let i;switch(r){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(r)}return e[r]=i,i}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const i=n(r);return i===null&&console.warn("THREE.WebGLRenderer: "+r+" extension not supported."),i}}}function GN(t,e,n,r){const i={},o=new WeakMap;function s(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}h.removeEventListener("dispose",s),delete i[h.id];const p=o.get(h);p&&(e.remove(p),o.delete(h)),r.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function a(d,h){return i[h.id]===!0||(h.addEventListener("dispose",s),i[h.id]=!0,n.memory.geometries++),h}function l(d){const h=d.attributes;for(const g in h)e.update(h[g],t.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const v=p[g];for(let m=0,f=v.length;m<f;m++)e.update(v[m],t.ARRAY_BUFFER)}}function c(d){const h=[],p=d.index,g=d.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let _=0,x=y.length;_<x;_+=3){const C=y[_+0],T=y[_+1],M=y[_+2];h.push(C,T,T,M,M,C)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const C=_+0,T=_+1,M=_+2;h.push(C,T,T,M,M,C)}}else return;const m=new(rw(h)?cw:lw)(h,1);m.version=v;const f=o.get(d);f&&e.remove(f),o.set(d,m)}function u(d){const h=o.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function WN(t,e,n){let r;function i(h){r=h}let o,s;function a(h){o=h.type,s=h.bytesPerElement}function l(h,p){t.drawElements(r,p,o,h*s),n.update(p,r,1)}function c(h,p,g){g!==0&&(t.drawElementsInstanced(r,p,o,h*s,g),n.update(p,r,g))}function u(h,p,g){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<g;m++)this.render(h[m]/s,p[m]);else{v.multiDrawElementsWEBGL(r,p,0,o,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];n.update(m,r,1)}}function d(h,p,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/s,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(r,p,0,o,h,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y];for(let y=0;y<v.length;y++)n.update(f,r,v[y])}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function $N(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(o,s,a){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=a*(o/3);break;case t.LINES:n.lines+=a*(o/2);break;case t.LINE_STRIP:n.lines+=a*(o-1);break;case t.LINE_LOOP:n.lines+=a*o;break;case t.POINTS:n.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:i,update:r}}function jN(t,e,n){const r=new WeakMap,i=new qt;function o(s,a,l){const c=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=r.get(a);if(h===void 0||h.count!==d){let S=function(){R.dispose(),r.delete(a),a.removeEventListener("dispose",S)};var p=S;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let C=a.attributes.position.count*x,T=1;C>e.maxTextureSize&&(T=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const M=new Float32Array(C*T*4*d),R=new ow(M,C,T,d);R.type=Ti,R.needsUpdate=!0;const E=x*4;for(let I=0;I<d;I++){const V=f[I],L=y[I],W=_[I],G=C*T*4*I;for(let ee=0;ee<V.count;ee++){const Z=ee*E;g===!0&&(i.fromBufferAttribute(V,ee),M[G+Z+0]=i.x,M[G+Z+1]=i.y,M[G+Z+2]=i.z,M[G+Z+3]=0),v===!0&&(i.fromBufferAttribute(L,ee),M[G+Z+4]=i.x,M[G+Z+5]=i.y,M[G+Z+6]=i.z,M[G+Z+7]=0),m===!0&&(i.fromBufferAttribute(W,ee),M[G+Z+8]=i.x,M[G+Z+9]=i.y,M[G+Z+10]=i.z,M[G+Z+11]=W.itemSize===4?i.w:1)}}h={count:d,texture:R,size:new it(C,T)},r.set(a,h),a.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",v),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:o}}function XN(t,e,n,r){let i=new WeakMap;function o(l){const c=r.render.frame,u=l.geometry,d=e.get(l,u);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;i.get(h)!==c&&(h.update(),i.set(h,c))}return d}function s(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:s}}class gw extends Zt{constructor(e,n,r,i,o,s,a,l,c,u){if(u=u!==void 0?u:bs,u!==bs&&u!==sl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&u===bs&&(r=zs),r===void 0&&u===sl&&(r=wl),super(null,i,o,s,a,l,u,r,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:Zn,this.minFilter=l!==void 0?l:Zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const vw=new Zt,yw=new gw(1,1);yw.compareFunction=nw;const _w=new ow,xw=new IL,Sw=new fw,Ky=[],Zy=[],Qy=new Float32Array(16),Jy=new Float32Array(9),e_=new Float32Array(4);function Zs(t,e,n){const r=t[0];if(r<=0||r>0)return t;const i=e*n;let o=Ky[i];if(o===void 0&&(o=new Float32Array(i),Ky[i]=o),e!==0){r.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=n,t[s].toArray(o,a)}return o}function Ft(t,e){if(t.length!==e.length)return!1;for(let n=0,r=t.length;n<r;n++)if(t[n]!==e[n])return!1;return!0}function zt(t,e){for(let n=0,r=e.length;n<r;n++)t[n]=e[n]}function qd(t,e){let n=Zy[e];n===void 0&&(n=new Int32Array(e),Zy[e]=n);for(let r=0;r!==e;++r)n[r]=t.allocateTextureUnit();return n}function YN(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function qN(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2fv(this.addr,e),zt(n,e)}}function KN(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ft(n,e))return;t.uniform3fv(this.addr,e),zt(n,e)}}function ZN(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4fv(this.addr,e),zt(n,e)}}function QN(t,e){const n=this.cache,r=e.elements;if(r===void 0){if(Ft(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),zt(n,e)}else{if(Ft(n,r))return;e_.set(r),t.uniformMatrix2fv(this.addr,!1,e_),zt(n,r)}}function JN(t,e){const n=this.cache,r=e.elements;if(r===void 0){if(Ft(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),zt(n,e)}else{if(Ft(n,r))return;Jy.set(r),t.uniformMatrix3fv(this.addr,!1,Jy),zt(n,r)}}function eU(t,e){const n=this.cache,r=e.elements;if(r===void 0){if(Ft(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),zt(n,e)}else{if(Ft(n,r))return;Qy.set(r),t.uniformMatrix4fv(this.addr,!1,Qy),zt(n,r)}}function tU(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function nU(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2iv(this.addr,e),zt(n,e)}}function rU(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ft(n,e))return;t.uniform3iv(this.addr,e),zt(n,e)}}function iU(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4iv(this.addr,e),zt(n,e)}}function oU(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function sU(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ft(n,e))return;t.uniform2uiv(this.addr,e),zt(n,e)}}function aU(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ft(n,e))return;t.uniform3uiv(this.addr,e),zt(n,e)}}function lU(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ft(n,e))return;t.uniform4uiv(this.addr,e),zt(n,e)}}function cU(t,e,n){const r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(t.uniform1i(this.addr,i),r[0]=i);const o=this.type===t.SAMPLER_2D_SHADOW?yw:vw;n.setTexture2D(e||o,i)}function uU(t,e,n){const r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(t.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(e||xw,i)}function dU(t,e,n){const r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(t.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(e||Sw,i)}function fU(t,e,n){const r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(t.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(e||_w,i)}function hU(t){switch(t){case 5126:return YN;case 35664:return qN;case 35665:return KN;case 35666:return ZN;case 35674:return QN;case 35675:return JN;case 35676:return eU;case 5124:case 35670:return tU;case 35667:case 35671:return nU;case 35668:case 35672:return rU;case 35669:case 35673:return iU;case 5125:return oU;case 36294:return sU;case 36295:return aU;case 36296:return lU;case 35678:case 36198:case 36298:case 36306:case 35682:return cU;case 35679:case 36299:case 36307:return uU;case 35680:case 36300:case 36308:case 36293:return dU;case 36289:case 36303:case 36311:case 36292:return fU}}function pU(t,e){t.uniform1fv(this.addr,e)}function mU(t,e){const n=Zs(e,this.size,2);t.uniform2fv(this.addr,n)}function gU(t,e){const n=Zs(e,this.size,3);t.uniform3fv(this.addr,n)}function vU(t,e){const n=Zs(e,this.size,4);t.uniform4fv(this.addr,n)}function yU(t,e){const n=Zs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function _U(t,e){const n=Zs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function xU(t,e){const n=Zs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function SU(t,e){t.uniform1iv(this.addr,e)}function wU(t,e){t.uniform2iv(this.addr,e)}function MU(t,e){t.uniform3iv(this.addr,e)}function EU(t,e){t.uniform4iv(this.addr,e)}function TU(t,e){t.uniform1uiv(this.addr,e)}function bU(t,e){t.uniform2uiv(this.addr,e)}function CU(t,e){t.uniform3uiv(this.addr,e)}function AU(t,e){t.uniform4uiv(this.addr,e)}function RU(t,e,n){const r=this.cache,i=e.length,o=qd(n,i);Ft(r,o)||(t.uniform1iv(this.addr,o),zt(r,o));for(let s=0;s!==i;++s)n.setTexture2D(e[s]||vw,o[s])}function PU(t,e,n){const r=this.cache,i=e.length,o=qd(n,i);Ft(r,o)||(t.uniform1iv(this.addr,o),zt(r,o));for(let s=0;s!==i;++s)n.setTexture3D(e[s]||xw,o[s])}function LU(t,e,n){const r=this.cache,i=e.length,o=qd(n,i);Ft(r,o)||(t.uniform1iv(this.addr,o),zt(r,o));for(let s=0;s!==i;++s)n.setTextureCube(e[s]||Sw,o[s])}function IU(t,e,n){const r=this.cache,i=e.length,o=qd(n,i);Ft(r,o)||(t.uniform1iv(this.addr,o),zt(r,o));for(let s=0;s!==i;++s)n.setTexture2DArray(e[s]||_w,o[s])}function DU(t){switch(t){case 5126:return pU;case 35664:return mU;case 35665:return gU;case 35666:return vU;case 35674:return yU;case 35675:return _U;case 35676:return xU;case 5124:case 35670:return SU;case 35667:case 35671:return wU;case 35668:case 35672:return MU;case 35669:case 35673:return EU;case 5125:return TU;case 36294:return bU;case 36295:return CU;case 36296:return AU;case 35678:case 36198:case 36298:case 36306:case 35682:return RU;case 35679:case 36299:case 36307:return PU;case 35680:case 36300:case 36308:case 36293:return LU;case 36289:case 36303:case 36311:case 36292:return IU}}class NU{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=hU(n.type)}}class UU{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=DU(n.type)}}class kU{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const i=this.seq;for(let o=0,s=i.length;o!==s;++o){const a=i[o];a.setValue(e,n[a.id],r)}}}const vh=/(\w+)(\])?(\[|\.)?/g;function t_(t,e){t.seq.push(e),t.map[e.id]=e}function OU(t,e,n){const r=t.name,i=r.length;for(vh.lastIndex=0;;){const o=vh.exec(r),s=vh.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===i){t_(n,c===void 0?new NU(a,t,e):new UU(a,t,e));break}else{let d=n.map[a];d===void 0&&(d=new kU(a),t_(n,d)),n=d}}}class qc{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){const o=e.getActiveUniform(n,i),s=e.getUniformLocation(n,o.name);OU(o,s,this)}}setValue(e,n,r,i){const o=this.map[n];o!==void 0&&o.setValue(e,r,i)}setOptional(e,n,r){const i=n[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,n,r,i){for(let o=0,s=n.length;o!==s;++o){const a=n[o],l=r[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,n){const r=[];for(let i=0,o=e.length;i!==o;++i){const s=e[i];s.id in n&&r.push(s)}return r}}function n_(t,e,n){const r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),r}const FU=37297;let zU=0;function BU(t,e){const n=t.split(`
`),r=[],i=Math.max(e-6,0),o=Math.min(e+6,n.length);for(let s=i;s<o;s++){const a=s+1;r.push(`${a===e?">":" "} ${a}: ${n[s]}`)}return r.join(`
`)}function VU(t){const e=lt.getPrimaries(lt.workingColorSpace),n=lt.getPrimaries(t);let r;switch(e===n?r="":e===Fu&&n===Ou?r="LinearDisplayP3ToLinearSRGB":e===Ou&&n===Fu&&(r="LinearSRGBToLinearDisplayP3"),t){case Xi:case Xd:return[r,"LinearTransferOETF"];case $n:case vg:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[r,"LinearTransferOETF"]}}function r_(t,e,n){const r=t.getShaderParameter(e,t.COMPILE_STATUS),i=t.getShaderInfoLog(e).trim();if(r&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const s=parseInt(o[1]);return n.toUpperCase()+`

`+i+`

`+BU(t.getShaderSource(e),s)}else return i}function HU(t,e){const n=VU(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function GU(t,e){let n;switch(e){case q3:n="Linear";break;case K3:n="Reinhard";break;case Z3:n="OptimizedCineon";break;case Q3:n="ACESFilmic";break;case eL:n="AgX";break;case tL:n="Neutral";break;case J3:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function WU(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function $U(t){const e=[];for(const n in t){const r=t[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function jU(t,e){const n={},r=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){const o=t.getActiveAttrib(e,i),s=o.name;let a=1;o.type===t.FLOAT_MAT2&&(a=2),o.type===t.FLOAT_MAT3&&(a=3),o.type===t.FLOAT_MAT4&&(a=4),n[s]={type:o.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}function wa(t){return t!==""}function i_(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function o_(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const XU=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hp(t){return t.replace(XU,qU)}const YU=new Map;function qU(t,e){let n=He[e];if(n===void 0){const r=YU.get(e);if(r!==void 0)n=He[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Hp(n)}const KU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s_(t){return t.replace(KU,ZU)}function ZU(t,e,n,r){let i="";for(let o=parseInt(e);o<parseInt(n);o++)i+=r.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function a_(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function QU(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===jS?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===S3?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Br&&(e="SHADOWMAP_TYPE_VSM"),e}function JU(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Os:case Fs:e="ENVMAP_TYPE_CUBE";break;case $d:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e4(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Fs:e="ENVMAP_MODE_REFRACTION";break}return e}function t4(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case XS:e="ENVMAP_BLENDING_MULTIPLY";break;case X3:e="ENVMAP_BLENDING_MIX";break;case Y3:e="ENVMAP_BLENDING_ADD";break}return e}function n4(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:r,maxMip:n}}function r4(t,e,n,r){const i=t.getContext(),o=n.defines;let s=n.vertexShader,a=n.fragmentShader;const l=QU(n),c=JU(n),u=e4(n),d=t4(n),h=n4(n),p=WU(n),g=$U(o),v=i.createProgram();let m,f,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(wa).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(wa).join(`
`),f.length>0&&(f+=`
`)):(m=[a_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),f=[a_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ki?"#define TONE_MAPPING":"",n.toneMapping!==ki?He.tonemapping_pars_fragment:"",n.toneMapping!==ki?GU("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,HU("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(wa).join(`
`)),s=Hp(s),s=i_(s,n),s=o_(s,n),a=Hp(a),a=i_(a,n),a=o_(a,n),s=s_(s),a=s_(a),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",n.glslVersion===My?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===My?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=y+m+s,x=y+f+a,C=n_(i,i.VERTEX_SHADER,_),T=n_(i,i.FRAGMENT_SHADER,x);i.attachShader(v,C),i.attachShader(v,T),n.index0AttributeName!==void 0?i.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function M(I){if(t.debug.checkShaderErrors){const V=i.getProgramInfoLog(v).trim(),L=i.getShaderInfoLog(C).trim(),W=i.getShaderInfoLog(T).trim();let G=!0,ee=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,v,C,T);else{const Z=r_(i,C,"vertex"),P=r_(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+Z+`
`+P)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(L===""||W==="")&&(ee=!1);ee&&(I.diagnostics={runnable:G,programLog:V,vertexShader:{log:L,prefix:m},fragmentShader:{log:W,prefix:f}})}i.deleteShader(C),i.deleteShader(T),R=new qc(i,v),E=jU(i,v)}let R;this.getUniforms=function(){return R===void 0&&M(this),R};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,FU)),S},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=zU++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}let i4=0;class o4{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,i=this._getShaderStage(n),o=this._getShaderStage(r),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new s4(e),n.set(e,r)),r}}class s4{constructor(e){this.id=i4++,this.code=e,this.usedTimes=0}}function a4(t,e,n,r,i,o,s){const a=new sw,l=new o4,c=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,I,V,L){const W=V.fog,G=L.geometry,ee=E.isMeshStandardMaterial?V.environment:null,Z=(E.isMeshStandardMaterial?n:e).get(E.envMap||ee),P=Z&&Z.mapping===$d?Z.image.height:null,H=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=Y!==void 0?Y.length:0;let ye=0;G.morphAttributes.position!==void 0&&(ye=1),G.morphAttributes.normal!==void 0&&(ye=2),G.morphAttributes.color!==void 0&&(ye=3);let Ue,z,le,he;if(H){const Ke=wr[H];Ue=Ke.vertexShader,z=Ke.fragmentShader}else Ue=E.vertexShader,z=E.fragmentShader,l.update(E),le=l.getVertexShaderID(E),he=l.getFragmentShaderID(E);const ue=t.getRenderTarget(),Fe=L.isInstancedMesh===!0,De=L.isBatchedMesh===!0,O=!!E.map,Je=!!E.matcap,Ae=!!Z,We=!!E.aoMap,_e=!!E.lightMap,Te=!!E.bumpMap,Re=!!E.normalMap,Oe=!!E.displacementMap,Xe=!!E.emissiveMap,A=!!E.metalnessMap,w=!!E.roughnessMap,$=E.anisotropy>0,te=E.clearcoat>0,oe=E.dispersion>0,ie=E.iridescence>0,Ee=E.sheen>0,pe=E.transmission>0,fe=$&&!!E.anisotropyMap,Q=te&&!!E.clearcoatMap,D=te&&!!E.clearcoatNormalMap,ne=te&&!!E.clearcoatRoughnessMap,Se=ie&&!!E.iridescenceMap,de=ie&&!!E.iridescenceThicknessMap,se=Ee&&!!E.sheenColorMap,Le=Ee&&!!E.sheenRoughnessMap,ke=!!E.specularMap,Ie=!!E.specularColorMap,Pe=!!E.specularIntensityMap,N=pe&&!!E.transmissionMap,re=pe&&!!E.thicknessMap,J=!!E.gradientMap,me=!!E.alphaMap,xe=E.alphaTest>0,Ye=!!E.alphaHash,at=!!E.extensions;let dt=ki;E.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(dt=t.toneMapping);const Bt={shaderID:H,shaderType:E.type,shaderName:E.name,vertexShader:Ue,fragmentShader:z,defines:E.defines,customVertexShaderID:le,customFragmentShaderID:he,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:De,instancing:Fe,instancingColor:Fe&&L.instanceColor!==null,instancingMorph:Fe&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ue===null?t.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Xi,alphaToCoverage:!!E.alphaToCoverage,map:O,matcap:Je,envMap:Ae,envMapMode:Ae&&Z.mapping,envMapCubeUVHeight:P,aoMap:We,lightMap:_e,bumpMap:Te,normalMap:Re,displacementMap:h&&Oe,emissiveMap:Xe,normalMapObjectSpace:Re&&E.normalMapType===gL,normalMapTangentSpace:Re&&E.normalMapType===mL,metalnessMap:A,roughnessMap:w,anisotropy:$,anisotropyMap:fe,clearcoat:te,clearcoatMap:Q,clearcoatNormalMap:D,clearcoatRoughnessMap:ne,dispersion:oe,iridescence:ie,iridescenceMap:Se,iridescenceThicknessMap:de,sheen:Ee,sheenColorMap:se,sheenRoughnessMap:Le,specularMap:ke,specularColorMap:Ie,specularIntensityMap:Pe,transmission:pe,transmissionMap:N,thicknessMap:re,gradientMap:J,opaque:E.transparent===!1&&E.blending===Ts&&E.alphaToCoverage===!1,alphaMap:me,alphaTest:xe,alphaHash:Ye,combine:E.combine,mapUv:O&&v(E.map.channel),aoMapUv:We&&v(E.aoMap.channel),lightMapUv:_e&&v(E.lightMap.channel),bumpMapUv:Te&&v(E.bumpMap.channel),normalMapUv:Re&&v(E.normalMap.channel),displacementMapUv:Oe&&v(E.displacementMap.channel),emissiveMapUv:Xe&&v(E.emissiveMap.channel),metalnessMapUv:A&&v(E.metalnessMap.channel),roughnessMapUv:w&&v(E.roughnessMap.channel),anisotropyMapUv:fe&&v(E.anisotropyMap.channel),clearcoatMapUv:Q&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:D&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:se&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(E.sheenRoughnessMap.channel),specularMapUv:ke&&v(E.specularMap.channel),specularColorMapUv:Ie&&v(E.specularColorMap.channel),specularIntensityMapUv:Pe&&v(E.specularIntensityMap.channel),transmissionMapUv:N&&v(E.transmissionMap.channel),thicknessMapUv:re&&v(E.thicknessMap.channel),alphaMapUv:me&&v(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Re||$),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(O||me),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ye,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:dt,useLegacyLights:t._useLegacyLights,decodeVideoTexture:O&&E.map.isVideoTexture===!0&&lt.getTransfer(E.map.colorSpace)===pt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Wr,flipSided:E.side===Tn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:at&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:at&&E.extensions.multiDraw===!0&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Bt.vertexUv1s=c.has(1),Bt.vertexUv2s=c.has(2),Bt.vertexUv3s=c.has(3),c.clear(),Bt}function f(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)S.push(I),S.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(y(S,E),_(S,E),S.push(t.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function y(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function _(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),E.push(a.mask)}function x(E){const S=g[E.type];let I;if(S){const V=wr[S];I=$L.clone(V.uniforms)}else I=E.uniforms;return I}function C(E,S){let I;for(let V=0,L=u.length;V<L;V++){const W=u[V];if(W.cacheKey===S){I=W,++I.usedTimes;break}}return I===void 0&&(I=new r4(t,S,E,o),u.push(I)),I}function T(E){if(--E.usedTimes===0){const S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function M(E){l.remove(E)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:M,programs:u,dispose:R}}function l4(){let t=new WeakMap;function e(o){let s=t.get(o);return s===void 0&&(s={},t.set(o,s)),s}function n(o){t.delete(o)}function r(o,s,a){t.get(o)[s]=a}function i(){t=new WeakMap}return{get:e,remove:n,update:r,dispose:i}}function c4(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function l_(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function c_(){const t=[];let e=0;const n=[],r=[],i=[];function o(){e=0,n.length=0,r.length=0,i.length=0}function s(d,h,p,g,v,m){let f=t[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},t[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),e++,f}function a(d,h,p,g,v,m){const f=s(d,h,p,g,v,m);p.transmission>0?r.push(f):p.transparent===!0?i.push(f):n.push(f)}function l(d,h,p,g,v,m){const f=s(d,h,p,g,v,m);p.transmission>0?r.unshift(f):p.transparent===!0?i.unshift(f):n.unshift(f)}function c(d,h){n.length>1&&n.sort(d||c4),r.length>1&&r.sort(h||l_),i.length>1&&i.sort(h||l_)}function u(){for(let d=e,h=t.length;d<h;d++){const p=t[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:r,transparent:i,init:o,push:a,unshift:l,finish:u,sort:c}}function u4(){let t=new WeakMap;function e(r,i){const o=t.get(r);let s;return o===void 0?(s=new c_,t.set(r,[s])):i>=o.length?(s=new c_,o.push(s)):s=o[i],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function d4(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new X,color:new ct};break;case"SpotLight":n={position:new X,direction:new X,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new ct,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":n={color:new ct,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function f4(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let h4=0;function p4(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function m4(t){const e=new d4,n=f4(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new X);const i=new X,o=new Ot,s=new Ot;function a(c,u){let d=0,h=0,p=0;for(let I=0;I<9;I++)r.probe[I].set(0,0,0);let g=0,v=0,m=0,f=0,y=0,_=0,x=0,C=0,T=0,M=0,R=0;c.sort(p4);const E=u===!0?Math.PI:1;for(let I=0,V=c.length;I<V;I++){const L=c[I],W=L.color,G=L.intensity,ee=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=W.r*G*E,h+=W.g*G*E,p+=W.b*G*E;else if(L.isLightProbe){for(let P=0;P<9;P++)r.probe[P].addScaledVector(L.sh.coefficients[P],G);R++}else if(L.isDirectionalLight){const P=e.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity*E),L.castShadow){const H=L.shadow,Y=n.get(L);Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,r.directionalShadow[g]=Y,r.directionalShadowMap[g]=Z,r.directionalShadowMatrix[g]=L.shadow.matrix,_++}r.directional[g]=P,g++}else if(L.isSpotLight){const P=e.get(L);P.position.setFromMatrixPosition(L.matrixWorld),P.color.copy(W).multiplyScalar(G*E),P.distance=ee,P.coneCos=Math.cos(L.angle),P.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),P.decay=L.decay,r.spot[m]=P;const H=L.shadow;if(L.map&&(r.spotLightMap[T]=L.map,T++,H.updateMatrices(L),L.castShadow&&M++),r.spotLightMatrix[m]=H.matrix,L.castShadow){const Y=n.get(L);Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,r.spotShadow[m]=Y,r.spotShadowMap[m]=Z,C++}m++}else if(L.isRectAreaLight){const P=e.get(L);P.color.copy(W).multiplyScalar(G),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),r.rectArea[f]=P,f++}else if(L.isPointLight){const P=e.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity*E),P.distance=L.distance,P.decay=L.decay,L.castShadow){const H=L.shadow,Y=n.get(L);Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,r.pointShadow[v]=Y,r.pointShadowMap[v]=Z,r.pointShadowMatrix[v]=L.shadow.matrix,x++}r.point[v]=P,v++}else if(L.isHemisphereLight){const P=e.get(L);P.skyColor.copy(L.color).multiplyScalar(G*E),P.groundColor.copy(L.groundColor).multiplyScalar(G*E),r.hemi[y]=P,y++}}f>0&&(t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ge.LTC_FLOAT_1,r.rectAreaLTC2=ge.LTC_FLOAT_2):(r.rectAreaLTC1=ge.LTC_HALF_1,r.rectAreaLTC2=ge.LTC_HALF_2)),r.ambient[0]=d,r.ambient[1]=h,r.ambient[2]=p;const S=r.hash;(S.directionalLength!==g||S.pointLength!==v||S.spotLength!==m||S.rectAreaLength!==f||S.hemiLength!==y||S.numDirectionalShadows!==_||S.numPointShadows!==x||S.numSpotShadows!==C||S.numSpotMaps!==T||S.numLightProbes!==R)&&(r.directional.length=g,r.spot.length=m,r.rectArea.length=f,r.point.length=v,r.hemi.length=y,r.directionalShadow.length=_,r.directionalShadowMap.length=_,r.pointShadow.length=x,r.pointShadowMap.length=x,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=_,r.pointShadowMatrix.length=x,r.spotLightMatrix.length=C+T-M,r.spotLightMap.length=T,r.numSpotLightShadowsWithMaps=M,r.numLightProbes=R,S.directionalLength=g,S.pointLength=v,S.spotLength=m,S.rectAreaLength=f,S.hemiLength=y,S.numDirectionalShadows=_,S.numPointShadows=x,S.numSpotShadows=C,S.numSpotMaps=T,S.numLightProbes=R,r.version=h4++)}function l(c,u){let d=0,h=0,p=0,g=0,v=0;const m=u.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const _=c[f];if(_.isDirectionalLight){const x=r.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(_.isSpotLight){const x=r.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const x=r.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),s.identity(),o.copy(_.matrixWorld),o.premultiply(m),s.extractRotation(o),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),g++}else if(_.isPointLight){const x=r.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){const x=r.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:r}}function u_(t){const e=new m4(t),n=[],r=[];function i(u){c.camera=u,n.length=0,r.length=0}function o(u){n.push(u)}function s(u){r.push(u)}function a(u){e.setup(n,u)}function l(u){e.setupView(n,u)}const c={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:s}}function g4(t){let e=new WeakMap;function n(i,o=0){const s=e.get(i);let a;return s===void 0?(a=new u_(t),e.set(i,[a])):o>=s.length?(a=new u_(t),s.push(a)):a=s[o],a}function r(){e=new WeakMap}return{get:n,dispose:r}}class v4 extends Yd{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hL,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class y4 extends Yd{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const _4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x4=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function S4(t,e,n){let r=new hw;const i=new it,o=new it,s=new qt,a=new v4({depthPacking:pL}),l=new y4,c={},u=n.maxTextureSize,d={[Bi]:Tn,[Tn]:Bi,[Wr]:Wr},h=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:_4,fragmentShader:x4}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ao;g.setAttribute("position",new Lr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new hr(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jS;let f=this.type;this.render=function(T,M,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=t.getRenderTarget(),S=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),V=t.state;V.setBlending(Ui),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const L=f!==Br&&this.type===Br,W=f===Br&&this.type!==Br;for(let G=0,ee=T.length;G<ee;G++){const Z=T[G],P=Z.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);const H=P.getFrameExtents();if(i.multiply(H),o.copy(P.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(o.x=Math.floor(u/H.x),i.x=o.x*H.x,P.mapSize.x=o.x),i.y>u&&(o.y=Math.floor(u/H.y),i.y=o.y*H.y,P.mapSize.y=o.y)),P.map===null||L===!0||W===!0){const ae=this.type!==Br?{minFilter:Zn,magFilter:Zn}:{};P.map!==null&&P.map.dispose(),P.map=new To(i.x,i.y,ae),P.map.texture.name=Z.name+".shadowMap",P.camera.updateProjectionMatrix()}t.setRenderTarget(P.map),t.clear();const Y=P.getViewportCount();for(let ae=0;ae<Y;ae++){const ye=P.getViewport(ae);s.set(o.x*ye.x,o.y*ye.y,o.x*ye.z,o.y*ye.w),V.viewport(s),P.updateMatrices(Z,ae),r=P.getFrustum(),x(M,R,P.camera,Z,this.type)}P.isPointLightShadow!==!0&&this.type===Br&&y(P,R),P.needsUpdate=!1}f=this.type,m.needsUpdate=!1,t.setRenderTarget(E,S,I)};function y(T,M){const R=e.update(v);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new To(i.x,i.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(M,null,R,h,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(M,null,R,p,v,null)}function _(T,M,R,E){let S=null;const I=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)S=I;else if(S=R.isPointLight===!0?l:a,t.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){const V=S.uuid,L=M.uuid;let W=c[V];W===void 0&&(W={},c[V]=W);let G=W[L];G===void 0&&(G=S.clone(),W[L]=G,M.addEventListener("dispose",C)),S=G}if(S.visible=M.visible,S.wireframe=M.wireframe,E===Br?S.side=M.shadowSide!==null?M.shadowSide:M.side:S.side=M.shadowSide!==null?M.shadowSide:d[M.side],S.alphaMap=M.alphaMap,S.alphaTest=M.alphaTest,S.map=M.map,S.clipShadows=M.clipShadows,S.clippingPlanes=M.clippingPlanes,S.clipIntersection=M.clipIntersection,S.displacementMap=M.displacementMap,S.displacementScale=M.displacementScale,S.displacementBias=M.displacementBias,S.wireframeLinewidth=M.wireframeLinewidth,S.linewidth=M.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const V=t.properties.get(S);V.light=R}return S}function x(T,M,R,E,S){if(T.visible===!1)return;if(T.layers.test(M.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Br)&&(!T.frustumCulled||r.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const L=e.update(T),W=T.material;if(Array.isArray(W)){const G=L.groups;for(let ee=0,Z=G.length;ee<Z;ee++){const P=G[ee],H=W[P.materialIndex];if(H&&H.visible){const Y=_(T,H,E,S);T.onBeforeShadow(t,T,M,R,L,Y,P),t.renderBufferDirect(R,null,L,Y,T,P),T.onAfterShadow(t,T,M,R,L,Y,P)}}}else if(W.visible){const G=_(T,W,E,S);T.onBeforeShadow(t,T,M,R,L,G,null),t.renderBufferDirect(R,null,L,G,T,null),T.onAfterShadow(t,T,M,R,L,G,null)}}const V=T.children;for(let L=0,W=V.length;L<W;L++)x(V[L],M,R,E,S)}function C(T){T.target.removeEventListener("dispose",C);for(const R in c){const E=c[R],S=T.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}function w4(t){function e(){let N=!1;const re=new qt;let J=null;const me=new qt(0,0,0,0);return{setMask:function(xe){J!==xe&&!N&&(t.colorMask(xe,xe,xe,xe),J=xe)},setLocked:function(xe){N=xe},setClear:function(xe,Ye,at,dt,Bt){Bt===!0&&(xe*=dt,Ye*=dt,at*=dt),re.set(xe,Ye,at,dt),me.equals(re)===!1&&(t.clearColor(xe,Ye,at,dt),me.copy(re))},reset:function(){N=!1,J=null,me.set(-1,0,0,0)}}}function n(){let N=!1,re=null,J=null,me=null;return{setTest:function(xe){xe?he(t.DEPTH_TEST):ue(t.DEPTH_TEST)},setMask:function(xe){re!==xe&&!N&&(t.depthMask(xe),re=xe)},setFunc:function(xe){if(J!==xe){switch(xe){case B3:t.depthFunc(t.NEVER);break;case V3:t.depthFunc(t.ALWAYS);break;case H3:t.depthFunc(t.LESS);break;case Uu:t.depthFunc(t.LEQUAL);break;case G3:t.depthFunc(t.EQUAL);break;case W3:t.depthFunc(t.GEQUAL);break;case $3:t.depthFunc(t.GREATER);break;case j3:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}J=xe}},setLocked:function(xe){N=xe},setClear:function(xe){me!==xe&&(t.clearDepth(xe),me=xe)},reset:function(){N=!1,re=null,J=null,me=null}}}function r(){let N=!1,re=null,J=null,me=null,xe=null,Ye=null,at=null,dt=null,Bt=null;return{setTest:function(Ke){N||(Ke?he(t.STENCIL_TEST):ue(t.STENCIL_TEST))},setMask:function(Ke){re!==Ke&&!N&&(t.stencilMask(Ke),re=Ke)},setFunc:function(Ke,vn,Nt){(J!==Ke||me!==vn||xe!==Nt)&&(t.stencilFunc(Ke,vn,Nt),J=Ke,me=vn,xe=Nt)},setOp:function(Ke,vn,Nt){(Ye!==Ke||at!==vn||dt!==Nt)&&(t.stencilOp(Ke,vn,Nt),Ye=Ke,at=vn,dt=Nt)},setLocked:function(Ke){N=Ke},setClear:function(Ke){Bt!==Ke&&(t.clearStencil(Ke),Bt=Ke)},reset:function(){N=!1,re=null,J=null,me=null,xe=null,Ye=null,at=null,dt=null,Bt=null}}}const i=new e,o=new n,s=new r,a=new WeakMap,l=new WeakMap;let c={},u={},d=new WeakMap,h=[],p=null,g=!1,v=null,m=null,f=null,y=null,_=null,x=null,C=null,T=new ct(0,0,0),M=0,R=!1,E=null,S=null,I=null,V=null,L=null;const W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ee=0;const Z=t.getParameter(t.VERSION);Z.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=ee>=1):Z.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=ee>=2);let P=null,H={};const Y=t.getParameter(t.SCISSOR_BOX),ae=t.getParameter(t.VIEWPORT),ye=new qt().fromArray(Y),Ue=new qt().fromArray(ae);function z(N,re,J,me){const xe=new Uint8Array(4),Ye=t.createTexture();t.bindTexture(N,Ye),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let at=0;at<J;at++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(re,0,t.RGBA,1,1,me,0,t.RGBA,t.UNSIGNED_BYTE,xe):t.texImage2D(re+at,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,xe);return Ye}const le={};le[t.TEXTURE_2D]=z(t.TEXTURE_2D,t.TEXTURE_2D,1),le[t.TEXTURE_CUBE_MAP]=z(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[t.TEXTURE_2D_ARRAY]=z(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),le[t.TEXTURE_3D]=z(t.TEXTURE_3D,t.TEXTURE_3D,1,1),i.setClear(0,0,0,1),o.setClear(1),s.setClear(0),he(t.DEPTH_TEST),o.setFunc(Uu),Te(!1),Re($0),he(t.CULL_FACE),We(Ui);function he(N){c[N]!==!0&&(t.enable(N),c[N]=!0)}function ue(N){c[N]!==!1&&(t.disable(N),c[N]=!1)}function Fe(N,re){return u[N]!==re?(t.bindFramebuffer(N,re),u[N]=re,N===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=re),N===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=re),!0):!1}function De(N,re){let J=h,me=!1;if(N){J=d.get(re),J===void 0&&(J=[],d.set(re,J));const xe=N.textures;if(J.length!==xe.length||J[0]!==t.COLOR_ATTACHMENT0){for(let Ye=0,at=xe.length;Ye<at;Ye++)J[Ye]=t.COLOR_ATTACHMENT0+Ye;J.length=xe.length,me=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,me=!0);me&&t.drawBuffers(J)}function O(N){return p!==N?(t.useProgram(N),p=N,!0):!1}const Je={[oo]:t.FUNC_ADD,[M3]:t.FUNC_SUBTRACT,[E3]:t.FUNC_REVERSE_SUBTRACT};Je[T3]=t.MIN,Je[b3]=t.MAX;const Ae={[C3]:t.ZERO,[A3]:t.ONE,[R3]:t.SRC_COLOR,[Up]:t.SRC_ALPHA,[U3]:t.SRC_ALPHA_SATURATE,[D3]:t.DST_COLOR,[L3]:t.DST_ALPHA,[P3]:t.ONE_MINUS_SRC_COLOR,[kp]:t.ONE_MINUS_SRC_ALPHA,[N3]:t.ONE_MINUS_DST_COLOR,[I3]:t.ONE_MINUS_DST_ALPHA,[k3]:t.CONSTANT_COLOR,[O3]:t.ONE_MINUS_CONSTANT_COLOR,[F3]:t.CONSTANT_ALPHA,[z3]:t.ONE_MINUS_CONSTANT_ALPHA};function We(N,re,J,me,xe,Ye,at,dt,Bt,Ke){if(N===Ui){g===!0&&(ue(t.BLEND),g=!1);return}if(g===!1&&(he(t.BLEND),g=!0),N!==w3){if(N!==v||Ke!==R){if((m!==oo||_!==oo)&&(t.blendEquation(t.FUNC_ADD),m=oo,_=oo),Ke)switch(N){case Ts:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case j0:t.blendFunc(t.ONE,t.ONE);break;case X0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Y0:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ts:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case j0:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case X0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Y0:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}f=null,y=null,x=null,C=null,T.set(0,0,0),M=0,v=N,R=Ke}return}xe=xe||re,Ye=Ye||J,at=at||me,(re!==m||xe!==_)&&(t.blendEquationSeparate(Je[re],Je[xe]),m=re,_=xe),(J!==f||me!==y||Ye!==x||at!==C)&&(t.blendFuncSeparate(Ae[J],Ae[me],Ae[Ye],Ae[at]),f=J,y=me,x=Ye,C=at),(dt.equals(T)===!1||Bt!==M)&&(t.blendColor(dt.r,dt.g,dt.b,Bt),T.copy(dt),M=Bt),v=N,R=!1}function _e(N,re){N.side===Wr?ue(t.CULL_FACE):he(t.CULL_FACE);let J=N.side===Tn;re&&(J=!J),Te(J),N.blending===Ts&&N.transparent===!1?We(Ui):We(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),i.setMask(N.colorWrite);const me=N.stencilWrite;s.setTest(me),me&&(s.setMask(N.stencilWriteMask),s.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),s.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Xe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?he(t.SAMPLE_ALPHA_TO_COVERAGE):ue(t.SAMPLE_ALPHA_TO_COVERAGE)}function Te(N){E!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),E=N)}function Re(N){N!==_3?(he(t.CULL_FACE),N!==S&&(N===$0?t.cullFace(t.BACK):N===x3?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ue(t.CULL_FACE),S=N}function Oe(N){N!==I&&(G&&t.lineWidth(N),I=N)}function Xe(N,re,J){N?(he(t.POLYGON_OFFSET_FILL),(V!==re||L!==J)&&(t.polygonOffset(re,J),V=re,L=J)):ue(t.POLYGON_OFFSET_FILL)}function A(N){N?he(t.SCISSOR_TEST):ue(t.SCISSOR_TEST)}function w(N){N===void 0&&(N=t.TEXTURE0+W-1),P!==N&&(t.activeTexture(N),P=N)}function $(N,re,J){J===void 0&&(P===null?J=t.TEXTURE0+W-1:J=P);let me=H[J];me===void 0&&(me={type:void 0,texture:void 0},H[J]=me),(me.type!==N||me.texture!==re)&&(P!==J&&(t.activeTexture(J),P=J),t.bindTexture(N,re||le[N]),me.type=N,me.texture=re)}function te(){const N=H[P];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function oe(){try{t.compressedTexImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{t.compressedTexImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{t.texSubImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{t.texSubImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function D(){try{t.texStorage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{t.texStorage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{t.texImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function de(){try{t.texImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(N){ye.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),ye.copy(N))}function Le(N){Ue.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),Ue.copy(N))}function ke(N,re){let J=l.get(re);J===void 0&&(J=new WeakMap,l.set(re,J));let me=J.get(N);me===void 0&&(me=t.getUniformBlockIndex(re,N.name),J.set(N,me))}function Ie(N,re){const me=l.get(re).get(N);a.get(re)!==me&&(t.uniformBlockBinding(re,me,N.__bindingPointIndex),a.set(re,me))}function Pe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),c={},P=null,H={},u={},d=new WeakMap,h=[],p=null,g=!1,v=null,m=null,f=null,y=null,_=null,x=null,C=null,T=new ct(0,0,0),M=0,R=!1,E=null,S=null,I=null,V=null,L=null,ye.set(0,0,t.canvas.width,t.canvas.height),Ue.set(0,0,t.canvas.width,t.canvas.height),i.reset(),o.reset(),s.reset()}return{buffers:{color:i,depth:o,stencil:s},enable:he,disable:ue,bindFramebuffer:Fe,drawBuffers:De,useProgram:O,setBlending:We,setMaterial:_e,setFlipSided:Te,setCullFace:Re,setLineWidth:Oe,setPolygonOffset:Xe,setScissorTest:A,activeTexture:w,bindTexture:$,unbindTexture:te,compressedTexImage2D:oe,compressedTexImage3D:ie,texImage2D:Se,texImage3D:de,updateUBOMapping:ke,uniformBlockBinding:Ie,texStorage2D:D,texStorage3D:ne,texSubImage2D:Ee,texSubImage3D:pe,compressedTexSubImage2D:fe,compressedTexSubImage3D:Q,scissor:se,viewport:Le,reset:Pe}}function M4(t,e,n,r,i,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap;let d;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return p?new OffscreenCanvas(A,w):al("canvas")}function v(A,w,$){let te=1;const oe=Xe(A);if((oe.width>$||oe.height>$)&&(te=$/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const ie=Math.floor(te*oe.width),Ee=Math.floor(te*oe.height);d===void 0&&(d=g(ie,Ee));const pe=w?g(ie,Ee):d;return pe.width=ie,pe.height=Ee,pe.getContext("2d").drawImage(A,0,0,ie,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ie+"x"+Ee+")."),pe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),A;return A}function m(A){return A.generateMipmaps&&A.minFilter!==Zn&&A.minFilter!==fn}function f(A){t.generateMipmap(A)}function y(A,w,$,te,oe=!1){if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ie=w;if(w===t.RED&&($===t.FLOAT&&(ie=t.R32F),$===t.HALF_FLOAT&&(ie=t.R16F),$===t.UNSIGNED_BYTE&&(ie=t.R8)),w===t.RED_INTEGER&&($===t.UNSIGNED_BYTE&&(ie=t.R8UI),$===t.UNSIGNED_SHORT&&(ie=t.R16UI),$===t.UNSIGNED_INT&&(ie=t.R32UI),$===t.BYTE&&(ie=t.R8I),$===t.SHORT&&(ie=t.R16I),$===t.INT&&(ie=t.R32I)),w===t.RG&&($===t.FLOAT&&(ie=t.RG32F),$===t.HALF_FLOAT&&(ie=t.RG16F),$===t.UNSIGNED_BYTE&&(ie=t.RG8)),w===t.RG_INTEGER&&($===t.UNSIGNED_BYTE&&(ie=t.RG8UI),$===t.UNSIGNED_SHORT&&(ie=t.RG16UI),$===t.UNSIGNED_INT&&(ie=t.RG32UI),$===t.BYTE&&(ie=t.RG8I),$===t.SHORT&&(ie=t.RG16I),$===t.INT&&(ie=t.RG32I)),w===t.RGB&&$===t.UNSIGNED_INT_5_9_9_9_REV&&(ie=t.RGB9_E5),w===t.RGBA){const Ee=oe?ku:lt.getTransfer(te);$===t.FLOAT&&(ie=t.RGBA32F),$===t.HALF_FLOAT&&(ie=t.RGBA16F),$===t.UNSIGNED_BYTE&&(ie=Ee===pt?t.SRGB8_ALPHA8:t.RGBA8),$===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),$===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Zn&&A.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function x(A){const w=A.target;w.removeEventListener("dispose",x),T(w),w.isVideoTexture&&u.delete(w)}function C(A){const w=A.target;w.removeEventListener("dispose",C),R(w)}function T(A){const w=r.get(A);if(w.__webglInit===void 0)return;const $=A.source,te=h.get($);if(te){const oe=te[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(A),Object.keys(te).length===0&&h.delete($)}r.remove(A)}function M(A){const w=r.get(A);t.deleteTexture(w.__webglTexture);const $=A.source,te=h.get($);delete te[w.__cacheKey],s.memory.textures--}function R(A){const w=r.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let oe=0;oe<w.__webglFramebuffer[te].length;oe++)t.deleteFramebuffer(w.__webglFramebuffer[te][oe]);else t.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)t.deleteFramebuffer(w.__webglFramebuffer[te]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const $=A.textures;for(let te=0,oe=$.length;te<oe;te++){const ie=r.get($[te]);ie.__webglTexture&&(t.deleteTexture(ie.__webglTexture),s.memory.textures--),r.remove($[te])}r.remove(A)}let E=0;function S(){E=0}function I(){const A=E;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),E+=1,A}function V(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function L(A,w){const $=r.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.version>0&&$.__version!==A.version){const te=A.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ye($,A,w);return}}n.bindTexture(t.TEXTURE_2D,$.__webglTexture,t.TEXTURE0+w)}function W(A,w){const $=r.get(A);if(A.version>0&&$.__version!==A.version){ye($,A,w);return}n.bindTexture(t.TEXTURE_2D_ARRAY,$.__webglTexture,t.TEXTURE0+w)}function G(A,w){const $=r.get(A);if(A.version>0&&$.__version!==A.version){ye($,A,w);return}n.bindTexture(t.TEXTURE_3D,$.__webglTexture,t.TEXTURE0+w)}function ee(A,w){const $=r.get(A);if(A.version>0&&$.__version!==A.version){Ue($,A,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+w)}const Z={[zp]:t.REPEAT,[ho]:t.CLAMP_TO_EDGE,[Bp]:t.MIRRORED_REPEAT},P={[Zn]:t.NEAREST,[nL]:t.NEAREST_MIPMAP_NEAREST,[sc]:t.NEAREST_MIPMAP_LINEAR,[fn]:t.LINEAR,[Bf]:t.LINEAR_MIPMAP_NEAREST,[po]:t.LINEAR_MIPMAP_LINEAR},H={[vL]:t.NEVER,[ML]:t.ALWAYS,[yL]:t.LESS,[nw]:t.LEQUAL,[_L]:t.EQUAL,[wL]:t.GEQUAL,[xL]:t.GREATER,[SL]:t.NOTEQUAL};function Y(A,w){if(w.type===Ti&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===Bf||w.magFilter===sc||w.magFilter===po||w.minFilter===fn||w.minFilter===Bf||w.minFilter===sc||w.minFilter===po)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,Z[w.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,Z[w.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,Z[w.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,P[w.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,P[w.minFilter]),w.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,H[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Zn||w.minFilter!==sc&&w.minFilter!==po||w.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function ae(A,w){let $=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",x));const te=w.source;let oe=h.get(te);oe===void 0&&(oe={},h.set(te,oe));const ie=V(w);if(ie!==A.__cacheKey){oe[ie]===void 0&&(oe[ie]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,$=!0),oe[ie].usedTimes++;const Ee=oe[A.__cacheKey];Ee!==void 0&&(oe[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(w)),A.__cacheKey=ie,A.__webglTexture=oe[ie].texture}return $}function ye(A,w,$){let te=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=t.TEXTURE_3D);const oe=ae(A,w),ie=w.source;n.bindTexture(te,A.__webglTexture,t.TEXTURE0+$);const Ee=r.get(ie);if(ie.version!==Ee.__version||oe===!0){n.activeTexture(t.TEXTURE0+$);const pe=lt.getPrimaries(lt.workingColorSpace),fe=w.colorSpace===Si?null:lt.getPrimaries(w.colorSpace),Q=w.colorSpace===Si||pe===fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let D=v(w.image,!1,i.maxTextureSize);D=Oe(w,D);const ne=o.convert(w.format,w.colorSpace),Se=o.convert(w.type);let de=y(w.internalFormat,ne,Se,w.colorSpace,w.isVideoTexture);Y(te,w);let se;const Le=w.mipmaps,ke=w.isVideoTexture!==!0,Ie=Ee.__version===void 0||oe===!0,Pe=ie.dataReady,N=_(w,D);if(w.isDepthTexture)de=t.DEPTH_COMPONENT16,w.type===Ti?de=t.DEPTH_COMPONENT32F:w.type===zs?de=t.DEPTH_COMPONENT24:w.type===wl&&(de=t.DEPTH24_STENCIL8),Ie&&(ke?n.texStorage2D(t.TEXTURE_2D,1,de,D.width,D.height):n.texImage2D(t.TEXTURE_2D,0,de,D.width,D.height,0,ne,Se,null));else if(w.isDataTexture)if(Le.length>0){ke&&Ie&&n.texStorage2D(t.TEXTURE_2D,N,de,Le[0].width,Le[0].height);for(let re=0,J=Le.length;re<J;re++)se=Le[re],ke?Pe&&n.texSubImage2D(t.TEXTURE_2D,re,0,0,se.width,se.height,ne,Se,se.data):n.texImage2D(t.TEXTURE_2D,re,de,se.width,se.height,0,ne,Se,se.data);w.generateMipmaps=!1}else ke?(Ie&&n.texStorage2D(t.TEXTURE_2D,N,de,D.width,D.height),Pe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,D.width,D.height,ne,Se,D.data)):n.texImage2D(t.TEXTURE_2D,0,de,D.width,D.height,0,ne,Se,D.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ke&&Ie&&n.texStorage3D(t.TEXTURE_2D_ARRAY,N,de,Le[0].width,Le[0].height,D.depth);for(let re=0,J=Le.length;re<J;re++)se=Le[re],w.format!==Tr?ne!==null?ke?Pe&&n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,se.width,se.height,D.depth,ne,se.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,re,de,se.width,se.height,D.depth,0,se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?Pe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,re,0,0,0,se.width,se.height,D.depth,ne,Se,se.data):n.texImage3D(t.TEXTURE_2D_ARRAY,re,de,se.width,se.height,D.depth,0,ne,Se,se.data)}else{ke&&Ie&&n.texStorage2D(t.TEXTURE_2D,N,de,Le[0].width,Le[0].height);for(let re=0,J=Le.length;re<J;re++)se=Le[re],w.format!==Tr?ne!==null?ke?Pe&&n.compressedTexSubImage2D(t.TEXTURE_2D,re,0,0,se.width,se.height,ne,se.data):n.compressedTexImage2D(t.TEXTURE_2D,re,de,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?Pe&&n.texSubImage2D(t.TEXTURE_2D,re,0,0,se.width,se.height,ne,Se,se.data):n.texImage2D(t.TEXTURE_2D,re,de,se.width,se.height,0,ne,Se,se.data)}else if(w.isDataArrayTexture)ke?(Ie&&n.texStorage3D(t.TEXTURE_2D_ARRAY,N,de,D.width,D.height,D.depth),Pe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ne,Se,D.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,de,D.width,D.height,D.depth,0,ne,Se,D.data);else if(w.isData3DTexture)ke?(Ie&&n.texStorage3D(t.TEXTURE_3D,N,de,D.width,D.height,D.depth),Pe&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ne,Se,D.data)):n.texImage3D(t.TEXTURE_3D,0,de,D.width,D.height,D.depth,0,ne,Se,D.data);else if(w.isFramebufferTexture){if(Ie)if(ke)n.texStorage2D(t.TEXTURE_2D,N,de,D.width,D.height);else{let re=D.width,J=D.height;for(let me=0;me<N;me++)n.texImage2D(t.TEXTURE_2D,me,de,re,J,0,ne,Se,null),re>>=1,J>>=1}}else if(Le.length>0){if(ke&&Ie){const re=Xe(Le[0]);n.texStorage2D(t.TEXTURE_2D,N,de,re.width,re.height)}for(let re=0,J=Le.length;re<J;re++)se=Le[re],ke?Pe&&n.texSubImage2D(t.TEXTURE_2D,re,0,0,ne,Se,se):n.texImage2D(t.TEXTURE_2D,re,de,ne,Se,se);w.generateMipmaps=!1}else if(ke){if(Ie){const re=Xe(D);n.texStorage2D(t.TEXTURE_2D,N,de,re.width,re.height)}Pe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ne,Se,D)}else n.texImage2D(t.TEXTURE_2D,0,de,ne,Se,D);m(w)&&f(te),Ee.__version=ie.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Ue(A,w,$){if(w.image.length!==6)return;const te=ae(A,w),oe=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+$);const ie=r.get(oe);if(oe.version!==ie.__version||te===!0){n.activeTexture(t.TEXTURE0+$);const Ee=lt.getPrimaries(lt.workingColorSpace),pe=w.colorSpace===Si?null:lt.getPrimaries(w.colorSpace),fe=w.colorSpace===Si||Ee===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Q=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,ne=[];for(let J=0;J<6;J++)!Q&&!D?ne[J]=v(w.image[J],!0,i.maxCubemapSize):ne[J]=D?w.image[J].image:w.image[J],ne[J]=Oe(w,ne[J]);const Se=ne[0],de=o.convert(w.format,w.colorSpace),se=o.convert(w.type),Le=y(w.internalFormat,de,se,w.colorSpace),ke=w.isVideoTexture!==!0,Ie=ie.__version===void 0||te===!0,Pe=oe.dataReady;let N=_(w,Se);Y(t.TEXTURE_CUBE_MAP,w);let re;if(Q){ke&&Ie&&n.texStorage2D(t.TEXTURE_CUBE_MAP,N,Le,Se.width,Se.height);for(let J=0;J<6;J++){re=ne[J].mipmaps;for(let me=0;me<re.length;me++){const xe=re[me];w.format!==Tr?de!==null?ke?Pe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,0,0,xe.width,xe.height,de,xe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,Le,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,0,0,xe.width,xe.height,de,se,xe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,me,Le,xe.width,xe.height,0,de,se,xe.data)}}}else{if(re=w.mipmaps,ke&&Ie){re.length>0&&N++;const J=Xe(ne[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,N,Le,J.width,J.height)}for(let J=0;J<6;J++)if(D){ke?Pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ne[J].width,ne[J].height,de,se,ne[J].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Le,ne[J].width,ne[J].height,0,de,se,ne[J].data);for(let me=0;me<re.length;me++){const Ye=re[me].image[J].image;ke?Pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,0,0,Ye.width,Ye.height,de,se,Ye.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,Le,Ye.width,Ye.height,0,de,se,Ye.data)}}else{ke?Pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,de,se,ne[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Le,de,se,ne[J]);for(let me=0;me<re.length;me++){const xe=re[me];ke?Pe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,0,0,de,se,xe.image[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,me+1,Le,de,se,xe.image[J])}}}m(w)&&f(t.TEXTURE_CUBE_MAP),ie.__version=oe.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function z(A,w,$,te,oe,ie){const Ee=o.convert($.format,$.colorSpace),pe=o.convert($.type),fe=y($.internalFormat,Ee,pe,$.colorSpace);if(!r.get(w).__hasExternalTextures){const D=Math.max(1,w.width>>ie),ne=Math.max(1,w.height>>ie);oe===t.TEXTURE_3D||oe===t.TEXTURE_2D_ARRAY?n.texImage3D(oe,ie,fe,D,ne,w.depth,0,Ee,pe,null):n.texImage2D(oe,ie,fe,D,ne,0,Ee,pe,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),Te(w)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,oe,r.get($).__webglTexture,0,_e(w)):(oe===t.TEXTURE_2D||oe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,oe,r.get($).__webglTexture,ie),n.bindFramebuffer(t.FRAMEBUFFER,null)}function le(A,w,$){if(t.bindRenderbuffer(t.RENDERBUFFER,A),w.depthBuffer&&!w.stencilBuffer){let te=t.DEPTH_COMPONENT24;if($||Te(w)){const oe=w.depthTexture;oe&&oe.isDepthTexture&&(oe.type===Ti?te=t.DEPTH_COMPONENT32F:oe.type===zs&&(te=t.DEPTH_COMPONENT24));const ie=_e(w);Te(w)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ie,te,w.width,w.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,te,w.width,w.height)}else t.renderbufferStorage(t.RENDERBUFFER,te,w.width,w.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,A)}else if(w.depthBuffer&&w.stencilBuffer){const te=_e(w);$&&Te(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,te,t.DEPTH24_STENCIL8,w.width,w.height):Te(w)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,te,t.DEPTH24_STENCIL8,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,A)}else{const te=w.textures;for(let oe=0;oe<te.length;oe++){const ie=te[oe],Ee=o.convert(ie.format,ie.colorSpace),pe=o.convert(ie.type),fe=y(ie.internalFormat,Ee,pe,ie.colorSpace),Q=_e(w);$&&Te(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,fe,w.width,w.height):Te(w)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Q,fe,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,fe,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function he(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!r.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),L(w.depthTexture,0);const te=r.get(w.depthTexture).__webglTexture,oe=_e(w);if(w.depthTexture.format===bs)Te(w)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,te,0);else if(w.depthTexture.format===sl)Te(w)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ue(A){const w=r.get(A),$=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");he(w.__webglFramebuffer,A)}else if($){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]=t.createRenderbuffer(),le(w.__webglDepthbuffer[te],A,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=t.createRenderbuffer(),le(w.__webglDepthbuffer,A,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Fe(A,w,$){const te=r.get(A);w!==void 0&&z(te.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),$!==void 0&&ue(A)}function De(A){const w=A.texture,$=r.get(A),te=r.get(w);A.addEventListener("dispose",C);const oe=A.textures,ie=A.isWebGLCubeRenderTarget===!0,Ee=oe.length>1;if(Ee||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=w.version,s.memory.textures++),ie){$.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[pe]=[];for(let fe=0;fe<w.mipmaps.length;fe++)$.__webglFramebuffer[pe][fe]=t.createFramebuffer()}else $.__webglFramebuffer[pe]=t.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let pe=0;pe<w.mipmaps.length;pe++)$.__webglFramebuffer[pe]=t.createFramebuffer()}else $.__webglFramebuffer=t.createFramebuffer();if(Ee)for(let pe=0,fe=oe.length;pe<fe;pe++){const Q=r.get(oe[pe]);Q.__webglTexture===void 0&&(Q.__webglTexture=t.createTexture(),s.memory.textures++)}if(A.samples>0&&Te(A)===!1){$.__webglMultisampledFramebuffer=t.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let pe=0;pe<oe.length;pe++){const fe=oe[pe];$.__webglColorRenderbuffer[pe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,$.__webglColorRenderbuffer[pe]);const Q=o.convert(fe.format,fe.colorSpace),D=o.convert(fe.type),ne=y(fe.internalFormat,Q,D,fe.colorSpace,A.isXRRenderTarget===!0),Se=_e(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Se,ne,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,$.__webglColorRenderbuffer[pe])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&($.__webglDepthRenderbuffer=t.createRenderbuffer(),le($.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ie){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),Y(t.TEXTURE_CUBE_MAP,w);for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)z($.__webglFramebuffer[pe][fe],A,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,fe);else z($.__webglFramebuffer[pe],A,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(w)&&f(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ee){for(let pe=0,fe=oe.length;pe<fe;pe++){const Q=oe[pe],D=r.get(Q);n.bindTexture(t.TEXTURE_2D,D.__webglTexture),Y(t.TEXTURE_2D,Q),z($.__webglFramebuffer,A,Q,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,0),m(Q)&&f(t.TEXTURE_2D)}n.unbindTexture()}else{let pe=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(pe,te.__webglTexture),Y(pe,w),w.mipmaps&&w.mipmaps.length>0)for(let fe=0;fe<w.mipmaps.length;fe++)z($.__webglFramebuffer[fe],A,w,t.COLOR_ATTACHMENT0,pe,fe);else z($.__webglFramebuffer,A,w,t.COLOR_ATTACHMENT0,pe,0);m(w)&&f(pe),n.unbindTexture()}A.depthBuffer&&ue(A)}function O(A){const w=A.textures;for(let $=0,te=w.length;$<te;$++){const oe=w[$];if(m(oe)){const ie=A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,Ee=r.get(oe).__webglTexture;n.bindTexture(ie,Ee),f(ie),n.unbindTexture()}}}const Je=[],Ae=[];function We(A){if(A.samples>0){if(Te(A)===!1){const w=A.textures,$=A.width,te=A.height;let oe=t.COLOR_BUFFER_BIT;const ie=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=r.get(A),pe=w.length>1;if(pe)for(let fe=0;fe<w.length;fe++)n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(oe|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(oe|=t.STENCIL_BUFFER_BIT)),pe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[fe]);const Q=r.get(w[fe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Q,0)}t.blitFramebuffer(0,0,$,te,0,0,$,te,oe,t.NEAREST),l===!0&&(Je.length=0,Ae.length=0,Je.push(t.COLOR_ATTACHMENT0+fe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Je.push(ie),Ae.push(ie),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ae)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Je))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),pe)for(let fe=0;fe<w.length;fe++){n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[fe]);const Q=r.get(w[fe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,Q,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const w=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function _e(A){return Math.min(i.maxSamples,A.samples)}function Te(A){const w=r.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Re(A){const w=s.render.frame;u.get(A)!==w&&(u.set(A,w),A.update())}function Oe(A,w){const $=A.colorSpace,te=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||$!==Xi&&$!==Si&&(lt.getTransfer($)===pt?(te!==Tr||oe!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function Xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=S,this.setTexture2D=L,this.setTexture2DArray=W,this.setTexture3D=G,this.setTextureCube=ee,this.rebindTextures=Fe,this.setupRenderTarget=De,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Te}function E4(t,e){function n(r,i=Si){let o;const s=lt.getTransfer(i);if(r===Vi)return t.UNSIGNED_BYTE;if(r===ZS)return t.UNSIGNED_SHORT_4_4_4_4;if(r===QS)return t.UNSIGNED_SHORT_5_5_5_1;if(r===oL)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===rL)return t.BYTE;if(r===iL)return t.SHORT;if(r===qS)return t.UNSIGNED_SHORT;if(r===KS)return t.INT;if(r===zs)return t.UNSIGNED_INT;if(r===Ti)return t.FLOAT;if(r===jd)return t.HALF_FLOAT;if(r===sL)return t.ALPHA;if(r===aL)return t.RGB;if(r===Tr)return t.RGBA;if(r===lL)return t.LUMINANCE;if(r===cL)return t.LUMINANCE_ALPHA;if(r===bs)return t.DEPTH_COMPONENT;if(r===sl)return t.DEPTH_STENCIL;if(r===uL)return t.RED;if(r===JS)return t.RED_INTEGER;if(r===dL)return t.RG;if(r===ew)return t.RG_INTEGER;if(r===tw)return t.RGBA_INTEGER;if(r===Vf||r===Hf||r===Gf||r===Wf)if(s===pt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Vf)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Hf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Gf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Wf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Vf)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Hf)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Gf)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Wf)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===q0||r===K0||r===Z0||r===Q0)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===q0)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===K0)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Z0)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Q0)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===J0||r===ey||r===ty)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===J0||r===ey)return s===pt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ty)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ny||r===ry||r===iy||r===oy||r===sy||r===ay||r===ly||r===cy||r===uy||r===dy||r===fy||r===hy||r===py||r===my)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===ny)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ry)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===iy)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===oy)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===sy)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ay)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ly)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===cy)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===uy)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===dy)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===fy)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===hy)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===py)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===my)return s===pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$f||r===gy||r===vy)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===$f)return s===pt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===gy)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===vy)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===fL||r===yy||r===_y||r===xy)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===$f)return o.COMPRESSED_RED_RGTC1_EXT;if(r===yy)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_y)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===xy)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===wl?t.UNSIGNED_INT_24_8:t[r]!==void 0?t[r]:null}return{convert:n}}class T4 extends dr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ac extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b4={type:"move"};class yh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ac,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ac,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ac,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let i=null,o=null,s=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const v of e.hand.values()){const m=n.getJointPose(v,r),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=n.getPose(e.gripSpace,r),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=n.getPose(e.targetRaySpace,r),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b4)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new Ac;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const C4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class R4{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const i=new Zt,o=e.properties.get(i);o.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}render(e,n){if(this.texture!==null){if(this.mesh===null){const r=n.cameras[0].viewport,i=new Hi({vertexShader:C4,fragmentShader:A4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:r.z},depthHeight:{value:r.w}}});this.mesh=new hr(new bi(20,20),i)}e.render(this.mesh,n)}}reset(){this.texture=null,this.mesh=null}}class P4 extends Ks{constructor(e,n){super();const r=this;let i=null,o=1,s=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null;const v=new R4,m=n.getContextAttributes();let f=null,y=null;const _=[],x=[],C=new it;let T=null;const M=new dr;M.layers.enable(1),M.viewport=new qt;const R=new dr;R.layers.enable(2),R.viewport=new qt;const E=[M,R],S=new T4;S.layers.enable(1),S.layers.enable(2);let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let le=_[z];return le===void 0&&(le=new yh,_[z]=le),le.getTargetRaySpace()},this.getControllerGrip=function(z){let le=_[z];return le===void 0&&(le=new yh,_[z]=le),le.getGripSpace()},this.getHand=function(z){let le=_[z];return le===void 0&&(le=new yh,_[z]=le),le.getHandSpace()};function L(z){const le=x.indexOf(z.inputSource);if(le===-1)return;const he=_[le];he!==void 0&&(he.update(z.inputSource,z.frame,c||s),he.dispatchEvent({type:z.type,data:z.inputSource}))}function W(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",G);for(let z=0;z<_.length;z++){const le=x[z];le!==null&&(x[z]=null,_[z].disconnect(le))}I=null,V=null,v.reset(),e.setRenderTarget(f),p=null,h=null,d=null,i=null,y=null,Ue.stop(),r.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){o=z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(z){if(i=z,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",W),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),i.renderState.layers===void 0){const le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(i,n,le),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new To(p.framebufferWidth,p.framebufferHeight,{format:Tr,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,he=null,ue=null;m.depth&&(ue=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,le=m.stencil?sl:bs,he=m.stencil?wl:zs);const Fe={colorFormat:n.RGBA8,depthFormat:ue,scaleFactor:o};d=new XRWebGLBinding(i,n),h=d.createProjectionLayer(Fe),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new To(h.textureWidth,h.textureHeight,{format:Tr,type:Vi,depthTexture:new gw(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await i.requestReferenceSpace(a),Ue.setContext(i),Ue.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function G(z){for(let le=0;le<z.removed.length;le++){const he=z.removed[le],ue=x.indexOf(he);ue>=0&&(x[ue]=null,_[ue].disconnect(he))}for(let le=0;le<z.added.length;le++){const he=z.added[le];let ue=x.indexOf(he);if(ue===-1){for(let De=0;De<_.length;De++)if(De>=x.length){x.push(he),ue=De;break}else if(x[De]===null){x[De]=he,ue=De;break}if(ue===-1)break}const Fe=_[ue];Fe&&Fe.connect(he)}}const ee=new X,Z=new X;function P(z,le,he){ee.setFromMatrixPosition(le.matrixWorld),Z.setFromMatrixPosition(he.matrixWorld);const ue=ee.distanceTo(Z),Fe=le.projectionMatrix.elements,De=he.projectionMatrix.elements,O=Fe[14]/(Fe[10]-1),Je=Fe[14]/(Fe[10]+1),Ae=(Fe[9]+1)/Fe[5],We=(Fe[9]-1)/Fe[5],_e=(Fe[8]-1)/Fe[0],Te=(De[8]+1)/De[0],Re=O*_e,Oe=O*Te,Xe=ue/(-_e+Te),A=Xe*-_e;le.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(A),z.translateZ(Xe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();const w=O+Xe,$=Je+Xe,te=Re-A,oe=Oe+(ue-A),ie=Ae*Je/$*w,Ee=We*Je/$*w;z.projectionMatrix.makePerspective(te,oe,ie,Ee,w,$),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function H(z,le){le===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(le.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(i===null)return;v.texture!==null&&(z.near=v.depthNear,z.far=v.depthFar),S.near=R.near=M.near=z.near,S.far=R.far=M.far=z.far,(I!==S.near||V!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,V=S.far,M.near=I,M.far=V,R.near=I,R.far=V,M.updateProjectionMatrix(),R.updateProjectionMatrix(),z.updateProjectionMatrix());const le=z.parent,he=S.cameras;H(S,le);for(let ue=0;ue<he.length;ue++)H(he[ue],le);he.length===2?P(S,M,R):S.projectionMatrix.copy(M.projectionMatrix),Y(z,S,le)};function Y(z,le,he){he===null?z.matrix.copy(le.matrixWorld):(z.matrix.copy(he.matrixWorld),z.matrix.invert(),z.matrix.multiply(le.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(le.projectionMatrix),z.projectionMatrixInverse.copy(le.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Vp*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null};let ae=null;function ye(z,le){if(u=le.getViewerPose(c||s),g=le,u!==null){const he=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ue=!1;he.length!==S.cameras.length&&(S.cameras.length=0,ue=!0);for(let De=0;De<he.length;De++){const O=he[De];let Je=null;if(p!==null)Je=p.getViewport(O);else{const We=d.getViewSubImage(h,O);Je=We.viewport,De===0&&(e.setRenderTargetTextures(y,We.colorTexture,h.ignoreDepthValues?void 0:We.depthStencilTexture),e.setRenderTarget(y))}let Ae=E[De];Ae===void 0&&(Ae=new dr,Ae.layers.enable(De),Ae.viewport=new qt,E[De]=Ae),Ae.matrix.fromArray(O.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(O.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Je.x,Je.y,Je.width,Je.height),De===0&&(S.matrix.copy(Ae.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ue===!0&&S.cameras.push(Ae)}const Fe=i.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){const De=d.getDepthInformation(he[0]);De&&De.isValid&&De.texture&&v.init(e,De,i.renderState)}}for(let he=0;he<_.length;he++){const ue=x[he],Fe=_[he];ue!==null&&Fe!==void 0&&Fe.update(ue,le,c||s)}v.render(e,S),ae&&ae(z,le),le.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:le}),g=null}const Ue=new pw;Ue.setAnimationLoop(ye),this.setAnimationLoop=function(z){ae=z},this.dispose=function(){}}}const eo=new ni,L4=new Ot;function I4(t,e){function n(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,uw(t)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,y,_,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),u(m,f)):f.isMeshStandardMaterial?(o(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),v(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Tn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Tn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),_=y.envMap,x=y.envMapRotation;if(_&&(m.envMap.value=_,eo.copy(x),eo.x*=-1,eo.y*=-1,eo.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(eo.y*=-1,eo.z*=-1),m.envMapRotation.value.setFromMatrix4(L4.makeRotationFromEuler(eo)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;const C=t._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*C,n(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=_*.5,f.map&&(m.map.value=f.map,n(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,n(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Tn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function D4(t,e,n,r){let i={},o={},s=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;r.uniformBlockBinding(y,x)}function c(y,_){let x=i[y.id];x===void 0&&(g(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",m));const C=_.program;r.updateUBOMapping(y,C);const T=e.render.frame;o[y.id]!==T&&(h(y),o[y.id]=T)}function u(y){const _=d();y.__bindingPointIndex=_;const x=t.createBuffer(),C=y.__size,T=y.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,C,T),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,x),x}function d(){for(let y=0;y<a;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const _=i[y.id],x=y.uniforms,C=y.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let T=0,M=x.length;T<M;T++){const R=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,S=R.length;E<S;E++){const I=R[E];if(p(I,T,E,C)===!0){const V=I.__offset,L=Array.isArray(I.value)?I.value:[I.value];let W=0;for(let G=0;G<L.length;G++){const ee=L[G],Z=v(ee);typeof ee=="number"||typeof ee=="boolean"?(I.__data[0]=ee,t.bufferSubData(t.UNIFORM_BUFFER,V+W,I.__data)):ee.isMatrix3?(I.__data[0]=ee.elements[0],I.__data[1]=ee.elements[1],I.__data[2]=ee.elements[2],I.__data[3]=0,I.__data[4]=ee.elements[3],I.__data[5]=ee.elements[4],I.__data[6]=ee.elements[5],I.__data[7]=0,I.__data[8]=ee.elements[6],I.__data[9]=ee.elements[7],I.__data[10]=ee.elements[8],I.__data[11]=0):(ee.toArray(I.__data,W),W+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,V,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(y,_,x,C){const T=y.value,M=_+"_"+x;if(C[M]===void 0)return typeof T=="number"||typeof T=="boolean"?C[M]=T:C[M]=T.clone(),!0;{const R=C[M];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return C[M]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(y){const _=y.uniforms;let x=0;const C=16;for(let M=0,R=_.length;M<R;M++){const E=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,I=E.length;S<I;S++){const V=E[S],L=Array.isArray(V.value)?V.value:[V.value];for(let W=0,G=L.length;W<G;W++){const ee=L[W],Z=v(ee),P=x%C;P!==0&&C-P<Z.boundary&&(x+=C-P),V.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=Z.storage}}}const T=x%C;return T>0&&(x+=C-T),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=s.indexOf(_.__bindingPointIndex);s.splice(x,1),t.deleteBuffer(i[_.id]),delete i[_.id],delete o[_.id]}function f(){for(const y in i)t.deleteBuffer(i[y]);s=[],i={},o={}}return{bind:l,update:c,dispose:f}}class N4{constructor(e={}){const{canvas:n=TL(),context:r=null,depth:i=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=r.getContextAttributes().alpha}else h=s;const p=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const f=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$n,this._useLegacyLights=!1,this.toneMapping=ki,this.toneMappingExposure=1;const _=this;let x=!1,C=0,T=0,M=null,R=-1,E=null;const S=new qt,I=new qt;let V=null;const L=new ct(0);let W=0,G=n.width,ee=n.height,Z=1,P=null,H=null;const Y=new qt(0,0,G,ee),ae=new qt(0,0,G,ee);let ye=!1;const Ue=new hw;let z=!1,le=!1;const he=new Ot,ue=new X,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function De(){return M===null?Z:1}let O=r;function Je(b,U){return n.getContext(b,U)}try{const b={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${gg}`),n.addEventListener("webglcontextlost",N,!1),n.addEventListener("webglcontextrestored",re,!1),n.addEventListener("webglcontextcreationerror",J,!1),O===null){const U="webgl2";if(O=Je(U,b),O===null)throw Je(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ae,We,_e,Te,Re,Oe,Xe,A,w,$,te,oe,ie,Ee,pe,fe,Q,D,ne,Se,de,se,Le,ke;function Ie(){Ae=new HN(O),Ae.init(),se=new E4(O,Ae),We=new kN(O,Ae,e,se),_e=new w4(O),Te=new $N(O),Re=new l4,Oe=new M4(O,Ae,_e,Re,We,se,Te),Xe=new FN(_),A=new VN(_),w=new QL(O),Le=new NN(O,w),$=new GN(O,w,Te,Le),te=new XN(O,$,w,Te),ne=new jN(O,We,Oe),fe=new ON(Re),oe=new a4(_,Xe,A,Ae,We,Le,fe),ie=new I4(_,Re),Ee=new u4,pe=new g4(Ae),D=new DN(_,Xe,A,_e,te,h,l),Q=new S4(_,te,We),ke=new D4(O,Te,We,_e),Se=new UN(O,Ae,Te),de=new WN(O,Ae,Te),Te.programs=oe.programs,_.capabilities=We,_.extensions=Ae,_.properties=Re,_.renderLists=Ee,_.shadowMap=Q,_.state=_e,_.info=Te}Ie();const Pe=new P4(_,O);this.xr=Pe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=Ae.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ae.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(b){b!==void 0&&(Z=b,this.setSize(G,ee,!1))},this.getSize=function(b){return b.set(G,ee)},this.setSize=function(b,U,j=!0){if(Pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,ee=U,n.width=Math.floor(b*Z),n.height=Math.floor(U*Z),j===!0&&(n.style.width=b+"px",n.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(G*Z,ee*Z).floor()},this.setDrawingBufferSize=function(b,U,j){G=b,ee=U,Z=j,n.width=Math.floor(b*j),n.height=Math.floor(U*j),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(S)},this.getViewport=function(b){return b.copy(Y)},this.setViewport=function(b,U,j,B){b.isVector4?Y.set(b.x,b.y,b.z,b.w):Y.set(b,U,j,B),_e.viewport(S.copy(Y).multiplyScalar(Z).round())},this.getScissor=function(b){return b.copy(ae)},this.setScissor=function(b,U,j,B){b.isVector4?ae.set(b.x,b.y,b.z,b.w):ae.set(b,U,j,B),_e.scissor(I.copy(ae).multiplyScalar(Z).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(b){_e.setScissorTest(ye=b)},this.setOpaqueSort=function(b){P=b},this.setTransparentSort=function(b){H=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor.apply(D,arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha.apply(D,arguments)},this.clear=function(b=!0,U=!0,j=!0){let B=0;if(b){let F=!1;if(M!==null){const ve=M.texture.format;F=ve===tw||ve===ew||ve===JS}if(F){const ve=M.texture.type,be=ve===Vi||ve===zs||ve===qS||ve===wl||ve===ZS||ve===QS,Ce=D.getClearColor(),Ne=D.getClearAlpha(),ze=Ce.r,Ve=Ce.g,$e=Ce.b;be?(p[0]=ze,p[1]=Ve,p[2]=$e,p[3]=Ne,O.clearBufferuiv(O.COLOR,0,p)):(g[0]=ze,g[1]=Ve,g[2]=$e,g[3]=Ne,O.clearBufferiv(O.COLOR,0,g))}else B|=O.COLOR_BUFFER_BIT}U&&(B|=O.DEPTH_BUFFER_BIT),j&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",N,!1),n.removeEventListener("webglcontextrestored",re,!1),n.removeEventListener("webglcontextcreationerror",J,!1),Ee.dispose(),pe.dispose(),Re.dispose(),Xe.dispose(),A.dispose(),te.dispose(),Le.dispose(),ke.dispose(),oe.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Ke),Pe.removeEventListener("sessionend",vn),Nt.stop()};function N(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function re(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;const b=Te.autoReset,U=Q.enabled,j=Q.autoUpdate,B=Q.needsUpdate,F=Q.type;Ie(),Te.autoReset=b,Q.enabled=U,Q.autoUpdate=j,Q.needsUpdate=B,Q.type=F}function J(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function me(b){const U=b.target;U.removeEventListener("dispose",me),xe(U)}function xe(b){Ye(b),Re.remove(b)}function Ye(b){const U=Re.get(b).programs;U!==void 0&&(U.forEach(function(j){oe.releaseProgram(j)}),b.isShaderMaterial&&oe.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,j,B,F,ve){U===null&&(U=Fe);const be=F.isMesh&&F.matrixWorld.determinant()<0,Ce=Qs(b,U,j,B,F);_e.setMaterial(B,be);let Ne=j.index,ze=1;if(B.wireframe===!0){if(Ne=$.getWireframeAttribute(j),Ne===void 0)return;ze=2}const Ve=j.drawRange,$e=j.attributes.position;let Pt=Ve.start*ze,Jt=(Ve.start+Ve.count)*ze;ve!==null&&(Pt=Math.max(Pt,ve.start*ze),Jt=Math.min(Jt,(ve.start+ve.count)*ze)),Ne!==null?(Pt=Math.max(Pt,0),Jt=Math.min(Jt,Ne.count)):$e!=null&&(Pt=Math.max(Pt,0),Jt=Math.min(Jt,$e.count));const Cn=Jt-Pt;if(Cn<0||Cn===1/0)return;Le.setup(F,B,Ce,j,Ne);let Nr,rt=Se;if(Ne!==null&&(Nr=w.get(Ne),rt=de,rt.setIndex(Nr)),F.isMesh)B.wireframe===!0?(_e.setLineWidth(B.wireframeLinewidth*De()),rt.setMode(O.LINES)):rt.setMode(O.TRIANGLES);else if(F.isLine){let Be=B.linewidth;Be===void 0&&(Be=1),_e.setLineWidth(Be*De()),F.isLineSegments?rt.setMode(O.LINES):F.isLineLoop?rt.setMode(O.LINE_LOOP):rt.setMode(O.LINE_STRIP)}else F.isPoints?rt.setMode(O.POINTS):F.isSprite&&rt.setMode(O.TRIANGLES);if(F.isBatchedMesh)F._multiDrawInstances!==null?rt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances):rt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)rt.renderInstances(Pt,Cn,F.count);else if(j.isInstancedBufferGeometry){const Be=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ea=Math.min(j.instanceCount,Be);rt.renderInstances(Pt,Cn,ea)}else rt.render(Pt,Cn)};function at(b,U,j){b.transparent===!0&&b.side===Wr&&b.forceSinglePass===!1?(b.side=Tn,b.needsUpdate=!0,Po(b,U,j),b.side=Bi,b.needsUpdate=!0,Po(b,U,j),b.side=Wr):Po(b,U,j)}this.compile=function(b,U,j=null){j===null&&(j=b),m=pe.get(j),m.init(U),y.push(m),j.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),b!==j&&b.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights(_._useLegacyLights);const B=new Set;return b.traverse(function(F){const ve=F.material;if(ve)if(Array.isArray(ve))for(let be=0;be<ve.length;be++){const Ce=ve[be];at(Ce,j,F),B.add(Ce)}else at(ve,j,F),B.add(ve)}),y.pop(),m=null,B},this.compileAsync=function(b,U,j=null){const B=this.compile(b,U,j);return new Promise(F=>{function ve(){if(B.forEach(function(be){Re.get(be).currentProgram.isReady()&&B.delete(be)}),B.size===0){F(b);return}setTimeout(ve,10)}Ae.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let dt=null;function Bt(b){dt&&dt(b)}function Ke(){Nt.stop()}function vn(){Nt.start()}const Nt=new pw;Nt.setAnimationLoop(Bt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(b){dt=b,Pe.setAnimationLoop(b),b===null?Nt.stop():Nt.start()},Pe.addEventListener("sessionstart",Ke),Pe.addEventListener("sessionend",vn),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(U),U=Pe.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,U,M),m=pe.get(b,y.length),m.init(U),y.push(m),he.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ue.setFromProjectionMatrix(he),le=this.localClippingEnabled,z=fe.init(this.clippingPlanes,le),v=Ee.get(b,f.length),v.init(),f.push(v),Al(b,U,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(P,H);const j=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1;j&&D.addToRenderList(v,b),this.info.render.frame++,z===!0&&fe.beginShadows();const B=m.state.shadowsArray;Q.render(B,b,U),z===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const F=v.opaque,ve=v.transmissive;if(m.setupLights(_._useLegacyLights),U.isArrayCamera){const be=U.cameras;if(ve.length>0)for(let Ce=0,Ne=be.length;Ce<Ne;Ce++){const ze=be[Ce];Pl(F,ve,b,ze)}j&&D.render(b);for(let Ce=0,Ne=be.length;Ce<Ne;Ce++){const ze=be[Ce];Rl(v,b,ze,ze.viewport)}}else ve.length>0&&Pl(F,ve,b,U),j&&D.render(b),Rl(v,b,U);M!==null&&(Oe.updateMultisampleRenderTarget(M),Oe.updateRenderTargetMipmap(M)),b.isScene===!0&&b.onAfterRender(_,b,U),Le.resetDefaultState(),R=-1,E=null,y.pop(),y.length>0?(m=y[y.length-1],z===!0&&fe.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function Al(b,U,j,B){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)j=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Ue.intersectsSprite(b)){B&&ue.setFromMatrixPosition(b.matrixWorld).applyMatrix4(he);const be=te.update(b),Ce=b.material;Ce.visible&&v.push(b,be,Ce,j,ue.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Ue.intersectsObject(b))){const be=te.update(b),Ce=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ue.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ue.copy(be.boundingSphere.center)),ue.applyMatrix4(b.matrixWorld).applyMatrix4(he)),Array.isArray(Ce)){const Ne=be.groups;for(let ze=0,Ve=Ne.length;ze<Ve;ze++){const $e=Ne[ze],Pt=Ce[$e.materialIndex];Pt&&Pt.visible&&v.push(b,be,Pt,j,ue.z,$e)}}else Ce.visible&&v.push(b,be,Ce,j,ue.z,null)}}const ve=b.children;for(let be=0,Ce=ve.length;be<Ce;be++)Al(ve[be],U,j,B)}function Rl(b,U,j,B){const F=b.opaque,ve=b.transmissive,be=b.transparent;m.setupLightsView(j),z===!0&&fe.setGlobalState(_.clippingPlanes,j),B&&_e.viewport(S.copy(B)),F.length>0&&Ro(F,U,j),ve.length>0&&Ro(ve,U,j),be.length>0&&Ro(be,U,j),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Pl(b,U,j,B){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[B.id]===void 0&&(m.state.transmissionRenderTarget[B.id]=new To(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?jd:Vi,minFilter:po,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1}));const ve=m.state.transmissionRenderTarget[B.id],be=B.viewport||S;ve.setSize(be.z,be.w);const Ce=_.getRenderTarget();_.setRenderTarget(ve),_.getClearColor(L),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear();const Ne=_.toneMapping;_.toneMapping=ki;const ze=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),m.setupLightsView(B),z===!0&&fe.setGlobalState(_.clippingPlanes,B),Ro(b,j,B),Oe.updateMultisampleRenderTarget(ve),Oe.updateRenderTargetMipmap(ve),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let $e=0,Pt=U.length;$e<Pt;$e++){const Jt=U[$e],Cn=Jt.object,Nr=Jt.geometry,rt=Jt.material,Be=Jt.group;if(rt.side===Wr&&Cn.layers.test(B.layers)){const ea=rt.side;rt.side=Tn,rt.needsUpdate=!0,Ll(Cn,j,B,Nr,rt,Be),rt.side=ea,rt.needsUpdate=!0,Ve=!0}}Ve===!0&&(Oe.updateMultisampleRenderTarget(ve),Oe.updateRenderTargetMipmap(ve))}_.setRenderTarget(Ce),_.setClearColor(L,W),ze!==void 0&&(B.viewport=ze),_.toneMapping=Ne}function Ro(b,U,j){const B=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ve=b.length;F<ve;F++){const be=b[F],Ce=be.object,Ne=be.geometry,ze=B===null?be.material:B,Ve=be.group;Ce.layers.test(j.layers)&&Ll(Ce,U,j,Ne,ze,Ve)}}function Ll(b,U,j,B,F,ve){b.onBeforeRender(_,U,j,B,F,ve),b.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(_,U,j,B,b,ve),F.transparent===!0&&F.side===Wr&&F.forceSinglePass===!1?(F.side=Tn,F.needsUpdate=!0,_.renderBufferDirect(j,U,B,F,b,ve),F.side=Bi,F.needsUpdate=!0,_.renderBufferDirect(j,U,B,F,b,ve),F.side=Wr):_.renderBufferDirect(j,U,B,F,b,ve),b.onAfterRender(_,U,j,B,F,ve)}function Po(b,U,j){U.isScene!==!0&&(U=Fe);const B=Re.get(b),F=m.state.lights,ve=m.state.shadowsArray,be=F.state.version,Ce=oe.getParameters(b,F.state,ve,U,j),Ne=oe.getProgramCacheKey(Ce);let ze=B.programs;B.environment=b.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(b.isMeshStandardMaterial?A:Xe).get(b.envMap||B.environment),B.envMapRotation=B.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,ze===void 0&&(b.addEventListener("dispose",me),ze=new Map,B.programs=ze);let Ve=ze.get(Ne);if(Ve!==void 0){if(B.currentProgram===Ve&&B.lightsStateVersion===be)return Il(b,Ce),Ve}else Ce.uniforms=oe.getUniforms(b),b.onBuild(j,Ce,_),b.onBeforeCompile(Ce,_),Ve=oe.acquireProgram(Ce,Ne),ze.set(Ne,Ve),B.uniforms=Ce.uniforms;const $e=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&($e.clippingPlanes=fe.uniform),Il(b,Ce),B.needsLights=Zd(b),B.lightsStateVersion=be,B.needsLights&&($e.ambientLightColor.value=F.state.ambient,$e.lightProbe.value=F.state.probe,$e.directionalLights.value=F.state.directional,$e.directionalLightShadows.value=F.state.directionalShadow,$e.spotLights.value=F.state.spot,$e.spotLightShadows.value=F.state.spotShadow,$e.rectAreaLights.value=F.state.rectArea,$e.ltc_1.value=F.state.rectAreaLTC1,$e.ltc_2.value=F.state.rectAreaLTC2,$e.pointLights.value=F.state.point,$e.pointLightShadows.value=F.state.pointShadow,$e.hemisphereLights.value=F.state.hemi,$e.directionalShadowMap.value=F.state.directionalShadowMap,$e.directionalShadowMatrix.value=F.state.directionalShadowMatrix,$e.spotShadowMap.value=F.state.spotShadowMap,$e.spotLightMatrix.value=F.state.spotLightMatrix,$e.spotLightMap.value=F.state.spotLightMap,$e.pointShadowMap.value=F.state.pointShadowMap,$e.pointShadowMatrix.value=F.state.pointShadowMatrix),B.currentProgram=Ve,B.uniformsList=null,Ve}function Lo(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=qc.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Il(b,U){const j=Re.get(b);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function Qs(b,U,j,B,F){U.isScene!==!0&&(U=Fe),Oe.resetTextureUnits();const ve=U.fog,be=B.isMeshStandardMaterial?U.environment:null,Ce=M===null?_.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Xi,Ne=(B.isMeshStandardMaterial?A:Xe).get(B.envMap||be),ze=B.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ve=!!j.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),$e=!!j.morphAttributes.position,Pt=!!j.morphAttributes.normal,Jt=!!j.morphAttributes.color;let Cn=ki;B.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Cn=_.toneMapping);const Nr=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rt=Nr!==void 0?Nr.length:0,Be=Re.get(B),ea=m.state.lights;if(z===!0&&(le===!0||b!==E)){const Vn=b===E&&B.id===R;fe.setState(B,b,Vn)}let gt=!1;B.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==ea.state.version||Be.outputColorSpace!==Ce||F.isBatchedMesh&&Be.batching===!1||!F.isBatchedMesh&&Be.batching===!0||F.isInstancedMesh&&Be.instancing===!1||!F.isInstancedMesh&&Be.instancing===!0||F.isSkinnedMesh&&Be.skinning===!1||!F.isSkinnedMesh&&Be.skinning===!0||F.isInstancedMesh&&Be.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Be.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Be.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Be.instancingMorph===!1&&F.morphTexture!==null||Be.envMap!==Ne||B.fog===!0&&Be.fog!==ve||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==fe.numPlanes||Be.numIntersection!==fe.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==Ve||Be.morphTargets!==$e||Be.morphNormals!==Pt||Be.morphColors!==Jt||Be.toneMapping!==Cn||Be.morphTargetsCount!==rt)&&(gt=!0):(gt=!0,Be.__version=B.version);let Yi=Be.currentProgram;gt===!0&&(Yi=Po(B,U,F));let Tg=!1,ta=!1,Qd=!1;const en=Yi.getUniforms(),si=Be.uniforms;if(_e.useProgram(Yi.program)&&(Tg=!0,ta=!0,Qd=!0),B.id!==R&&(R=B.id,ta=!0),Tg||E!==b){en.setValue(O,"projectionMatrix",b.projectionMatrix),en.setValue(O,"viewMatrix",b.matrixWorldInverse);const Vn=en.map.cameraPosition;Vn!==void 0&&Vn.setValue(O,ue.setFromMatrixPosition(b.matrixWorld)),We.logarithmicDepthBuffer&&en.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&en.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,ta=!0,Qd=!0)}if(F.isSkinnedMesh){en.setOptional(O,F,"bindMatrix"),en.setOptional(O,F,"bindMatrixInverse");const Vn=F.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),en.setValue(O,"boneTexture",Vn.boneTexture,Oe))}F.isBatchedMesh&&(en.setOptional(O,F,"batchingTexture"),en.setValue(O,"batchingTexture",F._matricesTexture,Oe));const Jd=j.morphAttributes;if((Jd.position!==void 0||Jd.normal!==void 0||Jd.color!==void 0)&&ne.update(F,j,Yi),(ta||Be.receiveShadow!==F.receiveShadow)&&(Be.receiveShadow=F.receiveShadow,en.setValue(O,"receiveShadow",F.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(si.envMap.value=Ne,si.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(si.envMapIntensity.value=U.environmentIntensity),ta&&(en.setValue(O,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&Js(si,Qd),ve&&B.fog===!0&&ie.refreshFogUniforms(si,ve),ie.refreshMaterialUniforms(si,B,Z,ee,m.state.transmissionRenderTarget[b.id]),qc.upload(O,Lo(Be),si,Oe)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(qc.upload(O,Lo(Be),si,Oe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&en.setValue(O,"center",F.center),en.setValue(O,"modelViewMatrix",F.modelViewMatrix),en.setValue(O,"normalMatrix",F.normalMatrix),en.setValue(O,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Vn=B.uniformsGroups;for(let ef=0,Lw=Vn.length;ef<Lw;ef++){const bg=Vn[ef];ke.update(bg,Yi),ke.bind(bg,Yi)}}return Yi}function Js(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Zd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(b,U,j){Re.get(b.texture).__webglTexture=U,Re.get(b.depthTexture).__webglTexture=j;const B=Re.get(b);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=j===void 0,B.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const j=Re.get(b);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,j=0){M=b,C=U,T=j;let B=!0,F=null,ve=!1,be=!1;if(b){const Ne=Re.get(b);Ne.__useDefaultFramebuffer!==void 0?(_e.bindFramebuffer(O.FRAMEBUFFER,null),B=!1):Ne.__webglFramebuffer===void 0?Oe.setupRenderTarget(b):Ne.__hasExternalTextures&&Oe.rebindTextures(b,Re.get(b.texture).__webglTexture,Re.get(b.depthTexture).__webglTexture);const ze=b.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(be=!0);const Ve=Re.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?F=Ve[U][j]:F=Ve[U],ve=!0):b.samples>0&&Oe.useMultisampledRTT(b)===!1?F=Re.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?F=Ve[j]:F=Ve,S.copy(b.viewport),I.copy(b.scissor),V=b.scissorTest}else S.copy(Y).multiplyScalar(Z).floor(),I.copy(ae).multiplyScalar(Z).floor(),V=ye;if(_e.bindFramebuffer(O.FRAMEBUFFER,F)&&B&&_e.drawBuffers(b,F),_e.viewport(S),_e.scissor(I),_e.setScissorTest(V),ve){const Ne=Re.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ne.__webglTexture,j)}else if(be){const Ne=Re.get(b.texture),ze=U||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.__webglTexture,j||0,ze)}R=-1},this.readRenderTargetPixels=function(b,U,j,B,F,ve,be){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&be!==void 0&&(Ce=Ce[be]),Ce){_e.bindFramebuffer(O.FRAMEBUFFER,Ce);try{const Ne=b.texture,ze=Ne.format,Ve=Ne.type;if(!We.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!We.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-B&&j>=0&&j<=b.height-F&&O.readPixels(U,j,B,F,se.convert(ze),se.convert(Ve),ve)}finally{const Ne=M!==null?Re.get(M).__webglFramebuffer:null;_e.bindFramebuffer(O.FRAMEBUFFER,Ne)}}},this.copyFramebufferToTexture=function(b,U,j=0){const B=Math.pow(2,-j),F=Math.floor(U.image.width*B),ve=Math.floor(U.image.height*B);Oe.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,b.x,b.y,F,ve),_e.unbindTexture()},this.copyTextureToTexture=function(b,U,j,B=0){const F=U.image.width,ve=U.image.height,be=se.convert(j.format),Ce=se.convert(j.type);Oe.setTexture2D(j,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,j.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,j.unpackAlignment),U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,B,b.x,b.y,F,ve,be,Ce,U.image.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,B,b.x,b.y,U.mipmaps[0].width,U.mipmaps[0].height,be,U.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,B,b.x,b.y,be,Ce,U.image),B===0&&j.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),_e.unbindTexture()},this.copyTextureToTexture3D=function(b,U,j,B,F=0){const ve=b.max.x-b.min.x,be=b.max.y-b.min.y,Ce=b.max.z-b.min.z,Ne=se.convert(B.format),ze=se.convert(B.type);let Ve;if(B.isData3DTexture)Oe.setTexture3D(B,0),Ve=O.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)Oe.setTexture2DArray(B,0),Ve=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);const $e=O.getParameter(O.UNPACK_ROW_LENGTH),Pt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Jt=O.getParameter(O.UNPACK_SKIP_PIXELS),Cn=O.getParameter(O.UNPACK_SKIP_ROWS),Nr=O.getParameter(O.UNPACK_SKIP_IMAGES),rt=j.isCompressedTexture?j.mipmaps[F]:j.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,rt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,rt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,b.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,b.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,b.min.z),j.isDataTexture||j.isData3DTexture?O.texSubImage3D(Ve,F,U.x,U.y,U.z,ve,be,Ce,Ne,ze,rt.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Ve,F,U.x,U.y,U.z,ve,be,Ce,Ne,rt.data):O.texSubImage3D(Ve,F,U.x,U.y,U.z,ve,be,Ce,Ne,ze,rt),O.pixelStorei(O.UNPACK_ROW_LENGTH,$e),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Jt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Cn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Nr),F===0&&B.generateMipmaps&&O.generateMipmap(Ve),_e.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?Oe.setTextureCube(b,0):b.isData3DTexture?Oe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Oe.setTexture2DArray(b,0):Oe.setTexture2D(b,0),_e.unbindTexture()},this.resetState=function(){C=0,T=0,M=null,_e.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=e===vg?"display-p3":"srgb",n.unpackColorSpace=lt.workingColorSpace===Xd?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class U4 extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class k4 extends Zt{constructor(e,n,r,i,o,s,a,l,c){super(e,n,r,i,o,s,a,l,c),this.isVideoTexture=!0,this.minFilter=s!==void 0?s:fn,this.magFilter=o!==void 0?o:fn,this.generateMipmaps=!1;const u=this;function d(){u.needsUpdate=!0,e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(d)}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class O4 extends Zt{constructor(e,n,r,i,o,s,a,l,c){super(e,n,r,i,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const d_={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};class F4{constructor(e,n,r){const i=this;let o=!1,s=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=r,this.itemStart=function(u){a++,o===!1&&i.onStart!==void 0&&i.onStart(u,s,a),o=!0},this.itemEnd=function(u){s++,i.onProgress!==void 0&&i.onProgress(u,s,a),s===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}}const z4=new F4;class xg{constructor(e){this.manager=e!==void 0?e:z4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){const r=this;return new Promise(function(i,o){r.load(e,i,n,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}xg.DEFAULT_MATERIAL_NAME="__DEFAULT";class B4 extends xg{constructor(e){super(e)}load(e,n,r,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,s=d_.get(e);if(s!==void 0)return o.manager.itemStart(e),setTimeout(function(){n&&n(s),o.manager.itemEnd(e)},0),s;const a=al("img");function l(){u(),d_.add(e,this),n&&n(this),o.manager.itemEnd(e)}function c(d){u(),i&&i(d),o.manager.itemError(e),o.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}}class V4 extends xg{constructor(e){super(e)}load(e,n,r,i){const o=new Zt,s=new B4(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(a){o.image=a,o.needsUpdate=!0,n!==void 0&&n(o)},r,i),o}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gg}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gg);const ww=k.memo(({padding:t,rounding:e,isPlaying:n,currentTimeRef:r,videoRef:i,onDurationReady:o})=>{const s=k.useRef(null),a=k.useRef(t),l=k.useRef(e),c=k.useRef(n);return a.current=t,l.current=e,c.current=n,k.useEffect(()=>{const u=i.current;u&&(n?u.play().catch(()=>{}):u.pause())},[n,i]),k.useEffect(()=>{const u=s.current;if(!u)return;const d=u.clientWidth||800,h=u.clientHeight||500,p=new N4({antialias:!0,alpha:!1});p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.setSize(d,h),p.setClearColor(855828,1),u.appendChild(p.domElement);const g=new U4,v=new mw(-d/2,d/2,h/2,-h/2,.1,100);v.position.z=10;const f=new V4().load("/assets/background.jpg");f.colorSpace=$n;const y=new bi(d,h),_=new Bu({map:f}),x=new hr(y,_);x.position.z=0,g.add(x);const C=document.createElement("video");C.src="/assets/video.mp4",C.crossOrigin="anonymous",C.playsInline=!0,C.preload="auto",i.current=C,C.addEventListener("loadedmetadata",()=>{o(C.duration)});const T=new k4(C);T.colorSpace=$n,T.minFilter=fn,T.magFilter=fn;const M=document.createElement("canvas");M.width=512,M.height=512;const R=M.getContext("2d"),E=new O4(M),S=ae=>{R.clearRect(0,0,512,512),R.fillStyle="white",R.beginPath(),R.roundRect(0,0,512,512,ae/32*80),R.fill(),E.needsUpdate=!0};S(l.current);const I=(ae,ye)=>{const Ue=Math.min(ae*.62,580),z=Ue*.5625;return{vw:Ue,vh:z}},{vw:V,vh:L}=I(d),W=new bi(V,L),G=new Bu({map:T,alphaMap:E,transparent:!0}),ee=new hr(W,G);ee.position.z=1,g.add(ee);let Z,P=-1;const H=()=>{Z=requestAnimationFrame(H);const ae=r.current;!c.current&&Math.abs(ae-P)>.15&&(C.currentTime=ae,P=ae),S(l.current);const ye=1-a.current/100;ee.scale.set(ye,ye,1),p.render(g,v)};H();const Y=new ResizeObserver(()=>{if(!u)return;const ae=u.clientWidth,ye=u.clientHeight;p.setSize(ae,ye),v.left=-ae/2,v.right=ae/2,v.top=ye/2,v.bottom=-ye/2,v.updateProjectionMatrix(),x.geometry.dispose(),x.geometry=new bi(ae,ye);const{vw:Ue,vh:z}=I(ae);ee.geometry.dispose(),ee.geometry=new bi(Ue,z)});return Y.observe(u),()=>{cancelAnimationFrame(Z),Y.disconnect(),C.pause(),C.src="",i.current=null,f.dispose(),T.dispose(),E.dispose(),y.dispose(),W.dispose(),_.dispose(),G.dispose(),p.dispose(),u.contains(p.domElement)&&u.removeChild(p.domElement)}},[]),q.jsx(qe,{ref:s,sx:{width:"100%",height:"100%","& canvas":{display:"block",borderRadius:"12px"}}})});ww.displayName="ThreePlayer";var Sg={},_h={};const H4=ri(VA);var f_;function Kd(){return f_||(f_=1,function(t){"use client";Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"default",{enumerable:!0,get:function(){return e.createSvgIcon}});var e=H4}(_h)),_h}var G4=Xs;Object.defineProperty(Sg,"__esModule",{value:!0});var Mw=Sg.default=void 0,W4=G4(Kd()),$4=q;Mw=Sg.default=(0,W4.default)((0,$4.jsx)("path",{d:"m6 18 8.5-6L6 6zM16 6v12h2V6z"}),"SkipNext");var wg={},j4=Xs;Object.defineProperty(wg,"__esModule",{value:!0});var Ew=wg.default=void 0,X4=j4(Kd()),Y4=q;Ew=wg.default=(0,X4.default)((0,Y4.jsx)("path",{d:"M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9m-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8z"}),"Restore");const Cl=()=>AT(),ln=LT,Tw=k.memo(({word:t,idx:e,isActive:n,isSkipped:r,isSelected:i,onClick:o})=>q.jsx(qe,{component:"span","data-word-idx":e,onClick:()=>o(e),title:`${t.start.toFixed(2)}s – ${t.end.toFixed(2)}s`,sx:{display:"inline",cursor:"pointer",borderRadius:"3px",px:"2px",py:"1px",transition:"background 0.1s, color 0.1s",fontFamily:"Sora, sans-serif",fontSize:"13.5px",lineHeight:1.95,textDecoration:r?"line-through":"none",color:n?"#ffd166":r?"#ff6584":i?"#e8eaf0":"rgba(232,234,240,0.72)",fontWeight:n?500:400,background:i?"rgba(108,99,255,0.22)":"transparent",outline:i?"1px solid rgba(108,99,255,0.55)":"none",opacity:r?.65:1,"&:hover":{background:i?"rgba(108,99,255,0.3)":"rgba(255,255,255,0.07)"}},children:t.text}),(t,e)=>t.isActive===e.isActive&&t.isSkipped===e.isSkipped&&t.isSelected===e.isSelected);Tw.displayName="WordChip";const bw=k.memo(({words:t})=>{const e=Cl(),n=ln(g=>g.player.currentTime),r=ln(g=>g.player.skippedWordIds),i=ln(g=>g.player.selectedWordIds),o=k.useRef(null),s=k.useMemo(()=>new Set(r),[r]),a=k.useMemo(()=>new Set(i),[i]),l=k.useMemo(()=>{for(let g=0;g<t.length;g++)if(!s.has(g)&&n>=t[g].start&&n<=t[g].end)return g;for(let g=t.length-1;g>=0;g--)if(!s.has(g)&&n>=t[g].start)return g;return-1},[n,t,s]);k.useEffect(()=>{if(l<0||!o.current)return;const g=o.current,v=g.querySelector(`[data-word-idx="${l}"]`);if(!v)return;const m=v.offsetTop-g.offsetTop;g.scrollTo({top:m-g.clientHeight/3,behavior:"smooth"})},[l]);const c=k.useCallback(g=>{e($S(t[g].start)),e(g3(g))},[e,t]),u=k.useCallback(()=>{e(p3(i))},[e,i]),d=k.useCallback(()=>{e(m3(i))},[e,i]),h=i.length>0,p=i.some(g=>s.has(g));return q.jsxs(qe,{sx:{display:"flex",flexDirection:"column",height:"100%",overflow:"hidden"},children:[q.jsxs(qe,{sx:{px:2,py:1.5,borderBottom:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0},children:[q.jsx(Pr,{sx:{fontSize:11,fontWeight:500,letterSpacing:"0.08em",textTransform:"uppercase",color:"rgba(122,130,153,1)",fontFamily:"Sora, sans-serif"},children:"Script"}),q.jsxs(qe,{sx:{display:"flex",gap:1,alignItems:"center"},children:[r.length>0&&q.jsx(CR,{label:`${r.length} skipped`,size:"small",sx:{fontSize:10,height:20,background:"rgba(255,101,132,0.12)",color:"#ff6584",border:"1px solid rgba(255,101,132,0.3)",fontFamily:"DM Mono, monospace"}}),h&&(p?q.jsx(w0,{size:"small",startIcon:q.jsx(Ew,{sx:{fontSize:"12px !important"}}),onClick:d,sx:{fontSize:11,py:.3,px:1,minWidth:0,borderRadius:"20px",border:"1px solid #6c63ff",color:"#6c63ff",textTransform:"none",fontFamily:"Sora, sans-serif","&:hover":{background:"#6c63ff",color:"white"}},children:"Unskip"}):q.jsx(w0,{size:"small",startIcon:q.jsx(Mw,{sx:{fontSize:"12px !important"}}),onClick:u,sx:{fontSize:11,py:.3,px:1,minWidth:0,borderRadius:"20px",border:"1px solid #6c63ff",color:"#6c63ff",textTransform:"none",fontFamily:"Sora, sans-serif","&:hover":{background:"#6c63ff",color:"white"}},children:"Skip"})),!h&&q.jsx(Pr,{sx:{fontSize:10,color:"rgba(122,130,153,0.6)",fontFamily:"Sora, sans-serif"},children:"Click words to select"})]})]}),q.jsx(qe,{ref:o,sx:{flex:1,overflowY:"auto",px:2,py:1.5,userSelect:"text","&::-webkit-scrollbar":{width:3},"&::-webkit-scrollbar-track":{background:"transparent"},"&::-webkit-scrollbar-thumb":{background:"rgba(255,255,255,0.12)",borderRadius:10}},children:t.map((g,v)=>q.jsxs("span",{children:[q.jsx(Tw,{word:g,idx:v,isActive:v===l,isSkipped:s.has(v),isSelected:a.has(v),onClick:c})," "]},v))})]})});bw.displayName="TranscriptSidebar";const h_={color:"#6c63ff",height:3,"& .MuiSlider-thumb":{width:14,height:14,backgroundColor:"#6c63ff",border:"2px solid #0d0f14",boxShadow:"0 0 0 3px rgba(108,99,255,0.2)",transition:"box-shadow 0.1s","&:hover":{boxShadow:"0 0 0 5px rgba(108,99,255,0.25)"}},"& .MuiSlider-track":{border:"none"},"& .MuiSlider-rail":{opacity:1,backgroundColor:"rgba(255,255,255,0.1)"}},Cw=k.memo(()=>{const t=Cl(),e=ln(a=>a.player.padding),n=ln(a=>a.player.rounding),r=k.useCallback((a,l)=>t(f3(l)),[t]),i=k.useCallback((a,l)=>t(h3(l)),[t]),o=(a,l)=>q.jsxs(qe,{sx:{display:"flex",justifyContent:"space-between",alignItems:"center",mb:.5},children:[q.jsx(Pr,{sx:{fontSize:11,fontWeight:500,letterSpacing:"0.05em",textTransform:"uppercase",color:"rgba(122,130,153,1)",fontFamily:"Sora, sans-serif"},children:a}),q.jsx(Pr,{sx:{fontFamily:"DM Mono, monospace",fontSize:11,color:"#6c63ff"},children:Math.round(l)})]}),s=a=>q.jsx(Pr,{sx:{fontSize:10,color:"rgba(122,130,153,0.5)",fontFamily:"DM Mono, monospace",minWidth:12},children:a});return q.jsxs(qe,{sx:{px:2,py:1.5,borderTop:"1px solid rgba(255,255,255,0.08)",flexShrink:0},children:[q.jsxs(qe,{sx:{mb:1.5},children:[o("Padding",e),q.jsxs(qe,{sx:{display:"flex",alignItems:"center",gap:1},children:[s("0"),q.jsx(L0,{min:0,max:40,step:1,value:e,onChange:r,sx:{...h_,flex:1}}),s("40")]})]}),q.jsxs(qe,{children:[o("Rounding",n),q.jsxs(qe,{sx:{display:"flex",alignItems:"center",gap:1},children:[s("0"),q.jsx(L0,{min:0,max:32,step:1,value:n,onChange:i,sx:{...h_,flex:1}}),s("32")]})]})]})});Cw.displayName="VideoControls";var Mg={},q4=Xs;Object.defineProperty(Mg,"__esModule",{value:!0});var Aw=Mg.default=void 0,K4=q4(Kd()),Z4=q;Aw=Mg.default=(0,K4.default)((0,Z4.jsx)("path",{d:"M8 5v14l11-7z"}),"PlayArrow");var Eg={},Q4=Xs;Object.defineProperty(Eg,"__esModule",{value:!0});var Rw=Eg.default=void 0,J4=Q4(Kd()),ek=q;Rw=Eg.default=(0,J4.default)((0,ek.jsx)("path",{d:"M6 19h4V5H6zm8-14v14h4V5z"}),"Pause");function xh(t){const e=Math.floor(t/60),n=Math.floor(t%60);return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}const Pw=k.memo(()=>{const t=Cl(),e=ln(u=>u.player.isPlaying),n=ln(u=>u.player.currentTime),r=ln(u=>u.player.duration),i=ln(u=>u.player.skippedWordIds.length),o=k.useRef(null),s=r>0?n/r:0,a=k.useMemo(()=>{if(r<=0)return[];const u=r>120?30:15,d=[];for(let h=0;h<=r;h+=u)d.push(h);return d},[r]),l=k.useCallback(u=>{if(!o.current)return;const d=o.current.getBoundingClientRect(),h=Math.max(0,Math.min(1,(u-d.left)/d.width));t($S(h*r))},[t,r]),c=k.useCallback(u=>{l(u.clientX);const d=p=>l(p.clientX),h=()=>{window.removeEventListener("mousemove",d),window.removeEventListener("mouseup",h)};window.addEventListener("mousemove",d),window.addEventListener("mouseup",h)},[l]);return q.jsxs(qe,{sx:{px:2.5,pt:1.5,pb:2,borderTop:"1px solid rgba(255,255,255,0.08)",background:"#161a22",flexShrink:0},children:[q.jsxs(qe,{sx:{mb:1.5},children:[q.jsxs(qe,{ref:o,onMouseDown:c,sx:{position:"relative",height:4,borderRadius:10,background:"rgba(255,255,255,0.1)",cursor:"pointer",mb:.75,"&:hover .thumb":{transform:"translate(-50%,-50%) scale(1.3)"}},children:[q.jsx(qe,{sx:{position:"absolute",left:0,top:0,height:"100%",width:`${s*100}%`,background:"#6c63ff",borderRadius:10,pointerEvents:"none",transition:"width 0.05s linear"}}),q.jsx(qe,{className:"thumb",sx:{position:"absolute",top:"50%",left:`${s*100}%`,transform:"translate(-50%,-50%)",width:13,height:13,borderRadius:"50%",background:"#6c63ff",border:"2px solid #0d0f14",boxShadow:"0 0 0 3px rgba(108,99,255,0.25)",pointerEvents:"none",transition:"transform 0.1s"}})]}),a.length>0&&q.jsx(qe,{sx:{display:"flex",justifyContent:"space-between",px:"1px"},children:a.map(u=>q.jsxs(qe,{sx:{display:"flex",flexDirection:"column",alignItems:"center",gap:"2px"},children:[q.jsx(qe,{sx:{width:1,height:4,background:"rgba(255,255,255,0.15)"}}),q.jsx(Pr,{sx:{fontSize:9,fontFamily:"DM Mono, monospace",color:"rgba(122,130,153,0.7)"},children:xh(u)})]},u))})]}),q.jsxs(qe,{sx:{display:"flex",alignItems:"center",gap:1.5},children:[q.jsx(pR,{onClick:()=>t(d3()),"aria-label":e?"Pause":"Play",sx:{width:38,height:38,borderRadius:"50%",background:"#6c63ff",boxShadow:"0 0 0 4px rgba(108,99,255,0.2)",color:"white","&:hover":{background:"#7c74ff",boxShadow:"0 0 0 6px rgba(108,99,255,0.25)"}},children:e?q.jsx(Rw,{sx:{fontSize:18}}):q.jsx(Aw,{sx:{fontSize:20}})}),q.jsxs(Pr,{sx:{fontFamily:"DM Mono, monospace",fontSize:12,color:"rgba(122,130,153,1)"},children:[q.jsx(qe,{component:"strong",sx:{color:"#e8eaf0",fontWeight:500},children:xh(n)})," / ",xh(r)]}),q.jsx(qe,{sx:{flex:1}}),i>0&&q.jsxs(Pr,{sx:{fontSize:11,fontFamily:"DM Mono, monospace",color:"rgba(255,101,132,0.75)"},children:[i," word",i!==1?"s":""," skipped"]})]})]})});Pw.displayName="PlaybackBar";function tk(t,e,n){const r=Cl(),i=ln(d=>d.player.isPlaying),o=ln(d=>d.player.duration),s=ln(d=>d.player.skippedWordIds),a=k.useRef(new Set),l=k.useRef(0),c=k.useRef(0),u=k.useRef(-1);a.current=new Set(s),k.useEffect(()=>{if(!i){cancelAnimationFrame(l.current);return}c.current=performance.now();const d=h=>{const p=(h-c.current)/1e3;c.current=h;let g=e.current+p;for(let m=0;m<t.length;m++){const f=t[m];a.current.has(m)&&g>=f.start&&g<f.end&&(g=f.end+.01)}if(o>0&&g>=o){e.current=0,n!=null&&n.current&&(n.current.pause(),n.current.currentTime=0),r(Np(0)),r(u3(!1));return}if(e.current=g,n!=null&&n.current){const m=n.current;Math.abs(m.currentTime-g)>.3&&(m.currentTime=g)}Math.floor(g*30)!==Math.floor(u.current*30)&&(u.current=g,r(Np(g))),l.current=requestAnimationFrame(d)};return l.current=requestAnimationFrame(d),()=>cancelAnimationFrame(l.current)},[i,o,t,r,e,n])}const nk="Hi, everyone. This is a short video to explain how you can create documents on Trupierre. What you'll need to do is basically... There are two modalities. One option is to start recording if you're making a new video, or if you're uploading a video, you can click on the upload option. Let's check out the upload a video flow. I click on Upload a video. It's a good practice to click after mentioning the step to ensure syncing and screenshotting happen properly. Now, I'll click on the Select a video option. This will open the file picker. Let me select a file from here and press Enter. I'll choose only the Generate Document option, not the Generate a Document and Video, just the Generate Document. Uncheck the Generate Video option. You'll see it only says Doc. That's what you'll need to use. Then I'll click on Submit. If you need to trim certain parts, a good approach for longer videos is to handle the introduction section. You can drag the pointer to where you want the actual document to start. Split it, delete the unnecessary part, save the trim, and move forward. Once you've done everything, click on the Submit option. This will upload the video. Now it's creating the document. Depending on how long your input video is, the trial account supports up to 60 minutes of video. It will generate the final document in roughly 10 to 15 minutes for an hour-long video. If it's a shorter video, the generation will be faster. Now, this has already generated the document. For example, I've set up this template and it auto-applied this template. If I need to modify something in this document, I can quickly go in. If I want to crop the video to a certain section of the screen, I click on the Crop Image option, which opens this window. I can select where I want to crop, say like this. To apply it to all images, click on Apply Crop to All Images and then Save. This will apply the crop to all images. If I want to highlight something in my documents, I can go to the Edit option and quickly add highlights. It's that easy. You can see the changes. Or if I want a different screenshot from the video, I can click on Add Image, move to a different part of the video, and click Add Screenshot. Editing the document is as simple as editing any Word document. You can type directly, highlight things, delete as needed, or add a screenshot by clicking on Add Image. To upload an external image, click on Upload Image and add something externally. All of this is much like working with a doc file. The easiest way is to make all edits here and directly download the final saved file. This makes your editing much faster and easier than editing in the downloaded Word document. That's how we work with uploading a video. Now, let me show you how to record a video. Click on the Start Recording button, which will open a pop-up. You can click Start Recording and choose whether to record a tab or the entire screen. Then click Share and the recording will start. After that, it's much the same as the upload option, where you choose whether to generate a document, video, or both. Make sure to uncheck video generation so it doesn't consume your AI minutes, and you can follow the same steps after that. Thank you.",rk=[{text:"Hi,",start:.24,end:.5,type:"word"},{text:"everyone.",start:.54,end:1.37,type:"word"},{text:"This",start:1.38,end:1.5,type:"word"},{text:"is",start:1.54,end:1.63,type:"word"},{text:"a",start:1.68,end:1.74,type:"word"},{text:"short",start:1.78,end:2.02,type:"word"},{text:"video",start:2.06,end:2.44,type:"word"},{text:"to",start:2.46,end:2.52,type:"word"},{text:"explain",start:2.56,end:3.02,type:"word"},{text:"how",start:3.06,end:3.23,type:"word"},{text:"you",start:3.26,end:3.34,type:"word"},{text:"can",start:3.36,end:3.5,type:"word"},{text:"create",start:3.54,end:3.84,type:"word"},{text:"documents",start:3.92,end:4.45,type:"word"},{text:"on",start:4.46,end:4.59,type:"word"},{text:"Trupierre.",start:4.62,end:5.85,type:"word"},{text:"What",start:5.88,end:5.99,type:"word"},{text:"you'll",start:6.02,end:6.12,type:"word"},{text:"need",start:6.16,end:6.31,type:"word"},{text:"to",start:6.32,end:6.42,type:"word"},{text:"do",start:6.48,end:6.6,type:"word"},{text:"is",start:6.66,end:6.81,type:"word"},{text:"basically...",start:6.88,end:7.59,type:"word"},{text:"There",start:7.62,end:7.7,type:"word"},{text:"are",start:7.72,end:7.82,type:"word"},{text:"two",start:7.86,end:8,type:"word"},{text:"modalities.",start:8.04,end:9.84,type:"word"},{text:"One",start:9.92,end:10,type:"word"},{text:"option",start:10.02,end:10.34,type:"word"},{text:"is",start:10.38,end:10.48,type:"word"},{text:"to",start:10.52,end:10.62,type:"word"},{text:"start",start:10.66,end:10.86,type:"word"},{text:"recording",start:10.87,end:11.37,type:"word"},{text:"if",start:11.42,end:11.5,type:"word"},{text:"you're",start:11.52,end:11.62,type:"word"},{text:"making",start:11.66,end:11.95,type:"word"},{text:"a",start:11.98,end:12.02,type:"word"},{text:"new",start:12.06,end:12.18,type:"word"},{text:"video,",start:12.22,end:13.06,type:"word"},{text:"or",start:13.1,end:13.21,type:"word"},{text:"if",start:13.24,end:13.34,type:"word"},{text:"you're",start:13.36,end:13.47,type:"word"},{text:"uploading",start:13.52,end:13.87,type:"word"},{text:"a",start:13.9,end:13.96,type:"word"},{text:"video,",start:14.02,end:14.46,type:"word"},{text:"you",start:14.5,end:14.56,type:"word"},{text:"can",start:14.58,end:14.74,type:"word"},{text:"click",start:14.8,end:14.98,type:"word"},{text:"on",start:15.02,end:15.09,type:"word"},{text:"the",start:15.12,end:15.22,type:"word"},{text:"upload",start:15.26,end:15.56,type:"word"},{text:"option.",start:15.64,end:16.6,type:"word"},{text:"Let's",start:16.64,end:16.89,type:"word"},{text:"check",start:16.92,end:17.08,type:"word"},{text:"out",start:17.12,end:17.25,type:"word"},{text:"the",start:17.28,end:17.34,type:"word"},{text:"upload",start:17.36,end:17.78,type:"word"},{text:"a",start:17.82,end:17.84,type:"word"},{text:"video",start:17.94,end:18.32,type:"word"},{text:"flow.",start:18.34,end:19.5,type:"word"},{text:"I",start:19.54,end:19.6,type:"word"},{text:"click",start:19.62,end:19.76,type:"word"},{text:"on",start:19.84,end:19.9,type:"word"},{text:"Upload",start:19.96,end:20.2,type:"word"},{text:"a",start:20.24,end:20.26,type:"word"},{text:"video.",start:20.32,end:21.24,type:"word"},{text:"It's",start:21.28,end:21.36,type:"word"},{text:"a",start:21.37,end:21.42,type:"word"},{text:"good",start:21.44,end:21.58,type:"word"},{text:"practice",start:21.62,end:22,type:"word"},{text:"to",start:22.04,end:22.08,type:"word"},{text:"click",start:22.16,end:22.4,type:"word"},{text:"after",start:22.48,end:22.68,type:"word"},{text:"mentioning",start:22.72,end:23.12,type:"word"},{text:"the",start:23.13,end:23.24,type:"word"},{text:"step",start:23.3,end:23.68,type:"word"},{text:"to",start:23.72,end:23.78,type:"word"},{text:"ensure",start:23.84,end:24.32,type:"word"},{text:"syncing",start:24.38,end:24.72,type:"word"},{text:"and",start:24.74,end:24.84,type:"word"},{text:"screenshotting",start:24.96,end:25.6,type:"word"},{text:"happen",start:25.64,end:25.92,type:"word"},{text:"properly.",start:25.94,end:27.2,type:"word"},{text:"Now,",start:27.24,end:27.7,type:"word"},{text:"I'll",start:27.74,end:27.84,type:"word"},{text:"click",start:27.88,end:28.04,type:"word"},{text:"on",start:28.08,end:28.16,type:"word"},{text:"the",start:28.2,end:28.279,type:"word"},{text:"Select",start:28.32,end:28.6,type:"word"},{text:"a",start:28.64,end:28.66,type:"word"},{text:"video",start:28.72,end:28.97,type:"word"},{text:"option.",start:29.06,end:30.22,type:"word"},{text:"This",start:30.29,end:30.48,type:"word"},{text:"will",start:30.52,end:30.68,type:"word"},{text:"open",start:30.74,end:30.98,type:"word"},{text:"the",start:31,end:31.07,type:"word"},{text:"file",start:31.14,end:31.38,type:"word"},{text:"picker.",start:31.48,end:32.36,type:"word"},{text:"Let",start:32.4,end:32.52,type:"word"},{text:"me",start:32.54,end:32.619,type:"word"},{text:"select",start:32.7,end:33,type:"word"},{text:"a",start:33.04,end:33.1,type:"word"},{text:"file",start:33.14,end:33.36,type:"word"},{text:"from",start:33.44,end:33.55,type:"word"},{text:"here",start:33.64,end:33.84,type:"word"},{text:"and",start:33.92,end:34,type:"word"},{text:"press",start:34.06,end:34.3,type:"word"},{text:"Enter.",start:34.38,end:35.32,type:"word"},{text:"I'll",start:35.4,end:35.54,type:"word"},{text:"choose",start:35.58,end:35.84,type:"word"},{text:"only",start:35.98,end:36.2,type:"word"},{text:"the",start:36.24,end:36.33,type:"word"},{text:"Generate",start:36.42,end:36.75,type:"word"},{text:"Document",start:36.84,end:37.22,type:"word"},{text:"option,",start:37.3,end:38.02,type:"word"},{text:"not",start:38.08,end:38.24,type:"word"},{text:"the",start:38.26,end:38.34,type:"word"},{text:"Generate",start:38.42,end:38.76,type:"word"},{text:"a",start:38.8,end:38.82,type:"word"},{text:"Document",start:38.9,end:39.3,type:"word"},{text:"and",start:39.34,end:39.42,type:"word"},{text:"Video,",start:39.48,end:40.22,type:"word"},{text:"just",start:40.28,end:40.49,type:"word"},{text:"the",start:40.54,end:40.62,type:"word"},{text:"Generate",start:40.66,end:40.99,type:"word"},{text:"Document.",start:41.06,end:42.96,type:"word"},{text:"Uncheck",start:42.97,end:43.38,type:"word"},{text:"the",start:43.4,end:43.48,type:"word"},{text:"Generate",start:43.52,end:43.82,type:"word"},{text:"Video",start:43.88,end:44.12,type:"word"},{text:"option.",start:44.2,end:44.97,type:"word"},{text:"You'll",start:45,end:45.129,type:"word"},{text:"see",start:45.14,end:45.26,type:"word"},{text:"it",start:45.3,end:45.36,type:"word"},{text:"only",start:45.4,end:45.629,type:"word"},{text:"says",start:45.64,end:45.87,type:"word"},{text:"Doc.",start:45.9,end:46.82,type:"word"},{text:"That's",start:46.86,end:47.01,type:"word"},{text:"what",start:47.04,end:47.16,type:"word"},{text:"you'll",start:47.18,end:47.3,type:"word"},{text:"need",start:47.32,end:47.49,type:"word"},{text:"to",start:47.52,end:47.64,type:"word"},{text:"use.",start:47.72,end:48.58,type:"word"},{text:"Then",start:48.62,end:49.05,type:"word"},{text:"I'll",start:49.06,end:49.19,type:"word"},{text:"click",start:49.2,end:49.36,type:"word"},{text:"on",start:49.42,end:49.56,type:"word"},{text:"Submit.",start:49.58,end:51.16,type:"word"},{text:"If",start:51.2,end:51.34,type:"word"},{text:"you",start:51.4,end:51.5,type:"word"},{text:"need",start:51.54,end:51.68,type:"word"},{text:"to",start:51.72,end:51.82,type:"word"},{text:"trim",start:51.86,end:52.08,type:"word"},{text:"certain",start:52.16,end:52.39,type:"word"},{text:"parts,",start:52.48,end:53.02,type:"word"},{text:"a",start:53.08,end:53.16,type:"word"},{text:"good",start:53.2,end:53.3,type:"word"},{text:"approach",start:53.36,end:53.76,type:"word"},{text:"for",start:53.78,end:53.9,type:"word"},{text:"longer",start:53.94,end:54.19,type:"word"},{text:"videos",start:54.28,end:54.8,type:"word"},{text:"is",start:54.84,end:54.94,type:"word"},{text:"to",start:54.98,end:55.06,type:"word"},{text:"handle",start:55.1,end:55.36,type:"word"},{text:"the",start:55.4,end:55.46,type:"word"},{text:"introduction",start:55.54,end:56.02,type:"word"},{text:"section.",start:56.12,end:57.38,type:"word"},{text:"You",start:57.44,end:57.52,type:"word"},{text:"can",start:57.54,end:57.65,type:"word"},{text:"drag",start:57.72,end:57.96,type:"word"},{text:"the",start:58.02,end:58.1,type:"word"},{text:"pointer",start:58.14,end:58.54,type:"word"},{text:"to",start:58.58,end:58.68,type:"word"},{text:"where",start:58.7,end:58.83,type:"word"},{text:"you",start:58.92,end:59,type:"word"},{text:"want",start:59.04,end:59.23,type:"word"},{text:"the",start:59.26,end:59.36,type:"word"},{text:"actual",start:59.44,end:59.81,type:"word"},{text:"document",start:59.81,end:60.26,type:"word"},{text:"to",start:60.269,end:60.34,type:"word"},{text:"start.",start:60.46,end:60.92,type:"word"},{text:"Split",start:61.38,end:61.64,type:"word"},{text:"it,",start:61.68,end:62.1,type:"word"},{text:"delete",start:62.14,end:62.42,type:"word"},{text:"the",start:62.44,end:62.52,type:"word"},{text:"unnecessary",start:62.58,end:63.15,type:"word"},{text:"part,",start:63.24,end:63.92,type:"word"},{text:"save",start:64,end:64.22,type:"word"},{text:"the",start:64.26,end:64.31,type:"word"},{text:"trim,",start:64.379,end:64.86,type:"word"},{text:"and",start:64.9,end:64.97,type:"word"},{text:"move",start:65.04,end:65.16,type:"word"},{text:"forward.",start:65.239,end:65.78,type:"word"},{text:"Once",start:66.98,end:67.12,type:"word"},{text:"you've",start:67.16,end:67.26,type:"word"},{text:"done",start:67.28,end:67.44,type:"word"},{text:"everything,",start:67.48,end:68.04,type:"word"},{text:"click",start:68.08,end:68.26,type:"word"},{text:"on",start:68.28,end:68.37,type:"word"},{text:"the",start:68.4,end:68.45,type:"word"},{text:"Submit",start:68.52,end:68.8,type:"word"},{text:"option.",start:68.9,end:69.56,type:"word"},{text:"This",start:69.6,end:69.72,type:"word"},{text:"will",start:69.74,end:69.89,type:"word"},{text:"upload",start:69.9,end:70.18,type:"word"},{text:"the",start:70.19,end:70.28,type:"word"},{text:"video.",start:70.32,end:74.62,type:"word"},{text:"Now",start:74.63,end:74.87,type:"word"},{text:"it's",start:74.9,end:75.04,type:"word"},{text:"creating",start:75.08,end:75.45,type:"word"},{text:"the",start:75.48,end:75.56,type:"word"},{text:"document.",start:75.62,end:76.86,type:"word"},{text:"Depending",start:76.92,end:77.27,type:"word"},{text:"on",start:77.32,end:77.46,type:"word"},{text:"how",start:77.54,end:77.67,type:"word"},{text:"long",start:77.7,end:77.88,type:"word"},{text:"your",start:77.92,end:78.03,type:"word"},{text:"input",start:78.08,end:78.36,type:"word"},{text:"video",start:78.42,end:78.66,type:"word"},{text:"is,",start:78.74,end:79.29,type:"word"},{text:"the",start:79.32,end:79.42,type:"word"},{text:"trial",start:79.44,end:79.7,type:"word"},{text:"account",start:79.74,end:80.12,type:"word"},{text:"supports",start:80.14,end:80.53,type:"word"},{text:"up",start:80.54,end:80.67,type:"word"},{text:"to",start:80.7,end:80.82,type:"word"},{text:"60",start:80.88,end:81.16,type:"word"},{text:"minutes",start:81.24,end:81.48,type:"word"},{text:"of",start:81.52,end:81.58,type:"word"},{text:"video.",start:81.62,end:82.5,type:"word"},{text:"It",start:82.54,end:82.62,type:"word"},{text:"will",start:82.64,end:82.76,type:"word"},{text:"generate",start:82.8,end:83.2,type:"word"},{text:"the",start:83.21,end:83.32,type:"word"},{text:"final",start:83.36,end:83.62,type:"word"},{text:"document",start:83.64,end:84.14,type:"word"},{text:"in",start:84.16,end:84.26,type:"word"},{text:"roughly",start:84.3,end:84.65,type:"word"},{text:"10",start:84.7,end:84.92,type:"word"},{text:"to",start:84.94,end:85.04,type:"word"},{text:"15",start:85.06,end:85.42,type:"word"},{text:"minutes",start:85.44,end:85.8,type:"word"},{text:"for",start:85.82,end:85.88,type:"word"},{text:"an",start:85.92,end:86,type:"word"},{text:"hour-long",start:86.08,end:86.5,type:"word"},{text:"video.",start:86.52,end:87.8,type:"word"},{text:"If",start:87.82,end:87.88,type:"word"},{text:"it's",start:87.92,end:88.01,type:"word"},{text:"a",start:88.12,end:88.14,type:"word"},{text:"shorter",start:88.16,end:88.45,type:"word"},{text:"video,",start:88.46,end:89.11,type:"word"},{text:"the",start:89.12,end:89.2,type:"word"},{text:"generation",start:89.24,end:89.79,type:"word"},{text:"will",start:89.82,end:89.93,type:"word"},{text:"be",start:89.96,end:90.08,type:"word"},{text:"faster.",start:90.12,end:91.44,type:"word"},{text:"Now,",start:91.45,end:91.95,type:"word"},{text:"this",start:91.98,end:92.09,type:"word"},{text:"has",start:92.12,end:92.28,type:"word"},{text:"already",start:92.34,end:92.69,type:"word"},{text:"generated",start:92.7,end:93.15,type:"word"},{text:"the",start:93.15,end:93.24,type:"word"},{text:"document.",start:93.28,end:94.32,type:"word"},{text:"For",start:94.36,end:94.42,type:"word"},{text:"example,",start:94.46,end:95.04,type:"word"},{text:"I've",start:95.08,end:95.21,type:"word"},{text:"set",start:95.22,end:95.33,type:"word"},{text:"up",start:95.36,end:95.45,type:"word"},{text:"this",start:95.48,end:95.63,type:"word"},{text:"template",start:95.66,end:96.24,type:"word"},{text:"and",start:96.26,end:96.35,type:"word"},{text:"it",start:96.4,end:96.5,type:"word"},{text:"auto-applied",start:96.56,end:97.11,type:"word"},{text:"this",start:97.16,end:97.29,type:"word"},{text:"template.",start:97.32,end:98.84,type:"word"},{text:"If",start:98.88,end:98.95,type:"word"},{text:"I",start:99.1,end:99.11,type:"word"},{text:"need",start:99.16,end:99.29,type:"word"},{text:"to",start:99.32,end:99.42,type:"word"},{text:"modify",start:99.5,end:99.98,type:"word"},{text:"something",start:100,end:100.31,type:"word"},{text:"in",start:100.34,end:100.41,type:"word"},{text:"this",start:100.44,end:100.59,type:"word"},{text:"document,",start:100.6,end:101.52,type:"word"},{text:"I",start:101.58,end:101.6,type:"word"},{text:"can",start:101.64,end:101.76,type:"word"},{text:"quickly",start:101.8,end:102.1,type:"word"},{text:"go",start:102.14,end:102.26,type:"word"},{text:"in.",start:102.36,end:103.46,type:"word"},{text:"If",start:103.52,end:103.58,type:"word"},{text:"I",start:103.64,end:103.68,type:"word"},{text:"want",start:103.76,end:103.86,type:"word"},{text:"to",start:103.88,end:103.98,type:"word"},{text:"crop",start:104.02,end:104.2,type:"word"},{text:"the",start:104.28,end:104.34,type:"word"},{text:"video",start:104.38,end:104.76,type:"word"},{text:"to",start:104.8,end:104.88,type:"word"},{text:"a",start:104.89,end:105,type:"word"},{text:"certain",start:105.04,end:105.32,type:"word"},{text:"section",start:105.38,end:105.67,type:"word"},{text:"of",start:105.7,end:105.79,type:"word"},{text:"the",start:105.8,end:105.9,type:"word"},{text:"screen,",start:105.96,end:106.88,type:"word"},{text:"I",start:106.96,end:107,type:"word"},{text:"click",start:107.06,end:107.2,type:"word"},{text:"on",start:107.24,end:107.31,type:"word"},{text:"the",start:107.34,end:107.41,type:"word"},{text:"Crop",start:107.44,end:107.64,type:"word"},{text:"Image",start:107.72,end:107.92,type:"word"},{text:"option,",start:108,end:108.88,type:"word"},{text:"which",start:108.92,end:109.04,type:"word"},{text:"opens",start:109.1,end:109.38,type:"word"},{text:"this",start:109.44,end:109.57,type:"word"},{text:"window.",start:109.6,end:110.74,type:"word"},{text:"I",start:110.81,end:110.92,type:"word"},{text:"can",start:110.96,end:111.08,type:"word"},{text:"select",start:111.09,end:111.4,type:"word"},{text:"where",start:111.41,end:111.52,type:"word"},{text:"I",start:111.58,end:111.6,type:"word"},{text:"want",start:111.64,end:111.76,type:"word"},{text:"to",start:111.78,end:111.86,type:"word"},{text:"crop,",start:111.88,end:112.26,type:"word"},{text:"say",start:112.32,end:112.44,type:"word"},{text:"like",start:112.46,end:112.64,type:"word"},{text:"this.",start:112.7,end:113.82,type:"word"},{text:"To",start:113.86,end:113.94,type:"word"},{text:"apply",start:113.98,end:114.24,type:"word"},{text:"it",start:114.28,end:114.34,type:"word"},{text:"to",start:114.38,end:114.46,type:"word"},{text:"all",start:114.52,end:114.64,type:"word"},{text:"images,",start:114.68,end:115.36,type:"word"},{text:"click",start:115.4,end:115.56,type:"word"},{text:"on",start:115.62,end:115.72,type:"word"},{text:"Apply",start:115.76,end:116,type:"word"},{text:"Crop",start:116.1,end:116.34,type:"word"},{text:"to",start:116.38,end:116.46,type:"word"},{text:"All",start:116.52,end:116.64,type:"word"},{text:"Images",start:116.68,end:117.05,type:"word"},{text:"and",start:117.14,end:117.23,type:"word"},{text:"then",start:117.26,end:117.42,type:"word"},{text:"Save.",start:117.46,end:118.48,type:"word"},{text:"This",start:118.52,end:118.63,type:"word"},{text:"will",start:118.66,end:118.75,type:"word"},{text:"apply",start:118.76,end:119.02,type:"word"},{text:"the",start:119.06,end:119.12,type:"word"},{text:"crop",start:119.16,end:119.38,type:"word"},{text:"to",start:119.42,end:119.48,type:"word"},{text:"all",start:119.54,end:119.65,type:"word"},{text:"images.",start:119.68,end:120.13,type:"word"},{text:"If",start:121.24,end:121.3,type:"word"},{text:"I",start:121.31,end:121.4,type:"word"},{text:"want",start:121.41,end:121.52,type:"word"},{text:"to",start:121.54,end:121.62,type:"word"},{text:"highlight",start:121.66,end:122.02,type:"word"},{text:"something",start:122.06,end:122.29,type:"word"},{text:"in",start:122.32,end:122.38,type:"word"},{text:"my",start:122.4,end:122.52,type:"word"},{text:"documents,",start:122.6,end:123.18,type:"word"},{text:"I",start:123.26,end:123.3,type:"word"},{text:"can",start:123.32,end:123.43,type:"word"},{text:"go",start:123.46,end:123.54,type:"word"},{text:"to",start:123.56,end:123.62,type:"word"},{text:"the",start:123.66,end:123.78,type:"word"},{text:"Edit",start:123.82,end:124.02,type:"word"},{text:"option",start:124.1,end:124.75,type:"word"},{text:"and",start:124.75,end:124.9,type:"word"},{text:"quickly",start:124.96,end:125.28,type:"word"},{text:"add",start:125.34,end:125.46,type:"word"},{text:"highlights.",start:125.5,end:126.61,type:"word"},{text:"It's",start:126.66,end:126.8,type:"word"},{text:"that",start:126.88,end:127.01,type:"word"},{text:"easy.",start:127.04,end:127.81,type:"word"},{text:"You",start:127.84,end:127.9,type:"word"},{text:"can",start:127.92,end:128.07,type:"word"},{text:"see",start:128.1,end:128.229,type:"word"},{text:"the",start:128.229,end:128.32,type:"word"},{text:"changes.",start:128.36,end:129.769,type:"word"},{text:"Or",start:129.84,end:130.09,type:"word"},{text:"if",start:130.12,end:130.19,type:"word"},{text:"I",start:130.32,end:130.329,type:"word"},{text:"want",start:130.36,end:130.44,type:"word"},{text:"a",start:130.479,end:130.5,type:"word"},{text:"different",start:130.62,end:130.88,type:"word"},{text:"screenshot",start:130.92,end:131.42,type:"word"},{text:"from",start:131.46,end:131.58,type:"word"},{text:"the",start:131.62,end:131.7,type:"word"},{text:"video,",start:131.74,end:132.52,type:"word"},{text:"I",start:132.6,end:132.64,type:"word"},{text:"can",start:132.66,end:132.76,type:"word"},{text:"click",start:132.82,end:132.98,type:"word"},{text:"on",start:133.02,end:133.12,type:"word"},{text:"Add",start:133.22,end:133.4,type:"word"},{text:"Image,",start:133.46,end:134.16,type:"word"},{text:"move",start:134.22,end:134.36,type:"word"},{text:"to",start:134.4,end:134.48,type:"word"},{text:"a",start:134.489,end:134.54,type:"word"},{text:"different",start:134.6,end:134.8,type:"word"},{text:"part",start:134.86,end:134.98,type:"word"},{text:"of",start:135.02,end:135.06,type:"word"},{text:"the",start:135.1,end:135.14,type:"word"},{text:"video,",start:135.2,end:135.7,type:"word"},{text:"and",start:135.72,end:135.8,type:"word"},{text:"click",start:135.86,end:136.06,type:"word"},{text:"Add",start:136.18,end:136.34,type:"word"},{text:"Screenshot.",start:136.42,end:137.84,type:"word"},{text:"Editing",start:137.92,end:138.2,type:"word"},{text:"the",start:138.24,end:138.3,type:"word"},{text:"document",start:138.34,end:138.88,type:"word"},{text:"is",start:138.92,end:138.98,type:"word"},{text:"as",start:139.02,end:139.14,type:"word"},{text:"simple",start:139.2,end:139.48,type:"word"},{text:"as",start:139.54,end:139.64,type:"word"},{text:"editing",start:139.78,end:140.08,type:"word"},{text:"any",start:140.2,end:140.39,type:"word"},{text:"Word",start:140.42,end:140.64,type:"word"},{text:"document.",start:140.65,end:141.72,type:"word"},{text:"You",start:141.76,end:141.84,type:"word"},{text:"can",start:141.88,end:142.06,type:"word"},{text:"type",start:142.12,end:142.32,type:"word"},{text:"directly,",start:142.38,end:143.16,type:"word"},{text:"highlight",start:143.22,end:143.62,type:"word"},{text:"things,",start:143.63,end:144.26,type:"word"},{text:"delete",start:144.3,end:144.62,type:"word"},{text:"as",start:144.68,end:144.8,type:"word"},{text:"needed,",start:144.84,end:145.609,type:"word"},{text:"or",start:145.64,end:145.79,type:"word"},{text:"add",start:145.84,end:145.94,type:"word"},{text:"a",start:145.95,end:146.06,type:"word"},{text:"screenshot",start:146.1,end:146.65,type:"word"},{text:"by",start:146.68,end:146.8,type:"word"},{text:"clicking",start:146.84,end:147.12,type:"word"},{text:"on",start:147.18,end:147.35,type:"word"},{text:"Add",start:147.42,end:147.549,type:"word"},{text:"Image.",start:147.66,end:149.6,type:"word"},{text:"To",start:149.64,end:149.7,type:"word"},{text:"upload",start:149.74,end:150.02,type:"word"},{text:"an",start:150.06,end:150.16,type:"word"},{text:"external",start:150.22,end:150.64,type:"word"},{text:"image,",start:150.72,end:151.3,type:"word"},{text:"click",start:151.34,end:151.54,type:"word"},{text:"on",start:151.58,end:151.7,type:"word"},{text:"Upload",start:151.78,end:152.08,type:"word"},{text:"Image",start:152.18,end:152.44,type:"word"},{text:"and",start:152.5,end:152.6,type:"word"},{text:"add",start:152.66,end:152.82,type:"word"},{text:"something",start:152.86,end:153.13,type:"word"},{text:"externally.",start:153.22,end:154.5,type:"word"},{text:"All",start:154.56,end:154.66,type:"word"},{text:"of",start:154.7,end:154.76,type:"word"},{text:"this",start:154.82,end:154.92,type:"word"},{text:"is",start:154.98,end:155.08,type:"word"},{text:"much",start:155.12,end:155.28,type:"word"},{text:"like",start:155.32,end:155.46,type:"word"},{text:"working",start:155.5,end:155.74,type:"word"},{text:"with",start:155.78,end:155.84,type:"word"},{text:"a",start:155.88,end:155.94,type:"word"},{text:"doc",start:155.96,end:156.16,type:"word"},{text:"file.",start:156.22,end:157.08,type:"word"},{text:"The",start:157.12,end:157.2,type:"word"},{text:"easiest",start:157.24,end:157.54,type:"word"},{text:"way",start:157.62,end:157.78,type:"word"},{text:"is",start:157.82,end:157.9,type:"word"},{text:"to",start:157.94,end:157.989,type:"word"},{text:"make",start:158.04,end:158.24,type:"word"},{text:"all",start:158.32,end:158.46,type:"word"},{text:"edits",start:158.52,end:158.74,type:"word"},{text:"here",start:158.76,end:159.02,type:"word"},{text:"and",start:159.06,end:159.15,type:"word"},{text:"directly",start:159.2,end:159.62,type:"word"},{text:"download",start:159.66,end:160,type:"word"},{text:"the",start:160.02,end:160.12,type:"word"},{text:"final",start:160.16,end:160.39,type:"word"},{text:"saved",start:160.42,end:160.69,type:"word"},{text:"file.",start:160.76,end:162.26,type:"word"},{text:"This",start:162.32,end:162.46,type:"word"},{text:"makes",start:162.5,end:162.7,type:"word"},{text:"your",start:162.74,end:162.86,type:"word"},{text:"editing",start:162.9,end:163.24,type:"word"},{text:"much",start:163.28,end:163.53,type:"word"},{text:"faster",start:163.56,end:163.94,type:"word"},{text:"and",start:163.96,end:164.09,type:"word"},{text:"easier",start:164.14,end:164.76,type:"word"},{text:"than",start:164.78,end:164.97,type:"word"},{text:"editing",start:165,end:165.35,type:"word"},{text:"in",start:165.36,end:165.42,type:"word"},{text:"the",start:165.46,end:165.54,type:"word"},{text:"downloaded",start:165.58,end:166.08,type:"word"},{text:"Word",start:166.12,end:166.3,type:"word"},{text:"document.",start:166.32,end:167.5,type:"word"},{text:"That's",start:167.51,end:167.78,type:"word"},{text:"how",start:167.8,end:167.93,type:"word"},{text:"we",start:167.96,end:168.06,type:"word"},{text:"work",start:168.12,end:168.26,type:"word"},{text:"with",start:168.3,end:168.4,type:"word"},{text:"uploading",start:168.46,end:168.829,type:"word"},{text:"a",start:168.86,end:168.92,type:"word"},{text:"video.",start:168.94,end:170.329,type:"word"},{text:"Now,",start:170.42,end:170.8,type:"word"},{text:"let",start:170.84,end:170.94,type:"word"},{text:"me",start:170.98,end:171.08,type:"word"},{text:"show",start:171.1,end:171.24,type:"word"},{text:"you",start:171.28,end:171.34,type:"word"},{text:"how",start:171.38,end:171.45,type:"word"},{text:"to",start:171.48,end:171.52,type:"word"},{text:"record",start:171.56,end:171.84,type:"word"},{text:"a",start:171.86,end:171.9,type:"word"},{text:"video.",start:171.94,end:172.96,type:"word"},{text:"Click",start:173.02,end:173.26,type:"word"},{text:"on",start:173.32,end:173.4,type:"word"},{text:"the",start:173.44,end:173.489,type:"word"},{text:"Start",start:173.62,end:173.8,type:"word"},{text:"Recording",start:173.86,end:174.23,type:"word"},{text:"button,",start:174.3,end:174.8,type:"word"},{text:"which",start:174.86,end:175,type:"word"},{text:"will",start:175.04,end:175.14,type:"word"},{text:"open",start:175.2,end:175.359,type:"word"},{text:"a",start:175.38,end:175.44,type:"word"},{text:"pop-up.",start:175.48,end:176.44,type:"word"},{text:"You",start:176.5,end:176.54,type:"word"},{text:"can",start:176.58,end:176.68,type:"word"},{text:"click",start:176.76,end:177,type:"word"},{text:"Start",start:177.12,end:177.28,type:"word"},{text:"Recording",start:177.34,end:177.8,type:"word"},{text:"and",start:177.9,end:177.97,type:"word"},{text:"choose",start:178.06,end:178.29,type:"word"},{text:"whether",start:178.34,end:178.56,type:"word"},{text:"to",start:178.6,end:178.65,type:"word"},{text:"record",start:178.7,end:179,type:"word"},{text:"a",start:179.06,end:179.1,type:"word"},{text:"tab",start:179.18,end:179.48,type:"word"},{text:"or",start:179.94,end:180.06,type:"word"},{text:"the",start:180.1,end:180.14,type:"word"},{text:"entire",start:180.24,end:180.52,type:"word"},{text:"screen.",start:180.58,end:181.02,type:"word"},{text:"Then",start:182.28,end:182.5,type:"word"},{text:"click",start:182.56,end:182.72,type:"word"},{text:"Share",start:182.78,end:183.04,type:"word"},{text:"and",start:183.46,end:183.52,type:"word"},{text:"the",start:183.56,end:183.59,type:"word"},{text:"recording",start:183.64,end:184.02,type:"word"},{text:"will",start:184.04,end:184.109,type:"word"},{text:"start.",start:184.2,end:185.38,type:"word"},{text:"After",start:185.48,end:185.65,type:"word"},{text:"that,",start:185.72,end:186.22,type:"word"},{text:"it's",start:186.28,end:186.42,type:"word"},{text:"much",start:186.48,end:186.68,type:"word"},{text:"the",start:186.72,end:186.82,type:"word"},{text:"same",start:186.86,end:187.06,type:"word"},{text:"as",start:187.12,end:187.18,type:"word"},{text:"the",start:187.22,end:187.3,type:"word"},{text:"upload",start:187.36,end:187.62,type:"word"},{text:"option,",start:187.68,end:188.46,type:"word"},{text:"where",start:188.5,end:188.6,type:"word"},{text:"you",start:188.62,end:188.72,type:"word"},{text:"choose",start:188.78,end:189,type:"word"},{text:"whether",start:189.06,end:189.26,type:"word"},{text:"to",start:189.3,end:189.35,type:"word"},{text:"generate",start:189.44,end:189.74,type:"word"},{text:"a",start:189.78,end:189.82,type:"word"},{text:"document,",start:189.86,end:190.34,type:"word"},{text:"video,",start:190.4,end:190.75,type:"word"},{text:"or",start:190.75,end:190.88,type:"word"},{text:"both.",start:190.9,end:192.64,type:"word"},{text:"Make",start:192.7,end:192.81,type:"word"},{text:"sure",start:192.86,end:192.98,type:"word"},{text:"to",start:193.02,end:193.1,type:"word"},{text:"uncheck",start:193.16,end:193.58,type:"word"},{text:"video",start:193.59,end:193.9,type:"word"},{text:"generation",start:193.94,end:194.52,type:"word"},{text:"so",start:194.53,end:194.62,type:"word"},{text:"it",start:194.66,end:194.7,type:"word"},{text:"doesn't",start:194.74,end:194.97,type:"word"},{text:"consume",start:194.98,end:195.36,type:"word"},{text:"your",start:195.4,end:195.5,type:"word"},{text:"AI",start:195.56,end:195.8,type:"word"},{text:"minutes,",start:195.84,end:196.5,type:"word"},{text:"and",start:196.52,end:196.6,type:"word"},{text:"you",start:196.64,end:196.66,type:"word"},{text:"can",start:196.7,end:196.85,type:"word"},{text:"follow",start:196.88,end:197.14,type:"word"},{text:"the",start:197.18,end:197.26,type:"word"},{text:"same",start:197.3,end:197.52,type:"word"},{text:"steps",start:197.58,end:197.9,type:"word"},{text:"after",start:197.96,end:198.2,type:"word"},{text:"that.",start:198.24,end:199.36,type:"word"},{text:"Thank",start:199.37,end:199.6,type:"word"},{text:"you.",start:199.66,end:200.42,type:"word"}],ik={text:nk,words:rk},ok=ik;async function sk(){return new Promise(t=>setTimeout(()=>t(ok),150))}function ak(){const t=Cl(),[e,n]=k.useState(null),[r,i]=k.useState(!0),o=ln(h=>h.player.padding),s=ln(h=>h.player.rounding),a=ln(h=>h.player.isPlaying),l=k.useRef(0),c=k.useRef(null),u=ln(h=>h.player.currentTime);k.useEffect(()=>{l.current=u},[u]);const d=k.useCallback(h=>{t(c3(h)),t(Np(0))},[t]);return k.useEffect(()=>{sk().then(h=>{n(h),i(!1)})},[]),tk((e==null?void 0:e.words)??[],l,c),r?q.jsxs(qe,{sx:{height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#0d0f14",flexDirection:"column",gap:2},children:[q.jsx(XR,{sx:{color:"#6c63ff"}}),q.jsx(Pr,{sx:{fontSize:13,color:"rgba(122,130,153,0.8)",fontFamily:"Sora, sans-serif"},children:"Loading transcript…"})]}):q.jsxs(qe,{sx:{display:"flex",flexDirection:"column",height:"100vh",background:"#0d0f14",overflow:"hidden"},children:[q.jsxs(qe,{sx:{display:"flex",alignItems:"center",justifyContent:"space-between",px:2.5,height:48,borderBottom:"1px solid rgba(255,255,255,0.08)",background:"#161a22",flexShrink:0},children:[q.jsxs(qe,{sx:{display:"flex",alignItems:"center",gap:1},children:[q.jsx(qe,{sx:{width:28,height:28,borderRadius:"8px",background:"rgba(108,99,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center"},children:q.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[q.jsx("rect",{x:"2",y:"8",width:"2.5",height:"6",rx:"1",fill:"#6c63ff"}),q.jsx("rect",{x:"6.5",y:"4.5",width:"2.5",height:"9.5",rx:"1",fill:"#6c63ff",opacity:"0.7"}),q.jsx("rect",{x:"11",y:"2",width:"2.5",height:"12",rx:"1",fill:"#6c63ff",opacity:"0.4"})]})}),q.jsx(Pr,{sx:{fontSize:14,fontWeight:600,color:"#6c63ff",fontFamily:"Sora, sans-serif",letterSpacing:"0.04em"},children:"CanvasStudio"})]}),q.jsx(qe,{sx:{fontSize:11,color:"rgba(122,130,153,0.7)",fontFamily:"DM Mono, monospace",background:"#1e2330",px:1.5,py:.5,borderRadius:"20px",border:"1px solid rgba(255,255,255,0.08)"},children:"Three.js · Redux Toolkit · MUI"})]}),q.jsxs(qe,{sx:{display:"flex",flex:1,overflow:"hidden"},children:[q.jsxs(qe,{sx:{width:300,flexShrink:0,borderRight:"1px solid rgba(255,255,255,0.08)",background:"#161a22",display:"flex",flexDirection:"column",overflow:"hidden"},children:[q.jsx(qe,{sx:{flex:1,overflow:"hidden",display:"flex",flexDirection:"column"},children:e&&q.jsx(bw,{words:e.words})}),q.jsx(Cw,{})]}),q.jsxs(qe,{sx:{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"},children:[q.jsx(qe,{sx:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",p:3,overflow:"hidden"},children:q.jsx(ww,{padding:o,rounding:s,isPlaying:a,currentTimeRef:l,videoRef:c,onDurationReady:d})}),q.jsx(Pw,{})]})]})]})}const lk=lg({palette:{mode:"dark",primary:{main:"#6c63ff"},background:{default:"#0d0f14",paper:"#161a22"}},typography:{fontFamily:"Sora, sans-serif"},components:{MuiCssBaseline:{styleOverrides:`
        *, *::before, *::after { box-sizing: border-box; }
        html, body, #root { height: 100%; margin: 0; padding: 0; overflow: hidden; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 10px; }
      `}}});wh.createRoot(document.getElementById("root")).render(q.jsx(ao.StrictMode,{children:q.jsx(TT,{store:y3,children:q.jsxs(UA,{theme:lk,children:[q.jsx(ZR,{}),q.jsx(ak,{})]})})}));
