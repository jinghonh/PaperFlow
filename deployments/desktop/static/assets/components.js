var PaperUI=(()=>{var Je=Object.defineProperty;var qo=Object.getOwnPropertyDescriptor;var Ho=Object.getOwnPropertyNames;var Uo=Object.prototype.hasOwnProperty;var Vo=(t,e)=>{for(var r in e)Je(t,r,{get:e[r],enumerable:!0})},Io=(t,e,r,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of Ho(e))!Uo.call(t,a)&&a!==r&&Je(t,a,{get:()=>e[a],enumerable:!(o=qo(e,a))||o.enumerable});return t};var No=t=>Io(Je({},"__esModule",{value:!0}),t);var Da={};Vo(Da,{collect:()=>Ba,icon:()=>zo,mark:()=>$a,navigate:()=>La,reflow:()=>Ta,reveal:()=>Oo,slide:()=>Ea});var Ye=new Set,Y=new Map,L,Qe="ltr",et="en",yr=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(yr){let t=new MutationObserver(br);Qe=document.documentElement.dir||"ltr",et=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function H(...t){t.map(e=>{let r=e.$code.toLowerCase();Y.has(r)?Y.set(r,Object.assign(Object.assign({},Y.get(r)),e)):Y.set(r,e),L||(L=e)}),br()}function br(){yr&&(Qe=document.documentElement.dir||"ltr",et=document.documentElement.lang||navigator.language),[...Ye.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var we=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Ye.add(this.host)}hostDisconnected(){Ye.delete(this.host)}dir(){return`${this.host.dir||Qe}`.toLowerCase()}lang(){let e=`${this.host.lang||et}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return L?L.$code.toLowerCase():"en"}}getTranslationData(e){var r,o;let a;try{a=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let l=a.language.toLowerCase(),s=(o=(r=a.region)===null||r===void 0?void 0:r.toLowerCase())!==null&&o!==void 0?o:"",f=Y.get(`${l}-${s}`),n=Y.get(l);return{locale:a,language:l,region:s,primary:f,secondary:n}}exists(e,r){var o;let{primary:a,secondary:l}=this.getTranslationData((o=r.lang)!==null&&o!==void 0?o:this.lang());return r=Object.assign({includeFallback:!1},r),!!(a&&a[e]||l&&l[e]||r.includeFallback&&L&&L[e])}term(e,...r){let{primary:o,secondary:a}=this.getTranslationData(this.lang()),l;if(o&&o[e])l=o[e];else if(a&&a[e])l=a[e];else if(L&&L[e])l=L[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof l=="function"?l(...r):l}date(e,r){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),r).format(e)}number(e,r){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),r).format(e)}relativeTime(e,r,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(e,r)}};var wr={$code:"en",$name:"English",$dir:"ltr",carousel:"Carousel",clearEntry:"Clear entry",close:"Close",copied:"Copied",copy:"Copy",currentValue:"Current value",error:"Error",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,hidePassword:"Hide password",loading:"Loading",nextSlide:"Next slide",numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,previousSlide:"Previous slide",progress:"Progress",remove:"Remove",resize:"Resize",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",selectAColorFromTheScreen:"Select a color from the screen",showPassword:"Show password",slideNum:t=>`Slide ${t}`,toggleColorFormat:"Toggle color format"};H(wr);var Cr=wr;var Q=class extends we{};H(Cr);var kr=Object.defineProperty,Wo=Object.defineProperties,Go=Object.getOwnPropertyDescriptor,Ko=Object.getOwnPropertyDescriptors,Sr=Object.getOwnPropertySymbols,jo=Object.prototype.hasOwnProperty,Xo=Object.prototype.propertyIsEnumerable,tt=(t,e)=>(e=Symbol[t])?e:Symbol.for("Symbol."+t),rt=t=>{throw TypeError(t)},Ar=(t,e,r)=>e in t?kr(t,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):t[e]=r,U=(t,e)=>{for(var r in e||(e={}))jo.call(e,r)&&Ar(t,r,e[r]);if(Sr)for(var r of Sr(e))Xo.call(e,r)&&Ar(t,r,e[r]);return t},ot=(t,e)=>Wo(t,Ko(e)),p=(t,e,r,o)=>{for(var a=o>1?void 0:o?Go(e,r):e,l=t.length-1,s;l>=0;l--)(s=t[l])&&(a=(o?s(e,r,a):s(a))||a);return o&&a&&kr(e,r,a),a},_r=(t,e,r)=>e.has(t)||rt("Cannot "+r),Mr=(t,e,r)=>(_r(t,e,"read from private field"),r?r.call(t):e.get(t)),Pr=(t,e,r)=>e.has(t)?rt("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,r),Er=(t,e,r,o)=>(_r(t,e,"write to private field"),o?o.call(t,r):e.set(t,r),r),Zo=function(t,e){this[0]=t,this[1]=e},Tr=t=>{var e=t[tt("asyncIterator")],r=!1,o,a={};return e==null?(e=t[tt("iterator")](),o=l=>a[l]=s=>e[l](s)):(e=e.call(t),o=l=>a[l]=s=>{if(r){if(r=!1,l==="throw")throw s;return s}return r=!0,{done:!1,value:new Zo(new Promise(f=>{var n=e[l](s);n instanceof Object||rt("Object expected"),f(n)}),1)}}),a[tt("iterator")]=()=>a,o("next"),"throw"in e?o("throw"):a.throw=l=>{throw l},"return"in e&&o("return"),a};var Jo={$code:"zh-cn",$name:"\u7B80\u4F53\u4E2D\u6587",$dir:"ltr",carousel:"\u8DD1\u9A6C\u706F",clearEntry:"\u6E05\u7A7A",close:"\u5173\u95ED",copied:"\u5DF2\u590D\u5236",copy:"\u590D\u5236",currentValue:"\u5F53\u524D\u503C",error:"\u9519\u8BEF",goToSlide:(t,e)=>`\u8F6C\u5230\u7B2C ${t} \u5F20\u5E7B\u706F\u7247\uFF0C\u5171 ${e} \u5F20`,hidePassword:"\u9690\u85CF\u5BC6\u7801",loading:"\u52A0\u8F7D\u4E2D",nextSlide:"\u4E0B\u4E00\u5F20\u5E7B\u706F\u7247",numOptionsSelected:t=>t===0?"\u672A\u9009\u62E9\u4EFB\u4F55\u9879\u76EE":t===1?"\u5DF2\u9009\u62E9 1 \u4E2A\u9879\u76EE":`${t} \u9009\u62E9\u9879\u76EE`,previousSlide:"\u4E0A\u4E00\u5F20\u5E7B\u706F\u7247",progress:"\u8FDB\u5EA6",remove:"\u5220\u9664",resize:"\u8C03\u6574\u5927\u5C0F",scrollToEnd:"\u6EDA\u52A8\u81F3\u9875\u5C3E",scrollToStart:"\u6EDA\u52A8\u81F3\u9875\u9996",selectAColorFromTheScreen:"\u4ECE\u5C4F\u5E55\u4E2D\u9009\u62E9\u4E00\u79CD\u989C\u8272",showPassword:"\u663E\u793A\u5BC6\u7801",slideNum:t=>`\u5E7B\u706F\u7247 ${t}`,toggleColorFormat:"\u5207\u6362\u989C\u8272\u6A21\u5F0F"};H(Jo);/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ce=globalThis,Se=Ce.ShadowRoot&&(Ce.ShadyCSS===void 0||Ce.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,at=Symbol(),$r=new WeakMap,se=class{constructor(e,r,o){if(this._$cssResult$=!0,o!==at)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=r}get styleSheet(){let e=this.o,r=this.t;if(Se&&e===void 0){let o=r!==void 0&&r.length===1;o&&(e=$r.get(r)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&$r.set(r,e))}return e}toString(){return this.cssText}},Lr=t=>new se(typeof t=="string"?t:t+"",void 0,at),S=(t,...e)=>{let r=t.length===1?t[0]:e.reduce((o,a,l)=>o+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+t[l+1],t[0]);return new se(r,t,at)},Br=(t,e)=>{if(Se)t.adoptedStyleSheets=e.map(r=>r instanceof CSSStyleSheet?r:r.styleSheet);else for(let r of e){let o=document.createElement("style"),a=Ce.litNonce;a!==void 0&&o.setAttribute("nonce",a),o.textContent=r.cssText,t.appendChild(o)}},lt=Se?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let r="";for(let o of e.cssRules)r+=o.cssText;return Lr(r)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Yo,defineProperty:Qo,getOwnPropertyDescriptor:ea,getOwnPropertyNames:ta,getOwnPropertySymbols:ra,getPrototypeOf:oa}=Object,R=globalThis,Dr=R.trustedTypes,aa=Dr?Dr.emptyScript:"",la=R.reactiveElementPolyfillSupport,ie=(t,e)=>t,ne={toAttribute(t,e){switch(e){case Boolean:t=t?aa:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let r=t;switch(e){case Boolean:r=t!==null;break;case Number:r=t===null?null:Number(t);break;case Object:case Array:try{r=JSON.parse(t)}catch{r=null}}return r}},Ae=(t,e)=>!Yo(t,e),Fr={attribute:!0,type:String,converter:ne,reflect:!1,useDefault:!1,hasChanged:Ae};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),R.litPropertyMetadata??(R.litPropertyMetadata=new WeakMap);var B=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,r=Fr){if(r.state&&(r.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((r=Object.create(r)).wrapped=!0),this.elementProperties.set(e,r),!r.noAccessor){let o=Symbol(),a=this.getPropertyDescriptor(e,o,r);a!==void 0&&Qo(this.prototype,e,a)}}static getPropertyDescriptor(e,r,o){let{get:a,set:l}=ea(this.prototype,e)??{get(){return this[r]},set(s){this[r]=s}};return{get:a,set(s){let f=a?.call(this);l?.call(this,s),this.requestUpdate(e,f,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Fr}static _$Ei(){if(this.hasOwnProperty(ie("elementProperties")))return;let e=oa(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ie("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ie("properties"))){let r=this.properties,o=[...ta(r),...ra(r)];for(let a of o)this.createProperty(a,r[a])}let e=this[Symbol.metadata];if(e!==null){let r=litPropertyMetadata.get(e);if(r!==void 0)for(let[o,a]of r)this.elementProperties.set(o,a)}this._$Eh=new Map;for(let[r,o]of this.elementProperties){let a=this._$Eu(r,o);a!==void 0&&this._$Eh.set(a,r)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let r=[];if(Array.isArray(e)){let o=new Set(e.flat(1/0).reverse());for(let a of o)r.unshift(lt(a))}else e!==void 0&&r.push(lt(e));return r}static _$Eu(e,r){let o=r.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,r=this.constructor.elementProperties;for(let o of r.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Br(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,r,o){this._$AK(e,o)}_$ET(e,r){let o=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,o);if(a!==void 0&&o.reflect===!0){let l=(o.converter?.toAttribute!==void 0?o.converter:ne).toAttribute(r,o.type);this._$Em=e,l==null?this.removeAttribute(a):this.setAttribute(a,l),this._$Em=null}}_$AK(e,r){let o=this.constructor,a=o._$Eh.get(e);if(a!==void 0&&this._$Em!==a){let l=o.getPropertyOptions(a),s=typeof l.converter=="function"?{fromAttribute:l.converter}:l.converter?.fromAttribute!==void 0?l.converter:ne;this._$Em=a;let f=s.fromAttribute(r,l.type);this[a]=f??this._$Ej?.get(a)??f,this._$Em=null}}requestUpdate(e,r,o,a=!1,l){if(e!==void 0){let s=this.constructor;if(a===!1&&(l=this[e]),o??(o=s.getPropertyOptions(e)),!((o.hasChanged??Ae)(l,r)||o.useDefault&&o.reflect&&l===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,o))))return;this.C(e,r,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,r,{useDefault:o,reflect:a,wrapped:l},s){o&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,s??r??this[e]),l!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(r=void 0),this._$AL.set(e,r)),a===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(r){Promise.reject(r)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[a,l]of this._$Ep)this[a]=l;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[a,l]of o){let{wrapped:s}=l,f=this[a];s!==!0||this._$AL.has(a)||f===void 0||this.C(a,void 0,l,f)}}let e=!1,r=this._$AL;try{e=this.shouldUpdate(r),e?(this.willUpdate(r),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(r)):this._$EM()}catch(o){throw e=!1,this._$EM(),o}e&&this._$AE(r)}willUpdate(e){}_$AE(e){this._$EO?.forEach(r=>r.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(r=>this._$ET(r,this[r]))),this._$EM()}updated(e){}firstUpdated(e){}};B.elementStyles=[],B.shadowRootOptions={mode:"open"},B[ie("elementProperties")]=new Map,B[ie("finalized")]=new Map,la?.({ReactiveElement:B}),(R.reactiveElementVersions??(R.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var de=globalThis,Rr=t=>t,ke=de.trustedTypes,zr=ke?ke.createPolicy("lit-html",{createHTML:t=>t}):void 0,it="$lit$",D=`lit$${Math.random().toFixed(9).slice(2)}$`,nt="?"+D,sa=`<${nt}>`,N=document,ue=()=>N.createComment(""),pe=t=>t===null||typeof t!="object"&&typeof t!="function",ft=Array.isArray,Ir=t=>ft(t)||typeof t?.[Symbol.iterator]=="function",st=`[ 	
\f\r]`,fe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Or=/-->/g,qr=/>/g,V=RegExp(`>|${st}(?:([^\\s"'>=/]+)(${st}*=${st}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Hr=/'/g,Ur=/"/g,Nr=/^(?:script|style|textarea|title)$/i,dt=t=>(e,...r)=>({_$litType$:t,strings:e,values:r}),A=dt(1),Wr=dt(2),Gr=dt(3),F=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),Vr=new WeakMap,I=N.createTreeWalker(N,129);function Kr(t,e){if(!ft(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return zr!==void 0?zr.createHTML(e):e}var jr=(t,e)=>{let r=t.length-1,o=[],a,l=e===2?"<svg>":e===3?"<math>":"",s=fe;for(let f=0;f<r;f++){let n=t[f],d,m,u=-1,h=0;for(;h<n.length&&(s.lastIndex=h,m=s.exec(n),m!==null);)h=s.lastIndex,s===fe?m[1]==="!--"?s=Or:m[1]!==void 0?s=qr:m[2]!==void 0?(Nr.test(m[2])&&(a=RegExp("</"+m[2],"g")),s=V):m[3]!==void 0&&(s=V):s===V?m[0]===">"?(s=a??fe,u=-1):m[1]===void 0?u=-2:(u=s.lastIndex-m[2].length,d=m[1],s=m[3]===void 0?V:m[3]==='"'?Ur:Hr):s===Ur||s===Hr?s=V:s===Or||s===qr?s=fe:(s=V,a=void 0);let x=s===V&&t[f+1].startsWith("/>")?" ":"";l+=s===fe?n+sa:u>=0?(o.push(d),n.slice(0,u)+it+n.slice(u)+D+x):n+D+(u===-2?f:x)}return[Kr(t,l+(t[r]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]},me=class t{constructor({strings:e,_$litType$:r},o){let a;this.parts=[];let l=0,s=0,f=e.length-1,n=this.parts,[d,m]=jr(e,r);if(this.el=t.createElement(d,o),I.currentNode=this.el.content,r===2||r===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(a=I.nextNode())!==null&&n.length<f;){if(a.nodeType===1){if(a.hasAttributes())for(let u of a.getAttributeNames())if(u.endsWith(it)){let h=m[s++],x=a.getAttribute(u).split(D),q=/([.?@])?(.*)/.exec(h);n.push({type:1,index:l,name:q[2],strings:x,ctor:q[1]==="."?Me:q[1]==="?"?Pe:q[1]==="@"?Ee:G}),a.removeAttribute(u)}else u.startsWith(D)&&(n.push({type:6,index:l}),a.removeAttribute(u));if(Nr.test(a.tagName)){let u=a.textContent.split(D),h=u.length-1;if(h>0){a.textContent=ke?ke.emptyScript:"";for(let x=0;x<h;x++)a.append(u[x],ue()),I.nextNode(),n.push({type:2,index:++l});a.append(u[h],ue())}}}else if(a.nodeType===8)if(a.data===nt)n.push({type:2,index:l});else{let u=-1;for(;(u=a.data.indexOf(D,u+1))!==-1;)n.push({type:7,index:l}),u+=D.length-1}l++}}static createElement(e,r){let o=N.createElement("template");return o.innerHTML=e,o}};function W(t,e,r=t,o){if(e===F)return e;let a=o!==void 0?r._$Co?.[o]:r._$Cl,l=pe(e)?void 0:e._$litDirective$;return a?.constructor!==l&&(a?._$AO?.(!1),l===void 0?a=void 0:(a=new l(t),a._$AT(t,r,o)),o!==void 0?(r._$Co??(r._$Co=[]))[o]=a:r._$Cl=a),a!==void 0&&(e=W(t,a._$AS(t,e.values),a,o)),e}var _e=class{constructor(e,r){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=r}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:r},parts:o}=this._$AD,a=(e?.creationScope??N).importNode(r,!0);I.currentNode=a;let l=I.nextNode(),s=0,f=0,n=o[0];for(;n!==void 0;){if(s===n.index){let d;n.type===2?d=new ee(l,l.nextSibling,this,e):n.type===1?d=new n.ctor(l,n.name,n.strings,this,e):n.type===6&&(d=new Te(l,this,e)),this._$AV.push(d),n=o[++f]}s!==n?.index&&(l=I.nextNode(),s++)}return I.currentNode=N,a}p(e){let r=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,r),r+=o.strings.length-2):o._$AI(e[r])),r++}},ee=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,r,o,a){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=e,this._$AB=r,this._$AM=o,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,r=this._$AM;return r!==void 0&&e?.nodeType===11&&(e=r.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,r=this){e=W(this,e,r),pe(e)?e===g||e==null||e===""?(this._$AH!==g&&this._$AR(),this._$AH=g):e!==this._$AH&&e!==F&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ir(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==g&&pe(this._$AH)?this._$AA.nextSibling.data=e:this.T(N.createTextNode(e)),this._$AH=e}$(e){let{values:r,_$litType$:o}=e,a=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=me.createElement(Kr(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===a)this._$AH.p(r);else{let l=new _e(a,this),s=l.u(this.options);l.p(r),this.T(s),this._$AH=l}}_$AC(e){let r=Vr.get(e.strings);return r===void 0&&Vr.set(e.strings,r=new me(e)),r}k(e){ft(this._$AH)||(this._$AH=[],this._$AR());let r=this._$AH,o,a=0;for(let l of e)a===r.length?r.push(o=new t(this.O(ue()),this.O(ue()),this,this.options)):o=r[a],o._$AI(l),a++;a<r.length&&(this._$AR(o&&o._$AB.nextSibling,a),r.length=a)}_$AR(e=this._$AA.nextSibling,r){for(this._$AP?.(!1,!0,r);e!==this._$AB;){let o=Rr(e).nextSibling;Rr(e).remove(),e=o}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},G=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,r,o,a,l){this.type=1,this._$AH=g,this._$AN=void 0,this.element=e,this.name=r,this._$AM=a,this.options=l,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=g}_$AI(e,r=this,o,a){let l=this.strings,s=!1;if(l===void 0)e=W(this,e,r,0),s=!pe(e)||e!==this._$AH&&e!==F,s&&(this._$AH=e);else{let f=e,n,d;for(e=l[0],n=0;n<l.length-1;n++)d=W(this,f[o+n],r,n),d===F&&(d=this._$AH[n]),s||(s=!pe(d)||d!==this._$AH[n]),d===g?e=g:e!==g&&(e+=(d??"")+l[n+1]),this._$AH[n]=d}s&&!a&&this.j(e)}j(e){e===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Me=class extends G{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===g?void 0:e}},Pe=class extends G{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==g)}},Ee=class extends G{constructor(e,r,o,a,l){super(e,r,o,a,l),this.type=5}_$AI(e,r=this){if((e=W(this,e,r,0)??g)===F)return;let o=this._$AH,a=e===g&&o!==g||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,l=e!==g&&(o===g||a);a&&this.element.removeEventListener(this.name,this,o),l&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Te=class{constructor(e,r,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=r,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){W(this,e)}},Xr={M:it,P:D,A:nt,C:1,L:jr,R:_e,D:Ir,V:W,I:ee,H:G,N:Pe,U:Ee,B:Me,F:Te},ia=de.litHtmlPolyfillSupport;ia?.(me,ee),(de.litHtmlVersions??(de.litHtmlVersions=[])).push("3.3.3");var Zr=(t,e,r)=>{let o=r?.renderBefore??e,a=o._$litPart$;if(a===void 0){let l=r?.renderBefore??null;o._$litPart$=a=new ee(e.insertBefore(ue(),l),l,void 0,r??{})}return a._$AI(t),a};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ce=globalThis,z=class extends B{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var r;let e=super.createRenderRoot();return(r=this.renderOptions).renderBefore??(r.renderBefore=e.firstChild),e}update(e){let r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Zr(r,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}};z._$litElement$=!0,z.finalized=!0,ce.litElementHydrateSupport?.({LitElement:z});var na=ce.litElementPolyfillSupport;na?.({LitElement:z});(ce.litElementVersions??(ce.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Jr=S`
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
`;function*$e(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*Tr($e(t.shadowRoot.activeElement))))}function Qr(){return[...$e()].pop()}var Yr=new WeakMap;function eo(t){let e=Yr.get(t);return e||(e=window.getComputedStyle(t,null),Yr.set(t,e)),e}function fa(t){if(typeof t.checkVisibility=="function")return t.checkVisibility({checkOpacity:!1,checkVisibilityCSS:!0});let e=eo(t);return e.visibility!=="hidden"&&e.display!=="none"}function da(t){let e=eo(t),{overflowY:r,overflowX:o}=e;return r==="scroll"||o==="scroll"?!0:r!=="auto"||o!=="auto"?!1:t.scrollHeight>t.clientHeight&&r==="auto"||t.scrollWidth>t.clientWidth&&o==="auto"}function ua(t){let e=t.tagName.toLowerCase(),r=Number(t.getAttribute("tabindex"));if(t.hasAttribute("tabindex")&&(isNaN(r)||r<=-1)||t.hasAttribute("disabled")||t.closest("[inert]"))return!1;if(e==="input"&&t.getAttribute("type")==="radio"){let l=t.getRootNode(),s=`input[type='radio'][name="${t.getAttribute("name")}"]`,f=l.querySelector(`${s}:checked`);return f?f===t:l.querySelector(s)===t}return fa(t)?(e==="audio"||e==="video")&&t.hasAttribute("controls")||t.hasAttribute("tabindex")||t.hasAttribute("contenteditable")&&t.getAttribute("contenteditable")!=="false"||["button","input","select","textarea","a","audio","video","summary","iframe"].includes(e)?!0:da(t):!1}function pa(t,e){var r;return((r=t.getRootNode({composed:!0}))==null?void 0:r.host)!==e}function ut(t){let e=new WeakMap,r=[];function o(a){if(a instanceof Element){if(a.hasAttribute("inert")||a.closest("[inert]")||e.has(a))return;e.set(a,!0),!r.includes(a)&&ua(a)&&r.push(a),a instanceof HTMLSlotElement&&pa(a,t)&&a.assignedElements({flatten:!0}).forEach(l=>{o(l)}),a.shadowRoot!==null&&a.shadowRoot.mode==="open"&&o(a.shadowRoot)}for(let l of a.children)o(l)}return o(t),r.sort((a,l)=>{let s=Number(a.getAttribute("tabindex"))||0;return(Number(l.getAttribute("tabindex"))||0)-s})}var he=[],Le=class{constructor(t){this.tabDirection="forward",this.handleFocusIn=()=>{this.isActive()&&this.checkFocus()},this.handleKeyDown=e=>{var r;if(e.key!=="Tab"||this.isExternalActivated||!this.isActive())return;let o=Qr();if(this.previousFocus=o,this.previousFocus&&this.possiblyHasTabbableChildren(this.previousFocus))return;e.shiftKey?this.tabDirection="backward":this.tabDirection="forward";let a=ut(this.element),l=a.findIndex(f=>f===o);this.previousFocus=this.currentFocus;let s=this.tabDirection==="forward"?1:-1;for(;;){l+s>=a.length?l=0:l+s<0?l=a.length-1:l+=s,this.previousFocus=this.currentFocus;let f=a[l];if(this.tabDirection==="backward"&&this.previousFocus&&this.possiblyHasTabbableChildren(this.previousFocus)||f&&this.possiblyHasTabbableChildren(f))return;e.preventDefault(),this.currentFocus=f,(r=this.currentFocus)==null||r.focus({preventScroll:!1});let n=[...$e()];if(n.includes(this.currentFocus)||!n.includes(this.previousFocus))break}setTimeout(()=>this.checkFocus())},this.handleKeyUp=()=>{this.tabDirection="forward"},this.element=t,this.elementsWithTabbableControls=["iframe"]}activate(){he.push(this.element),document.addEventListener("focusin",this.handleFocusIn),document.addEventListener("keydown",this.handleKeyDown),document.addEventListener("keyup",this.handleKeyUp)}deactivate(){he=he.filter(t=>t!==this.element),this.currentFocus=null,document.removeEventListener("focusin",this.handleFocusIn),document.removeEventListener("keydown",this.handleKeyDown),document.removeEventListener("keyup",this.handleKeyUp)}isActive(){return he[he.length-1]===this.element}activateExternal(){this.isExternalActivated=!0}deactivateExternal(){this.isExternalActivated=!1}checkFocus(){if(this.isActive()&&!this.isExternalActivated){let t=ut(this.element);if(!this.element.matches(":focus-within")){let e=t[0],r=t[t.length-1],o=this.tabDirection==="forward"?e:r;typeof o?.focus=="function"&&(this.currentFocus=o,o.focus({preventScroll:!1}))}}}possiblyHasTabbableChildren(t){return this.elementsWithTabbableControls.includes(t.tagName.toLowerCase())||t.hasAttribute("controls")}};var pt=new Set;function ma(){let t=document.documentElement.clientWidth;return Math.abs(window.innerWidth-t)}function ca(){let t=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(t)||!t?0:t}function K(t){if(pt.add(t),!document.documentElement.classList.contains("sl-scroll-lock")){let e=ma()+ca(),r=getComputedStyle(document.documentElement).scrollbarGutter;(!r||r==="auto")&&(r="stable"),e<2&&(r=""),document.documentElement.style.setProperty("--sl-scroll-lock-gutter",r),document.documentElement.classList.add("sl-scroll-lock"),document.documentElement.style.setProperty("--sl-scroll-lock-size",`${e}px`)}}function j(t){pt.delete(t),pt.size===0&&(document.documentElement.classList.remove("sl-scroll-lock"),document.documentElement.style.removeProperty("--sl-scroll-lock-size"))}var Be=t=>{var e;let{activeElement:r}=document;r&&t.contains(r)&&((e=document.activeElement)==null||e.blur())};var to=S`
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
`;var mt="";function ro(t){mt=t}function oo(t=""){if(!mt){let e=[...document.getElementsByTagName("script")],r=e.find(o=>o.hasAttribute("data-shoelace"));if(r)ro(r.getAttribute("data-shoelace"));else{let o=e.find(l=>/shoelace(\.min)?\.js($|\?)/.test(l.src)||/shoelace-autoloader(\.min)?\.js($|\?)/.test(l.src)),a="";o&&(a=o.getAttribute("src")),ro(a.split("/").slice(0,-1).join("/"))}}return mt.replace(/\/$/,"")+(t?`/${t.replace(/^\//,"")}`:"")}var ha={name:"default",resolver:t=>oo(`assets/icons/${t}.svg`)},ao=ha;var lo={caret:`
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
  `},xa={name:"system",resolver:t=>t in lo?`data:image/svg+xml,${encodeURIComponent(lo[t])}`:""},so=xa;var ga=[ao,so],ct=[];function io(t){ct.push(t)}function no(t){ct=ct.filter(e=>e!==t)}function ht(t){return ga.find(e=>e.name===t)}var fo=S`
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
`;function O(t,e){let r=U({waitUntilFirstUpdate:!1},e);return(o,a)=>{let{update:l}=o,s=Array.isArray(t)?t:[t];o.update=function(f){s.forEach(n=>{let d=n;if(f.has(d)){let m=f.get(d),u=this[d];m!==u&&(!r.waitUntilFirstUpdate||this.hasUpdated)&&this[a](m,u)}}),l.call(this,f)}}}var E=S`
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
 */var va={attribute:!0,type:String,converter:ne,reflect:!1,hasChanged:Ae},ya=(t=va,e,r)=>{let{kind:o,metadata:a}=r,l=globalThis.litPropertyMetadata.get(a);if(l===void 0&&globalThis.litPropertyMetadata.set(a,l=new Map),o==="setter"&&((t=Object.create(t)).wrapped=!0),l.set(r.name,t),o==="accessor"){let{name:s}=r;return{set(f){let n=e.get.call(this);e.set.call(this,f),this.requestUpdate(s,n,t,!0,f)},init(f){return f!==void 0&&this.C(s,void 0,t,f),f}}}if(o==="setter"){let{name:s}=r;return function(f){let n=this[s];e.call(this,f),this.requestUpdate(s,n,t,!0,f)}}throw Error("Unsupported decorator location: "+o)};function c(t){return(e,r)=>typeof r=="object"?ya(t,e,r):((o,a,l)=>{let s=a.hasOwnProperty(l);return a.constructor.createProperty(l,o),s?Object.getOwnPropertyDescriptor(a,l):void 0})(t,e,r)}/**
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
 */function k(t,e){return(r,o,a)=>{let l=s=>s.renderRoot?.querySelector(t)??null;if(e){let{get:s,set:f}=typeof o=="object"?r:a??(()=>{let n=Symbol();return{get(){return this[n]},set(d){this[n]=d}}})();return X(r,o,{get(){let n=s.call(this);return n===void 0&&(n=l(this),(n!==null||this.hasUpdated)&&f.call(this,n)),n}})}return X(r,o,{get(){return l(this)}})}}/**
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
 */var De,w=class extends z{constructor(){super(),Pr(this,De,!1),this.initialReflectedProperties=new Map,Object.entries(this.constructor.dependencies).forEach(([t,e])=>{this.constructor.define(t,e)})}emit(t,e){let r=new CustomEvent(t,U({bubbles:!0,cancelable:!1,composed:!0,detail:{}},e));return this.dispatchEvent(r),r}static define(t,e=this,r={}){let o=customElements.get(t);if(!o){try{customElements.define(t,e,r)}catch{customElements.define(t,class extends e{},r)}return}let a=" (unknown version)",l=a;"version"in e&&e.version&&(a=" v"+e.version),"version"in o&&o.version&&(l=" v"+o.version),!(a&&l&&a===l)&&console.warn(`Attempted to register <${t}>${a}, but <${t}>${l} has already been registered.`)}attributeChangedCallback(t,e,r){Mr(this,De)||(this.constructor.elementProperties.forEach((o,a)=>{o.reflect&&this[a]!=null&&this.initialReflectedProperties.set(a,this[a])}),Er(this,De,!0)),super.attributeChangedCallback(t,e,r)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,r)=>{t.has(r)&&this[r]==null&&(this[r]=e)})}};De=new WeakMap;w.version="2.20.1";w.dependencies={};p([c()],w.prototype,"dir",2);p([c()],w.prototype,"lang",2);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:ys}=Xr;var uo=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var xe=Symbol(),Fe=Symbol(),xt,gt=new Map,T=class extends w{constructor(){super(...arguments),this.initialRender=!1,this.svg=null,this.label="",this.library="default"}async resolveIcon(t,e){var r;let o;if(e?.spriteSheet)return this.svg=A`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,this.svg;try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?xe:Fe}catch{return Fe}try{let a=document.createElement("div");a.innerHTML=await o.text();let l=a.firstElementChild;if(((r=l?.tagName)==null?void 0:r.toLowerCase())!=="svg")return xe;xt||(xt=new DOMParser);let f=xt.parseFromString(l.outerHTML,"text/html").body.querySelector("svg");return f?(f.part.add("svg"),document.adoptNode(f)):xe}catch{return xe}}connectedCallback(){super.connectedCallback(),io(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),no(this)}getIconSource(){let t=ht(this.library);return this.name&&t?{url:t.resolver(this.name),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var t;let{url:e,fromLibrary:r}=this.getIconSource(),o=r?ht(this.library):void 0;if(!e){this.svg=null;return}let a=gt.get(e);if(a||(a=this.resolveIcon(e,o),gt.set(e,a)),!this.initialRender)return;let l=await a;if(l===Fe&&gt.delete(e),e===this.getIconSource().url){if(uo(l)){if(this.svg=l,o){await this.updateComplete;let s=this.shadowRoot.querySelector("[part='svg']");typeof o.mutator=="function"&&s&&o.mutator(s)}return}switch(l){case Fe:case xe:this.svg=null,this.emit("sl-error");break;default:this.svg=l.cloneNode(!0),(t=o?.mutator)==null||t.call(o,this.svg),this.emit("sl-load")}}}render(){return this.svg}};T.styles=[E,fo];p([te()],T.prototype,"svg",2);p([c({reflect:!0})],T.prototype,"name",2);p([c()],T.prototype,"src",2);p([c()],T.prototype,"label",2);p([c({reflect:!0})],T.prototype,"library",2);p([O("label")],T.prototype,"handleLabelChange",1);p([O(["name","src","library"])],T.prototype,"setIcon",1);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var po={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},mo=t=>(...e)=>({_$litDirective$:t,values:e}),Re=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,r,o){this._$Ct=e,this._$AM=r,this._$Ci=o}_$AS(e,r){return this.update(e,r)}update(e,r){return this.render(...r)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var re=mo(class extends Re{constructor(t){if(super(t),t.type!==po.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in e)e[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(e)}let r=t.element.classList;for(let o of this.st)o in e||(r.remove(o),this.st.delete(o));for(let o in e){let a=!!e[o];a===this.st.has(o)||this.nt?.has(o)||(a?(r.add(o),this.st.add(o)):(r.remove(o),this.st.delete(o)))}return F}});/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ho=Symbol.for(""),ba=t=>{if(t?.r===ho)return t?._$litStatic$};var vt=(t,...e)=>({_$litStatic$:e.reduce((r,o,a)=>r+(l=>{if(l._$litStatic$!==void 0)return l._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${l}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+t[a+1],t[0]),r:ho}),co=new Map,yt=t=>(e,...r)=>{let o=r.length,a,l,s=[],f=[],n,d=0,m=!1;for(;d<o;){for(n=e[d];d<o&&(l=r[d],(a=ba(l))!==void 0);)n+=a+e[++d],m=!0;d!==o&&f.push(l),s.push(n),d++}if(d===o&&s.push(e[o]),m){let u=s.join("$$lit$$");(e=co.get(u))===void 0&&(s.raw=s,co.set(u,e=s)),r=f}return t(e,...r)},xo=yt(A),Vs=yt(Wr),Is=yt(Gr);/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var y=t=>t??g;var b=class extends w{constructor(){super(...arguments),this.hasFocus=!1,this.label="",this.disabled=!1}handleBlur(){this.hasFocus=!1,this.emit("sl-blur")}handleFocus(){this.hasFocus=!0,this.emit("sl-focus")}handleClick(t){this.disabled&&(t.preventDefault(),t.stopPropagation())}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=!!this.href,e=t?vt`a`:vt`button`;return xo`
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
    `}};b.styles=[E,to];b.dependencies={"sl-icon":T};p([k(".icon-button")],b.prototype,"button",2);p([te()],b.prototype,"hasFocus",2);p([c()],b.prototype,"name",2);p([c()],b.prototype,"library",2);p([c()],b.prototype,"src",2);p([c()],b.prototype,"href",2);p([c()],b.prototype,"target",2);p([c()],b.prototype,"download",2);p([c()],b.prototype,"label",2);p([c({type:Boolean,reflect:!0})],b.prototype,"disabled",2);var vo=new Map,wa=new WeakMap;function Ca(t){return t??{keyframes:[],options:{duration:0}}}function go(t,e){return e.toLowerCase()==="rtl"?{keyframes:t.rtlKeyframes||t.keyframes,options:t.options}:t}function v(t,e){vo.set(t,Ca(e))}function _(t,e,r){let o=wa.get(t);if(o?.[e])return go(o[e],r.dir);let a=vo.get(e);return a?go(a,r.dir):{keyframes:[],options:{duration:0}}}function oe(t,e){return new Promise(r=>{function o(a){a.target===t&&(t.removeEventListener(e,o),r())}t.addEventListener(e,o)})}function M(t,e,r){return new Promise(o=>{if(r?.duration===1/0)throw new Error("Promise-based animations must be finite.");let a=t.animate(e,ot(U({},r),{duration:Sa()?0:r.duration}));a.addEventListener("cancel",o,{once:!0}),a.addEventListener("finish",o,{once:!0})})}function Sa(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function $(t){return Promise.all(t.getAnimations().map(e=>new Promise(r=>{e.cancel(),requestAnimationFrame(r)})))}var ze=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=r=>{let o=r.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return[...this.host.childNodes].some(t=>{if(t.nodeType===t.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===t.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="sl-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1})}hasNamedSlot(t){return this.host.querySelector(`:scope > [slot="${t}"]`)!==null}test(t){return t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){this.host.shadowRoot.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener("slotchange",this.handleSlotChange)}};function yo(t){return t.charAt(0).toUpperCase()+t.slice(1)}var C=class extends w{constructor(){super(...arguments),this.hasSlotController=new ze(this,"footer"),this.localize=new Q(this),this.modal=new Le(this),this.open=!1,this.label="",this.placement="end",this.contained=!1,this.noHeader=!1,this.handleDocumentKeyDown=t=>{this.contained||t.key==="Escape"&&this.modal.isActive()&&this.open&&(t.stopImmediatePropagation(),this.requestClose("keyboard"))}}firstUpdated(){this.drawer.hidden=!this.open,this.open&&(this.addOpenListeners(),this.contained||(this.modal.activate(),K(this)))}disconnectedCallback(){super.disconnectedCallback(),j(this),this.removeOpenListeners()}requestClose(t){if(this.emit("sl-request-close",{cancelable:!0,detail:{source:t}}).defaultPrevented){let r=_(this,"drawer.denyClose",{dir:this.localize.dir()});M(this.panel,r.keyframes,r.options);return}this.hide()}addOpenListeners(){var t;"CloseWatcher"in window?((t=this.closeWatcher)==null||t.destroy(),this.contained||(this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>this.requestClose("keyboard"))):document.addEventListener("keydown",this.handleDocumentKeyDown)}removeOpenListeners(){var t;document.removeEventListener("keydown",this.handleDocumentKeyDown),(t=this.closeWatcher)==null||t.destroy()}async handleOpenChange(){if(this.open){this.emit("sl-show"),this.addOpenListeners(),this.originalTrigger=document.activeElement,this.contained||(this.modal.activate(),K(this));let t=this.querySelector("[autofocus]");t&&t.removeAttribute("autofocus"),await Promise.all([$(this.drawer),$(this.overlay)]),this.drawer.hidden=!1,requestAnimationFrame(()=>{this.emit("sl-initial-focus",{cancelable:!0}).defaultPrevented||(t?t.focus({preventScroll:!0}):this.panel.focus({preventScroll:!0})),t&&t.setAttribute("autofocus","")});let e=_(this,`drawer.show${yo(this.placement)}`,{dir:this.localize.dir()}),r=_(this,"drawer.overlay.show",{dir:this.localize.dir()});await Promise.all([M(this.panel,e.keyframes,e.options),M(this.overlay,r.keyframes,r.options)]),this.emit("sl-after-show")}else{Be(this),this.emit("sl-hide"),this.removeOpenListeners(),this.contained||(this.modal.deactivate(),j(this)),await Promise.all([$(this.drawer),$(this.overlay)]);let t=_(this,`drawer.hide${yo(this.placement)}`,{dir:this.localize.dir()}),e=_(this,"drawer.overlay.hide",{dir:this.localize.dir()});await Promise.all([M(this.overlay,e.keyframes,e.options).then(()=>{this.overlay.hidden=!0}),M(this.panel,t.keyframes,t.options).then(()=>{this.panel.hidden=!0})]),this.drawer.hidden=!0,this.overlay.hidden=!1,this.panel.hidden=!1;let r=this.originalTrigger;typeof r?.focus=="function"&&setTimeout(()=>r.focus()),this.emit("sl-after-hide")}}handleNoModalChange(){this.open&&!this.contained&&(this.modal.activate(),K(this)),this.open&&this.contained&&(this.modal.deactivate(),j(this))}async show(){if(!this.open)return this.open=!0,oe(this,"sl-after-show")}async hide(){if(this.open)return this.open=!1,oe(this,"sl-after-hide")}render(){return A`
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
    `}};C.styles=[E,Jr];C.dependencies={"sl-icon-button":b};p([k(".drawer")],C.prototype,"drawer",2);p([k(".drawer__panel")],C.prototype,"panel",2);p([k(".drawer__overlay")],C.prototype,"overlay",2);p([c({type:Boolean,reflect:!0})],C.prototype,"open",2);p([c({reflect:!0})],C.prototype,"label",2);p([c({reflect:!0})],C.prototype,"placement",2);p([c({type:Boolean,reflect:!0})],C.prototype,"contained",2);p([c({attribute:"no-header",type:Boolean,reflect:!0})],C.prototype,"noHeader",2);p([O("open",{waitUntilFirstUpdate:!0})],C.prototype,"handleOpenChange",1);p([O("contained",{waitUntilFirstUpdate:!0})],C.prototype,"handleNoModalChange",1);v("drawer.showTop",{keyframes:[{opacity:0,translate:"0 -100%"},{opacity:1,translate:"0 0"}],options:{duration:250,easing:"ease"}});v("drawer.hideTop",{keyframes:[{opacity:1,translate:"0 0"},{opacity:0,translate:"0 -100%"}],options:{duration:250,easing:"ease"}});v("drawer.showEnd",{keyframes:[{opacity:0,translate:"100%"},{opacity:1,translate:"0"}],rtlKeyframes:[{opacity:0,translate:"-100%"},{opacity:1,translate:"0"}],options:{duration:250,easing:"ease"}});v("drawer.hideEnd",{keyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"100%"}],rtlKeyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"-100%"}],options:{duration:250,easing:"ease"}});v("drawer.showBottom",{keyframes:[{opacity:0,translate:"0 100%"},{opacity:1,translate:"0 0"}],options:{duration:250,easing:"ease"}});v("drawer.hideBottom",{keyframes:[{opacity:1,translate:"0 0"},{opacity:0,translate:"0 100%"}],options:{duration:250,easing:"ease"}});v("drawer.showStart",{keyframes:[{opacity:0,translate:"-100%"},{opacity:1,translate:"0"}],rtlKeyframes:[{opacity:0,translate:"100%"},{opacity:1,translate:"0"}],options:{duration:250,easing:"ease"}});v("drawer.hideStart",{keyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"-100%"}],rtlKeyframes:[{opacity:1,translate:"0"},{opacity:0,translate:"100%"}],options:{duration:250,easing:"ease"}});v("drawer.denyClose",{keyframes:[{scale:1},{scale:1.01},{scale:1}],options:{duration:250}});v("drawer.overlay.show",{keyframes:[{opacity:0},{opacity:1}],options:{duration:250}});v("drawer.overlay.hide",{keyframes:[{opacity:1},{opacity:0}],options:{duration:250}});C.define("sl-drawer");var bo=S`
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
`;var P=class extends w{constructor(){super(...arguments),this.hasSlotController=new ze(this,"footer"),this.localize=new Q(this),this.modal=new Le(this),this.open=!1,this.label="",this.noHeader=!1,this.handleDocumentKeyDown=t=>{t.key==="Escape"&&this.modal.isActive()&&this.open&&(t.stopPropagation(),this.requestClose("keyboard"))}}firstUpdated(){this.dialog.hidden=!this.open,this.open&&(this.addOpenListeners(),this.modal.activate(),K(this))}disconnectedCallback(){super.disconnectedCallback(),this.modal.deactivate(),j(this),this.removeOpenListeners()}requestClose(t){if(this.emit("sl-request-close",{cancelable:!0,detail:{source:t}}).defaultPrevented){let r=_(this,"dialog.denyClose",{dir:this.localize.dir()});M(this.panel,r.keyframes,r.options);return}this.hide()}addOpenListeners(){var t;"CloseWatcher"in window?((t=this.closeWatcher)==null||t.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>this.requestClose("keyboard")):document.addEventListener("keydown",this.handleDocumentKeyDown)}removeOpenListeners(){var t;(t=this.closeWatcher)==null||t.destroy(),document.removeEventListener("keydown",this.handleDocumentKeyDown)}async handleOpenChange(){if(this.open){this.emit("sl-show"),this.addOpenListeners(),this.originalTrigger=document.activeElement,this.modal.activate(),K(this);let t=this.querySelector("[autofocus]");t&&t.removeAttribute("autofocus"),await Promise.all([$(this.dialog),$(this.overlay)]),this.dialog.hidden=!1,requestAnimationFrame(()=>{this.emit("sl-initial-focus",{cancelable:!0}).defaultPrevented||(t?t.focus({preventScroll:!0}):this.panel.focus({preventScroll:!0})),t&&t.setAttribute("autofocus","")});let e=_(this,"dialog.show",{dir:this.localize.dir()}),r=_(this,"dialog.overlay.show",{dir:this.localize.dir()});await Promise.all([M(this.panel,e.keyframes,e.options),M(this.overlay,r.keyframes,r.options)]),this.emit("sl-after-show")}else{Be(this),this.emit("sl-hide"),this.removeOpenListeners(),this.modal.deactivate(),await Promise.all([$(this.dialog),$(this.overlay)]);let t=_(this,"dialog.hide",{dir:this.localize.dir()}),e=_(this,"dialog.overlay.hide",{dir:this.localize.dir()});await Promise.all([M(this.overlay,e.keyframes,e.options).then(()=>{this.overlay.hidden=!0}),M(this.panel,t.keyframes,t.options).then(()=>{this.panel.hidden=!0})]),this.dialog.hidden=!0,this.overlay.hidden=!1,this.panel.hidden=!1,j(this);let r=this.originalTrigger;typeof r?.focus=="function"&&setTimeout(()=>r.focus()),this.emit("sl-after-hide")}}async show(){if(!this.open)return this.open=!0,oe(this,"sl-after-show")}async hide(){if(this.open)return this.open=!1,oe(this,"sl-after-hide")}render(){return A`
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
    `}};P.styles=[E,bo];P.dependencies={"sl-icon-button":b};p([k(".dialog")],P.prototype,"dialog",2);p([k(".dialog__panel")],P.prototype,"panel",2);p([k(".dialog__overlay")],P.prototype,"overlay",2);p([c({type:Boolean,reflect:!0})],P.prototype,"open",2);p([c({reflect:!0})],P.prototype,"label",2);p([c({attribute:"no-header",type:Boolean,reflect:!0})],P.prototype,"noHeader",2);p([O("open",{waitUntilFirstUpdate:!0})],P.prototype,"handleOpenChange",1);v("dialog.show",{keyframes:[{opacity:0,scale:.8},{opacity:1,scale:1}],options:{duration:250,easing:"ease"}});v("dialog.hide",{keyframes:[{opacity:1,scale:1},{opacity:0,scale:.8}],options:{duration:250,easing:"ease"}});v("dialog.denyClose",{keyframes:[{scale:1},{scale:1.02},{scale:1}],options:{duration:250}});v("dialog.overlay.show",{keyframes:[{opacity:0},{opacity:1}],options:{duration:250}});v("dialog.overlay.hide",{keyframes:[{opacity:1},{opacity:0}],options:{duration:250}});P.define("sl-dialog");var wo=S`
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
`;var Z=class extends w{constructor(){super(...arguments),this.localize=new Q(this),this.value=0,this.label=""}updated(t){if(super.updated(t),t.has("value")){let e=parseFloat(getComputedStyle(this.indicator).getPropertyValue("r")),r=2*Math.PI*e,o=r-this.value/100*r;this.indicatorOffset=`${o}px`}}render(){return A`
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
    `}};Z.styles=[E,wo];p([k(".progress-ring__indicator")],Z.prototype,"indicator",2);p([te()],Z.prototype,"indicatorOffset",2);p([c({type:Number,reflect:!0})],Z.prototype,"value",2);p([c()],Z.prototype,"label",2);Z.define("sl-progress-ring");var ge=()=>{};function bt(t){let e;return()=>(e===void 0&&(e=t()),e)}var wt=t=>t;var ae=t=>t*1e3,ve=t=>t/1e3;var Ct=t=>Array.isArray(t)&&typeof t[0]=="number";var Co=(t,e,r=10)=>{let o="",a=Math.max(Math.round(e/r),2);for(let l=0;l<a;l++)o+=Math.round(t(l/(a-1))*1e4)/1e4+", ";return`linear(${o.substring(0,o.length-2)})`};var Aa=t=>t!==null;function So(t,{repeat:e,repeatType:r="loop"},o,a=1){let l=t.filter(Aa),f=a<0||e&&r!=="loop"&&e%2===1?0:l.length-1;return!f||o===void 0?l[f]:o}var Oe=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,r){return this.finished.then(e,r)}};function St(t){for(let e=1;e<t.length;e++)t[e]??(t[e]=t[e-1])}var qe=t=>t.startsWith("--");function Ao(t,e,r){qe(e)?t.style.setProperty(e,r):t.style[e]=r}var ko={};function He(t,e){let r=bt(t);return()=>ko[e]??r()}var _o=He(()=>window.ScrollTimeline!==void 0,"scrollTimeline");var Ue=He(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing");var J=([t,e,r,o])=>`cubic-bezier(${t}, ${e}, ${r}, ${o})`;var At={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:J([0,.65,.55,1]),circOut:J([.55,0,1,.45]),backIn:J([.31,.01,.66,-.59]),backOut:J([.33,1.53,.69,.99])};function kt(t,e){if(t)return typeof t=="function"?Ue()?Co(t,e):"ease-out":Ct(t)?J(t):Array.isArray(t)?t.map(r=>kt(r,e)||At.easeOut):At[t]}function Mo(t,e,r,{delay:o=0,duration:a=300,repeat:l=0,repeatType:s="loop",ease:f="easeOut",times:n}={},d=void 0){let m={[e]:r};n&&(m.offset=n);let u=kt(f,a);Array.isArray(u)&&(m.easing=u);let h={delay:o,duration:a,easing:Array.isArray(u)?"linear":u,fill:"both",iterations:l+1,direction:s==="reverse"?"alternate":"normal"};return d&&(h.pseudoElement=d),t.animate(m,h)}function Po(t){return typeof t=="function"&&"applyToOptions"in t}function Eo({type:t,...e}){return Po(t)&&Ue()?t.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}var ye=class extends Oe{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:r,name:o,keyframes:a,pseudoElement:l,allowFlatten:s=!1,finalKeyframe:f,onComplete:n}=e;this.isPseudoElement=!!l,this.allowFlatten=s,this.options=e,ge(typeof e.type!="string",`Mini animate() doesn't support "type" as a string.`,"mini-spring");let d=Eo(e);this.animation=Mo(r,o,a,d,l),d.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!l){let m=So(a,this.options,f,this.speed);this.updateMotionValue&&this.updateMotionValue(m),Ao(r,o,m),this.animation.cancel()}n?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return ve(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+ve(e)}get time(){return ve(Number(this.animation.currentTime)||0)}set time(e){let r=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=ae(e),r&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:r,rangeEnd:o,observe:a}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,e&&_o()?(this.animation.timeline=e,r&&(this.animation.rangeStart=r),o&&(this.animation.rangeEnd=o),wt):a(this)}};var Ve=class{constructor(e){this.stop=()=>this.runAll("stop"),this.animations=e.filter(Boolean)}get finished(){return Promise.all(this.animations.map(e=>e.finished))}getAll(e){return this.animations[0][e]}setAll(e,r){for(let o=0;o<this.animations.length;o++)this.animations[o][e]=r}attachTimeline(e){let r=this.animations.map(o=>o.attachTimeline(e));return()=>{r.forEach((o,a)=>{o&&o(),this.animations[a].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return To(this.animations,"duration")}get iterationDuration(){return To(this.animations,"iterationDuration")}runAll(e){this.animations.forEach(r=>r[e]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}};function To(t,e){let r=0;for(let o=0;o<t.length;o++){let a=t[o][e];a!==null&&a>r&&(r=a)}return r}var be=class extends Ve{then(e,r){return this.finished.finally(e).then(()=>{})}};var $o=new WeakMap,_t=(t,e="")=>`${t}:${e}`;function Mt(t){let e=$o.get(t);return e||(e=new Map,$o.set(t,e)),e}function Lo(t,e){if(t?.inherit&&e){let{inherit:r,...o}=t;return{...e,...o}}return t}function Pt(t,e){let r=t?.[e]??t?.default??t;return r!==t?Lo(r,t):r}var Bo=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];var Do=new Set(["borderWidth","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","borderRadius",...Bo,"width","maxWidth","height","maxHeight","top","right","bottom","left","inset","insetBlock","insetBlockStart","insetBlockEnd","insetInline","insetInlineStart","insetInlineEnd","padding","paddingTop","paddingRight","paddingBottom","paddingLeft","paddingBlock","paddingBlockStart","paddingBlockEnd","paddingInline","paddingInlineStart","paddingInlineEnd","margin","marginTop","marginRight","marginBottom","marginLeft","marginBlock","marginBlockStart","marginBlockEnd","marginInline","marginInlineStart","marginInlineEnd","fontSize","backgroundPositionX","backgroundPositionY"]);function Et(t,e){for(let r=0;r<t.length;r++)typeof t[r]=="number"&&Do.has(e)&&(t[r]=t[r]+"px")}function Tt(t,e,r){if(t==null)return[];if(t instanceof EventTarget)return[t];if(typeof t=="string"){let o=document;e&&(o=e.current);let a=r?.[t]??o.querySelectorAll(t);return a?Array.from(a):[]}return Array.from(t).filter(o=>o!=null)}function Ie(t,e){let r=window.getComputedStyle(t);return qe(e)?r.getPropertyValue(e):r[e]}function Fo(t,e,r,o){if(t==null)return[];let a=Tt(t,o),l=a.length;ge(!!l,"No valid elements provided.","no-valid-elements");let s=[];for(let n=0;n<l;n++){let d=a[n],m={...r};typeof m.delay=="function"&&(m.delay=m.delay(n,l));for(let u in e){let h=e[u];Array.isArray(h)||(h=[h]);let x={...Pt(m,u)};x.duration&&(x.duration=ae(x.duration)),x.delay&&(x.delay=ae(x.delay));let q=Mt(d),gr=_t(u,x.pseudoElement||""),vr=q.get(gr);vr&&vr.stop(),s.push({map:q,key:gr,unresolvedKeyframes:h,options:{...x,element:d,name:u,allowFlatten:!m.type&&!m.ease}})}}for(let n=0;n<s.length;n++){let{unresolvedKeyframes:d,options:m}=s[n],{element:u,name:h,pseudoElement:x}=m;!x&&d[0]===null&&(d[0]=Ie(u,h)),St(d),Et(d,h),!x&&d.length<2&&d.unshift(Ie(u,h)),m.keyframes=d}let f=[];for(let n=0;n<s.length;n++){let{map:d,key:m,options:u}=s[n],h=new ye(u);d.set(m,h),h.finished.finally(()=>d.delete(m)),f.push(h)}return f}var ka=t=>{function e(r,o,a){return new be(Fo(r,o,a,t))}return e},$t=ka();/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ro=(t,e,r=[])=>{let o=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(e).forEach(a=>{o.setAttribute(a,String(e[a]))}),r.length&&r.forEach(a=>{let l=Ro(...a);o.appendChild(l)}),o},Lt=([t,e,r])=>Ro(t,e,r);/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var i={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bt=["svg",i,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Dt=["svg",i,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ft=["svg",i,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m4.9 4.9 14.2 14.2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Rt=["svg",i,[["path",{d:"M12 7v14"}],["path",{d:"M16 12h2"}],["path",{d:"M16 8h2"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}],["path",{d:"M6 12h2"}],["path",{d:"M6 8h2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zt=["svg",i,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ot=["svg",i,[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M8 18h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M16 18h.01"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var qt=["svg",i,[["path",{d:"M18 6 7 17l-5-5"}],["path",{d:"m22 10-7.5 7.5L13 16"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ht=["svg",i,[["path",{d:"M20 6 9 17l-5-5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ut=["svg",i,[["path",{d:"m6 9 6 6 6-6"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Vt=["svg",i,[["path",{d:"m15 18-6-6 6-6"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var It=["svg",i,[["path",{d:"m9 18 6-6-6-6"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ne=["svg",i,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var We=["svg",i,[["path",{d:"M18 20a6 6 0 0 0-12 0"}],["circle",{cx:"12",cy:"10",r:"4"}],["circle",{cx:"12",cy:"12",r:"10"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Nt=["svg",i,[["circle",{cx:"12",cy:"12",r:"10"}],["polyline",{points:"12 6 12 12 16.5 12"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ge=["svg",i,[["path",{d:"M16 2v2"}],["path",{d:"M17.915 22a6 6 0 0 0-12 0"}],["path",{d:"M8 2v2"}],["circle",{cx:"12",cy:"12",r:"4"}],["rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wt=["svg",i,[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1"}],["path",{d:"M15 2v2"}],["path",{d:"M15 20v2"}],["path",{d:"M2 15h2"}],["path",{d:"M2 9h2"}],["path",{d:"M20 15h2"}],["path",{d:"M20 9h2"}],["path",{d:"M9 2v2"}],["path",{d:"M9 20v2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Gt=["svg",i,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Kt=["svg",i,[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jt=["svg",i,[["line",{x1:"22",x2:"2",y1:"12",y2:"12"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["line",{x1:"6",x2:"6.01",y1:"16",y2:"16"}],["line",{x1:"10",x2:"10.01",y1:"16",y2:"16"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Xt=["svg",i,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Zt=["svg",i,[["path",{d:"M10 8h.01"}],["path",{d:"M12 12h.01"}],["path",{d:"M14 8h.01"}],["path",{d:"M16 12h.01"}],["path",{d:"M18 8h.01"}],["path",{d:"M6 8h.01"}],["path",{d:"M7 16h10"}],["path",{d:"M8 12h.01"}],["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ke=["svg",i,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Jt=["svg",i,[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Yt=["svg",i,[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1"}],["path",{d:"M7 3v18"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Qt=["svg",i,[["path",{d:"m16 6 4 14"}],["path",{d:"M12 6v14"}],["path",{d:"M8 8v12"}],["path",{d:"M4 4v16"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var er=["svg",i,[["path",{d:"M3 6h18"}],["path",{d:"M7 12h10"}],["path",{d:"M10 18h4"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var tr=["svg",i,[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rr=["svg",i,[["path",{d:"M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var or=["svg",i,[["path",{d:"M5 12h14"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ar=["svg",i,[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lr=["svg",i,[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var sr=["svg",i,[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ir=["svg",i,[["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"}],["path",{d:"M18 14h-8"}],["path",{d:"M15 18h-5"}],["path",{d:"M10 6h8v4h-8V6Z"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var nr=["svg",i,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fr=["svg",i,[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var dr=["svg",i,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ur=["svg",i,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var pr=["svg",i,[["path",{d:"M20 7h-9"}],["path",{d:"M14 17H5"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mr=["svg",i,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var cr=["svg",i,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var hr=["svg",i,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var je=["svg",i,[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"}],["path",{d:"m14 7 3 3"}],["path",{d:"M5 6v4"}],["path",{d:"M19 14v4"}],["path",{d:"M10 2v2"}],["path",{d:"M7 8H3"}],["path",{d:"M21 16h-4"}],["path",{d:"M11 3H9"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xr=["svg",i,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _a={Search:ur,X:xr,Check:Ht,CheckCheck:qt,CircleHelp:Ne,WandSparkles:je,LayoutGrid:Jt,Minus:or,RotateCcw:dr,Cpu:Wt,LibraryBig:Yt,ContactRound:Ge,FileText:Kt,HardDrive:jt,Newspaper:ir,BookOpenText:Rt,Network:sr,MessagesSquare:rr,Settings2:pr,RefreshCw:fr,CircleUserRound:We,Layers3:Ke,ChevronRight:It,ChevronLeft:Vt,SlidersHorizontal:mr,Undo2:hr,ArrowLeft:Bt,Keyboard:Zt,Download:Gt,Clock3:Nt,Ban:Ft,ChevronDown:Ut,ListFilter:er,ArrowUpRight:Dt,BookOpen:zt,CalendarDays:Ot,History:Xt,Library:Qt,MessageCircle:tr,Plus:nr,Monitor:ar,Sun:cr,Moon:lr},Ma=Object.fromEntries(Object.entries(_a).map(([t,e])=>{let r=Lt(e);return r.setAttribute("aria-hidden","true"),r.setAttribute("class","glyph"),[t,r.outerHTML]}));function zo(t){return Ma[t]}document.querySelectorAll("[data-glyph]").forEach(t=>{t.insertAdjacentHTML("afterbegin",zo(t.dataset.glyph))});var le=matchMedia("(prefers-reduced-motion: no-preference)"),Pa="cubic-bezier(.2,.75,.25,1)",Xe=new WeakMap;function Ze(t,e,r,o=0){if(Xe.get(t)?.cancel(),!le.matches)return;let a=t.animate(e,{duration:r,delay:o,easing:Pa,fill:"backwards"});Xe.set(t,a),a.onfinish=()=>Xe.delete(t)}function Oo(t){le.matches&&[...t].slice(0,8).forEach((e,r)=>{e.hidden||Ze(e,[{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],320,r*38)})}function Ea(t,e=1){Ze(t,[{opacity:.35,transform:"translateX("+e*18+"px)"},{opacity:1,transform:"none"}],270)}function Ta(t,e){if(!le.matches)return e();let r=new Map;for(let a of t){if(a.hidden)continue;let{top:l,bottom:s}=a.getBoundingClientRect();if(s>=0&&r.set(a,l),l>innerHeight)break}for(let a of r.keys())Xe.get(a)?.cancel();e();let o=[];for(let[a,l]of r){if(a.hidden)continue;let s=l-a.getBoundingClientRect().top;Math.abs(s)>=1&&o.push([a,s])}for(let[a,l]of o)Ze(a,[{transform:"translateY("+l+"px)"},{transform:"none"}],265)}function $a(t){!le.matches||!t||$t(t,{transform:["scale(.95)","scale(1.055)","scale(1)"]},{duration:.26,ease:[.2,.75,.25,1]})}function La(t,e){if(!le.matches||!t||t===e)return;let r=t.getBoundingClientRect(),o=e.getBoundingClientRect();"pseudoElement"in KeyframeEffect.prototype&&e.animate([{transform:"translate("+(r.left-o.left)+"px,"+(r.top-o.top)+"px)"},{transform:"translate(0,0)"}],{pseudoElement:"::before",duration:320,easing:"cubic-bezier(.23,.88,.32,1)"}),e.animate([{color:getComputedStyle(t).color},{color:getComputedStyle(e).color}],{duration:240}),Oo([document.querySelector(".topbar-title")])}function Ba(t,e){if(!le.matches||!t)return;let r=t.getBoundingClientRect(),o=e.getBoundingClientRect();if(r.y<0||r.bottom>o.top||o.top>=innerHeight)return;let a=document.createElement("div");a.setAttribute("aria-hidden","true"),a.className="flight-mark "+t.dataset.action,a.innerHTML=t.querySelector("svg").outerHTML,a.style.left=r.x+r.width/2-15+"px",a.style.top=r.y+"px",document.body.append(a);let l=o.left+o.width/2-r.x-r.width/2,s=o.top-r.top,f=(d,m,u,h)=>({transform:"translate("+d+"px,"+m+"px) scale("+u+")",opacity:h}),n=a.animate([f(0,0,.75,0),f(l*.12,-22,1,1),f(l*.63,s*.28,.9,.9),f(l,s,.3,0)],{duration:480,easing:"cubic-bezier(.22,.56,.32,1)"});n.oncancel=()=>a.remove(),n.onfinish=()=>{a.remove(),e.isConnected&&e.offsetWidth&&Ze(e,[{transform:"scale(1)"},{transform:"scale(1.035)"},{transform:"scale(1)"}],220)}}return No(Da);})();
