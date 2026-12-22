var PaperUI=(()=>{var Ke=Object.defineProperty;var xo=Object.getOwnPropertyDescriptor;var go=Object.getOwnPropertyNames;var vo=Object.prototype.hasOwnProperty;var yo=(t,e)=>{for(var r in e)Ke(t,r,{get:e[r],enumerable:!0})},wo=(t,e,r,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of go(e))!vo.call(t,a)&&a!==r&&Ke(t,a,{get:()=>e[a],enumerable:!(o=xo(e,a))||o.enumerable});return t};var bo=t=>wo(Ke({},"__esModule",{value:!0}),t);var na={};yo(na,{collect:()=>fa,icon:()=>co,mark:()=>la,navigate:()=>ia,reflow:()=>sa,reveal:()=>ho});var je=new Set,Y=new Map,B,Xe="ltr",Ze="en",Zt=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Zt){let t=new MutationObserver(Jt);Xe=document.documentElement.dir||"ltr",Ze=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function U(...t){t.map(e=>{let r=e.$code.toLowerCase();Y.has(r)?Y.set(r,Object.assign(Object.assign({},Y.get(r)),e)):Y.set(r,e),B||(B=e)}),Jt()}function Jt(){Zt&&(Xe=document.documentElement.dir||"ltr",Ze=document.documentElement.lang||navigator.language),[...je.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var Ce=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){je.add(this.host)}hostDisconnected(){je.delete(this.host)}dir(){return`${this.host.dir||Xe}`.toLowerCase()}lang(){let e=`${this.host.lang||Ze}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return B?B.$code.toLowerCase():"en"}}getTranslationData(e){var r,o;let a;try{a=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let s=a.language.toLowerCase(),l=(o=(r=a.region)===null||r===void 0?void 0:r.toLowerCase())!==null&&o!==void 0?o:"",f=Y.get(`${s}-${l}`),i=Y.get(s);return{locale:a,language:s,region:l,primary:f,secondary:i}}exists(e,r){var o;let{primary:a,secondary:s}=this.getTranslationData((o=r.lang)!==null&&o!==void 0?o:this.lang());return r=Object.assign({includeFallback:!1},r),!!(a&&a[e]||s&&s[e]||r.includeFallback&&B&&B[e])}term(e,...r){let{primary:o,secondary:a}=this.getTranslationData(this.lang()),s;if(o&&o[e])s=o[e];else if(a&&a[e])s=a[e];else if(B&&B[e])s=B[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof s=="function"?s(...r):s}date(e,r){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),r).format(e)}number(e,r){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),r).format(e)}relativeTime(e,r,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(e,r)}};var Yt={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:t=>`Slide ${t}`,toggleColorFormat:"Toggle color format"};U(Yt);var Qt=Yt;var Q=class extends Ce{};U(Qt);var rr=Object.defineProperty,Co=Object.defineProperties,So=Object.getOwnPropertyDescriptor,Ao=Object.getOwnPropertyDescriptors,er=Object.getOwnPropertySymbols,_o=Object.prototype.hasOwnProperty,ko=Object.prototype.propertyIsEnumerable,Je=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),Ye=t=>{throw TypeError(t)},tr=(t,e,r)=>e in t?rr(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r,H=(t,e)=>{for(var r in e||(e={}))_o.call(e,r)&&tr(t,r,e[r]);if(er)for(var r of er(e))ko.call(e,r)&&tr(t,r,e[r]);return t},Qe=(t,e)=>Co(t,Ao(e)),u=(t,e,r,o)=>{for(var a=o>1?void 0:o?So(e,r):e,s=t.length-1,l;s>=0;s--)(l=t[s])&&(a=(o?l(e,r,a):l(a))||a);return o&&a&&rr(e,r,a),a},or=(t,e,r)=>e.has(t)||Ye("Cannot "+r),ar=(t,e,r)=>(or(t,e,"read from private field"),r?r.call(t):e.get(t)),sr=(t,e,r)=>e.has(t)?Ye("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,r),lr=(t,e,r,o)=>(or(t,e,"write to private field"),o?o.call(t,r):e.set(t,r),r),Po=function(t,e){this[0]=t,this[1]=e},ir=t=>{var e=t[Je("asyncIterator")],r=!1,o,a={};return e==null?(e=t[Je("iterator")](),o=s=>a[s]=l=>e[s](l)):(e=e.call(t),o=s=>a[s]=l=>{if(r){if(r=!1,s==="throw")throw l;return l}return r=!0,{done:!1,value:new Po(new Promise(f=>{var i=e[s](l);i instanceof Object||Ye("Object expected"),f(i)}),1)}}),a[Je("iterator")]=()=>a,o("next"),"throw"in e?o("throw"):a.throw=s=>{throw s},"return"in e&&o("return"),a};var Eo={$code:"zh-cn",$name:"\u7B80\u4F53\u4E2D\u6587",$dir:"ltr",carousel:"\u8DD1\u9A6C\u706F",clearEntry:"\u6E05\u7A7A",close:"\u5173\u95ED",copied:"\u5DF2\u590D\u5236",copy:"\u590D\u5236",currentValue:"\u5F53\u524D\u503C",error:"\u9519\u8BEF",goToSlide:(t,e)=>`\u8F6C\u5230\u7B2C ${t} \u5F20\u5E7B\u706F\u7247\uFF0C\u5171 ${e} \u5F20`,hidePassword:"\u9690\u85CF\u5BC6\u7801",loading:"\u52A0\u8F7D\u4E2D",nextSlide:"\u4E0B\u4E00\u5F20\u5E7B\u706F\u7247",numOptionsSelected:t=>t===0?"\u672A\u9009\u62E9\u4EFB\u4F55\u9879\u76EE":t===1?"\u5DF2\u9009\u62E9 1 \u4E2A\u9879\u76EE":`${t} \u9009\u62E9\u9879\u76EE`,previousSlide:"\u4E0A\u4E00\u5F20\u5E7B\u706F\u7247",progress:"\u8FDB\u5EA6",remove:"\u5220\u9664",resize:"\u8C03\u6574\u5927\u5C0F",scrollToEnd:"\u6EDA\u52A8\u81F3\u9875\u5C3E",scrollToStart:"\u6EDA\u52A8\u81F3\u9875\u9996",selectAColorFromTheScreen:"\u4ECE\u5C4F\u5E55\u4E2D\u9009\u62E9\u4E00\u79CD\u989C\u8272",showPassword:"\u663E\u793A\u5BC6\u7801",slideNum:t=>`\u5E7B\u706F\u7247 ${t}`,toggleColorFormat:"\u5207\u6362\u989C\u8272\u6A21\u5F0F"};U(Eo);/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Se=globalThis,Ae=Se.ShadowRoot&&(Se.ShadyCSS===void 0||Se.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,et=Symbol(),fr=new WeakMap,se=class{constructor(e,r,o){if(this._$cssResult$=!0,o!==et)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=r}get styleSheet(){let e=this.o,r=this.t;if(Ae&&e===void 0){let o=r!==void 0&&r.length===1;o&&(e=fr.get(r)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&fr.set(r,e))}return e}toString(){return this.cssText}},nr=t=>new se(typeof t=="string"?t:t+"",void 0,et),S=(t,...e)=>{let r=t.length===1?t[0]:e.reduce((o,a,s)=>o+(l=>{if(l._$cssResult$===!0)return l.cssText;if(typeof l=="number")return l;throw Error("Value passed to 'css' function must be a 'css' function result: "+l+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+t[s+1],t[0]);return new se(r,t,et)},dr=(t,e)=>{if(Ae)t.adoptedStyleSheets=e.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of e){let o=document.createElement("style"),a=Se.litNonce;a!==void 0&&o.setAttribute("nonce",a),o.textContent=r.cssText,t.appendChild(o)}},tt=Ae?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let r="";for(let o of e.cssRules)r+=o.cssText;return nr(r)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Mo,defineProperty:To,getOwnPropertyDescriptor:$o,getOwnPropertyNames:Bo,getOwnPropertySymbols:Do,getPrototypeOf:Lo}=Object,R=globalThis,ur=R.trustedTypes,Fo=ur?ur.emptyScript:"",Ro=R.reactiveElementPolyfillSupport,le=(t,e)=>t,ie={toAttribute(t,e){switch(e){case Boolean:t=t?Fo:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let r=t;switch(e){case Boolean:r=t!==null;break;case Number:r=t===null?null:Number(t);break;case Object:case Array:try{r=JSON.parse(t)}catch{r=null}}return r}},_e=(t,e)=>!Mo(t,e),pr={attribute:!0,type:String,converter:ie,reflect:!1,useDefault:!1,hasChanged:_e};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),R.litPropertyMetadata??(R.litPropertyMetadata=new WeakMap);var D=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,r=pr){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(e,r),!r.noAccessor){let o=Symbol(),a=this.getPropertyDescriptor(e,o,r);a!==void 0&&To(this.prototype,e,a)}}static getPropertyDescriptor(e,r,o){let{get:a,set:s}=$o(this.prototype,e)??{get(){return this[r]},set(l){this[r]=l}};return{get:a,set(l){let f=a?.call(this);s?.call(this,l),this.requestUpdate(e,f,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??pr}static _$Ei(){if(this.hasOwnProperty(le("elementProperties")))return;let e=Lo(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(le("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(le("properties"))){let r=this.properties,o=[...Bo(r),...Do(r)];for(let a of o)this.createProperty(a,r[a])}let e=this[Symbol.metadata];if(e!==null){let r=litPropertyMetadata.get(e);if(r!==void 0)for(let[o,a]of r)this.elementProperties.set(o,a)}this._$Eh=new Map;for(let[r,o]of this.elementProperties){let a=this._$Eu(r,o);a!==void 0&&this._$Eh.set(a,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let r=[];if(Array.isArray(e)){let o=new Set(e.flat(1/0).reverse());for(let a of o)r.unshift(tt(a))}else e!==void 0&&r.push(tt(e));return r}static _$Eu(e,r){let o=r.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,r=this.constructor.elementProperties;for(let o of r.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return dr(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,r,o){this._$AK(e,o)}_$ET(e,r){let o=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,o);if(a!==void 0&&o.reflect===!0){let s=(o.converter?.toAttribute!==void 0?o.converter:ie).toAttribute(r,o.type);this._$Em=e,s==null?this.removeAttribute(a):this.setAttribute(a,s),this._$Em=null}}_$AK(e,r){let o=this.constructor,a=o._$Eh.get(e);if(a!==void 0&&this._$Em!==a){let s=o.getPropertyOptions(a),l=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:ie;this._$Em=a;let f=l.fromAttribute(r,s.type);this[a]=f??this._$Ej?.get(a)??f,this._$Em=null}}requestUpdate(e,r,o,a=!1,s){if(e!==void 0){let l=this.constructor;if(a===!1&&(s=this[e]),o??(o=l.getPropertyOptions(e)),!((o.hasChanged??_e)(s,r)||o.useDefault&&o.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(l._$Eu(e,o))))return;this.C(e,r,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,r,{useDefault:o,reflect:a,wrapped:s},l){o&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,l??r??this[e]),s!==!0||l!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(r=void 0),this._$AL.set(e,r)),a===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[a,s]of this._$Ep)this[a]=s;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[a,s]of o){let{wrapped:l}=s,f=this[a];l!==!0||this._$AL.has(a)||f===void 0||this.C(a,void 0,s,f)}}let e=!1,r=this._$AL;try{e=this.shouldUpdate(r),e?(this.willUpdate(r),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(r)):this._$EM()}catch(o){throw e=!1,this._$EM(),o}e&&this._$AE(r)}willUpdate(e){}_$AE(e){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(r=>this._$ET(r,this[r]))),this._$EM()}updated(e){}firstUpdated(e){}};D.elementStyles=[],D.shadowRootOptions={mode:"open"},D[le("elementProperties")]=new Map,D[le("finalized")]=new Map,Ro?.({ReactiveElement:D}),(R.reactiveElementVersions??(R.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ne=globalThis,mr=t=>t,ke=ne.trustedTypes,cr=ke?ke.createPolicy("lit-html",{createHTML:t=>t}):void 0,ot="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,at="?"+L,Oo=`<${at}>`,N=document,de=()=>N.createComment(""),ue=t=>t===null||typeof t!="object"&&typeof t!="function",st=Array.isArray,wr=t=>st(t)||typeof t?.[Symbol.iterator]=="function",rt=`[ 	
\f\r]`,fe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,hr=/-->/g,xr=/>/g,V=RegExp(`>|${rt}(?:([^\\s"'>=/]+)(${rt}*=${rt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),gr=/'/g,vr=/"/g,br=/^(?:script|style|textarea|title)$/i,lt=t=>(e,...r)=>({_$litType$:t,strings:e,values:r}),A=lt(1),Cr=lt(2),Sr=lt(3),F=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),yr=new WeakMap,I=N.createTreeWalker(N,129);function Ar(t,e){if(!st(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return cr!==void 0?cr.createHTML(e):e}var _r=(t,e)=>{let r=t.length-1,o=[],a,s=e===2?"<svg>":e===3?"<math>":"",l=fe;for(let f=0;f<r;f++){let i=t[f],n,p,d=-1,h=0;for(;h<i.length&&(l.lastIndex=h,p=l.exec(i),p!==null);)h=l.lastIndex,l===fe?p[1]==="!--"?l=hr:p[1]!==void 0?l=xr:p[2]!==void 0?(br.test(p[2])&&(a=RegExp("</"+p[2],"g")),l=V):p[3]!==void 0&&(l=V):l===V?p[0]===">"?(l=a??fe,d=-1):p[1]===void 0?d=-2:(d=l.lastIndex-p[2].length,n=p[1],l=p[3]===void 0?V:p[3]==='"'?vr:gr):l===vr||l===gr?l=V:l===hr||l===xr?l=fe:(l=V,a=void 0);let x=l===V&&t[f+1].startsWith("/>")?" ":"";s+=l===fe?i+Oo:d>=0?(o.push(n),i.slice(0,d)+ot+i.slice(d)+L+x):i+L+(d===-2?f:x)}return[Ar(t,s+(t[r]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]},pe=class t{constructor({strings:e,_$litType$:r},o){let a;this.parts=[];let s=0,l=0,f=e.length-1,i=this.parts,[n,p]=_r(e,r);if(this.el=t.createElement(n,o),I.currentNode=this.el.content,r===2||r===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(a=I.nextNode())!==null&&i.length<f;){if(a.nodeType===1){if(a.hasAttributes())for(let d of a.getAttributeNames())if(d.endsWith(ot)){let h=p[l++],x=a.getAttribute(d).split(L),q=/([.?@])?(.*)/.exec(h);i.push({type:1,index:s,name:q[2],strings:x,ctor:q[1]==="."?Ee:q[1]==="?"?Me:q[1]==="@"?Te:G}),a.removeAttribute(d)}else d.startsWith(L)&&(i.push({type:6,index:s}),a.removeAttribute(d));if(br.test(a.tagName)){let d=a.textContent.split(L),h=d.length-1;if(h>0){a.textContent=ke?ke.emptyScript:"";for(let x=0;x<h;x++)a.append(d[x],de()),I.nextNode(),i.push({type:2,index:++s});a.append(d[h],de())}}}else if(a.nodeType===8)if(a.data===at)i.push({type:2,index:s});else{let d=-1;for(;(d=a.data.indexOf(L,d+1))!==-1;)i.push({type:7,index:s}),d+=L.length-1}s++}}static createElement(e,r){let o=N.createElement("template");return o.innerHTML=e,o}};function W(t,e,r=t,o){if(e===F)return e;let a=o!==void 0?r._$Co?.[o]:r._$Cl,s=ue(e)?void 0:e._$litDirective$;return a?.constructor!==s&&(a?._$AO?.(!1),s===void 0?a=void 0:(a=new s(t),a._$AT(t,r,o)),o!==void 0?(r._$Co??(r._$Co=[]))[o]=a:r._$Cl=a),a!==void 0&&(e=W(t,a._$AS(t,e.values),a,o)),e}var Pe=class{constructor(e,r){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:r},parts:o}=this._$AD,a=(e?.creationScope??N).importNode(r,!0);I.currentNode=a;let s=I.nextNode(),l=0,f=0,i=o[0];for(;i!==void 0;){if(l===i.index){let n;i.type===2?n=new ee(s,s.nextSibling,this,e):i.type===1?n=new i.ctor(s,i.name,i.strings,this,e):i.type===6&&(n=new $e(s,this,e)),this._$AV.push(n),i=o[++f]}l!==i?.index&&(s=I.nextNode(),l++)}return I.currentNode=N,a}p(e){let r=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,r),r+=o.strings.length-2):o._$AI(e[r])),r++}},ee=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,r,o,a){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=e,this._$AB=r,this._$AM=o,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,r=this._$AM;return r!==void 0&&e?.nodeType===11&&(e=r.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,r=this){e=W(this,e,r),ue(e)?e===g||e==null||e===""?(this._$AH!==g&&this._$AR(),this._$AH=g):e!==this._$AH&&e!==F&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):wr(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==g&&ue(this._$AH)?this._$AA.nextSibling.data=e:this.T(N.createTextNode(e)),this._$AH=e}$(e){let{values:r,_$litType$:o}=e,a=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=pe.createElement(Ar(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===a)this._$AH.p(r);else{let s=new Pe(a,this),l=s.u(this.options);s.p(r),this.T(l),this._$AH=s}}_$AC(e){let r=yr.get(e.strings);return r===void 0&&yr.set(e.strings,r=new pe(e)),r}k(e){st(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,o,a=0;for(let s of e)a===r.length?r.push(o=new t(this.O(de()),this.O(de()),this,this.options)):o=r[a],o._$AI(s),a++;a<r.length&&(this._$AR(o&&o._$AB.nextSibling,a),r.length=a)}_$AR(e=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);e!==this._$AB;){let o=mr(e).nextSibling;mr(e).remove(),e=o}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},G=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,r,o,a,s){this.type=1,this._$AH=g,this._$AN=void 0,this.element=e,this.name=r,this._$AM=a,this.options=s,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=g}_$AI(e,r=this,o,a){let s=this.strings,l=!1;if(s===void 0)e=W(this,e,r,0),l=!ue(e)||e!==this._$AH&&e!==F,l&&(this._$AH=e);else{let f=e,i,n;for(e=s[0],i=0;i<s.length-1;i++)n=W(this,f[o+i],r,i),n===F&&(n=this._$AH[i]),l||(l=!ue(n)||n!==this._$AH[i]),n===g?e=g:e!==g&&(e+=(n??"")+s[i+1]),this._$AH[i]=n}l&&!a&&this.j(e)}j(e){e===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ee=class extends G{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===g?void 0:e}},Me=class extends G{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==g)}},Te=class extends G{constructor(e,r,o,a,s){super(e,r,o,a,s),this.type=5}_$AI(e,r=this){if((e=W(this,e,r,0)??g)===F)return;let o=this._$AH,a=e===g&&o!==g||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,s=e!==g&&(o===g||a);a&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},$e=class{constructor(e,r,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=r,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){W(this,e)}},kr={M:ot,P:L,A:at,C:1,L:_r,R:Pe,D:wr,V:W,I:ee,H:G,N:Me,U:Te,B:Ee,F:$e},zo=ne.litHtmlPolyfillSupport;zo?.(pe,ee),(ne.litHtmlVersions??(ne.litHtmlVersions=[])).push("3.3.3");var Pr=(t,e,r)=>{let o=r?.renderBefore??e,a=o._$litPart$;if(a===void 0){let s=r?.renderBefore??null;o._$litPart$=a=new ee(e.insertBefore(de(),s),s,void 0,r??{})}return a._$AI(t),a};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var me=globalThis,O=class extends D{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var r;let e=super.createRenderRoot();return(r=this.renderOptions).renderBefore??(r.renderBefore=e.firstChild),e}update(e){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Pr(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}};O._$litElement$=!0,O.finalized=!0,me.litElementHydrateSupport?.({LitElement:O});var qo=me.litElementPolyfillSupport;qo?.({LitElement:O});(me.litElementVersions??(me.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Er=S`
  :host {
    --size: 25rem;
    --header-spacing: var(--sl-spacing-large);
    --body-spacing: var(--sl-spacing-large);
    --footer-spacing: var(--sl-spacing-large);

    display: contents;
  }

  .drawer {
    top: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: hidden;
  }

  .drawer--contained {
    position: absolute;
    z-index: initial;
  }

  .drawer--fixed {
    position: fixed;
    z-index: var(--sl-z-index-drawer);
  }

  .drawer__panel {
    position: absolute;
    display: flex;
    flex-direction: column;
    z-index: 2;
    max-width: 100%;
    max-height: 100%;
    background-color: var(--sl-panel-background-color);
    box-shadow: var(--sl-shadow-x-large);
    overflow: auto;
    pointer-events: all;
  }

  .drawer__panel:focus {
    outline: none;
  }

  .drawer--top .drawer__panel {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .drawer--end .drawer__panel {
    top: 0;
    inset-inline-end: 0;
    bottom: auto;
    inset-inline-start: auto;
    width: var(--size);
    height: 100%;
  }

  .drawer--bottom .drawer__panel {
    top: auto;
    inset-inline-end: auto;
    bottom: 0;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .drawer--start .drawer__panel {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: var(--size);
    height: 100%;
  }

  .drawer__header {
    display: flex;
  }

  .drawer__title {
    flex: 1 1 auto;
    font: inherit;
    font-size: var(--sl-font-size-large);
    line-height: var(--sl-line-height-dense);
    padding: var(--header-spacing);
    margin: 0;
  }

  .drawer__header-actions {
    flex-shrink: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--sl-spacing-2x-small);
    padding: 0 var(--header-spacing);
  }

  .drawer__header-actions sl-icon-button,
  .drawer__header-actions ::slotted(sl-icon-button) {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--sl-font-size-medium);
  }

  .drawer__body {
    flex: 1 1 auto;
    display: block;
    padding: var(--body-spacing);
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .drawer__footer {
    text-align: right;
    padding: var(--footer-spacing);
  }

  .drawer__footer ::slotted(sl-button:not(:last-of-type)) {
    margin-inline-end: var(--sl-spacing-x-small);
  }

  .drawer:not(.drawer--has-footer) .drawer__footer {
    display: none;
  }

  .drawer__overlay {
    display: block;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background-color: var(--sl-overlay-background-color);
    pointer-events: all;
  }

  .drawer--contained .drawer__overlay {
    display: none;
  }

  @media (forced-colors: active) {
    .drawer__panel {
      border: solid 1px var(--sl-color-neutral-0);
    }
  }
`;function*Be(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*ir(Be(t.shadowRoot.activeElement))))}function Tr(){return[...Be()].pop()}var Mr=new WeakMap;function $r(t){let e=Mr.get(t);return e||(e=window.getComputedStyle(t,null),Mr.set(t,e)),e}function Uo(t){if(typeof t.checkVisibility=="function")return t.checkVisibility({checkOpacity:!1,checkVisibilityCSS:!0});let e=$r(t);return e.visibility!=="hidden"&&e.display!=="none"}function Ho(t){let e=$r(t),{overflowY:r,overflowX:o}=e;return r==="scroll"||o==="scroll"?!0:r!=="auto"||o!=="auto"?!1:t.scrollHeight>t.clientHeight&&r==="auto"||t.scrollWidth>t.clientWidth&&o==="auto"}function Vo(t){let e=t.tagName.toLowerCase(),r=Number(t.getAttribute("tabindex"));if(t.hasAttribute("tabindex")&&(isNaN(r)||r<=-1)||t.hasAttribute("disabled")||t.closest("[inert]"))return!1;if(e==="input"&&t.getAttribute("type")==="radio"){let s=t.getRootNode(),l=`input[type='radio'][name="${t.getAttribute("name")}"]`,f=s.querySelector(`${l}:checked`);return f?f===t:s.querySelector(l)===t}return Uo(t)?(e==="audio"||e==="video")&&t.hasAttribute("controls")||t.hasAttribute("tabindex")||t.hasAttribute("contenteditable")&&t.getAttribute("contenteditable")!=="false"||["button","input","select","textarea","a","audio","video","summary","iframe"].includes(e)?!0:Ho(t):!1}function Io(t,e){var r;return((r=t.getRootNode({composed:!0}))==null?void 0:r.host)!==e}function it(t){let e=new WeakMap,r=[];function o(a){if(a instanceof Element){if(a.hasAttribute("inert")||a.closest("[inert]")||e.has(a))return;e.set(a,!0),!r.includes(a)&&Vo(a)&&r.push(a),a instanceof HTMLSlotElement&&Io(a,t)&&a.assignedElements({flatten:!0}).forEach(s=>{o(s)}),a.shadowRoot!==null&&a.shadowRoot.mode==="open"&&o(a.shadowRoot)}for(let s of a.children)o(s)}return o(t),r.sort((a,s)=>{let l=Number(a.getAttribute("tabindex"))||0;return(Number(s.getAttribute("tabindex"))||0)-l})}var ce=[],De=class{constructor(t){this.tabDirection="forward",this.handleFocusIn=()=>{this.isActive()&&this.checkFocus()},this.handleKeyDown=e=>{var r;if(e.key!=="Tab"||this.isExternalActivated||!this.isActive())return;let o=Tr();if(this.previousFocus=o,this.previousFocus&&this.possiblyHasTabbableChildren(this.previousFocus))return;e.shiftKey?this.tabDirection="backward":this.tabDirection="forward";let a=it(this.element),s=a.findIndex(f=>f===o);this.previousFocus=this.currentFocus;let l=this.tabDirection==="forward"?1:-1;for(;;){s+l>=a.length?s=0:s+l<0?s=a.length-1:s+=l,this.previousFocus=this.currentFocus;let f=a[s];if(this.tabDirection==="backward"&&this.previousFocus&&this.possiblyHasTabbableChildren(this.previousFocus)||f&&this.possiblyHasTabbableChildren(f))return;e.preventDefault(),this.currentFocus=f,(r=this.currentFocus)==null||r.focus({preventScroll:!1});let i=[...Be()];if(i.includes(this.currentFocus)||!i.includes(this.previousFocus))break}setTimeout(()=>this.checkFocus())},this.handleKeyUp=()=>{this.tabDirection="forward"},this.element=t,this.elementsWithTabbableControls=["iframe"]}activate(){ce.push(this.element),document.addEventListener("focusin",this.handleFocusIn),document.addEventListener("keydown",this.handleKeyDown),document.addEventListener("keyup",this.handleKeyUp)}deactivate(){ce=ce.filter(t=>t!==this.element),this.currentFocus=null,document.removeEventListener("focusin",this.handleFocusIn),document.removeEventListener("keydown",this.handleKeyDown),document.removeEventListener("keyup",this.handleKeyUp)}isActive(){return ce[ce.length-1]===this.element}activateExternal(){this.isExternalActivated=!0}deactivateExternal(){this.isExternalActivated=!1}checkFocus(){if(this.isActive()&&!this.isExternalActivated){let t=it(this.element);if(!this.element.matches(":focus-within")){let e=t[0],r=t[t.length-1],o=this.tabDirection==="forward"?e:r;typeof o?.focus=="function"&&(this.currentFocus=o,o.focus({preventScroll:!1}))}}}possiblyHasTabbableChildren(t){return this.elementsWithTabbableControls.includes(t.tagName.toLowerCase())||t.hasAttribute("controls")}};var ft=new Set;function No(){let t=document.documentElement.clientWidth;return Math.abs(window.innerWidth-t)}function Wo(){let t=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(t)||!t?0:t}function K(t){if(ft.add(t),!document.documentElement.classList.contains("sl-scroll-lock")){let e=No()+Wo(),r=getComputedStyle(document.documentElement).scrollbarGutter;(!r||r==="auto")&&(r="stable"),e<2&&(r=""),document.documentElement.style.setProperty("--sl-scroll-lock-gutter",r),document.documentElement.classList.add("sl-scroll-lock"),document.documentElement.style.setProperty("--sl-scroll-lock-size",`${e}px`)}}function j(t){ft.delete(t),ft.size===0&&(document.documentElement.classList.remove("sl-scroll-lock"),document.documentElement.style.removeProperty("--sl-scroll-lock-size"))}var Le=t=>{var e;let{activeElement:r}=document;r&&t.contains(r)&&((e=document.activeElement)==null||e.blur())};var Br=S`
  :host {
    display: inline-block;
    color: var(--sl-color-neutral-600);
  }

  .icon-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--sl-border-radius-medium);
    font-size: inherit;
    color: inherit;
    padding: var(--sl-spacing-x-small);
    cursor: pointer;
    transition: var(--sl-transition-x-fast) color;
    -webkit-appearance: none;
  }

  .icon-button:hover:not(.icon-button--disabled),
  .icon-button:focus-visible:not(.icon-button--disabled) {
    color: var(--sl-color-primary-600);
  }

  .icon-button:active:not(.icon-button--disabled) {
    color: var(--sl-color-primary-700);
  }

  .icon-button:focus {
    outline: none;
  }

  .icon-button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon-button:focus-visible {
    outline: var(--sl-focus-ring);
    outline-offset: var(--sl-focus-ring-offset);
  }

  .icon-button__icon {
    pointer-events: none;
  }
`;var nt="";function Dr(t){nt=t}function Lr(t=""){if(!nt){let e=[...document.getElementsByTagName("script")],r=e.find(o=>o.hasAttribute("data-shoelace"));if(r)Dr(r.getAttribute("data-shoelace"));else{let o=e.find(s=>/shoelace(\.min)?\.js($|\?)/.test(s.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(s.src)),a="";o&&(a=o.getAttribute("src")),Dr(a.split("/").slice(0,-1).join("/"))}}return nt.replace(/\/$/,"")+(t?`/${t.replace(/^\//,"")}`:"")}var Go={name:"default",resolver:t=>Lr(`assets/icons/${t}.svg`)},Fr=Go;var Rr={caret:`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  `,check:`
    <svg part="checked-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor">
          <g transform="translate(3.428571, 3.428571)">
            <path d="M0,5.71428571 L3.42857143,9.14285714"></path>
            <path d="M9.14285714,0 L3.42857143,9.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,"chevron-down":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-down" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
    </svg>
  `,"chevron-left":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-left" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
    </svg>
  `,"chevron-right":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
    </svg>
  `,copy:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-copy" viewBox="0 0 16 16">
      <path fill-rule="evenodd" d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V2Zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H6ZM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1H2Z"/>
    </svg>
  `,eye:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye" viewBox="0 0 16 16">
      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
    </svg>
  `,"eye-slash":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eye-slash" viewBox="0 0 16 16">
      <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
      <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
      <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
    </svg>
  `,eyedropper:`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-eyedropper" viewBox="0 0 16 16">
      <path d="M13.354.646a1.207 1.207 0 0 0-1.708 0L8.5 3.793l-.646-.647a.5.5 0 1 0-.708.708L8.293 5l-7.147 7.146A.5.5 0 0 0 1 12.5v1.793l-.854.853a.5.5 0 1 0 .708.707L1.707 15H3.5a.5.5 0 0 0 .354-.146L11 7.707l1.146 1.147a.5.5 0 0 0 .708-.708l-.647-.646 3.147-3.146a1.207 1.207 0 0 0 0-1.708l-2-2zM2 12.707l7-7L10.293 7l-7 7H2v-1.293z"></path>
    </svg>
  `,"grip-vertical":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-grip-vertical" viewBox="0 0 16 16">
      <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"></path>
    </svg>
  `,indeterminate:`
    <svg part="indeterminate-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor" stroke-width="2">
          <g transform="translate(2.285714, 6.857143)">
            <path d="M10.2857143,1.14285714 L1.14285714,1.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,"person-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-fill" viewBox="0 0 16 16">
      <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
    </svg>
  `,"play-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-play-fill" viewBox="0 0 16 16">
      <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
    </svg>
  `,"pause-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pause-fill" viewBox="0 0 16 16">
      <path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5zm5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5z"></path>
    </svg>
  `,radio:`
    <svg part="checked-icon" class="radio__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g fill="currentColor">
          <circle cx="8" cy="8" r="3.42857143"></circle>
        </g>
      </g>
    </svg>
  `,"star-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
      <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
    </svg>
  `,"x-lg":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-lg" viewBox="0 0 16 16">
      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
    </svg>
  `,"x-circle-fill":`
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-circle-fill" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"></path>
    </svg>
  `},Ko={name:"system",resolver:t=>t in Rr?`data:image/svg+xml,${encodeURIComponent(Rr[t])}`:""},Or=Ko;var jo=[Fr,Or],dt=[];function zr(t){dt.push(t)}function qr(t){dt=dt.filter(e=>e!==t)}function ut(t){return jo.find(e=>e.name===t)}var Ur=S`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    box-sizing: content-box !important;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`;function z(t,e){let r=H({waitUntilFirstUpdate:!1},e);return(o,a)=>{let{update:s}=o,l=Array.isArray(t)?t:[t];o.update=function(f){l.forEach(i=>{let n=i;if(f.has(n)){let p=f.get(n),d=this[n];p!==d&&(!r.waitUntilFirstUpdate||this.hasUpdated)&&this[a](p,d)}}),s.call(this,f)}}}var M=S`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden] {
    display: none !important;
  }
`;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Xo={attribute:!0,type:String,converter:ie,reflect:!1,hasChanged:_e},Zo=(t=Xo,e,r)=>{let{kind:o,metadata:a}=r,s=globalThis.litPropertyMetadata.get(a);if(s===void 0&&globalThis.litPropertyMetadata.set(a,s=new Map),o==="setter"&&((t=Object.create(t)).wrapped=!0),s.set(r.name,t),o==="accessor"){let{name:l}=r;return{set(f){let i=e.get.call(this);e.set.call(this,f),this.requestUpdate(l,i,t,!0,f)},init(f){return f!==void 0&&this.C(l,void 0,t,f),f}}}if(o==="setter"){let{name:l}=r;return function(f){let i=this[l];e.call(this,f),this.requestUpdate(l,i,t,!0,f)}}throw Error("Unsupported decorator location: "+o)};function c(t){return(e,r)=>typeof r=="object"?Zo(t,e,r):((o,a,s)=>{let l=a.hasOwnProperty(s);return a.constructor.createProperty(s,o),l?Object.getOwnPropertyDescriptor(a,s):void 0})(t,e,r)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function te(t){return c({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var X=(t,e,r)=>(r.configurable=!0,r.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,r),r);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function _(t,e){return(r,o,a)=>{let s=l=>l.renderRoot?.querySelector(t)??null;if(e){let{get:l,set:f}=typeof o=="object"?r:a??(()=>{let i=Symbol();return{get(){return this[i]},set(n){this[i]=n}}})();return X(r,o,{get(){let i=l.call(this);return i===void 0&&(i=s(this),(i!==null||this.hasUpdated)&&f.call(this,i)),i}})}return X(r,o,{get(){return s(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Fe,b=class extends O{constructor(){super(),sr(this,Fe,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([t,e])=>{this.constructor.define(t,e)})}emit(t,e){let r=new CustomEvent(t,H({bubbles:!0,cancelable:!1,composed:!0,detail:{}},e));return this.dispatchEvent(r),r}static define(t,e=this,r={}){let o=customElements.get(t);if(!o){try{customElements.define(t,e,r)}catch{customElements.define(t,class extends e{},r)}return}let a=" (unknown version)",s=a;"version"in e&&e.version&&(a=" v"+e.version),"version"in o&&o.version&&(s=" v"+o.version),!(a&&s&&a===s)&&console.warn(`Attempted to register <${t}>${a}, but <${t}>${s} has already been registered.`)}attributeChangedCallback(t,e,r){ar(this,Fe)||(this.constructor.elementProperties.forEach((o,a)=>{o.reflect&&this[a]!=null&&this.initialReflectedProperties.set(a,this[a])}),lr(this,Fe,!0)),super.attributeChangedCallback(t,e,r)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,r)=>{t.has(r)&&this[r]==null&&(this[r]=e)})}};Fe=new WeakMap;b.version="2.20.1";b.dependencies={};u([c()],b.prototype,"dir",2);u([c()],b.prototype,"lang",2);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:Gs}=kr;var Hr=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var he=Symbol(),Re=Symbol(),pt,mt=new Map,T=class extends b{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(t,e){var r;let o;if(e?.spriteSheet)return this.svg=A`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,this.svg;try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?he:Re}catch{return Re}try{let a=document.createElement("div");a.innerHTML=await o.text();let s=a.firstElementChild;if(((r=s?.tagName)==null?void 0:r.toLowerCase())!=="svg")return he;pt||(pt=new DOMParser);let f=pt.parseFromString(s.outerHTML,"text/html").body.querySelector("svg");return f?(f.part.add("svg"),document.adoptNode(f)):he}catch{return he}}connectedCallback(){super.connectedCallback(),zr(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),qr(this)}getIconSource(){let t=ut(this.library);return this.name&&t?{url:t.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var t;let{url:e,fromLibrary:r}=this.getIconSource(),o=r?ut(this.library):void 0;if(!e){this.svg=null;return}let a=mt.get(e);if(a||(a=this.resolveIcon(e,o),mt.set(e,a)),!this.initialRender)return;let s=await a;if(s===Re&&mt.delete(e),e===this.getIconSource().url){if(Hr(s)){if(this.svg=s,o){await this.updateComplete;let l=this.shadowRoot.querySelector("[part='svg']");typeof o.mutator=="function"&&l&&o.mutator(l)}return}switch(s){case Re:case he:this.svg=null,this.emit("sl-error");break;default:this.svg=s.cloneNode(!0),(t=o?.mutator)==null||t.call(o,this.svg),this.emit("sl-load")}}}render(){return this.svg}};T.styles=[M,Ur];u([te()],T.prototype,"svg",2);u([c({reflect:!0})],T.prototype,"name",2);u([c()],T.prototype,"src",2);u([c()],T.prototype,"label",2);u([c({reflect:!0})],T.prototype,"library",2);u([z("label")],T.prototype,"handleLabelChange",1);u([z(["name","src","library"])],T.prototype,"setIcon",1);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Vr={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ir=t=>(...e)=>({_$litDirective$:t,values:e}),Oe=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,r,o){this._$Ct=e,this._$AM=r,this._$Ci=o}_$AS(e,r){return this.update(e,r)}update(e,r){return this.render(...r)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var re=Ir(class extends Oe{constructor(t){if(super(t),t.type!==Vr.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in e)e[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(e)}let r=t.element.classList;for(let o of this.st)o in e||(r.remove(o),this.st.delete(o));for(let o in e){let a=!!e[o];a===this.st.has(o)||this.nt?.has(o)||(a?(r.add(o),this.st.add(o)):(r.remove(o),this.st.delete(o)))}return F}});/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Wr=Symbol.for(""),Jo=t=>{if(t?.r===Wr)return t?._$litStatic$};var ct=(t,...e)=>({_$litStatic$:e.reduce((r,o,a)=>r+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+t[a+1],t[0]),r:Wr}),Nr=new Map,ht=t=>(e,...r)=>{let o=r.length,a,s,l=[],f=[],i,n=0,p=!1;for(;n<o;){for(i=e[n];n<o&&(s=r[n],(a=Jo(s))!==void 0);)i+=a+e[++n],p=!0;n!==o&&f.push(s),l.push(i),n++}if(n===o&&l.push(e[o]),p){let d=l.join("$$lit$$");(e=Nr.get(d))===void 0&&(l.raw=l,Nr.set(d,e=l)),r=f}return t(e,...r)},Gr=ht(A),hl=ht(Cr),xl=ht(Sr);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var y=t=>t??g;var w=class extends b{constructor(){super(...arguments),this.hasFocus=!1,this.label="",this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(t){this.disabled&&(t.preventDefault(),t.stopPropagation())}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=!!this.href,e=t?ct`a`:ct`button`;return Gr`
      <${e}
        part="base"
        class=${re({"icon-button":!0,"icon-button--disabled":!t&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${y(t?void 0:this.disabled)}
        type=${y(t?void 0:"button")}
        href=${y(t?this.href:void 0)}
        target=${y(t?this.target:void 0)}
        download=${y(t?this.download:void 0)}
        rel=${y(t&&this.target?"noreferrer noopener":void 0)}
        role=${y(t?void 0:"button")}
        aria-disabled=${this.disabled?"true":"false"}
        aria-label="${this.label}"
        tabindex=${this.disabled?"-1":"0"}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <sl-icon
          class="icon-button__icon"
          name=${y(this.name)}
          library=${y(this.library)}
          src=${y(this.src)}
          aria-hidden="true"
        ></sl-icon>
      </${e}>
    `}};w.styles=[M,Br];w.dependencies={"sl-icon":T};u([_(".icon-button")],w.prototype,"button",2);u([te()],w.prototype,"hasFocus",2);u([c()],w.prototype,"name",2);u([c()],w.prototype,"library",2);u([c()],w.prototype,"src",2);u([c()],w.prototype,"href",2);u([c()],w.prototype,"target",2);u([c()],w.prototype,"download",2);u([c()],w.prototype,"label",2);u([c({type:Boolean,reflect:!0})],w.prototype,"disabled",2);var jr=new Map,Yo=new WeakMap;function Qo(t){return t??{keyframes:[],options:{duration:0}}}function Kr(t,e){return e.toLowerCase()==="rtl"?{keyframes:t.rtlKeyframes||t.keyframes,options:t.options}:t}function v(t,e){jr.set(t,Qo(e))}function k(t,e,r){let o=Yo.get(t);if(o?.[e])return Kr(o[e],r.dir);let a=jr.get(e);return a?Kr(a,r.dir):{keyframes:[],options:{duration:0}}}function oe(t,e){return new Promise(r=>{function o(a){a.target===t&&(t.removeEventListener(e,o),r())}t.addEventListener(e,o)})}function P(t,e,r){return new Promise(o=>{if(r?.duration===1/0)throw new Error("Promise-based animations must be finite.");let a=t.animate(e,Qe(H({},r),{duration:ea()?0:r.duration}));a.addEventListener("cancel",o,{once:!0}),a.addEventListener("finish",o,{once:!0})})}function ea(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function $(t){return Promise.all(t.getAnimations().map(e=>new Promise(r=>{e.cancel(),requestAnimationFrame(r)})))}var ze=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=r=>{let o=r.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return[...this.host.childNodes].some(t=>{if(t.nodeType===t.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===t.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(t){return this.host.querySelector(`:scope > [slot="${t}"]`)!==null}test(t){return t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}};function Xr(t){return t.charAt(0).toUpperCase()+t.slice(1)}var C=class extends b{constructor(){super(...arguments),this.hasSlotController=new ze(this,"footer"),this.localize=new Q(this),this.modal=new De(this),this.open=!1,this.label="",this.placement="end",this.contained=!1,this.noHeader=!1,this.handleDocumentKeyDown=t=>{this.contained||t.key==="Escape"&&this.modal.isActive()&&this.open&&(t.stopImmediatePropagation(),this.requestClose("keyboard"))}}firstUpdated(){this.drawer.hidden=!this.open,this.open&&(this.addOpenListeners(),this.contained||(this.modal.activate(),K(this)))}disconnectedCallback(){super.disconnectedCallback(),j(this),this.removeOpenListeners()}requestClose(t){if(this.emit("sl-request-close",{cancelable:!0,detail:{source:t}}).defaultPrevented){let r=k(this,"drawer.denyClose",{dir:this.localize.dir()});P(this.panel,r.keyframes,r.options);return}this.hide()}addOpenListeners(){var t;"CloseWatcher"in window?((t=this.closeWatcher)==null||t.destroy(),this.contained||(this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>this.requestClose("keyboard"))):document.addEventListener("keydown",this.handleDocumentKeyDown)}removeOpenListeners(){var t;document.removeEventListener("keydown",this.handleDocumentKeyDown),(t=this.closeWatcher)==null||t.destroy()}async handleOpenChange(){if(this.open){this.emit("sl-show"),this.addOpenListeners(),this.originalTrigger=document.activeElement,this.contained||(this.modal.activate(),K(this));let t=this.querySelector("[autofocus]");t&&t.removeAttribute("autofocus"),await Promise.all([$(this.drawer),$(this.overlay)]),this.drawer.hidden=!1,requestAnimationFrame(()=>{this.emit("sl-initial-focus",{cancelable:!0}).defaultPrevented||(t?t.focus({preventScroll:!0}):this.panel.focus({preventScroll:!0})),t&&t.setAttribute("autofocus","")});let e=k(this,`drawer.show${Xr(this.placement)}`,{dir:this.localize.dir()}),r=k(this,"drawer.overlay.show",{dir:this.localize.dir()});await Promise.all([P(this.panel,e.keyframes,e.options),P(this.overlay,r.keyframes,r.options)]),this.emit("sl-after-show")}else{Le(this),this.emit("sl-hide"),this.removeOpenListeners(),this.contained||(this.modal.deactivate(),j(this)),await Promise.all([$(this.drawer),$(this.overlay)]);let t=k(this,`drawer.hide${Xr(this.placement)}`,{dir:this.localize.dir()}),e=k(this,"drawer.overlay.hide",{dir:this.localize.dir()});await Promise.all([P(this.overlay,e.keyframes,e.options).then(()=>{this.overlay.hidden=!0}),P(this.panel,t.keyframes,t.options).then(()=>{this.panel.hidden=!0})]),this.drawer.hidden=!0,this.overlay.hidden=!1,this.panel.hidden=!1;let r=this.originalTrigger;typeof r?.focus=="function"&&setTimeout(()=>r.focus()),this.emit("sl-after-hide")}}handleNoModalChange(){this.open&&!this.contained&&(this.modal.activate(),K(this)),this.open&&this.contained&&(this.modal.deactivate(),j(this))}async show(){if(!this.open)return this.open=!0,oe(this,"sl-after-show")}async hide(){if(this.open)return this.open=!1,oe(this,"sl-after-hide")}render(){return A`
      <div
        part="base"
        class=${re({drawer:!0,"drawer--open":this.open,"drawer--top":this.placement==="top","drawer--end":this.placement==="end","drawer--bottom":this.placement==="bottom","drawer--start":this.placement==="start","drawer--contained":this.contained,"drawer--fixed":!this.contained,"drawer--rtl":this.localize.dir()==="rtl","drawer--has-footer":this.hasSlotController.test("footer")})}
      >
        <div part="overlay" class="drawer__overlay" @click=${()=>this.requestClose("overlay")} tabindex="-1"></div>

        <div
          part="panel"
          class="drawer__panel"
          role="dialog"
          aria-modal="true"
          aria-hidden=${this.open?"false":"true"}
          aria-label=${y(this.noHeader?this.label:void 0)}
          aria-labelledby=${y(this.noHeader?void 0:"title")}
          tabindex="0"
        >
          ${this.noHeader?"":A`
                <header part="header" class="drawer__header">
                  <h2 part="title" class="drawer__title" id="title">
                    <!-- If there's no label, use an invisible character to prevent the header from collapsing -->
                    <slot name="label"> ${this.label.length>0?this.label:"\uFEFF"} </slot>
                  </h2>
                  <div part="header-actions" class="drawer__header-actions">
                    <slot name="header-actions"></slot>
                    <sl-icon-button
                      part="close-button"
                      exportparts="base:close-button__base"
                      class="drawer__close"
                      name="x-lg"
                      label=${this.localize.term("close")}
                      library="system"
                      @click=${()=>this.requestClose("close-button")}
                    ></sl-icon-button>
                  </div>
                </header>
              `}

          <slot part="body" class="drawer__body"></slot>

          <footer part="footer" class="drawer__footer">
            <slot name="footer"></slot>
          </footer>
        </div>
      </div>
    `}};C.styles=[M,Er];C.dependencies={"sl-icon-button":w};u([_(".drawer")],C.prototype,"drawer",2);u([_(".drawer__panel")],C.prototype,"panel",2);u([_(".drawer__overlay")],C.prototype,"overlay",2);u([c({type:Boolean,reflect:!0})],C.prototype,"open",2);u([c({reflect:!0})],C.prototype,"label",2);u([c({reflect:!0})],C.prototype,"placement",2);u([c({type:Boolean,reflect:!0})],C.prototype,"contained",2);u([c({attribute:"no-header",type:Boolean,reflect:!0})],C.prototype,"noHeader",2);u([z("open",{waitUntilFirstUpdate:!0})],C.prototype,"handleOpenChange",1);u([z("contained",{waitUntilFirstUpdate:!0})],C.prototype,"handleNoModalChange",1);v("drawer.showTop",{keyframes:[{opacity:0,translate:"0 -100%"},{opacity:1,translate:"0 0"}],options:{duration:250,easing:"ease"}});v("drawer.hideTop",{keyframes:[{opacity:1,translate:"0 0"},{opacity:0,translate:"0 -100%"}],options:{duration:250,easing:"ease"}});v("drawer.showEnd",{keyframes:[{opacity:0,translate:"100%"},{opacity:1,translate:"0"}],rtlKeyframes:[{opacity:0,translate:"-100%"},{opacity:1,translate:"0"}],options:{duration:250,easing:"ease"}});v("drawer.hideEnd",{keyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"100%"}],rtlKeyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"-100%"}],options:{duration:250,easing:"ease"}});v("drawer.showBottom",{keyframes:[{opacity:0,translate:"0 100%"},{opacity:1,translate:"0 0"}],options:{duration:250,easing:"ease"}});v("drawer.hideBottom",{keyframes:[{opacity:1,translate:"0 0"},{opacity:0,translate:"0 100%"}],options:{duration:250,easing:"ease"}});v("drawer.showStart",{keyframes:[{opacity:0,translate:"-100%"},{opacity:1,translate:"0"}],rtlKeyframes:[{opacity:0,translate:"100%"},{opacity:1,translate:"0"}],options:{duration:250,easing:"ease"}});v("drawer.hideStart",{keyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"-100%"}],rtlKeyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"100%"}],options:{duration:250,easing:"ease"}});v("drawer.denyClose",{keyframes:[{scale:1},{scale:1.01},{scale:1}],options:{duration:250}});v("drawer.overlay.show",{keyframes:[{opacity:0},{opacity:1}],options:{duration:250}});v("drawer.overlay.hide",{keyframes:[{opacity:1},{opacity:0}],options:{duration:250}});C.define("sl-drawer");var Zr=S`
  :host {
    --width: 31rem;
    --header-spacing: var(--sl-spacing-large);
    --body-spacing: var(--sl-spacing-large);
    --footer-spacing: var(--sl-spacing-large);

    display: contents;
  }

  .dialog {
    display: flex;
    align-items: center;
    justify-content: center;
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: var(--sl-z-index-dialog);
  }

  .dialog__panel {
    display: flex;
    flex-direction: column;
    z-index: 2;
    width: var(--width);
    max-width: calc(100% - var(--sl-spacing-2x-large));
    max-height: calc(100% - var(--sl-spacing-2x-large));
    background-color: var(--sl-panel-background-color);
    border-radius: var(--sl-border-radius-medium);
    box-shadow: var(--sl-shadow-x-large);
  }

  .dialog__panel:focus {
    outline: none;
  }

  /* Ensure there's enough vertical padding for phones that don't update vh when chrome appears (e.g. iPhone) */
  @media screen and (max-width: 420px) {
    .dialog__panel {
      max-height: 80vh;
    }
  }

  .dialog--open .dialog__panel {
    display: flex;
    opacity: 1;
  }

  .dialog__header {
    flex: 0 0 auto;
    display: flex;
  }

  .dialog__title {
    flex: 1 1 auto;
    font: inherit;
    font-size: var(--sl-font-size-large);
    line-height: var(--sl-line-height-dense);
    padding: var(--header-spacing);
    margin: 0;
  }

  .dialog__header-actions {
    flex-shrink: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--sl-spacing-2x-small);
    padding: 0 var(--header-spacing);
  }

  .dialog__header-actions sl-icon-button,
  .dialog__header-actions ::slotted(sl-icon-button) {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--sl-font-size-medium);
  }

  .dialog__body {
    flex: 1 1 auto;
    display: block;
    padding: var(--body-spacing);
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .dialog__footer {
    flex: 0 0 auto;
    text-align: right;
    padding: var(--footer-spacing);
  }

  .dialog__footer ::slotted(sl-button:not(:first-of-type)) {
    margin-inline-start: var(--sl-spacing-x-small);
  }

  .dialog:not(.dialog--has-footer) .dialog__footer {
    display: none;
  }

  .dialog__overlay {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background-color: var(--sl-overlay-background-color);
  }

  @media (forced-colors: active) {
    .dialog__panel {
      border: solid 1px var(--sl-color-neutral-0);
    }
  }
`;var E=class extends b{constructor(){super(...arguments),this.hasSlotController=new ze(this,"footer"),this.localize=new Q(this),this.modal=new De(this),this.open=!1,this.label="",this.noHeader=!1,this.handleDocumentKeyDown=t=>{t.key==="Escape"&&this.modal.isActive()&&this.open&&(t.stopPropagation(),this.requestClose("keyboard"))}}firstUpdated(){this.dialog.hidden=!this.open,this.open&&(this.addOpenListeners(),this.modal.activate(),K(this))}disconnectedCallback(){super.disconnectedCallback(),this.modal.deactivate(),j(this),this.removeOpenListeners()}requestClose(t){if(this.emit("sl-request-close",{cancelable:!0,detail:{source:t}}).defaultPrevented){let r=k(this,"dialog.denyClose",{dir:this.localize.dir()});P(this.panel,r.keyframes,r.options);return}this.hide()}addOpenListeners(){var t;"CloseWatcher"in window?((t=this.closeWatcher)==null||t.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>this.requestClose("keyboard")):document.addEventListener("keydown",this.handleDocumentKeyDown)}removeOpenListeners(){var t;(t=this.closeWatcher)==null||t.destroy(),document.removeEventListener("keydown",this.handleDocumentKeyDown)}async handleOpenChange(){if(this.open){this.emit("sl-show"),this.addOpenListeners(),this.originalTrigger=document.activeElement,this.modal.activate(),K(this);let t=this.querySelector("[autofocus]");t&&t.removeAttribute("autofocus"),await Promise.all([$(this.dialog),$(this.overlay)]),this.dialog.hidden=!1,requestAnimationFrame(()=>{this.emit("sl-initial-focus",{cancelable:!0}).defaultPrevented||(t?t.focus({preventScroll:!0}):this.panel.focus({preventScroll:!0})),t&&t.setAttribute("autofocus","")});let e=k(this,"dialog.show",{dir:this.localize.dir()}),r=k(this,"dialog.overlay.show",{dir:this.localize.dir()});await Promise.all([P(this.panel,e.keyframes,e.options),P(this.overlay,r.keyframes,r.options)]),this.emit("sl-after-show")}else{Le(this),this.emit("sl-hide"),this.removeOpenListeners(),this.modal.deactivate(),await Promise.all([$(this.dialog),$(this.overlay)]);let t=k(this,"dialog.hide",{dir:this.localize.dir()}),e=k(this,"dialog.overlay.hide",{dir:this.localize.dir()});await Promise.all([P(this.overlay,e.keyframes,e.options).then(()=>{this.overlay.hidden=!0}),P(this.panel,t.keyframes,t.options).then(()=>{this.panel.hidden=!0})]),this.dialog.hidden=!0,this.overlay.hidden=!1,this.panel.hidden=!1,j(this);let r=this.originalTrigger;typeof r?.focus=="function"&&setTimeout(()=>r.focus()),this.emit("sl-after-hide")}}async show(){if(!this.open)return this.open=!0,oe(this,"sl-after-show")}async hide(){if(this.open)return this.open=!1,oe(this,"sl-after-hide")}render(){return A`
      <div
        part="base"
        class=${re({dialog:!0,"dialog--open":this.open,"dialog--has-footer":this.hasSlotController.test("footer")})}
      >
        <div part="overlay" class="dialog__overlay" @click=${()=>this.requestClose("overlay")} tabindex="-1"></div>

        <div
          part="panel"
          class="dialog__panel"
          role="dialog"
          aria-modal="true"
          aria-hidden=${this.open?"false":"true"}
          aria-label=${y(this.noHeader?this.label:void 0)}
          aria-labelledby=${y(this.noHeader?void 0:"title")}
          tabindex="-1"
        >
          ${this.noHeader?"":A`
                <header part="header" class="dialog__header">
                  <h2 part="title" class="dialog__title" id="title">
                    <slot name="label"> ${this.label.length>0?this.label:"\uFEFF"} </slot>
                  </h2>
                  <div part="header-actions" class="dialog__header-actions">
                    <slot name="header-actions"></slot>
                    <sl-icon-button
                      part="close-button"
                      exportparts="base:close-button__base"
                      class="dialog__close"
                      name="x-lg"
                      label=${this.localize.term("close")}
                      library="system"
                      @click="${()=>this.requestClose("close-button")}"
                    ></sl-icon-button>
                  </div>
                </header>
              `}
          ${""}
          <div part="body" class="dialog__body" tabindex="-1"><slot></slot></div>

          <footer part="footer" class="dialog__footer">
            <slot name="footer"></slot>
          </footer>
        </div>
      </div>
    `}};E.styles=[M,Zr];E.dependencies={"sl-icon-button":w};u([_(".dialog")],E.prototype,"dialog",2);u([_(".dialog__panel")],E.prototype,"panel",2);u([_(".dialog__overlay")],E.prototype,"overlay",2);u([c({type:Boolean,reflect:!0})],E.prototype,"open",2);u([c({reflect:!0})],E.prototype,"label",2);u([c({attribute:"no-header",type:Boolean,reflect:!0})],E.prototype,"noHeader",2);u([z("open",{waitUntilFirstUpdate:!0})],E.prototype,"handleOpenChange",1);v("dialog.show",{keyframes:[{opacity:0,scale:.8},{opacity:1,scale:1}],options:{duration:250,easing:"ease"}});v("dialog.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.8}],options:{duration:250,easing:"ease"}});v("dialog.denyClose",{keyframes:[{scale:1},{scale:1.02},{scale:1}],options:{duration:250}});v("dialog.overlay.show",{keyframes:[{opacity:0},{opacity:1}],options:{duration:250}});v("dialog.overlay.hide",{keyframes:[{opacity:1},{opacity:0}],options:{duration:250}});E.define("sl-dialog");var Jr=S`
  :host {
    --size: 128px;
    --track-width: 4px;
    --track-color: var(--sl-color-neutral-200);
    --indicator-width: var(--track-width);
    --indicator-color: var(--sl-color-primary-600);
    --indicator-transition-duration: 0.35s;

    display: inline-flex;
  }

  .progress-ring {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .progress-ring__image {
    width: var(--size);
    height: var(--size);
    rotate: -90deg;
    transform-origin: 50% 50%;
  }

  .progress-ring__track,
  .progress-ring__indicator {
    --radius: calc(var(--size) / 2 - max(var(--track-width), var(--indicator-width)) * 0.5);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    fill: none;
    r: var(--radius);
    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
  }

  .progress-ring__track {
    stroke: var(--track-color);
    stroke-width: var(--track-width);
  }

  .progress-ring__indicator {
    stroke: var(--indicator-color);
    stroke-width: var(--indicator-width);
    stroke-linecap: round;
    transition-property: stroke-dashoffset;
    transition-duration: var(--indicator-transition-duration);
    stroke-dasharray: var(--circumference) var(--circumference);
    stroke-dashoffset: calc(var(--circumference) - var(--percentage) * var(--circumference));
  }

  .progress-ring__label {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    text-align: center;
    user-select: none;
    -webkit-user-select: none;
  }
`;var Z=class extends b{constructor(){super(...arguments),this.localize=new Q(this),this.value=0,this.label=""}updated(t){if(super.updated(t),t.has("value")){let e=parseFloat(getComputedStyle(this.indicator).getPropertyValue("r")),r=2*Math.PI*e,o=r-this.value/100*r;this.indicatorOffset=`${o}px`}}render(){return A`
      <div
        part="base"
        class="progress-ring"
        role="progressbar"
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-describedby="label"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${this.value}"
        style="--percentage: ${this.value/100}"
      >
        <svg class="progress-ring__image">
          <circle class="progress-ring__track"></circle>
          <circle class="progress-ring__indicator" style="stroke-dashoffset: ${this.indicatorOffset}"></circle>
        </svg>

        <slot id="label" part="label" class="progress-ring__label"></slot>
      </div>
    `}};Z.styles=[M,Jr];u([_(".progress-ring__indicator")],Z.prototype,"indicator",2);u([te()],Z.prototype,"indicatorOffset",2);u([c({type:Number,reflect:!0})],Z.prototype,"value",2);u([c()],Z.prototype,"label",2);Z.define("sl-progress-ring");var xe=()=>{};function xt(t){let e;return()=>(e===void 0&&(e=t()),e)}var gt=t=>t;var ae=t=>t*1e3,ge=t=>t/1e3;var vt=t=>Array.isArray(t)&&typeof t[0]=="number";var Yr=(t,e,r=10)=>{let o="",a=Math.max(Math.round(e/r),2);for(let s=0;s<a;s++)o+=Math.round(t(s/(a-1))*1e4)/1e4+", ";return`linear(${o.substring(0,o.length-2)})`};var ta=t=>t!==null;function Qr(t,{repeat:e,repeatType:r="loop"},o,a=1){let s=t.filter(ta),f=a<0||e&&r!=="loop"&&e%2===1?0:s.length-1;return!f||o===void 0?s[f]:o}var qe=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,r){return this.finished.then(e,r)}};function yt(t){for(let e=1;e<t.length;e++)t[e]??(t[e]=t[e-1])}var Ue=t=>t.startsWith("--");function eo(t,e,r){Ue(e)?t.style.setProperty(e,r):t.style[e]=r}var to={};function He(t,e){let r=xt(t);return()=>to[e]??r()}var ro=He(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var Ve=He(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var J=([t,e,r,o])=>`cubic-bezier(${t}, ${e}, ${r}, ${o})`;var wt={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:J([0,.65,.55,1]),circOut:J([.55,0,1,.45]),backIn:J([.31,.01,.66,-.59]),backOut:J([.33,1.53,.69,.99])};function bt(t,e){if(t)return typeof t=="function"?Ve()?Yr(t,e):"ease-out":vt(t)?J(t):Array.isArray(t)?t.map(r=>bt(r,e)||wt.easeOut):wt[t]}function oo(t,e,r,{delay:o=0,duration:a=300,repeat:s=0,repeatType:l="loop",ease:f="easeOut",times:i}={},n=void 0){let p={[e]:r};i&&(p.offset=i);let d=bt(f,a);Array.isArray(d)&&(p.easing=d);let h={delay:o,duration:a,easing:Array.isArray(d)?"linear":d,fill:"both",iterations:s+1,direction:l==="reverse"?"alternate":"normal"};return n&&(h.pseudoElement=n),t.animate(p,h)}function ao(t){return typeof t=="function"&&"applyToOptions"in t}function so({type:t,...e}){return ao(t)&&Ve()?t.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}var ve=class extends qe{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:r,name:o,keyframes:a,pseudoElement:s,allowFlatten:l=!1,finalKeyframe:f,onComplete:i}=e;this.isPseudoElement=!!s,this.allowFlatten=l,this.options=e,xe(typeof e.type!="string",`Mini animate() doesn't support "type" as a string.`,"mini-spring");let n=so(e);this.animation=oo(r,o,a,n,s),n.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!s){let p=Qr(a,this.options,f,this.speed);this.updateMotionValue&&this.updateMotionValue(p),eo(r,o,p),this.animation.cancel()}i?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return ge(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+ge(e)}get time(){return ge(Number(this.animation.currentTime)||0)}set time(e){let r=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=ae(e),r&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:r,rangeEnd:o,observe:a}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,e&&ro()?(this.animation.timeline=e,r&&(this.animation.rangeStart=r),o&&(this.animation.rangeEnd=o),gt):a(this)}};var Ie=class{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,r){for(let o=0;o<this.animations.length;o++)this.animations[o][e]=r}attachTimeline(e){let r=this.animations.map(o=>o.attachTimeline(e));return()=>{r.forEach((o,a)=>{o&&o(),this.animations[a].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return lo(this.animations,"duration")}get iterationDuration(){return lo(this.animations,"iterationDuration")}runAll(e){this.animations.forEach(r=>r[e]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}};function lo(t,e){let r=0;for(let o=0;o<t.length;o++){let a=t[o][e];a!==null&&a>r&&(r=a)}return r}var ye=class extends Ie{then(e,r){return this.finished.finally(e).then(()=>{})}};var io=new WeakMap,Ct=(t,e="")=>`${t}:${e}`;function St(t){let e=io.get(t);return e||(e=new Map,io.set(t,e)),e}function fo(t,e){if(t?.inherit&&e){let{inherit:r,...o}=t;return{...e,...o}}return t}function At(t,e){let r=t?.[e]??t?.default??t;return r!==t?fo(r,t):r}var no=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];var uo=new Set(["borderWidth","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","borderRadius",...no,"width","maxWidth","height","maxHeight","top","right","bottom","left","inset","insetBlock","insetBlockStart","insetBlockEnd","insetInline","insetInlineStart","insetInlineEnd","padding","paddingTop","paddingRight","paddingBottom","paddingLeft","paddingBlock","paddingBlockStart","paddingBlockEnd","paddingInline","paddingInlineStart","paddingInlineEnd","margin","marginTop","marginRight","marginBottom","marginLeft","marginBlock","marginBlockStart","marginBlockEnd","marginInline","marginInlineStart","marginInlineEnd","fontSize","backgroundPositionX","backgroundPositionY"]);function _t(t,e){for(let r=0;r<t.length;r++)typeof t[r]=="number"&&uo.has(e)&&(t[r]=t[r]+"px")}function kt(t,e,r){if(t==null)return[];if(t instanceof EventTarget)return[t];if(typeof t=="string"){let o=document;e&&(o=e.current);let a=r?.[t]??o.querySelectorAll(t);return a?Array.from(a):[]}return Array.from(t).filter(o=>o!=null)}function Ne(t,e){let r=window.getComputedStyle(t);return Ue(e)?r.getPropertyValue(e):r[e]}function po(t,e,r,o){if(t==null)return[];let a=kt(t,o),s=a.length;xe(!!s,"No valid elements provided.","no-valid-elements");let l=[];for(let i=0;i<s;i++){let n=a[i],p={...r};typeof p.delay=="function"&&(p.delay=p.delay(i,s));for(let d in e){let h=e[d];Array.isArray(h)||(h=[h]);let x={...At(p,d)};x.duration&&(x.duration=ae(x.duration)),x.delay&&(x.delay=ae(x.delay));let q=St(n),jt=Ct(d,x.pseudoElement||""),Xt=q.get(jt);Xt&&Xt.stop(),l.push({map:q,key:jt,unresolvedKeyframes:h,options:{...x,element:n,name:d,allowFlatten:!p.type&&!p.ease}})}}for(let i=0;i<l.length;i++){let{unresolvedKeyframes:n,options:p}=l[i],{element:d,name:h,pseudoElement:x}=p;!x&&n[0]===null&&(n[0]=Ne(d,h)),yt(n),_t(n,h),!x&&n.length<2&&n.unshift(Ne(d,h)),p.keyframes=n}let f=[];for(let i=0;i<l.length;i++){let{map:n,key:p,options:d}=l[i],h=new ve(d);n.set(p,h),h.finished.finally(()=>n.delete(p)),f.push(h)}return f}var ra=t=>{function e(r,o,a){return new ye(po(r,o,a,t))}return e},we=ra();/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mo=(t,e,r=[])=>{let o=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(e).forEach(a=>{o.setAttribute(a,String(e[a]))}),r.length&&r.forEach(a=>{let s=mo(...a);o.appendChild(s)}),o},Pt=([t,e,r])=>mo(t,e,r);/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var m={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Et=["svg",m,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Mt=["svg",m,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Tt=["svg",m,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m4.9 4.9 14.2 14.2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $t=["svg",m,[["path",{d:"M12 7v14"}],["path",{d:"M16 12h2"}],["path",{d:"M16 8h2"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}],["path",{d:"M6 12h2"}],["path",{d:"M6 8h2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bt=["svg",m,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Dt=["svg",m,[["path",{d:"m6 9 6 6 6-6"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Lt=["svg",m,[["path",{d:"m15 18-6-6 6-6"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ft=["svg",m,[["path",{d:"m9 18 6-6-6-6"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var We=["svg",m,[["path",{d:"M18 20a6 6 0 0 0-12 0"}],["circle",{cx:"12",cy:"10",r:"4"}],["circle",{cx:"12",cy:"12",r:"10"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Rt=["svg",m,[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16.5 12"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ot=["svg",m,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zt=["svg",m,[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ge=["svg",m,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qt=["svg",m,[["path",{d:"M3 6h18"}],["path",{d:"M7 12h10"}],["path",{d:"M10 18h4"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ut=["svg",m,[["path",{d:"M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ht=["svg",m,[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vt=["svg",m,[["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"}],["path",{d:"M18 14h-8"}],["path",{d:"M15 18h-5"}],["path",{d:"M10 6h8v4h-8V6Z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var It=["svg",m,[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Nt=["svg",m,[["path",{d:"M20 7h-9"}],["path",{d:"M14 17H5"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wt=["svg",m,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Gt=["svg",m,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var oa={Newspaper:Vt,BookOpenText:$t,Network:Ht,MessagesSquare:Ut,Settings2:Nt,RefreshCw:It,CircleUserRound:We,Layers3:Ge,ChevronRight:Ft,ChevronLeft:Lt,SlidersHorizontal:Wt,Undo2:Gt,ArrowLeft:Et,Keyboard:zt,Download:Ot,Clock3:Rt,Ban:Tt,ChevronDown:Dt,ListFilter:qt,ArrowUpRight:Mt,BookOpen:Bt},aa=Object.fromEntries(Object.entries(oa).map(([t,e])=>{let r=Pt(e);return r.setAttribute("aria-hidden","true"),r.setAttribute("class","glyph"),[t,r.outerHTML]}));function co(t){return aa[t]}document.querySelectorAll("[data-glyph]").forEach(t=>{t.insertAdjacentHTML("afterbegin",co(t.dataset.glyph))});var be=matchMedia("(prefers-reduced-motion: no-preference)"),Kt=[.2,.75,.25,1];function ho(t){be.matches&&[...t].slice(0,8).forEach((e,r)=>{e.hidden||we(e,{opacity:[0,1],transform:["translateY(12px)","translateY(0)"]},{duration:.38,delay:r*.047,ease:Kt})})}function sa(t,e){if(!be.matches)return e();let r=new Map;for(let o of t){if(o.hidden)continue;let{top:a,bottom:s}=o.getBoundingClientRect();if(s>=0&&r.set(o,a),a>innerHeight)break}e();for(let[o,a]of r){if(o.hidden)continue;let s=a-o.getBoundingClientRect().top;Math.abs(s)<1||we(o,{transform:["translateY("+s+"px)","translateY(0)"]},{duration:.32,ease:Kt})}}function la(t){!be.matches||!t||we(t,{transform:["scale(.95)","scale(1.055)","scale(1)"]},{duration:.32,ease:Kt})}function ia(t,e){if(!be.matches||!t||t===e)return;let r=t.getBoundingClientRect(),o=e.getBoundingClientRect();e.animate([{transform:"translate("+(r.left-o.left)+"px,"+(r.top-o.top)+"px)"},{transform:"translate(0,0)"}],{pseudoElement:"::before",duration:320,easing:"cubic-bezier(.23,.88,.32,1)"}),e.animate([{color:"#285542"},{color:"#fff"}],{duration:240}),ho([document.querySelector(".topbar-title")])}function fa(t,e){if(!be.matches||!t)return;let r=t.getBoundingClientRect(),o=e.getBoundingClientRect();if(r.y<0||r.bottom>o.top||o.top>=innerHeight)return;let a=document.createElement("div");a.className="flight-mark "+t.dataset.action,a.innerHTML=t.querySelector("svg").outerHTML,a.style.left=r.x+r.width/2-15+"px",a.style.top=r.y+"px",document.body.append(a);let s=o.left+o.width/2-r.x-r.width/2,l=o.top-r.top,f=(n,p,d,h)=>({transform:"translate("+n+"px,"+p+"px) scale("+d+")",opacity:h}),i=a.animate([f(0,0,.75,0),f(s*.12,-22,1,1),f(s*.63,l*.28,.9,.9),f(s,l,.3,0)],{duration:480,easing:"cubic-bezier(.22,.56,.32,1)"});i.onfinish=i.oncancel=()=>a.remove()}return bo(na);})();
