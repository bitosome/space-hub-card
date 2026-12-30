/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
function e(e,i,t,a){var n,r=arguments.length,o=r<3?i:null===a?a=Object.getOwnPropertyDescriptor(i,t):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,i,t,a);else for(var s=e.length-1;s>=0;s--)(n=e[s])&&(o=(r<3?n(o):r>3?n(i,t,o):n(i,t))||o);return r>3&&o&&Object.defineProperty(i,t,o),o
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */}const i=window,t=i.ShadowRoot&&(void 0===i.ShadyCSS||i.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,a=Symbol(),n=new WeakMap;class r{constructor(e,i,t){if(this._$cssResult$=!0,t!==a)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=i}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=n.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&n.set(i,e))}return e}toString(){return this.cssText}}const o=e=>new r("string"==typeof e?e:e+"",void 0,a),s=(e,...i)=>{const t=1===e.length?e[0]:i.reduce(((i,t,a)=>i+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(t)+e[a+1]),e[0]);return new r(t,e,a)},l=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let i="";for(const t of e.cssRules)i+=t.cssText;return o(i)})(e):e
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */;var c;const d=window,g=d.trustedTypes,u=g?g.emptyScript:"",M=d.reactiveElementPolyfillSupport,h={toAttribute(e,i){switch(i){case Boolean:e=e?u:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,i){let t=e;switch(i){case Boolean:t=null!==e;break;case Number:t=null===e?null:Number(e);break;case Object:case Array:try{t=JSON.parse(e)}catch(e){t=null}}return t}},I=(e,i)=>i!==e&&(i==i||e==e),N={attribute:!0,type:String,converter:h,reflect:!1,hasChanged:I},p="finalized";class y extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this._$Eu()}static addInitializer(e){var i;this.finalize(),(null!==(i=this.h)&&void 0!==i?i:this.h=[]).push(e)}static get observedAttributes(){this.finalize();const e=[];return this.elementProperties.forEach(((i,t)=>{const a=this._$Ep(t,i);void 0!==a&&(this._$Ev.set(a,t),e.push(a))})),e}static createProperty(e,i=N){if(i.state&&(i.attribute=!1),this.finalize(),this.elementProperties.set(e,i),!i.noAccessor&&!this.prototype.hasOwnProperty(e)){const t="symbol"==typeof e?Symbol():"__"+e,a=this.getPropertyDescriptor(e,t,i);void 0!==a&&Object.defineProperty(this.prototype,e,a)}}static getPropertyDescriptor(e,i,t){return{get(){return this[i]},set(a){const n=this[e];this[i]=a,this.requestUpdate(e,n,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)||N}static finalize(){if(this.hasOwnProperty(p))return!1;this[p]=!0;const e=Object.getPrototypeOf(this);if(e.finalize(),void 0!==e.h&&(this.h=[...e.h]),this.elementProperties=new Map(e.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const e=this.properties,i=[...Object.getOwnPropertyNames(e),...Object.getOwnPropertySymbols(e)];for(const t of i)this.createProperty(t,e[t])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(e){const i=[];if(Array.isArray(e)){const t=new Set(e.flat(1/0).reverse());for(const e of t)i.unshift(l(e))}else void 0!==e&&i.push(l(e));return i}static _$Ep(e,i){const t=i.attribute;return!1===t?void 0:"string"==typeof t?t:"string"==typeof e?e.toLowerCase():void 0}_$Eu(){var e;this._$E_=new Promise((e=>this.enableUpdating=e)),this._$AL=new Map,this._$Eg(),this.requestUpdate(),null===(e=this.constructor.h)||void 0===e||e.forEach((e=>e(this)))}addController(e){var i,t;(null!==(i=this._$ES)&&void 0!==i?i:this._$ES=[]).push(e),void 0!==this.renderRoot&&this.isConnected&&(null===(t=e.hostConnected)||void 0===t||t.call(e))}removeController(e){var i;null===(i=this._$ES)||void 0===i||i.splice(this._$ES.indexOf(e)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach(((e,i)=>{this.hasOwnProperty(i)&&(this._$Ei.set(i,this[i]),delete this[i])}))}createRenderRoot(){var e;const a=null!==(e=this.shadowRoot)&&void 0!==e?e:this.attachShadow(this.constructor.shadowRootOptions);return((e,a)=>{t?e.adoptedStyleSheets=a.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet)):a.forEach((t=>{const a=document.createElement("style"),n=i.litNonce;void 0!==n&&a.setAttribute("nonce",n),a.textContent=t.cssText,e.appendChild(a)}))})(a,this.constructor.elementStyles),a}connectedCallback(){var e;void 0===this.renderRoot&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),null===(e=this._$ES)||void 0===e||e.forEach((e=>{var i;return null===(i=e.hostConnected)||void 0===i?void 0:i.call(e)}))}enableUpdating(e){}disconnectedCallback(){var e;null===(e=this._$ES)||void 0===e||e.forEach((e=>{var i;return null===(i=e.hostDisconnected)||void 0===i?void 0:i.call(e)}))}attributeChangedCallback(e,i,t){this._$AK(e,t)}_$EO(e,i,t=N){var a;const n=this.constructor._$Ep(e,t);if(void 0!==n&&!0===t.reflect){const r=(void 0!==(null===(a=t.converter)||void 0===a?void 0:a.toAttribute)?t.converter:h).toAttribute(i,t.type);this._$El=e,null==r?this.removeAttribute(n):this.setAttribute(n,r),this._$El=null}}_$AK(e,i){var t;const a=this.constructor,n=a._$Ev.get(e);if(void 0!==n&&this._$El!==n){const e=a.getPropertyOptions(n),r="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==(null===(t=e.converter)||void 0===t?void 0:t.fromAttribute)?e.converter:h;this._$El=n,this[n]=r.fromAttribute(i,e.type),this._$El=null}}requestUpdate(e,i,t){let a=!0;void 0!==e&&(((t=t||this.constructor.getPropertyOptions(e)).hasChanged||I)(this[e],i)?(this._$AL.has(e)||this._$AL.set(e,i),!0===t.reflect&&this._$El!==e&&(void 0===this._$EC&&(this._$EC=new Map),this._$EC.set(e,t))):a=!1),!this.isUpdatePending&&a&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var e;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach(((e,i)=>this[i]=e)),this._$Ei=void 0);let i=!1;const t=this._$AL;try{i=this.shouldUpdate(t),i?(this.willUpdate(t),null===(e=this._$ES)||void 0===e||e.forEach((e=>{var i;return null===(i=e.hostUpdate)||void 0===i?void 0:i.call(e)})),this.update(t)):this._$Ek()}catch(e){throw i=!1,this._$Ek(),e}i&&this._$AE(t)}willUpdate(e){}_$AE(e){var i;null===(i=this._$ES)||void 0===i||i.forEach((e=>{var i;return null===(i=e.hostUpdated)||void 0===i?void 0:i.call(e)})),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(e){return!0}update(e){void 0!==this._$EC&&(this._$EC.forEach(((e,i)=>this._$EO(i,this[i],e))),this._$EC=void 0),this._$Ek()}updated(e){}firstUpdated(e){}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var m;y[p]=!0,y.elementProperties=new Map,y.elementStyles=[],y.shadowRootOptions={mode:"open"},null==M||M({ReactiveElement:y}),(null!==(c=d.reactiveElementVersions)&&void 0!==c?c:d.reactiveElementVersions=[]).push("1.6.3");const D=window,j=D.trustedTypes,z=j?j.createPolicy("lit-html",{createHTML:e=>e}):void 0,b=`lit$${(Math.random()+"").slice(9)}$`,x="?"+b,w=`<${x}>`,v=document,A=()=>v.createComment(""),f=e=>null===e||"object"!=typeof e&&"function"!=typeof e,T=Array.isArray,O="[ \t\n\f\r]",k=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,S=/-->/g,L=/>/g,_=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),C=/'/g,Y=/"/g,Q=/^(?:script|style|textarea|title)$/i,U=e=>(i,...t)=>({_$litType$:e,strings:i,values:t}),E=U(1),Z=U(2),$=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),W=new WeakMap,P=v.createTreeWalker(v,129,null,!1);function R(e,i){if(!Array.isArray(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==z?z.createHTML(i):i}class V{constructor({strings:e,_$litType$:i},t){let a;this.parts=[];let n=0,r=0;const o=e.length-1,s=this.parts,[l,c]=((e,i)=>{const t=e.length-1,a=[];let n,r=2===i?"<svg>":"",o=k;for(let i=0;i<t;i++){const t=e[i];let s,l,c=-1,d=0;for(;d<t.length&&(o.lastIndex=d,l=o.exec(t),null!==l);)d=o.lastIndex,o===k?"!--"===l[1]?o=S:void 0!==l[1]?o=L:void 0!==l[2]?(Q.test(l[2])&&(n=RegExp("</"+l[2],"g")),o=_):void 0!==l[3]&&(o=_):o===_?">"===l[0]?(o=null!=n?n:k,c=-1):void 0===l[1]?c=-2:(c=o.lastIndex-l[2].length,s=l[1],o=void 0===l[3]?_:'"'===l[3]?Y:C):o===Y||o===C?o=_:o===S||o===L?o=k:(o=_,n=void 0);const g=o===_&&e[i+1].startsWith("/>")?" ":"";r+=o===k?t+w:c>=0?(a.push(s),t.slice(0,c)+"$lit$"+t.slice(c)+b+g):t+b+(-2===c?(a.push(void 0),i):g)}return[R(e,r+(e[t]||"<?>")+(2===i?"</svg>":"")),a]})(e,i);if(this.el=V.createElement(l,t),P.currentNode=this.el.content,2===i){const e=this.el.content,i=e.firstChild;i.remove(),e.append(...i.childNodes)}for(;null!==(a=P.nextNode())&&s.length<o;){if(1===a.nodeType){if(a.hasAttributes()){const e=[];for(const i of a.getAttributeNames())if(i.endsWith("$lit$")||i.startsWith(b)){const t=c[r++];if(e.push(i),void 0!==t){const e=a.getAttribute(t.toLowerCase()+"$lit$").split(b),i=/([.?@])?(.*)/.exec(t);s.push({type:1,index:n,name:i[2],strings:e,ctor:"."===i[1]?X:"?"===i[1]?q:"@"===i[1]?ee:J})}else s.push({type:6,index:n})}for(const i of e)a.removeAttribute(i)}if(Q.test(a.tagName)){const e=a.textContent.split(b),i=e.length-1;if(i>0){a.textContent=j?j.emptyScript:"";for(let t=0;t<i;t++)a.append(e[t],A()),P.nextNode(),s.push({type:2,index:++n});a.append(e[i],A())}}}else if(8===a.nodeType)if(a.data===x)s.push({type:2,index:n});else{let e=-1;for(;-1!==(e=a.data.indexOf(b,e+1));)s.push({type:7,index:n}),e+=b.length-1}n++}}static createElement(e,i){const t=v.createElement("template");return t.innerHTML=e,t}}function F(e,i,t=e,a){var n,r,o,s;if(i===$)return i;let l=void 0!==a?null===(n=t._$Co)||void 0===n?void 0:n[a]:t._$Cl;const c=f(i)?void 0:i._$litDirective$;return(null==l?void 0:l.constructor)!==c&&(null===(r=null==l?void 0:l._$AO)||void 0===r||r.call(l,!1),void 0===c?l=void 0:(l=new c(e),l._$AT(e,t,a)),void 0!==a?(null!==(o=(s=t)._$Co)&&void 0!==o?o:s._$Co=[])[a]=l:t._$Cl=l),void 0!==l&&(i=F(e,l._$AS(e,i.values),l,a)),i}class B{constructor(e,i){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){var i;const{el:{content:t},parts:a}=this._$AD,n=(null!==(i=null==e?void 0:e.creationScope)&&void 0!==i?i:v).importNode(t,!0);P.currentNode=n;let r=P.nextNode(),o=0,s=0,l=a[0];for(;void 0!==l;){if(o===l.index){let i;2===l.type?i=new H(r,r.nextSibling,this,e):1===l.type?i=new l.ctor(r,l.name,l.strings,this,e):6===l.type&&(i=new ie(r,this,e)),this._$AV.push(i),l=a[++s]}o!==(null==l?void 0:l.index)&&(r=P.nextNode(),o++)}return P.currentNode=v,n}v(e){let i=0;for(const t of this._$AV)void 0!==t&&(void 0!==t.strings?(t._$AI(e,t,i),i+=t.strings.length-2):t._$AI(e[i])),i++}}class H{constructor(e,i,t,a){var n;this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=t,this.options=a,this._$Cp=null===(n=null==a?void 0:a.isConnected)||void 0===n||n}get _$AU(){var e,i;return null!==(i=null===(e=this._$AM)||void 0===e?void 0:e._$AU)&&void 0!==i?i:this._$Cp}get parentNode(){let e=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===(null==e?void 0:e.nodeType)&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=F(this,e,i),f(e)?e===G||null==e||""===e?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==$&&this._(e):void 0!==e._$litType$?this.g(e):void 0!==e.nodeType?this.$(e):(e=>T(e)||"function"==typeof(null==e?void 0:e[Symbol.iterator]))(e)?this.T(e):this._(e)}k(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}$(e){this._$AH!==e&&(this._$AR(),this._$AH=this.k(e))}_(e){this._$AH!==G&&f(this._$AH)?this._$AA.nextSibling.data=e:this.$(v.createTextNode(e)),this._$AH=e}g(e){var i;const{values:t,_$litType$:a}=e,n="number"==typeof a?this._$AC(e):(void 0===a.el&&(a.el=V.createElement(R(a.h,a.h[0]),this.options)),a);if((null===(i=this._$AH)||void 0===i?void 0:i._$AD)===n)this._$AH.v(t);else{const e=new B(n,this),i=e.u(this.options);e.v(t),this.$(i),this._$AH=e}}_$AC(e){let i=W.get(e.strings);return void 0===i&&W.set(e.strings,i=new V(e)),i}T(e){T(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let t,a=0;for(const n of e)a===i.length?i.push(t=new H(this.k(A()),this.k(A()),this,this.options)):t=i[a],t._$AI(n),a++;a<i.length&&(this._$AR(t&&t._$AB.nextSibling,a),i.length=a)}_$AR(e=this._$AA.nextSibling,i){var t;for(null===(t=this._$AP)||void 0===t||t.call(this,!1,!0,i);e&&e!==this._$AB;){const i=e.nextSibling;e.remove(),e=i}}setConnected(e){var i;void 0===this._$AM&&(this._$Cp=e,null===(i=this._$AP)||void 0===i||i.call(this,e))}}class J{constructor(e,i,t,a,n){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=i,this._$AM=a,this.options=n,t.length>2||""!==t[0]||""!==t[1]?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=G}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(e,i=this,t,a){const n=this.strings;let r=!1;if(void 0===n)e=F(this,e,i,0),r=!f(e)||e!==this._$AH&&e!==$,r&&(this._$AH=e);else{const a=e;let o,s;for(e=n[0],o=0;o<n.length-1;o++)s=F(this,a[t+o],i,o),s===$&&(s=this._$AH[o]),r||(r=!f(s)||s!==this._$AH[o]),s===G?e=G:e!==G&&(e+=(null!=s?s:"")+n[o+1]),this._$AH[o]=s}r&&!a&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,null!=e?e:"")}}class X extends J{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}}const K=j?j.emptyScript:"";class q extends J{constructor(){super(...arguments),this.type=4}j(e){e&&e!==G?this.element.setAttribute(this.name,K):this.element.removeAttribute(this.name)}}class ee extends J{constructor(e,i,t,a,n){super(e,i,t,a,n),this.type=5}_$AI(e,i=this){var t;if((e=null!==(t=F(this,e,i,0))&&void 0!==t?t:G)===$)return;const a=this._$AH,n=e===G&&a!==G||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,r=e!==G&&(a===G||n);n&&this.element.removeEventListener(this.name,this,a),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var i,t;"function"==typeof this._$AH?this._$AH.call(null!==(t=null===(i=this.options)||void 0===i?void 0:i.host)&&void 0!==t?t:this.element,e):this._$AH.handleEvent(e)}}class ie{constructor(e,i,t){this.element=e,this.type=6,this._$AN=void 0,this._$AM=i,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(e){F(this,e)}}const te=D.litHtmlPolyfillSupport;null==te||te(V,H),(null!==(m=D.litHtmlVersions)&&void 0!==m?m:D.litHtmlVersions=[]).push("2.8.0");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var ae,ne;class re extends y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e,i;const t=super.createRenderRoot();return null!==(e=(i=this.renderOptions).renderBefore)&&void 0!==e||(i.renderBefore=t.firstChild),t}update(e){const i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,i,t)=>{var a,n;const r=null!==(a=null==t?void 0:t.renderBefore)&&void 0!==a?a:i;let o=r._$litPart$;if(void 0===o){const e=null!==(n=null==t?void 0:t.renderBefore)&&void 0!==n?n:null;r._$litPart$=o=new H(i.insertBefore(A(),e),e,void 0,null!=t?t:{})}return o._$AI(e),o})(i,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),null===(e=this._$Do)||void 0===e||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._$Do)||void 0===e||e.setConnected(!1)}render(){return $}}re.finalized=!0,re._$litElement$=!0,null===(ae=globalThis.litElementHydrateSupport)||void 0===ae||ae.call(globalThis,{LitElement:re});const oe=globalThis.litElementPolyfillSupport;null==oe||oe({LitElement:re}),(null!==(ne=globalThis.litElementVersions)&&void 0!==ne?ne:globalThis.litElementVersions=[]).push("3.3.3");const se=s`
  ${o("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: rgba(0,0,0,0.06);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    --tile-border-radius: var(--ha-card-border-radius, 12px);\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n\n    /* Shadow variables */\n    --tile-shadow-default: 0 6px 18px rgba(0,0,0,0.10);\n    --tile-shadow-hover: 0 12px 24px rgba(0,0,0,0.16);\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,le=s`
  :host {
    --family-gap: 12px;
    --family-grid-gap: 8px;
    --family-surface: var(
      --ha-card-background,
      var(--card-background-color, #fff)
    );
    --family-tile: color-mix(
      in srgb,
      var(--family-surface) 96%,
      var(--primary-text-color) 4%
    );
    --family-muted: var(--secondary-text-color);
    --family-radius: var(--ha-card-border-radius, 24px);
    --family-font: var(
      --ha-font-family-body,
      var(--paper-font-body1_-_font-family, inherit)
    );
    font-family: var(--family-font);
    /* Semantic aliases: one resolution order for every card. The HA theme's
       --success/--warning/--error-color win, so user themes keep working; the
       family --status-* palette is the fallback. Card CSS uses these aliases. */
    --family-success: var(--success-color, var(--status-success-color, #66bb6a));
    --family-caution: var(--status-caution-color, #ffca28);
    --family-warning: var(--warning-color, var(--status-warn-color, #ff9800));
    --family-error: var(--error-color, var(--status-alert-color, #e53935));
    --family-active: var(--status-active-color, #42a5f5);
    /* Readable text colour for missing data; always paired with a text label. */
    --family-unavailable: var(--secondary-text-color);
  }
  .family-icon-button {
    display: inline-grid;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    cursor: pointer;
    flex: 0 0 44px;
    touch-action: manipulation;
  }
  .family-icon-button ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-icon-button:focus-visible,
  .family-action:focus-visible,
  .family-chip:is(button):focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-icon-button:disabled,
  .family-action:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .family-action[aria-busy="true"]:disabled {
    opacity: 1;
    cursor: progress;
  }
  .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
  .family-action {
    min-width: 44px;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 8px 14px;
    border: 0;
    border-radius: var(--chip-border-radius, 999px);
    background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    color: var(--primary-text-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-action ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-action.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, var(--primary-background-color));
  }
  .family-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 28px;
    padding: 4px 8px;
    border-radius: var(--chip-border-radius, 999px);
    background: var(--chip-background-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  button.family-chip {
    min-height: 44px;
    cursor: pointer;
  }
  .family-surface {
    position: relative;
    z-index: 1;
    background: var(--family-tile);
    border-radius: var(--tile-border-radius, 12px);
    box-shadow: var(--tile-shadow-default);
  }
  @media (hover: hover) {
    .family-icon-button:not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-action,
    .family-icon-button {
      transition: none !important;
      animation: none !important;
    }
  }
`;s`
  .family-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 8px 3px;
  }
  .family-brand {
    width: 44px;
    height: 44px;
    flex: 0 0 44px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: color-mix(in srgb, var(--primary-color) 10%, transparent);
  }
  .family-brand ha-icon {
    width: 26px;
    height: 26px;
    --mdc-icon-size: 26px;
  }
  .family-identity {
    min-width: 0;
    flex: 1;
  }
  .family-title {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.25;
    letter-spacing: -0.02em;
    margin: 0;
    overflow-wrap: anywhere;
  }
  .family-subtitle {
    margin-top: 4px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
`,s`
  .family-metrics {
    display: grid;
    grid-template-columns: repeat(
      var(--family-metric-columns, 2),
      minmax(0, 1fr)
    );
    gap: 8px;
    align-items: stretch;
  }
  .family-metric {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    text-align: start;
    padding: 12px;
    display: grid;
    grid-template-rows: 1fr auto;
    gap: 6px;
    min-height: var(--family-metric-height, 100px);
  }
  .family-metric-top {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: 18px auto;
    gap: 6px 4px;
    align-items: center;
    color: var(--secondary-text-color);
  }
  .family-metric-top ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    grid-column: 1;
    grid-row: 1;
  }
  .family-metric-top .family-metric-trailing {
    width: 16px;
    height: 16px;
    --mdc-icon-size: 16px;
    grid-column: 2;
    opacity: 0.6;
  }
  .family-metric-label {
    grid-column: 1/-1;
    grid-row: 2;
    min-width: 0;
    font-size: 11px;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }
  .family-metric-value {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 2px 3px;
    font-size: clamp(22px, 6.4cqw, 28px);
    font-weight: 550;
    letter-spacing: -0.03em;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .family-metric-value small {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0;
    color: var(--secondary-text-color);
  }
  .family-metric-value.missing {
    font-size: 13px;
    line-height: 1.4;
    letter-spacing: 0;
    min-height: 28px;
    align-items: center;
  }
  @container (max-width:340px) {
    .family-metric {
      padding: 10px;
    }
  }
`,s`
  .family-telemetry {
    display: grid;
    grid-template-columns: repeat(
      var(--family-telemetry-columns, 3),
      minmax(0, 1fr)
    );
    padding: 8px 0;
  }
  .family-telemetry-cell {
    min-width: 0;
    min-height: 48px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 5px;
    padding: 4px 12px;
    border: 0;
    border-inline-end: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    background: transparent;
    text-align: start;
    color: inherit;
    font: inherit;
  }
  .family-telemetry-cell:last-child {
    border-inline-end: 0;
  }
  .family-telemetry-label {
    font-size: 11px;
    color: var(--secondary-text-color);
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-telemetry-value {
    max-width: 100%;
    font-size: 13px;
    font-weight: 550;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  @container (max-width:340px) {
    .family-telemetry-cell {
      padding-inline: 10px;
    }
  }
`,s`
  .family-navigation {
    display: grid;
    grid-template-columns: repeat(var(--family-nav-columns, 4), minmax(0, 1fr));
    gap: 4px;
    padding: 5px;
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    border-radius: var(--tile-border-radius, 12px);
    position: relative;
    z-index: 1;
  }
  .family-navigation button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    min-height: 56px;
    padding: 8px 4px;
    border: 0;
    background: transparent;
    border-radius: max(0px, calc(var(--tile-border-radius, 12px) - 3px));
    font: inherit;
    font-size: 11px;
    color: var(--secondary-text-color);
    cursor: pointer;
  }
  .family-navigation button[aria-current="page"] {
    background: var(--family-surface);
    color: var(--primary-text-color);
    box-shadow: 0 2px 8px #0001;
  }
  .family-navigation button:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 1px;
  }
`,s`
  .family-dialog {
    --family-safe-top: var(
      --safe-area-inset-top,
      env(safe-area-inset-top, 0px)
    );
    --family-safe-bottom: var(
      --safe-area-inset-bottom,
      env(safe-area-inset-bottom, 0px)
    );
    --family-safe-left: var(
      --safe-area-inset-left,
      env(safe-area-inset-left, 0px)
    );
    --family-safe-right: var(
      --safe-area-inset-right,
      env(safe-area-inset-right, 0px)
    );
    --family-available-height: calc(
      100vh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
    );
    position: fixed;
    inset: calc(12px + var(--family-safe-top))
      calc(12px + var(--family-safe-right))
      calc(12px + var(--family-safe-bottom))
      calc(12px + var(--family-safe-left));
    margin: auto;
    padding: 0;
    box-sizing: border-box;
    width: calc(
      100vw - 24px - var(--family-safe-left) - var(--family-safe-right)
    );
    max-width: var(--family-dialog-width, 480px);
    max-height: var(--family-available-height);
    border: 1px solid var(--divider-color, #8883);
    border-radius: var(--family-radius, 24px);
    color: var(--primary-text-color);
    background: var(--family-surface);
    box-shadow: 0 24px 90px #0005;
    overflow: hidden;
    font-family: var(--family-font);
  }
  .family-dialog[open] {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  .family-dialog.long {
    height: min(760px, var(--family-available-height));
  }
  .family-dialog::backdrop {
    background: #070a1480;
    backdrop-filter: blur(4px);
  }
  .family-dialog-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-header h2,
  .family-dialog-header h3 {
    min-width: 0;
    margin: 0;
    font-size: 18px;
    font-weight: 650;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-dialog-body {
    min-width: 0;
    min-height: 0;
    padding: 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .family-dialog-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-footer.equal {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
  }
  .family-dialog-footer.equal > .family-action {
    min-width: 0;
    width: 100%;
    min-height: 48px;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .family-dialog button:focus-visible,
  .family-dialog input:focus-visible,
  .family-dialog select:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-dialog input,
  .family-dialog select {
    font-size: 16px;
  }
  @supports (height: 100dvh) {
    .family-dialog {
      --family-available-height: calc(
        100dvh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
      );
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-dialog,
    .family-dialog * {
      animation: none !important;
      transition: none !important;
    }
  }
`
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */;const ce={},de=2,ge=e=>(...i)=>({_$litDirective$:e,values:i});
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ue{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,i,t){this._$Ct=e,this._$AM=i,this._$Ci=t}_$AS(e,i){return this.update(e,i)}update(e,i){return this.render(...i)}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Me=(e,i)=>{var t,a;const n=e._$AN;if(void 0===n)return!1;for(const e of n)null===(a=(t=e)._$AO)||void 0===a||a.call(t,i,!1),Me(e,i);return!0},he=e=>{let i,t;do{if(void 0===(i=e._$AM))break;t=i._$AN,t.delete(e),e=i}while(0===(null==t?void 0:t.size))},Ie=e=>{for(let i;i=e._$AM;e=i){let t=i._$AN;if(void 0===t)i._$AN=t=new Set;else if(t.has(e))break;t.add(e),ye(i)}};function Ne(e){void 0!==this._$AN?(he(this),this._$AM=e,Ie(this)):this._$AM=e}function pe(e,i=!1,t=0){const a=this._$AH,n=this._$AN;if(void 0!==n&&0!==n.size)if(i)if(Array.isArray(a))for(let e=t;e<a.length;e++)Me(a[e],!1),he(a[e]);else null!=a&&(Me(a,!1),he(a));else Me(this,e)}const ye=e=>{var i,t,a,n;e.type==de&&(null!==(i=(a=e)._$AP)&&void 0!==i||(a._$AP=pe),null!==(t=(n=e)._$AQ)&&void 0!==t||(n._$AQ=Ne))};class me extends ue{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,i,t){super._$AT(e,i,t),Ie(this),this.isConnected=e._$AU}_$AO(e,i=!0){var t,a;e!==this.isConnected&&(this.isConnected=e,e?null===(t=this.reconnected)||void 0===t||t.call(this):null===(a=this.disconnected)||void 0===a||a.call(this)),i&&(Me(this,e),he(this))}setValue(e){if((e=>void 0===e.strings)(this._$Ct))this._$Ct._$AI(e,this);else{const i=[...this._$Ct._$AH];i[this._$Ci]=e,this._$Ct._$AI(i,this,0)}}disconnected(){}reconnected(){}}const De=new WeakMap,je=ge(class extends me{render(e){return G}update(e,[i]){var t;const a=i!==this.G;return a&&void 0!==this.G&&this.ot(void 0),(a||this.rt!==this.lt)&&(this.G=i,this.dt=null===(t=e.options)||void 0===t?void 0:t.host,this.ot(this.lt=e.element)),G}ot(e){var i;if("function"==typeof this.G){const t=null!==(i=this.dt)&&void 0!==i?i:globalThis;let a=De.get(t);void 0===a&&(a=new WeakMap,De.set(t,a)),void 0!==a.get(this.G)&&this.G.call(this.dt,void 0),a.set(this.G,e),void 0!==e&&this.G.call(this.dt,e)}else this.G.value=e}get rt(){var e,i,t;return"function"==typeof this.G?null===(i=De.get(null!==(e=this.dt)&&void 0!==e?e:globalThis))||void 0===i?void 0:i.get(this.G):null===(t=this.G)||void 0===t?void 0:t.value}disconnected(){this.rt===this.lt&&this.ot(void 0)}reconnected(){this.ot(this.lt)}}),ze=e=>null!=e?e:G,be=s`
  .family-level-meter {
    position: relative;
    height: 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    overflow: hidden;
  }
  /* Behind the fill: a level already above the range's start covers that part. */
  .family-level-range {
    position: absolute;
    top: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      135deg,
      color-mix(in srgb, var(--primary-text-color) 38%, transparent) 0 1.5px,
      transparent 1.5px 4.5px
    );
  }
  .family-level-fill {
    position: relative;
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--family-level-color, var(--family-tone, var(--primary-color)));
    transition: width 0.3s;
  }
  .family-level-target {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 2px;
    transform: translateX(-1px);
    background: var(--primary-text-color);
    opacity: 0.6;
  }
  @media (prefers-reduced-motion: reduce) {
    .family-level-fill {
      transition: none;
    }
  }
`,xe={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"},we=e=>e?E`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`:G;
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ve(){return E`<span class="family-pending-indicator" aria-hidden="true"></span>`}function Ae(e){return E`<button
    type="button"
    class="family-action ${function(e){return e.emphasis&&"secondary"!==e.emphasis?e.emphasis:[e.primary?"primary":"",e.destructive?"destructive":""].filter(Boolean).join(" ")}(e)} ${e.className||""}"
    title=${e.title||e.label}
    aria-label=${ze(e.ariaLabel)}
    aria-haspopup=${ze(e.hasPopup)}
    ?data-family-initial-focus=${!!e.initialFocus}
    ?disabled=${e.disabled||e.pending}
    aria-busy=${e.pending?"true":"false"}
    @click=${e.onClick}
  >
    ${e.pending?ve():we(e.icon)}${e.pending?e.pendingLabel||"Saving…":e.label}
  </button>`}function fe(e){const i=e.tone||"neutral",t=!1===e.icon?void 0:e.icon||xe[i],a=[...e.action?[e.action]:[],...e.actions||[]];return E`<div
    class="family-notice ${e.className||""}"
    data-tone=${i}
    role=${e.role||("error"===i?"alert":"status")}
  >
    ${t?E`<ha-icon class="family-notice-icon" .icon=${t} aria-hidden="true"></ha-icon>`:G}<div class="family-notice-content">
      ${e.title?E`<strong class="family-notice-title">${e.title}</strong>`:G}<span class="family-notice-message">${e.message}</span>${e.body?E`<div class="family-notice-body">${e.body}</div>`:G}
    </div>${a.length?E`<div class="family-notice-actions">${a.map((e=>Ae(e)))}</div>`:G}
  </div>`}function Te(e){return"loading"===e.state?E`<div class="family-async-state" role="status">
      ${ve()}<span>${e.message||"Loading…"}</span>
    </div>`:"empty"===e.state?E`<div class="family-async-state" role="status">
      <span>${e.message||"Nothing to show yet"}</span>
    </div>`:fe({tone:"error",message:e.message||"Could not load data",action:e.onRetry?{label:e.retryLabel||"Try again",icon:"mdi:refresh",onClick:e.onRetry,pending:e.retrying,pendingLabel:"Retrying…"}:void 0})}const Oe=s`
  ${be}
  .family-pending-indicator {
    display: inline-block;
    width: 22px;
    height: 22px;
    flex: 0 0 22px;
    box-sizing: border-box;
    border: 2px solid color-mix(in srgb, currentColor 24%, transparent);
    border-top-color: currentColor;
    border-radius: 50%;
    animation: family-pending-spin 800ms linear infinite;
  }
  @keyframes family-pending-spin {
    to { transform: rotate(360deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-pending-indicator {
      animation: none;
    }
  }

  .family-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .family-action.destructive {
    color: var(--family-error, var(--error-color, var(--status-alert-color, #e53935)));
    background: color-mix(in srgb, var(--family-error, var(--error-color, var(--status-alert-color, #e53935))) 10%, transparent);
  }
  .family-action.quiet {
    background: transparent;
    color: color-mix(in srgb, var(--primary-color) 70%, var(--primary-text-color));
  }
  @media (hover: hover) {
    .family-action.quiet:not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .family-toggle[aria-pressed="true"] {
    background: color-mix(in srgb, var(--primary-color) 14%, var(--family-surface));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-color) 40%, transparent);
  }
  .family-toggle[aria-pressed="true"] ha-icon {
    color: var(--primary-color);
  }
  /*
   * Unpressed, the check keeps its slot (so selecting never changes the pill's width,
   * whatever padding a card sets) and the label is shifted by half that slot
   * (22px icon + 8px gap) so it reads centred. translate does not affect layout.
   * Low specificity: a left-aligned option list can reset it with "translate: none".
   */
  .family-toggle[aria-pressed="false"] .family-toggle-check {
    visibility: hidden;
  }
  .family-toggle:where([aria-pressed="false"]:has(> .family-toggle-check)) > :where(:not(.family-toggle-check)) {
    translate: 15px 0;
  }
  .family-chip .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .family-chip-text {
    display: inline-flex;
    flex-direction: column;
    min-width: 0;
  }
  .family-chip-secondary {
    color: color-mix(in srgb, var(--secondary-text-color) 70%, var(--primary-text-color));
    font-size: 12px;
    font-weight: 400;
  }
  .family-unavailable {
    color: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip {
    border: 0;
    color: var(--primary-text-color);
  }
  .family-chip ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    flex: 0 0 18px;
  }
  /* One resolution order for every tone: the family --family-* aliases from familyStyles. */
  [data-tone="accent"] {
    --family-tone: var(--primary-color);
  }
  [data-tone="success"] {
    --family-tone: var(--family-success, var(--success-color, var(--status-success-color, #66bb6a)));
  }
  [data-tone="caution"] {
    --family-tone: var(--family-caution, var(--status-caution-color, #ffca28));
  }
  [data-tone="warning"] {
    --family-tone: var(--family-warning, var(--warning-color, var(--status-warn-color, #ff9800)));
  }
  [data-tone="error"] {
    --family-tone: var(--family-error, var(--error-color, var(--status-alert-color, #e53935)));
  }
  [data-tone="unavailable"] {
    --family-tone: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip[data-tone]:not([data-tone="neutral"]):not([data-tone="unavailable"]) {
    color: var(--primary-text-color);
    background: color-mix(
      in srgb,
      var(--family-tone) 14%,
      var(--family-surface)
    );
  }
  .family-chip[data-tone="unavailable"] {
    color: var(--family-unavailable, var(--secondary-text-color));
    background: transparent;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--secondary-text-color) 40%, transparent);
  }
  .family-metric-trailing[data-tone] {
    color: var(--family-tone, var(--secondary-text-color));
  }
  button.family-metric {
    font: inherit;
    color: inherit;
    border: 0;
    cursor: pointer;
  }
  button.family-metric:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-notice {
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 12px;
    border-radius: var(--tile-border-radius, 12px);
    font-size: 13px;
    line-height: 1.5;
    background: color-mix(
      in srgb,
      var(--family-tone, var(--primary-text-color)) 8%,
      var(--family-surface)
    );
  }
  .family-notice-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
    align-self: flex-start;
    color: var(--family-tone, var(--secondary-text-color));
  }
  .family-notice-content {
    display: grid;
    gap: 2px;
    flex: 1 1 180px;
    min-width: 0;
  }
  .family-notice-title {
    font-weight: 600;
  }
  .family-notice-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .family-async-state {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    color: var(--secondary-text-color);
    font-size: 13px;
    line-height: 1.5;
  }
  .family-disclosure-toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    width: 100%;
    border: 0;
    background: transparent;
    color: inherit;
    text-align: start;
    font: inherit;
    cursor: pointer;
  }
  .family-disclosure-toggle > span:first-child {
    flex: 1;
  }
  .family-disclosure-toggle ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;function ke(e,i="static",t=!1){if(!e||"none"===i||!t)return{style:"",overlay:G};return{style:`${`--pulse-weak: ${e.weak}; --pulse-strong: ${e.strong};`} ${"pulse"===i?"animation: glowPulse 2.4s ease-in-out infinite;":""} ${`box-shadow: 0 18px 40px var(--pulse-strong, ${e.strong}), 0 6px 18px var(--pulse-weak, ${e.weak});`}`,overlay:E`<div class="glow-overlay" aria-hidden="true"></div>`}}const Se=s`
  .family-tile-group {
    isolation: isolate;
  }
  .tile-wrap,
  .family-tile-wrap {
    position: relative;
  }
  .tile-wrap .glow-under,
  .family-tile-wrap .glow-under {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    display: block;
    border-radius: var(--tile-border-radius, 12px);
  }
  .glow-under .glow-overlay {
    position: absolute;
    inset: -10px -14px -18px -14px;
    border-radius: inherit;
    pointer-events: none;
    mix-blend-mode: screen;
    opacity: 0.9;
    -webkit-mask-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.25) 18px,
      rgba(0, 0, 0, 0.9) 44px,
      rgba(0, 0, 0, 1) 100%
    );
    mask-image: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.25) 18px,
      rgba(0, 0, 0, 0.9) 44px,
      rgba(0, 0, 0, 1) 100%
    );
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
  }
  .family-tile-face {
    position: relative;
    z-index: 1;
  }
  @keyframes glowPulse {
    0%,
    100% {
      box-shadow: 0 10px 20px var(--pulse-weak);
    }
    50% {
      box-shadow: 0 28px 56px var(--pulse-strong);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .glow-under,
    .glow-overlay {
      animation: none !important;
      transition: none !important;
    }
  }
`,Le=e=>e?.locale?.language||e?.language||"en";function _e(e){const i=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==e?.locale?.time_zone||!i||"UTC"===i)return e?.config?.time_zone||void 0}const Ce=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function Ye(e){if("number"==typeof e)return Number.isFinite(e)?e:void 0;if("string"!=typeof e||!Ce.test(e.trim()))return;const i=Number(e.trim());return Number.isFinite(i)?i:void 0}function Qe(e){try{return e()}catch{return"Unavailable"}}const Ue=e=>"none"!==e?.locale?.number_format;function Ee(e){return void 0!==Ye(e)}function Ze(e,i,t={}){const a=Ye(i);if(void 0===a)return"Unavailable";const n=Qe((()=>new Intl.NumberFormat(function(e){switch(e?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return Le(e)}}(e),{minimumFractionDigits:t.digits??t.minimumFractionDigits,maximumFractionDigits:t.digits??t.maximumFractionDigits,signDisplay:t.signDisplay,useGrouping:Ue(e)}).format(a)));return t.unit&&"Unavailable"!==n?`${n} ${t.unit}`:n}function $e(e,i,t){const a=function(e){if(null==e||""===e)return;const i=e instanceof Date?e:new Date(e);return Number.isFinite(i.getTime())?i:void 0}(i);if(!a)return"Unavailable";const n="hour"in t||"minute"in t?function(e){switch(e?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const e=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===e||"h12"===e}default:return}}(e):void 0,r=void 0===n?{}:{hourCycle:n?"h12":"h23"},o=i=>new Intl.DateTimeFormat(Le(e),{...t,...r,timeZone:i}).format(a);return Qe((()=>{try{return o(_e(e))}catch{return o(void 0)}}))}function Ge(e,i,t={}){return $e(e,i,{hour:"numeric",minute:"2-digit",...t.seconds?{second:"2-digit"}:{}})}function We(e,i,t={}){return $e(e,i,{day:"numeric",month:"short",...!1===t.year?{}:{year:"numeric"},...t.weekday?{weekday:"short"}:{}})}function Pe(e,i,t={}){return $e(e,i,{day:"numeric",month:"short",...!1===t.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...t.seconds?{second:"2-digit"}:{}})}const Re=s`
  :host {
    /* Rounder than a chip and tighter than the card around them. */
    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));
    /* Opaque, so a glow can only show around a tile and never through it. */
    --tile-face: color-mix(in srgb, var(--family-surface) 91%, var(--primary-text-color) 9%);
    --tile-face-active: color-mix(in srgb, var(--family-surface) 86%, var(--primary-text-color) 14%);
    --disc-rest: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    /* Icons on the amber, green and blue fills: dark in every theme, white is unreadable there. */
    --icon-on-fill: rgba(0, 0, 0, 0.82);
  }

  /* Face for a card's own <button>; the wrapper around it needs a definite width. */
  .family-device-face {
    position: relative;
    z-index: 1;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: var(--tile-h, 60px);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--tile-border-radius);
    background: var(--tile-face);
    color: var(--primary-text-color);
    font: inherit;
    overflow: hidden;
    cursor: pointer;
    touch-action: manipulation;
    transition: background-color 0.16s ease;
  }
  .family-device-face.on { background: var(--tile-face-active); }
  .family-device-face:focus-visible { outline: 3px solid var(--primary-color); outline-offset: -3px; }

  /* The container is inside the tile face, never on the tile wrapper: a container is a stacking
   * context in Safari, and a wrapper with its own would lift its glow above the next tile. */
  .family-device-tile {
    container: family-device-tile / inline-size;
    width: 100%;
    height: 100%;
  }
  .family-device-layout {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: auto minmax(min-content, 1fr) fit-content(65%);
    align-items: center;
    align-content: center;
    gap: 2px 10px;
    padding: 6px 12px;
    box-sizing: border-box;
    text-align: start;
  }

  .family-device-disc {
    --disc: min(max(36px, calc(var(--family-device-icon-size, 20px) * 1.5)), calc(var(--tile-h, 60px) - 16px));
    width: var(--disc);
    height: var(--disc);
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-device-disc ha-icon {
    --glyph: min(var(--family-device-icon-size, 20px), calc(var(--disc) - 8px));
    display: flex;
    width: var(--glyph);
    height: var(--glyph);
    --mdc-icon-size: var(--glyph);
    color: inherit;
  }
  .family-device-disc.on { background: var(--switch-on-color, #ffc107); color: var(--icon-on-fill); }
  .family-device-disc.on[data-device-tone="power"] { background: var(--switch-smart-on-color, #00c853); }
  .family-device-disc.on[data-device-tone="alert"] {
    background: var(--switch-lock-unlocked-color, #e53935);
    color: var(--status-icon-on-color, #ffffff);
  }
  .family-device-disc.unavailable {
    background: color-mix(in srgb, var(--family-error) 22%, transparent);
    color: var(--family-error);
  }
  .family-device-disc .family-pending-indicator { width: 18px; height: 18px; flex-basis: 18px; }

  .family-device-text { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .family-device-name {
    font-size: var(--family-device-name-size, 14px);
    line-height: 1.25;
    font-weight: var(--family-device-name-weight, 600);
    color: var(--primary-text-color);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: break-word;
  }
  .family-device-state {
    display: flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state ha-icon {
    flex: none;
    display: flex;
    width: 14px;
    height: 14px;
    --mdc-icon-size: 14px;
    color: var(--family-error);
  }

  .family-device-readings {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    text-align: end;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
  }
  .family-device-readings span:first-child { font-size: 13px; font-weight: 600; color: var(--primary-text-color); }

  /* Half a phone: readings go under the state. */
  @container family-device-tile (max-width: 210px) {
    .family-device-layout { grid-template-columns: auto minmax(0, 1fr); padding: 6px 10px; }
    .family-device-disc { grid-row: 1 / span 2; }
    .family-device-text:last-child { grid-row: 1 / span 2; }
    /* The disc is taller than both lines: keep them together instead of spreading them. */
    .family-device-text:not(:last-child) { align-self: end; }
    .family-device-readings { grid-column: 2; align-self: start; flex-flow: row wrap; gap: 0 6px; align-items: baseline; text-align: start; }
    .family-device-readings span:first-child { font-size: 12px; }
    /* No icon: the name and the readings share the whole width. */
    .family-device-text:first-child,
    .family-device-text:first-child + .family-device-readings { grid-column: 1 / -1; }
    .family-device-text:first-child:last-child { grid-row: auto; }
  }
  /* A third of a phone: the icon stays on the left, smaller, so the name keeps its room.
   * The text is centred in the space beside it, so the weight is not all on the left. */
  @container family-device-tile (max-width: 135px) {
    /* As far from the edge as in wider tiles, less where a long word needs the room. */
    .family-device-layout { column-gap: 5px; padding: 6px 4px 6px clamp(4px, calc(100cqi - 100px), 10px); }
    .family-device-disc { --disc: 28px; }
    .family-device-name { font-size: var(--family-device-name-size, 12px); }
    .family-device-text { align-items: center; text-align: center; }
    .family-device-readings { justify-content: center; text-align: center; }
  }
  @container family-device-tile (max-width: 104px) {
    .family-device-layout { column-gap: 4px; padding: 6px 3px 6px clamp(3px, calc(100cqi - 94px), 8px); }
    .family-device-disc { --disc: 24px; }
    .family-device-name { -webkit-line-clamp: 3; -webkit-hyphens: auto; hyphens: auto; }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-device-disc, .family-device-face { transition: none; }
  }
`,Ve=new Set(["","unavailable","unknown","offline","none"]),Fe=new Set(["button","input_button","scene","event"]),Be=/^\d{4}-\d{2}-\d{2}T/,He=e=>e.split(".")[0];function Je(e,i){if(!i||!e)return!1;const t=e.states?.[i];if(!t)return!0;const a=String(t.state??"").toLowerCase();return("unknown"!==a||!Fe.has(He(i)))&&Ve.has(a)}function Xe(e,i){if(!i||!e)return"";if(Je(e,i))return"Unavailable";if(Fe.has(He(i)))return"";const t=e.states?.[i],a=String(t?.state??"");if(Be.test(a))return"";if("function"==typeof e.formatEntityState){const i=e.formatEntityState(t);if(i)return String(i)}return function(e){const i=String(e??"").replace(/_/g," ").trim();return i?i.charAt(0).toUpperCase()+i.slice(1):""}(a)}const Ke=15,qe=24,ei=8,ii=36,ti=[9e5,18e5,36e5,72e5,108e5,144e5,216e5,288e5,432e5,576e5,864e5,1728e5,6048e5],ai=[82,360],ni=(e,i,t)=>Math.min(t,Math.max(i,e)),ri=e=>"number"==typeof e&&Number.isFinite(e),oi=e=>Number(e.toPrecision(12));function si(e){return ni(Math.round(e)||0,ai[0],ai[1])}function li(e,i){const[t,a]=e,[n,r]=i,o=a-t,s=e=>0===o?(n+r)/2:n+(e-t)/o*(r-n);return s.invert=e=>r===n||0===o?t:t+(e-n)/(r-n)*o,s.domain=[t,a],s.range=[n,r],s}const ci=[1,2,2.5,3,4,5,6,8];function di(e,i={}){if(!(e>0&&Number.isFinite(e)))return 1;if(i.integer&&e<=1)return 1;const t=Math.pow(10,Math.floor(Math.log10(e))),a=e/t,n=i.integer&&t<10?ci.filter((e=>2.5!==e)):ci,r=n.find((e=>e>=a-1e-9))??10;return oi(r*t)}const gi=[1,1.2,1.25,1.5,2,2.5,3,4,5,6,7.5,8];function ui(e){if(!(e>0&&Number.isFinite(e)))return 0;const i=ni(2-Math.floor(Math.log10(e)),0,12);let t=0;for(;t<i;){const i=e*Math.pow(10,t),a=Math.round(i);if(a>0&&Math.abs(i-a)<1e-6*i)break;t++}return t}const Mi=e=>ni(Math.round(e)||5,2,9);function hi(e,i){const t=Mi(i.lines),a=t-1,n=ri(i.min)?i.min:void 0;let r=ri(i.max)?i.max:void 0;void 0===n||void 0===r||r>n||(r=void 0);const o=(e,i)=>{const n=Array.from({length:t},((t,a)=>{const n=oi(e+i*a);return Math.abs(n)<1e-9*Math.abs(i)?0:n}));return{min:n[0],max:n[a],step:oi(i),ticks:n}};if(void 0!==n&&void 0!==r)return o(n,(r-n)/a);const s=e.filter(ri);let l=s.length?Math.min(...s):0,c=s.length?Math.max(...s):0;i.includeZero&&(l=Math.min(l,0),c=Math.max(c,0)),void 0!==n&&(l=n),void 0!==r&&(c=r);const d=ri(i.minSpan)&&i.minSpan>0?i.minSpan:0,g=Math.max(d,c>l?0:1),u=c-l<g;if(u)if(void 0!==n||0===l)c=l+g;else if(void 0!==r||0===c)l=c-g;else{const e=(l+c)/2;l=e-g/2,c=e+g/2}const M=l,h=c,I=u?0:(c-l)*(ri(i.pad)?Math.max(0,i.pad):.04);void 0===r&&0!==c&&(c=c<0?Math.min(0,c+I):c+I),void 0===n&&0!==l&&(l=l>0?Math.max(0,l-I):l-I);const N=di((h-M)/a,i),p=ri(i.decimals)?ni(Math.round(i.decimals),0,12):0,y=e=>void 0!==r?(M-e.min)/(e.max-e.min):(e.max-h)/(e.max-e.min),m=e=>o(void 0!==r?c-e*a:l,e),D=e=>{if(y(e)<=.25)return e;const t=Math.max(p,ui(e.step)),n=e=>ui(e.step)<=t&&!(void 0!==r?e.min<0&&M>=0:e.max>0&&h<=0);let o=e;const s=m(N);if(N<e.step&&y(s)>=-1e-9&&n(s)){if(y(s)<=.25)return s;o=s}const d=(c-l)/a,g=m(function(e,i,t){if(i)return Math.max(1,Math.ceil(e-1e-9));const a=Math.pow(10,Math.floor(Math.log10(e)));return gi.map((e=>oi(e*a))).find((i=>i>=e-1e-9*a&&ui(i)<=t))??oi(10*a)}(d,i.integer,t));if(g.step<o.step&&y(g)<=.25&&n(g))return g;const u=m(d);return i.integer||!n(u)?o:u};if(void 0!==r){const e=di((c-l)/a,i);return D(l>=0&&c-e*a<0&&c>0?o(0,c/a):o(c-e*a,e))}if(void 0!==n){const e=di((c-l)/a,i);return D(o(l,c<=0&&l+e*a>0&&l<0?-l/a:e))}const j=(e,i,t)=>{const n=Math.floor(oi(i/e));return(n+a)*e>=t-1e-9*Math.abs(e)?n:void 0},z=(e,n)=>{for(let r=0;r<40;r++){const r=(n?j(e,l,c):void 0)??j(e,M,h);if(void 0!==r){const i=Array.from({length:t},((i,t)=>oi((r+t)*e)));return{min:i[0],max:i[a],step:e,ticks:i}}e=di(1.000001*e,i)}},b=z(di((c-l)/a,i),!0);if(b){const e=b.max-b.min;if(e-(h-M)<=.25*e)return b;const i=z(N,!1);return i&&i.step<b.step&&ui(i.step)<=Math.max(p,ui(b.step))?i:b}const x=di((c-l)/4,i),w=[oi(Math.floor(oi(l/x))*x),oi(Math.ceil(oi(c/x))*x)];return{min:w[0],max:w[1],step:x,ticks:w}}function Ii(e,i=5.8){return e.length*i}const Ni=/[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/,pi=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,yi={emoji:[14,14],wide:[12,11.2],ellipsis:[11,11],capsWide:[10.4,9.8],caps:[7.6,7.2],lowerWide:[9.8,9],lower:[6,5.6],digit:[6.6,6.1],other:[4,3.2]};let mi;function Di(e){if(/^[\x20-\x7e]*$/.test(e))return e.split("");if(void 0===mi){const e=Intl.Segmenter;mi=e?new e(void 0,{granularity:"grapheme"}):null}return mi?Array.from(mi.segment(e),(e=>e.segment)):[...e]}function ji(e,i="reserve"){const t="typical"===i?1:0;let a=0;for(const i of Di(String(e??""))){const e=1===i.length&&i.charCodeAt(0)<128,n=!e&&pi.test(i)?"emoji":!e&&Ni.test(i)?"wide":"…"===i?"ellipsis":/^[0-9]/.test(i)?"digit":i.toLowerCase()!==i?/^[MW]/.test(i)?"capsWide":"caps":i.toUpperCase()!==i?/^[mw]/.test(i)?"lowerWide":"lower":"other";a+=yi[n][t]}return a}const zi=(e,i)=>`${e.toFixed(2)} ${i.toFixed(2)}`,bi=e=>`M ${zi(e.x,e.y)} L ${zi(e.x,e.y)}`;function xi(e,i,t,a){return e?`${e} L ${zi(t,a)} L ${zi(i,a)} Z`:""}function wi(e,i,t,a,n="narrow"){const r=Math.max(0,i-e),o="interval"===n?Math.max(1,r-Math.min(2,.25*r)):ni(.9*r,2,14);return{x:e+Math.max(0,(r-o)/2),y:Math.min(t,a),width:o,height:Math.max(1,Math.abs(a-t))}}function vi(e){let i,t;for(const a of e)ri(a.v)&&((!i||a.v<i.v)&&(i=a),(!t||a.v>t.v)&&(t=a));return{min:i,max:t}}function Ai(e,i){if(!e.length)return-1;let t=0;for(let a=1;a<e.length&&!(e[a].t>i);a++)t=a;return t}function fi(e,i){let t=-1,a=Number.POSITIVE_INFINITY;return e.forEach(((e,n)=>{const r=Math.abs(e.t-i);r<a&&(a=r,t=n)})),t}function Ti(e){return String(e).replace(/[^a-z0-9_-]/gi,"-")}function Oi(e,i,t){return`family-chart-${Ti(e)}-${Ti(i)}-${function(e){let i=2166136261;for(let t=0;t<e.length;t++)i^=e.charCodeAt(t),i=Math.imul(i,16777619);return(i>>>0).toString(36)}(`${e}\0${i}`)}-${t}`}const ki="var(--family-chart-series-1, var(--family-active, var(--primary-color)))";function Si(e){return e.color||("secondary"===e.emphasis?"var(--family-chart-series-2, color-mix(in srgb, var(--primary-text-color) 55%, transparent))":ki)}const Li=`var(--family-chart-period-planned, color-mix(in srgb, ${ki} 75%, transparent))`,_i="var(--family-chart-period-active, var(--family-success, var(--success-color, #43a047)))",Ci={planned:Li,active:_i,done:`var(--family-chart-period-done, color-mix(in srgb, ${_i} 48%, transparent))`,extra:`var(--family-chart-period-extra, color-mix(in srgb, ${Li} 46%, transparent))`,warning:"var(--family-chart-period-warning, var(--family-warning, var(--warning-color, #ff9800)))",muted:"var(--family-chart-period-muted, color-mix(in srgb, var(--primary-text-color) 22%, transparent))"};function Yi(e,i){return e.muted?"muted":i.tone&&i.tone in Ci?i.tone:"planned"}const Qi=/^(?:[a-z]{3,32}|#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|var)\([-\w\s.,%/#()+*]*\))$/i;function Ui(e){if("string"!=typeof e)return;const i=e.trim();if(!i||i.length>200||!Qi.test(i)||/url\s*\(/i.test(i))return;let t=0;for(const e of i)if("("===e)t++;else if(")"===e&&--t<0)return;return 0===t?i:void 0}function Ei(e="planned",i){return Ui(i)||Ci[e]||Ci.planned}function Zi(e,i){const t=i.label||Yi({},i),a=e.muted?e.mutedLabel||`${t} (paused)`:t;return`${e.label??""} ${a}`.trim()}const $i=e=>"bar"===e.kind||"step"===e.curve;function Gi(e,i,t,a=1/0){const n=i.filter((e=>ri(e.v)));if($i(e)){const i=n[Ai(n,t)];return i&&t>=i.t&&t<i.t+e.intervalMs?i:void 0}const r=n[fi(n,t)],o=void 0!==e.maxGapMs||void 0!==e.intervalMs?(e.maxGapMs??e.intervalMs??1/0)/2:a;if(!r||Math.abs(r.t-t)>o)return;const s=Math.abs(r.t-t);return i.some((e=>!ri(e.v)&&Math.abs(e.t-t)<=s))?void 0:r}function Wi(e){return i=>Pe(e,i,{year:!1})}function Pi(e,i){const t=Math.max(120,Math.round(i.width)||0),a=si(e.height),n=e.lanes??[],r=function(e,i=0){const t=Math.max(0,Math.floor(i)||0);return si(e)+(t?22*t+6:0)}(e.height,n.length),o=Mi(e.lines??5),s=e.timeLabel??Wi(e.hass);for(const i of e.series)if($i(i)&&!((i.intervalMs??0)>0))throw new Error(`Chart "${e.id}": series "${i.id}" needs intervalMs for a ${"bar"===i.kind?"bar":"step"} series.`);const l=e.series.map((e=>({series:e,points:[...e.points].filter((e=>Number.isFinite(e.t))).sort(((e,i)=>e.t-i.t))}))),c=Math.min(...l.map((({points:e})=>e.length?e[0].t:1/0))),d=Math.max(...l.map((({series:e,points:i})=>i.length?i[i.length-1].t+($i(e)?e.intervalMs??0:0):-1/0))),g=Math.max(0,...e.series.map((e=>e.maxGapMs??0)))/2||18e5,u=e.domain??(d===c&&Number.isFinite(c)?{start:c-g,end:d+g}:{start:c,end:d}),M=l.map((({series:e,points:i})=>({series:e,points:i.filter((i=>((e,i)=>$i(e)?i.t<u.end&&i.t+e.intervalMs>u.start:i.t>=u.start&&i.t<=u.end)(e,i)))}))),h=e.axes.secondary,I=e=>!!h&&"secondary"===e.axis,N=e=>M.filter((({series:i})=>I(i)===e)).flatMap((({points:e})=>e.map((e=>e.v)).filter(ri))),p=N(!1),y=N(!0),m=!(u.end>u.start)||!p.length&&!y.length,D=hi(p,{...e.axes.primary,lines:o}),j=h&&y.length?hi(y,{...h,lines:o}):void 0,z=p.length>0||!j,b=z?D.ticks.map((i=>e.axes.primary.format(i,D))):[],x=j&&h?j.ticks.map((e=>h.format(e,j))):void 0,w=e=>Math.max(ii,function(e){return Math.max(0,...e.map((e=>Ii(e))))}(e)+12),v=n.map((e=>function(e){const i=Di(String(e??""));return i.length>8?`${i.slice(0,7).join("")}…`:i.join("")}(e.label))),A=v.some(Boolean)?Math.max(ii,Math.max(...v.map((e=>ji(e))))+12):0,f=Math.max(z?w(b):ei,A),T={left:x?w(x):ei,right:t-(m?ii:f),top:Ke,bottom:a-qe},O=li(u.end>u.start?[u.start,u.end]:[0,1],[T.left,Math.max(T.left+1,T.right)]),k=li([D.min,D.max],[T.bottom,T.top]),S=j?li([j.min,j.max],[T.bottom,T.top]):void 0,L={width:t,height:a,totalHeight:r,plot:T,x:O,y:{primary:k,secondary:S},xPercent:e=>O(e)/t*100};if(m)return{...L,empty:!0,gridY:[],axisLabels:{primary:[]},ticks:[],series:[],extremes:[],lanes:[],bands:[],markers:[],selectable:[],intervalSelection:!1,hasGaps:!1};const _=!z&&j&&S?j.ticks.map((e=>S(e))):D.ticks.map((e=>k(e))),C={primary:z?D.ticks.map(((e,i)=>({y:k(e),text:b[i]}))):[],secondary:j&&S&&x?j.ticks.map(((e,i)=>({y:S(e),text:x[i]}))):void 0},Y=function(e,i,t,a={}){const{start:n,end:r}=e;if(!(r>n))return Number.isFinite(n)?[n]:[];const o=r-n,s=a.charPx??5.8,l=a.gapPx??8,c=new Map,d=e=>{let i=c.get(e);return void 0===i&&(i=Ii(t(e),s),c.set(e,i)),i},g=[...a.stepsMs??ti].filter((e=>e>0)).sort(((e,i)=>e-i));for(const e of g){const t=Math.floor(o/e+1e-9)+1;if(t<2)continue;const a=e/o*i;if(a<l+s)continue;const c=Array.from({length:t},((i,t)=>n+t*e)),g=c[t-1],u=Math.abs(r-g)<1,M=c.slice(1).every(((e,i)=>(0===i?d(c[0]):d(c[i])/2)+(i+1===t-1&&u?d(e):d(e)/2)+l<=a)),h=u||d(g)/2<=(r-g)/o*i+ii;if(M&&h)return c}return d(n)+d(r)+l<=i?[n,r]:[n]}(u,T.right-T.left,s,{stepsMs:e.tickStepsMs}),Q=Y.map(((e,i)=>({t:e,x:O(e),text:s(e),anchor:0===i?"start":i===Y.length-1&&Math.abs(u.end-e)<1?"end":"middle"}))),U=e=>I(e)&&S?S:k,E=(e,i)=>ni(e(i),T.top,T.bottom),Z=(e,i)=>Math.min(i.t+e.intervalMs,u.end),$=(e,i)=>$i(e)?O((Math.max(i.t,u.start)+Z(e,i))/2):O(i.t);let G=!1;const W=[],P=M.map((({series:e,points:i})=>{const t=U(e),a=$i(e),n=function(e,i={}){const t=[];let a=[];const n=()=>{a.length&&t.push(a),a=[]};for(const t of e){if(!ri(t.v)){n();continue}const e=a[a.length-1];if(e){const a=t.t-e.t,r=void 0!==i.intervalMs&&Math.abs(a-i.intervalMs)>=6e4,o=void 0!==i.maxGapMs&&a>i.maxGapMs;(r||o)&&n()}a.push(t)}return n(),t}(i,{intervalMs:a?e.intervalMs:void 0,maxGapMs:e.maxGapMs});(n.length>1||i.some((e=>!ri(e.v))))&&(G=!0);const r=n.flat(),o={series:e,segments:[]},s=e=>O(Math.max(e.t,u.start));if("bar"===e.kind){const i=t(ni(0,t.domain[0],t.domain[1])),a=Si(e);o.bars=r.map((n=>({...wi(s(n),O(Z(e,n)),E(t,n.v),i,e.barFit),point:n,fill:e.colorAt?.(n)||a})))}else{const i=e.area??"secondary"!==e.emphasis;if(o.segments=n.map((n=>{const r=n.map((i=>({x:s(i),y:E(t,i.v),x1:a?O(Z(e,i)):s(i)}))),o=a?function(e){return e.map(((e,i)=>`${i?"L":"M"} ${zi(e.x,e.y)} L ${zi(e.x1,e.y)}`)).join(" ")}(r):"smooth"===e.curve?function(e){if(!e.length)return"";if(1===e.length)return bi(e[0]);let i=`M ${zi(e[0].x,e[0].y)}`;for(let t=0;t<e.length-1;t++){const a=e[t],n=e[t+1],r=e[t-1]||a,o=e[t+2]||n,s=a.x+(n.x-r.x)/6,l=a.y+(n.y-r.y)/6,c=n.x-(o.x-a.x)/6,d=n.y-(o.y-a.y)/6;i+=` C ${zi(s,l)}, ${zi(c,d)}, ${zi(n.x,n.y)}`}return i}(r):function(e){return 1===e.length?bi(e[0]):e.map(((e,i)=>`${i?"L":"M"} ${zi(e.x,e.y)}`)).join(" ")}(r),l=a?r[r.length-1].x1:r[r.length-1].x;return i?{line:o,area:xi(o,r[0].x,l,T.bottom)}:{line:o}})),e.colorAt){const i=e.colorBlend??(a?"hard":"smooth"),t=Math.max(1,T.right-T.left),n=e=>ni((e-T.left)/t,0,1);o.stops=r.flatMap(((t,o)=>{const l=e.colorAt?.(t);if("smooth"===i)return[{offset:n(O(t.t)),color:l}];const c=r[o+1],d=a?O(Z(e,t)):c?O(c.t):s(t);return[{offset:n(s(t)),color:l},{offset:n(d),color:l}]}))}}if(e.extremes){const{min:i,max:a}=vi(r);if(i&&a&&i.v<a.v)for(const[n,r]of[[a,"H"],[i,"L"]]){const i=E(t,n.v),a="bar"===e.kind&&i>t(0);W.push({x:$(e,n),y:a?Math.min(i+9,T.bottom+9):Math.max(11,i-9),text:r})}}return o})),R=Math.max(0,T.right-T.left),V=n.map(((e,i)=>{const n=a+6+22*i,r={x:T.left,y:n+6,width:R,height:10},o=(e.periods??[]).flatMap((i=>{const t=Math.max(i.start,u.start),a=Math.min(i.end,u.end);if(!(a>t))return[];const n=Math.min(R,Math.max(3,O(a)-O(t)));return[{period:i,tone:Yi(e,i),x:ni(O(t),T.left,T.left+R-n),width:n}]})),s=e.marker?.t,l=T.right+12-2;return{lane:e,y:n,track:r,label:{x:l,y:n+11,text:v[i],room:Math.max(0,t-l)},periods:o,marker:ri(s)&&s>=u.start&&s<=u.end?{x:O(s)}:void 0}})),F=(e.bands??[]).flatMap((e=>{const i=Math.max(e.start,u.start),t=Math.min(e.end,u.end);if(!(t>i))return[];const a=O(i),n=Math.max(0,Math.min(O(t),T.left+R)-a);return[{band:e,x:a,width:n,label:!!e.label&&n>=ji(e.label,"typical")+8?{x:a+4,y:T.top+8,text:e.label}:void 0}]})),B=[],H=(e.markers??[]).map(((e,i)=>({marker:e,order:i}))).filter((({marker:e})=>ri(e.t)&&e.t>=u.start&&e.t<=u.end)).sort(((e,i)=>e.marker.t-i.marker.t||e.order-i.order)).map((({marker:e,order:i})=>{const t=O(e.t);let a;if(e.label){const i=ji(e.label),n=t-T.left<=T.right-t?"start":"end";for(const r of[n,"start"===n?"end":"start"]){const n="start"===r?t+4:t-4-i,o=n+i,s=B.every((([e,i])=>o+8<=e||n>=i+8));if(n>=T.left&&o<=T.right&&s){B.push([n,o]),a={x:"start"===r?n:o,y:Ke-7,text:e.label,anchor:r};break}}}return{order:i,entry:{marker:e,x:t,label:a}}})).sort(((e,i)=>e.order-i.order)).map((({entry:e})=>e)),J=M.find((({series:e,points:i})=>!I(e)&&i.some((e=>ri(e.v)))))??M.find((({points:e})=>e.some((e=>ri(e.v))))),X=J?.series,K=(J?.points??[]).filter((e=>ri(e.v))),q=$i(X),ee=!ri(i.selectedT),ie=i.now;let te,ae,ne,re,oe,se,le,ce,de=1/0,ge=!1;if(n.length){const e=J?.points??[],t=ee?ie:i.selectedT,a=X.intervalMs;if(q)le=function(e,i,t){const a=[],n=e=>{(!a.length||e>a[a.length-1])&&a.push(e)},r=(t.end-t.start)/i<=1500;let o=t.start;for(const t of e){if(r&&t.t>o)for(let e=Math.ceil((t.t-o)/i-1e-9);e>=1;e--)n(Math.max(o,t.t-e*i));n(t.t),o=Math.max(o,t.t+i)}if(r)for(let e=o;e<t.end;e+=i)n(e);return a}(K,a,u),de=a/2;else{const e=function(e,i,t){const a=i.end-i.start,n=e.map((e=>e.t)),r=n.slice(1).map(((e,i)=>e-n[i])).filter((e=>e>0)).sort(((e,i)=>e-i)),o=Math.max(1,a/1500,r.length?r[Math.floor(r.length/2)]:a/24),s=new Set(n),l=(e,i)=>{for(let t=e+o;t<i-o/2;t+=o)s.add(Math.round(t))};if(n.length){for(let e=n[0]-o;e>i.start+o/2;e-=o)s.add(Math.round(e));n.slice(1).forEach(((e,i)=>{e-n[i]>1.5*o&&l(n[i],e)})),l(n[n.length-1],i.end)}else l(i.start,i.end);for(const e of[i.start,i.end,...t])Number.isFinite(e)&&e>=i.start&&e<=i.end&&s.add(e);return{steps:[...s].sort(((e,i)=>e-i)),spacing:o}}(K,u,V.flatMap((({lane:e,periods:i})=>[...i.flatMap((({period:e})=>[Math.max(e.start,u.start),Math.min(e.end,u.end)])),...ri(e.marker?.t)?[e.marker?.t]:[]])));le=e.steps,de=e.spacing/2}const n=le.length-1,r=t<Math.min(u.start,le[0])||(q?t>=u.end:t>u.end);if(!ee&&r)te=t<u.start?0:n,ae=t,ne=O(ni(t,u.start,u.end)),oe=se=t,ce={start:t,end:t},ge=!0;else if(q){te=t<le[0]?0:r?n:Ai(le.map((e=>({t:e}))),t);const i=le[te],o=Math.min(i+a,le[te+1]??1/0,u.end),s=ee&&!r;ae=s?ie:i,ne=O(s?ie:(Math.max(i,u.start)+o)/2),oe=ae,se=i,ce=s?{start:ie,end:ie}:{start:i,end:o},re=Gi(X,e,oe)}else te=fi(le.map((e=>({t:e}))),ni(t,u.start,u.end)),ae=le[te],ne=O(ae),oe=se=ae,ce={start:ae,end:ae},re=Gi(X,e,ae,de)}else{let e=!0;if(ee)if(ie<u.start||ie>u.end)te=ie<u.start?0:K.length-1,ae=K[te].t,ne=$(X,K[te]);else if(q){te=Ai(K,ie);const e=K[te],i=ie>=e.t&&ie<e.t+X.intervalMs;ae=i?ie:e.t,ne=i?O(ie):$(X,e)}else te=fi(K,ie),ae=K[te].t,ne=O(ae);else{const t=i.selectedT;te=q?Ai(K,t):fi(K,t),Gi(X,J?.points??[],t)===K[te]?(ae=K[te].t,ne=$(X,K[te])):(e=!1,ae=t,ne=O(ni(t,u.start,u.end)))}re=e?K[te]:void 0,oe=ae,se=re?.t??ae}const ue=e=>{if(!ce||ge)return;let i,t=0;for(const{period:a}of e){const e=ce.end>ce.start?Math.min(a.end,ce.end)-Math.max(a.start,ce.start):ce.start>=a.start&&ce.start<a.end?1:0;e>0&&e>=t&&(i=a,t=e)}return i},Me={t:ae,x:ne,index:te,followsNow:ee,values:M.map((({series:e,points:i})=>{let t;return t=e===X?re:Gi(e,i,$i(e)?oe:se,de),t?{series:e,point:t,y:E(U(e),t.v)}:{series:e}})),periods:V.map((({lane:e,periods:i})=>({lane:e,period:ue(i)}))),...ce?{range:ce}:{}},he=O(ie),Ie=!1!==e.nowMarker&&ie>=u.start&&ie<=u.end&&he>=T.left&&he<=T.right;return{...L,empty:!1,gridY:_,axisLabels:C,ticks:Q,series:P,now:Ie?{x:he}:void 0,extremes:W,lanes:V,bands:F,markers:H,selection:Me,selectable:K,selectableSeries:X,intervalSelection:q,hasGaps:G,...le?{steps:le}:{}}}function Ri(e){const i=e.selection;if(!i)return[];const t=i.range??{start:i.t,end:i.t};return i.periods.flatMap((({lane:e,period:i})=>{const a=[];i&&a.push({laneId:e.id,kind:"period",tone:Yi(e,i),color:e.muted?void 0:i.color,text:Zi(e,i)});const n=e.marker;return n?.label&&(t.end>t.start?n.t>=t.start&&n.t<t.end:n.t===t.start)&&a.push({laneId:e.id,kind:"marker",text:`${e.label} ${n.label}`.trim()}),a}))}function Vi(e){const i=e.selection;if(!i)return[];const t=i.range??{start:i.t,end:i.t};return e.bands.flatMap((({band:e})=>e.label&&(e=>t.end>t.start?Math.min(e.end,t.end)>Math.max(e.start,t.start):t.start>=e.start&&t.start<e.end)(e)?[e.label]:[]))}const Fi="var(--family-chart-period-hatch, color-mix(in srgb, var(--primary-text-color) 50%, transparent))",Bi="var(--family-chart-band, color-mix(in srgb, var(--primary-text-color) 14%, transparent))",Hi="var(--family-chart-period-outline, color-mix(in srgb, var(--primary-text-color) 60%, transparent))";function Ji(e,i){const t=Ei(e,i);return"extra"===e?`repeating-linear-gradient(135deg, ${Fi} 0 1px, transparent 1px 4px), ${t}`:"warning"===e?`repeating-linear-gradient(90deg, ${Fi} 0 1.5px, transparent 1.5px 4px), ${t}`:t}class Xi{constructor(e,i={}){this.host=e,this.widths=new Map,this.selections=new Map,this.previews=new Map,this.dragging=new Set,this.bodies=new Map,this.bodyIds=new WeakMap,this.refs=new Map,this.descriptions=new Map,this.clockWanted=!1,this.connected=!1,this.fallbackWidth=i.fallbackWidth??360,this.clockMs=i.clockMs??3e4,e.addController(this)}width(e){return this.widths.get(e)??this.fallbackWidth}setWidth(e,i){const t=Math.round(i);t>0&&this.widths.get(e)!==t&&(this.widths.set(e,t),this.host.requestUpdate())}selected(e){return this.previews.get(e)??this.selections.get(e)}select(e,i){(this.previews.delete(e)||this.selections.get(e)!==i)&&(void 0===i?this.selections.delete(e):this.selections.set(e,i),this.host.requestUpdate())}preview(e,i){this.previews.get(e)!==i&&(void 0===i?this.previews.delete(e):this.previews.set(e,i),this.host.requestUpdate())}hostConnected(){this.connected=!0,this.clockWanted&&this.host.requestUpdate(),this.observer||"undefined"==typeof ResizeObserver||(this.observer=new ResizeObserver((e=>{for(const i of e){const e=this.bodyIds.get(i.target);e&&this.setWidth(e,i.contentRect.width)}})),this.bodies.forEach((e=>this.observer?.observe(e))))}hostUpdate(){this.clockWanted=!1}hostUpdated(){this.clockWanted&&this.connected&&void 0===this.clock?this.clock=setInterval((()=>this.host.requestUpdate()),this.clockMs):this.clockWanted&&this.connected||void 0===this.clock||(clearInterval(this.clock),this.clock=void 0),this.fitLaneLabels()}fitLaneLabels(){for(const e of this.bodies.values())for(const i of e.querySelectorAll("text.family-chart-lane-label")){const e=`${i.dataset.room}|${i.textContent}`;if(i.dataset.fit===e||"function"!=typeof i.getComputedTextLength)continue;i.dataset.fit=e,i.removeAttribute("textLength"),i.removeAttribute("lengthAdjust");const t=Number(i.dataset.room);t>0&&i.getComputedTextLength()>t&&(i.setAttribute("textLength",String(t)),i.setAttribute("lengthAdjust","spacingAndGlyphs"))}}hostDisconnected(){this.connected=!1,this.observer?.disconnect(),this.observer=void 0,void 0!==this.clock&&clearInterval(this.clock),this.clock=void 0,this.dragging.clear(),this.previews.clear()}bodyRef(e){let i=this.refs.get(e);return i||(i=i=>{const t=this.bodies.get(e);t!==i&&(t&&this.observer?.unobserve(t),i?(this.bodies.set(e,i),this.bodyIds.set(i,e),this.observer?.observe(i)):this.bodies.delete(e))},this.refs.set(e,i)),i}describe(e,i,t){const[a,n]=i.x.domain,r=`${i.selectable.length} points from ${t(a)} to ${t(n)}.`;if(!i.lanes.length&&!i.markers.length&&!i.bands.length)return r;const o=JSON.stringify([r,i.lanes.map((({lane:e,periods:i,marker:t})=>[e.label,e.muted,e.mutedLabel,t?[e.marker?.t,e.marker?.label]:0,i.map((({period:e})=>[e.start,e.end,e.label,e.tone]))])),i.markers.map((({marker:e})=>[e.t,e.label])),i.bands.map((({band:e})=>[e.start,e.end,e.label]))]),s=this.descriptions.get(e);if(s?.key===o)return s.text;const l=(e,i)=>`${t(Math.max(e,a))}–${t(Math.min(i,n))}`,c=[r,...i.lanes.map((({lane:e,periods:i,marker:a})=>{const n=i.map((({period:i})=>`${Zi({...e,label:""},i)} ${l(i.start,i.end)}`));return a&&e.marker&&n.push(e.marker.label?`${e.marker.label} (${t(e.marker.t)})`:`marker at ${t(e.marker.t)}`),`${e.label}: ${n.join(", ")||"no periods"}.`})),...i.markers.flatMap((({marker:e})=>e.label?[`${e.label}: ${t(e.t)}.`]:[])),...i.bands.map((({band:e})=>`${e.label||"Shaded"}: ${l(e.start,e.end)}.`))].join(" ");return this.descriptions.set(e,{key:o,text:c}),c}render(e){const i=e.id,t=e.selectionGroup??i,a=e.timeLabel??Wi(e.hass),n=e.now??Date.now(),r=Pi(e,{width:this.width(i),selectedT:this.selected(t),now:n}),[o,s]=r.x.domain;(r.now||!r.empty&&r.selection?.followsNow&&n>=o&&n<=s)&&(this.clockWanted=!0);const l=et(r,{timeLabel:a}),c=it(e.series),d=e.lanes?.length?function(e){return E`<div class="family-chart-periods">${Ri(e).map(qi)}</div>`}(r):G;return r.empty?{model:r,readout:l,legend:c,periods:d,svg:(g=r.totalHeight,u={state:"empty",message:e.emptyMessage||"No data for this period"},M=this.bodyRef(i),E`<div
    class="family-chart-body family-chart-empty"
    style=${`min-height:${g}px`}
    ${M?je(M):G}
  >
    ${Te(u)}
  </div>`)}:{model:r,readout:l,legend:c,periods:d,svg:this.renderSvg(e,r,t,a)};var g,u,M}renderSvg(e,i,t,a){const{id:n}=e,{plot:r,width:o,height:s,totalHeight:l}=i,c=i.selection,{selectable:d,intervalSelection:g}=i,u=i.steps?i.steps.map((e=>({t:e}))):d,M=function(e,i){const t=e.selection;if(!t)return"";const a=t.values.length>1;return[i(t.t),...t.values.map((({series:e,point:i})=>{const t=i?e.format(i.v):"No data";return a?`${e.label} ${t}`:t})),...Ri(e).map((e=>e.text)),...Vi(e)].join(" · ")}(i,a),h=(e,i)=>Oi(n,e.id,i),I=(e,a=!1)=>{const n=e.currentTarget.getBoundingClientRect();if(!n.width||!u.length)return;const s=(e.clientX-n.left)/n.width*o,l=i.x.invert(Math.min(r.right,Math.max(r.left,s))),c=g?Ai(u,l):fi(u,l);c<0||(a?this.preview(t,u[c].t):this.select(t,u[c].t))},N=e=>{this.dragging.delete(n);try{const i=e.currentTarget;i.hasPointerCapture?.(e.pointerId)&&i.releasePointerCapture(e.pointerId)}catch{}},p=e=>{"Enter"!==e.key&&" "!==e.key||e.stopPropagation()},y=i.series.map((({series:e,stops:i,segments:t})=>t.some((e=>e.area))||i?Z`
        ${i?Z`<linearGradient id=${h(e,"stroke")} gradientUnits="userSpaceOnUse"
              x1=${r.left} x2=${r.right} y1="0" y2="0">
              ${i.map((e=>Z`<stop offset=${`${(100*e.offset).toFixed(2)}%`} stop-color=${e.color}></stop>`))}
            </linearGradient>`:G}
        ${t.some((e=>e.area))?Z`<linearGradient id=${h(e,"area")} gradientUnits="userSpaceOnUse"
              x1="0" x2="0" y1=${r.top} y2=${r.bottom}>
              <stop offset="0%" stop-color="white" stop-opacity="0.28"></stop>
              <stop offset="100%" stop-color="white" stop-opacity="0.04"></stop>
            </linearGradient>
            <mask id=${h(e,"fade")} maskUnits="userSpaceOnUse" x="0" y="0" width=${o} height=${s}>
              <rect x="0" y="0" width=${o} height=${s} fill=${`url(#${h(e,"area")})`}></rect>
            </mask>`:G}
      `:G)),m=e=>Oi(n,String(e),"band"),D=(e,i)=>Oi(n,e,"warning"===i?"bars":"hatch"),j=[...i.bands.map((({band:e},i)=>{const t=Ui(e.color);return"tint"===e.pattern?G:Z`<pattern id=${m(i)} patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
              <line class="family-chart-band-line" x1="3" x2="3" y1="0" y2="6"
                style=${t?`stroke:${t}`:G}></line>
            </pattern>`})),...i.lanes.flatMap((({lane:e,periods:i})=>[i.some((e=>"extra"===e.tone))?Z`<pattern id=${D(e.id,"extra")} patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
              <line class="family-chart-period-hatch-line" x1="2" x2="2" y1="0" y2="4"></line>
            </pattern>`:G,i.some((e=>"warning"===e.tone))?Z`<pattern id=${D(e.id,"warning")} patternUnits="userSpaceOnUse" width="5" height="5">
              <line class="family-chart-period-hatch-line family-chart-period-bars-line" x1="2.5" x2="2.5" y1="0" y2="5"></line>
            </pattern>`:G]))],z=i.bands.map((({band:e,x:i,width:t,label:a},n)=>{const o="tint"===e.pattern,s=Ui(e.color);return Z`<rect class="family-chart-band" data-pattern=${o?"tint":"hatched"}
          x=${i} y=${r.top} width=${t} height=${r.bottom-r.top}
          style=${o?s?`fill:${s}`:G:`fill:url(#${m(n)})`}></rect>
        ${a?Z`<text class="family-chart-band-label" x=${a.x} y=${a.y}>${a.text}</text>`:G}`})),b=i.lanes.length?i.lanes[0].y:l,x=i.lanes.length?i.lanes[i.lanes.length-1].y+22:l,w=(e,t,a)=>i.lanes.length?Z`<line class=${e} data-part="lanes" x1=${t} x2=${t} y1=${b} y2=${x}
            style=${a??G}></line>`:G,v=e=>"family-chart-marker"+(e?" family-chart-marker-dash":""),A=e=>{const i=Ui(e);return i?`stroke:${i}`:void 0},f=i.markers.map((({marker:e,x:i,label:t})=>Z`<line class=${v(e.dash)} x1=${i} x2=${i} y1=${t?1:r.top} y2=${r.bottom}
          style=${A(e.color)??G}></line>
        ${t?Z`<text class=${"family-chart-marker-label"+("end"===t.anchor?" family-chart-marker-label-end":"")}
              x=${t.x} y=${t.y}>${t.text}</text>`:G}`)),T=i.lanes.length?i.markers.map((({marker:e,x:i})=>w(v(e.dash),i,A(e.color)))):[],O=i.lanes.map((({lane:e,y:i,track:t,label:a,periods:n,marker:r})=>Z`<g class="family-chart-lane" data-lane=${e.id} ?data-muted=${!!e.muted}>
        <title>${e.label}</title>
        <rect class="family-chart-lane-track" x=${t.x} y=${t.y} width=${t.width} height=${t.height}
          rx=${t.height/2}></rect>
        ${n.map((({period:i,tone:a,x:n,width:r})=>{const o="active"===a?12:"done"===a?6:t.height,s=t.y-(o-t.height)/2,l=Math.min(o,r)/2,c="muted"===a?void 0:Ui(i.color);return Z`<rect class="family-chart-period" data-tone=${a} x=${n} y=${s} width=${r}
              height=${o} rx=${l}
              style=${c?`fill:${c}`:G}></rect>
            ${(e=>"extra"===e||"warning"===e)(a)?Z`<rect class="family-chart-period-hatch" data-pattern=${"warning"===a?"bars":"hatch"}
                  x=${n} y=${s} width=${r} height=${o} rx=${l}
                  style=${`fill:url(#${D(e.id,a)})`}></rect>`:G}`}))}
        ${r?Z`<line class="family-chart-lane-marker" x1=${r.x} x2=${r.x} y1=${i+2} y2=${i+22-2}>${e.marker?.label?Z`<title>${e.marker.label}</title>`:G}</line>`:G}
        <text class="family-chart-lane-label" x=${a.x} y=${a.y} data-room=${a.room.toFixed(1)}>${a.text}</text>
      </g>`)),k=i.lanes.length?[i.now?w("family-chart-now",i.now.x):G,c?w("family-chart-cursor",c.x):G]:[],S=e.description??this.describe(n,i,a),L=new Set(c?.values.map((e=>e.point)).filter(Boolean)),_=i.series.map((({series:e,segments:i,bars:t,stops:a})=>{if(t)return t.map((i=>Z`<rect class=${"family-chart-bar"+(L.has(i.point)?" selected":"")}
            data-series=${e.id} x=${i.x} y=${i.y} width=${i.width} height=${i.height} rx="2.5"
            style=${`fill:${i.fill}`}></rect>`));const n="secondary"===e.emphasis?"secondary":"primary",r=((e,i)=>i?`url(#${h(e,"stroke")})`:Si(e))(e,a);return Z`
        ${i.map((i=>i.area?Z`<path class="family-chart-area" data-series=${e.id} d=${i.area}
                mask=${`url(#${h(e,"fade")})`}
                style=${`fill:${e.areaColor||r}`}></path>`:G))}
        ${"primary"===n?i.map((e=>Z`<path class="family-chart-shadow" d=${e.line}></path>`)):G}
        ${i.map((i=>Z`<path class="family-chart-line" data-series=${e.id} data-emphasis=${n}
            d=${i.line} style=${`stroke:${r}`}></path>`))}
      `})),C=i.series.find((({series:e})=>"secondary"===e.axis))?.series,Y=e.axes.secondary?.color??(C?Si(C):void 0);return E`<div class="family-chart-body" ${je(this.bodyRef(n))}>
      <svg
        class="family-chart"
        data-chart-id=${n}
        viewBox=${`0 0 ${o} ${l}`}
        role="slider"
        tabindex="0"
        aria-label=${e.label}
        aria-valuemin="0"
        aria-valuemax=${Math.max(0,u.length-1)}
        aria-valuenow=${c?.index??0}
        aria-valuetext=${c&&e.valueText?e.valueText(c):M}
        @keydown=${e=>{if(p(e),!c)return;const i=function(e,i,t){if("Escape"===e)return"now";if(t<=0)return;const a=Math.max(1,Math.round(t/8)),n=ni(i,0,t-1);let r;switch(e){case"ArrowLeft":case"ArrowDown":r=n-1;break;case"ArrowRight":case"ArrowUp":r=n+1;break;case"PageDown":r=n-a;break;case"PageUp":r=n+a;break;case"Home":r=0;break;case"End":r=t-1;break;default:return}return ni(r,0,t-1)}(e.key,c.index,u.length);void 0!==i&&("now"===i&&c.followsNow||(e.preventDefault(),this.select(t,"now"===i?void 0:u[i].t)))}}
        @keyup=${p}
        @pointerdown=${e=>{e.stopPropagation(),this.dragging.add(n);try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}"touch"!==e.pointerType&&e.preventDefault(),I(e)}}
        @pointermove=${i=>{const t=this.dragging.has(n);("mouse"===i.pointerType&&"press"!==e.selectOn||t)&&("touch"!==i.pointerType&&i.preventDefault(),I(i,!t))}}
        @pointerup=${N}
        @pointercancel=${N}
        @pointerleave=${e=>{N(e),"mouse"===e.pointerType&&this.preview(t,void 0)}}
        @click=${e=>e.stopPropagation()}
      >
        <title>${M}</title>
        <desc>${S}</desc>
        <defs>${[...y,...j]}</defs>
        ${[...z,...i.gridY.map((e=>Z`<line class="family-chart-grid" x1=${r.left} x2=${r.right} y1=${e} y2=${e}></line>`))]}
        ${i.ticks.map((e=>Z`<line class="family-chart-time-line" x1=${e.x} x2=${e.x} y1=${r.top} y2=${r.bottom}></line>`))}
        ${[..._,...f,...O,...T,...k]}
        ${i.now?Z`<line class="family-chart-now" x1=${i.now.x} x2=${i.now.x} y1=${r.top} y2=${r.bottom}></line>`:G}
        ${i.extremes.map((e=>Z`<text class="family-chart-extreme" x=${e.x} y=${e.y}>${e.text}</text>`))}
        ${c?Z`<line class="family-chart-cursor" x1=${c.x} x2=${c.x} y1=${r.top} y2=${r.bottom}></line>
            ${c.values.map((e=>void 0===e.y?G:Z`<g class="family-chart-dot" data-series=${e.series.id} transform=${`translate(${c.x.toFixed(2)} ${e.y.toFixed(2)})`}>
                    <circle class="family-chart-dot-halo" r="8.5"></circle>
                    <circle class="family-chart-dot-ring" r="7"></circle>
                    <circle class="family-chart-dot-core" r="3.5"></circle>
                  </g>`))}`:G}
        ${i.axisLabels.primary.map((i=>Z`<text class="family-chart-axis" x=${o-2} y=${i.y}
            style=${e.axes.primary.color?`fill:${e.axes.primary.color}`:G}>${i.text}</text>`))}
        ${(i.axisLabels.secondary??[]).map((e=>Z`<text class="family-chart-axis family-chart-axis-left" x="2" y=${e.y}
            style=${Y?`fill:${Y}`:G}>${e.text}</text>`))}
        ${i.ticks.map((e=>Z`<text class=${"family-chart-time"+("start"===e.anchor?" family-chart-time-start":"end"===e.anchor?" family-chart-time-end":"")}
            x=${e.x} y=${s-6}>${e.text}</text>`))}
      </svg>
    </div>`}}function Ki(e){const i=null!=e.title&&e.title!==G&&""!==e.title,t=null!=e.readout&&e.readout!==G;return E`<div class="family-chart-frame ${e.className||""}">
    ${i||t?E`<div class="family-chart-head">
          ${i?E`<div class="family-chart-title">${e.title}</div>`:G}
          ${t?e.readout:G}
        </div>`:G}
    ${e.legend??G}
    ${e.above??G}
    ${null==e.below||e.below===G?e.body:[e.body,e.below]}
  </div>`}function qi(e){return E`<span class="family-chart-readout-period" data-lane=${e.laneId} data-kind=${e.kind} data-tone=${e.tone??G}><i
    class=${"marker"===e.kind?"family-chart-lane-marker-swatch":"family-chart-period-swatch"}
    style=${"marker"===e.kind?G:`background:${Ji(e.tone,e.color)}`}></i>${e.text}</span>`}function et(e,i={}){const t=e.selection;if(e.empty||!t)return G;const a=i.timeLabel??Wi(i.hass);return E`<div class="family-chart-readout">
    <span>${a(t.t)}</span>
    ${[...t.values.map((({series:i,point:t})=>{if(!t){const t=e.steps?function(e){const{min:i,max:t}=vi(e.points),a=[i,t].map((i=>i?e.format(i.v):""));return a[0].length>a[1].length?a[0]:a[1]}(i):"";return t?E`<strong class="family-chart-no-value family-chart-no-value-sized" data-series=${i.id} role="img" aria-label=${"No data"}><b>–</b><i
              class="family-chart-value-sizer" aria-hidden="true">${t}</i></strong>`:E`<strong class="family-chart-no-value" data-series=${i.id} role="img" aria-label=${"No data"}>–</strong>`}const a=("secondary"===i.emphasis||"secondary"===i.axis)&&!i.colorAt?Si(i):void 0;return E`<strong data-series=${i.id} style=${a?`color:${a}`:G}>${i.format(t.v)}</strong>`})),...i.periods?Ri(e).map(qi):[]]}
    ${i.extra??G}
  </div>`}function it(e,i={}){return E`<div class="family-chart-legend">
    ${[...e.map((e=>E`<span data-series=${e.id}><i style=${`background:${i.swatches?.[e.id]||function(e){if(!e.colorAt)return Si(e);const i=[],t=e.points.filter((e=>"number"==typeof e.v&&Number.isFinite(e.v)));for(const a of t.sort(((e,i)=>e.v-i.v))){const t=e.colorAt(a);t&&!i.includes(t)&&i.push(t)}return i.length<2?i[0]||Si(e):`linear-gradient(90deg, ${(i.length<=6?i:Array.from({length:6},((e,t)=>i[Math.round(t*(i.length-1)/5)]))).join(", ")})`}(e)}`}></i>${e.label}</span>`)),...(i.periods??[]).map((e=>E`<span data-period=${e.tone}><i class="family-chart-period-swatch"
          style=${`background:${Ji(e.tone,e.color)}`}></i>${e.label}</span>`)),...(i.bands??[]).map((e=>E`<span data-band=${"tint"===e.pattern?"tint":"hatched"}><i class="family-chart-band-swatch"
          style=${`background:${function(e="hatched",i){const t=Ui(i)||Bi;return"tint"===e?`color-mix(in srgb, ${t} 55%, transparent)`:`repeating-linear-gradient(135deg, ${t} 0 1.5px, transparent 1.5px 4px)`}(e.pattern,e.color)}`}></i>${e.label}</span>`))]}
    ${i.gapNote&&!1!==i.show?E`<span class="family-chart-gap-note">${i.gapNote}</span>`:G}
  </div>`}const tt=s`
  .family-chart-frame {
    position: relative;
    display: grid;
    gap: 5px;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 7px 8px 6px;
    border-radius: var(--family-chart-radius, var(--tile-border-radius, 12px));
    background: var(
      --family-chart-background,
      color-mix(in srgb, var(--family-surface, var(--card-background-color, #fff)) 94%, var(--primary-color, #03a9f4))
    );
    color: var(--secondary-text-color);
    overflow: hidden;
  }
  /* On a narrow card the readout moves to its own row instead of squeezing the title. */
  .family-chart-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: start;
    gap: 4px 8px;
    min-width: 0;
    min-height: 18px;
  }
  /* The title may hold a launcher button: it wraps rather than truncating, and nothing
     clips a focus ring. */
  .family-chart-title {
    min-width: 0;
    max-width: 100%;
    overflow-wrap: anywhere;
    color: var(--primary-text-color);
    font-size: 12px;
    font-weight: 700;
    line-height: 1.2;
  }
  .family-chart-readout {
    flex: 0 1 auto;
    display: inline-flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: flex-end;
    gap: 4px 8px;
    max-width: 100%;
    min-width: 0;
    margin-inline-start: auto;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    text-align: right;
  }
  .family-chart-readout span {
    min-width: 0;
    max-width: 100%;
    overflow-wrap: anywhere;
  }
  .family-chart-readout strong {
    flex-shrink: 0;
    color: var(--primary-text-color);
    font-size: 14px;
    font-weight: 600;
    line-height: 1;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .family-chart-readout .family-chart-no-value {
    color: var(--secondary-text-color);
  }
  .family-chart-legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    color: var(--secondary-text-color);
    font-size: 11px;
    line-height: 1.4;
  }
  .family-chart-legend span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .family-chart-legend i {
    display: inline-block;
    width: 14px;
    height: 3px;
    border-radius: 999px;
  }
  .family-chart-legend i.family-chart-period-swatch,
  .family-chart-legend i.family-chart-band-swatch,
  .family-chart-readout-period .family-chart-period-swatch {
    flex: none;
    display: inline-block;
    box-sizing: border-box;
    width: 12px;
    height: 8px;
    border-radius: 4px;
    border: 1px solid ${o(Hi)};
  }
  /* A done period is slimmer than the others, in the lanes and in its swatch. */
  .family-chart-legend [data-period="done"] i.family-chart-period-swatch,
  .family-chart-readout-period[data-tone="done"] .family-chart-period-swatch {
    height: 5px;
    border-radius: 2.5px;
  }
  .family-chart-legend i.family-chart-band-swatch {
    border-radius: 2px;
    border-color: var(--family-chart-grid, color-mix(in srgb, var(--primary-text-color) 13%, transparent));
  }
  .family-chart-readout-period .family-chart-lane-marker-swatch {
    flex: none;
    display: inline-block;
    width: 2px;
    height: 10px;
    border-radius: 1px;
    background: var(--family-chart-lane-marker, var(--primary-text-color));
  }
  /* Swatches carry the meaning of a tone: keep their paint in forced colours and in print. */
  .family-chart-legend i,
  .family-chart-period-swatch,
  .family-chart-band-swatch,
  .family-chart-lane-marker-swatch {
    forced-color-adjust: none;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .family-chart-readout .family-chart-readout-period {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  /* A missing value that keeps the width of a value (charts with lanes): the hidden text under
     the dash sizes it, and the dash comes first so the baseline is its own. */
  .family-chart-readout .family-chart-no-value-sized {
    display: inline-grid;
    justify-items: end;
  }
  .family-chart-value-sizer {
    display: block;
    height: 0;
    overflow: hidden;
    visibility: hidden;
    font-style: normal;
  }
  .family-chart-no-value-sized b {
    font-weight: inherit;
  }
  /* The period line under a chart with lanes: always one line of the same height, so the
     frame does not move while the selection passes over periods. */
  .family-chart-periods {
    box-sizing: border-box;
    height: 18px;
    min-width: 0;
    overflow: hidden;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .family-chart-periods .family-chart-readout-period + .family-chart-readout-period::before {
    content: "·";
    margin: 0 6px;
  }
  .family-chart-periods .family-chart-period-swatch,
  .family-chart-periods .family-chart-lane-marker-swatch {
    margin-inline-end: 5px;
    vertical-align: -0.5px;
  }
  .family-chart-periods .family-chart-lane-marker-swatch {
    vertical-align: -1.5px;
  }
  .family-chart-legend .family-chart-gap-note {
    margin-inline-start: auto;
    opacity: 0.75;
  }
  .family-chart-body {
    position: relative;
    width: 100%;
    min-width: 0;
  }
  .family-chart-empty {
    display: grid;
    align-content: center;
  }
  .family-chart {
    display: block;
    width: 100%;
    height: auto;
    min-width: 0;
    /* Marks are pinned inside the plot by the layout; this only lets the selection dot's
       halo pass the 8px edge margin. */
    overflow: visible;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) {
    .family-chart {
      cursor: pointer;
    }
  }
  .family-chart:focus {
    outline: none;
  }
  .family-chart:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
    border-radius: 8px;
  }
  .family-chart text {
    fill: var(--family-chart-text, var(--secondary-text-color));
    font-family: var(--family-font);
    font-size: 11px;
    font-weight: 600;
    text-anchor: middle;
    dominant-baseline: middle;
    pointer-events: none;
    user-select: none;
    -webkit-user-select: none;
  }
  .family-chart .family-chart-axis {
    text-anchor: end;
  }
  .family-chart .family-chart-axis-left {
    text-anchor: start;
    opacity: 0.9;
  }
  .family-chart .family-chart-time-start {
    text-anchor: start;
  }
  .family-chart .family-chart-time-end {
    text-anchor: end;
  }
  .family-chart .family-chart-extreme {
    fill: var(--primary-text-color);
    font-weight: 700;
  }
  .family-chart-grid,
  .family-chart-time-line {
    stroke: var(--family-chart-grid, color-mix(in srgb, var(--primary-text-color) 13%, transparent));
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-time-line {
    stroke-dasharray: 3 3;
  }
  .family-chart-area {
    stroke: none;
  }
  .family-chart-shadow,
  .family-chart-line {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-shadow {
    stroke: var(--family-chart-shadow, rgba(0, 0, 0, 0.24));
    stroke-width: 7;
  }
  .family-chart-line {
    stroke-width: 4;
  }
  .family-chart-line[data-emphasis="secondary"] {
    stroke-width: 2;
    opacity: 0.9;
  }
  .family-chart-bar {
    opacity: 0.95;
    transition: opacity 120ms ease;
  }
  .family-chart-bar.selected {
    opacity: 1;
    stroke: color-mix(in srgb, var(--primary-text-color) 72%, transparent);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-now {
    stroke: var(--family-chart-now, var(--family-active, var(--primary-color)));
    stroke-width: 1.5;
    opacity: 0.62;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-cursor {
    stroke: color-mix(in srgb, var(--primary-text-color) 36%, transparent);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  /* Bands: time ranges without data yet. Hatched by default so they do not read as a value. */
  .family-chart-band {
    stroke: none;
    pointer-events: none;
  }
  .family-chart-band[data-pattern="tint"] {
    fill: ${o(Bi)};
    opacity: 0.55;
  }
  .family-chart-band-line {
    stroke: ${o(Bi)};
    stroke-width: 1.5;
  }
  .family-chart .family-chart-band-label,
  .family-chart .family-chart-lane-label,
  .family-chart .family-chart-marker-label {
    text-anchor: start;
  }
  .family-chart .family-chart-marker-label-end {
    text-anchor: end;
  }
  .family-chart-marker {
    stroke: ${o("var(--family-chart-marker, color-mix(in srgb, var(--primary-text-color) 55%, transparent))")};
    stroke-width: 1.5;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-marker-dash {
    stroke-dasharray: 3 3;
  }
  /* Lanes: rows of periods under the plot, flat fills on a quiet outlined track. */
  .family-chart-lane-track {
    fill: none;
    stroke: var(--family-chart-grid, color-mix(in srgb, var(--primary-text-color) 13%, transparent));
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  /* Text anchors are laid out left to right, also inside a right-to-left document. */
  svg.family-chart {
    direction: ltr;
  }
  /* Every period has an outline that holds 3:1 against the chart background in light and dark
     themes, so a pale tone is still a visible shape. */
  .family-chart-period {
    fill: ${o(Ei("planned"))};
    stroke: ${o(Hi)};
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-period[data-tone="active"] {
    fill: ${o(Ei("active"))};
    animation: family-chart-period-pulse var(--family-chart-period-active-duration, 2.4s) ease-in-out infinite;
  }
  .family-chart-period[data-tone="done"] {
    fill: ${o(Ei("done"))};
  }
  .family-chart-period[data-tone="extra"] {
    fill: ${o(Ei("extra"))};
  }
  .family-chart-period[data-tone="warning"] {
    fill: ${o(Ei("warning"))};
  }
  .family-chart-period[data-tone="muted"] {
    fill: ${o(Ei("muted"))};
  }
  .family-chart-period-hatch {
    stroke: none;
    pointer-events: none;
  }
  .family-chart-period-hatch-line {
    stroke: ${o(Fi)};
    stroke-width: 1;
  }
  .family-chart-period-bars-line {
    stroke-width: 1.5;
  }
  .family-chart-lane-marker {
    stroke: var(--family-chart-lane-marker, var(--primary-text-color));
    stroke-width: 2;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-lane[data-muted] .family-chart-lane-label,
  .family-chart-lane[data-muted] .family-chart-lane-marker {
    opacity: 0.6;
  }
  @keyframes family-chart-period-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.55;
    }
  }
  .family-chart-dot {
    pointer-events: none;
  }
  .family-chart-dot-halo {
    fill: none;
    stroke: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
    stroke-width: 2;
  }
  .family-chart-dot-ring {
    fill: color-mix(in srgb, var(--family-surface, var(--card-background-color, #000)) 60%, transparent);
    stroke: color-mix(in srgb, var(--primary-text-color) 54%, transparent);
    stroke-width: 1;
  }
  .family-chart-dot-core {
    fill: var(--primary-text-color);
    stroke: color-mix(in srgb, var(--family-surface, var(--card-background-color, #000)) 40%, transparent);
    stroke-width: 1;
  }
  .family-chart-skeleton {
    border-radius: 10px;
    background: linear-gradient(
      100deg,
      color-mix(in srgb, var(--primary-text-color) 4%, transparent) 30%,
      color-mix(in srgb, var(--primary-text-color) 8%, transparent) 50%,
      color-mix(in srgb, var(--primary-text-color) 4%, transparent) 70%
    );
    background-size: 200% 100%;
    animation: family-chart-shimmer 1.6s ease-in-out infinite;
  }
  @keyframes family-chart-shimmer {
    0% {
      background-position: 130% 0;
    }
    100% {
      background-position: -30% 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-chart-bar {
      transition: none;
    }
    .family-chart-period[data-tone="active"] {
      animation: none;
    }
    .family-chart-skeleton {
      animation: none;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
`
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */;class at{constructor(e){this.G=e}disconnect(){this.G=void 0}reconnect(e){this.G=e}deref(){return this.G}}class nt{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){var e;null!==(e=this.Y)&&void 0!==e||(this.Y=new Promise((e=>this.Z=e)))}resume(){var e;null===(e=this.Z)||void 0===e||e.call(this),this.Y=this.Z=void 0}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const rt=e=>!(e=>null===e||"object"!=typeof e&&"function"!=typeof e)(e)&&"function"==typeof e.then,ot=1073741823;const st=ge(class extends me{constructor(){super(...arguments),this._$C_t=ot,this._$Cwt=[],this._$Cq=new at(this),this._$CK=new nt}render(...e){var i;return null!==(i=e.find((e=>!rt(e))))&&void 0!==i?i:$}update(e,i){const t=this._$Cwt;let a=t.length;this._$Cwt=i;const n=this._$Cq,r=this._$CK;this.isConnected||this.disconnected();for(let e=0;e<i.length&&!(e>this._$C_t);e++){const o=i[e];if(!rt(o))return this._$C_t=e,o;e<a&&o===t[e]||(this._$C_t=ot,a=0,Promise.resolve(o).then((async e=>{for(;r.get();)await r.get();const i=n.deref();if(void 0!==i){const t=i._$Cwt.indexOf(o);t>-1&&t<i._$C_t&&(i._$C_t=t,i.setValue(e))}})))}return $}disconnected(){this._$Cq.disconnect(),this._$CK.pause()}reconnected(){this._$Cq.reconnect(this),this._$CK.resume()}}),lt=e=>i=>"function"==typeof i?((e,i)=>(customElements.define(e,i),i))(e,i):((e,i)=>{const{kind:t,elements:a}=i;return{kind:t,elements:a,finisher(i){customElements.define(e,i)}}})(e,i)
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */,ct=(e,i)=>"method"===i.kind&&i.descriptor&&!("value"in i.descriptor)?{...i,finisher(t){t.createProperty(i.key,e)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:i.key,initializer(){"function"==typeof i.initializer&&(this[i.key]=i.initializer.call(this))},finisher(t){t.createProperty(i.key,e)}};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function dt(e){return(i,t)=>void 0!==t?((e,i,t)=>{i.constructor.createProperty(t,e)})(e,i,t):ct(e,i)
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */}function gt(e){return dt({...e,state:!0})}
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ut;null===(ut=window.HTMLSlotElement)||void 0===ut||ut.prototype.assignedElements;var Mt="[^\\s]+";function ht(e,i){for(var t=[],a=0,n=e.length;a<n;a++)t.push(e[a].substr(0,i));return t}var It=function(e){return function(i,t){var a=t[e].map((function(e){return e.toLowerCase()})),n=a.indexOf(i.toLowerCase());return n>-1?n:null}};function Nt(e){for(var i=[],t=1;t<arguments.length;t++)i[t-1]=arguments[t];for(var a=0,n=i;a<n.length;a++){var r=n[a];for(var o in r)e[o]=r[o]}return e}var pt=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],yt=["January","February","March","April","May","June","July","August","September","October","November","December"],mt=ht(yt,3),Dt={dayNamesShort:ht(pt,3),dayNames:pt,monthNamesShort:mt,monthNames:yt,amPm:["am","pm"],DoFn:function(e){return e+["th","st","nd","rd"][e%10>3?0:(e-e%10!=10?1:0)*e%10]}},jt=(Nt({},Dt),function(e){return+e-1}),zt=[null,"[1-9]\\d?"],bt=[null,Mt],xt=["isPm",Mt,function(e,i){var t=e.toLowerCase();return t===i.amPm[0]?0:t===i.amPm[1]?1:null}],wt=["timezoneOffset","[^\\s]*?[\\+\\-]\\d\\d:?\\d\\d|[^\\s]*?Z?",function(e){var i=(e+"").match(/([+-]|\d\d)/gi);if(i){var t=60*+i[1]+parseInt(i[2],10);return"+"===i[0]?t:-t}return 0}];It("monthNamesShort"),It("monthNames");var vt,At;!function(){try{(new Date).toLocaleDateString("i")}catch(e){return"RangeError"===e.name}}(),function(){try{(new Date).toLocaleString("i")}catch(e){return"RangeError"===e.name}}(),function(){try{(new Date).toLocaleTimeString("i")}catch(e){return"RangeError"===e.name}}(),function(e){e.language="language",e.system="system",e.comma_decimal="comma_decimal",e.decimal_comma="decimal_comma",e.space_comma="space_comma",e.none="none"}(vt||(vt={})),function(e){e.language="language",e.system="system",e.am_pm="12",e.twenty_four="24"}(At||(At={}));var ft=function(e,i,t,a){a=a||{},t=null==t?{}:t;var n=new Event(i,{bubbles:void 0===a.bubbles||a.bubbles,cancelable:Boolean(a.cancelable),composed:void 0===a.composed||a.composed});return n.detail=t,e.dispatchEvent(n),n},Tt=new Set(["call-service","divider","section","weblink","cast","select"]),Ot={alert:"toggle",automation:"toggle",climate:"climate",cover:"cover",fan:"toggle",group:"group",input_boolean:"toggle",input_number:"input-number",input_select:"input-select",input_text:"input-text",light:"toggle",lock:"lock",media_player:"media-player",remote:"toggle",scene:"scene",script:"script",sensor:"sensor",timer:"timer",switch:"toggle",vacuum:"toggle",water_heater:"climate",input_datetime:"input-datetime"},kt=function(e,i){void 0===i&&(i=!1);var t=function(e,i){return a("hui-error-card",{type:"error",error:e,config:i})},a=function(e,i){var a=window.document.createElement(e);try{a.setConfig(i)}catch(a){return console.error(e,a),t(a.message,i)}return a};if(!e||"object"!=typeof e||!i&&!e.type)return t("No type defined",e);var n=e.type;if(n&&n.startsWith("custom:"))n=n.substr("custom:".length);else if(i)if(Tt.has(n))n="hui-"+n+"-row";else{if(!e.entity)return t("Invalid config given.",e);var r=e.entity.split(".",1)[0];n="hui-"+(Ot[r]||"text")+"-entity-row"}else n="hui-"+n+"-card";if(customElements.get(n))return a(n,e);var o=t("Custom element doesn't exist: "+e.type+".",e);o.style.display="None";var s=setTimeout((function(){o.style.display=""}),2e3);return customElements.whenDefined(e.type).then((function(){clearTimeout(s),ft(o,"ll-rebuild",{},o)})),o};function St(e){return JSON.parse(JSON.stringify(e))}const Lt=new Set(["more-info","toggle","perform-action","navigate","url","assist","none","fire-dom-event","call-service"]),_t=e=>!!e&&"object"==typeof e&&!Array.isArray(e),Ct=e=>!!((null==e?void 0:e.tap_action)||(null==e?void 0:e.hold_action)||(null==e?void 0:e.double_tap_action)),Yt=e=>{if(null==e)return;if(!1===e)return!1;if(!0===e)return!0;if("string"==typeof e){const i=e.trim();return!i||{text:i}}if(!_t(e))return;const i={};if("string"==typeof e.text&&e.text.trim()&&(i.text=e.text),"string"==typeof e.title&&e.title.trim()&&(i.title=e.title),"string"==typeof e.confirm_text&&e.confirm_text.trim()&&(i.confirm_text=e.confirm_text),"string"==typeof e.dismiss_text&&e.dismiss_text.trim()&&(i.dismiss_text=e.dismiss_text),Array.isArray(e.exemptions)){const t=e.exemptions.filter((e=>!!e&&"object"==typeof e&&"string"==typeof e.user)).map((e=>({user:e.user})));t.length&&(i.exemptions=t)}return!Object.keys(i).length||i},Qt=e=>{if(_t(e)&&"string"==typeof e.action&&Lt.has(e.action)){if("call-service"===e.action||"perform-action"===e.action){return Object.assign(Object.assign({},e),{action:"perform-action",perform_action:"string"==typeof e.perform_action?e.perform_action:"string"==typeof e.service?e.service:void 0,data:_t(e.data)?e.data:_t(e.service_data)?e.service_data:void 0,target:_t(e.target)?e.target:void 0,confirmation:Yt(e.confirmation)})}return Object.assign(Object.assign({},e),{confirmation:Yt(e.confirmation)})}},Ut=ge(class extends ue{constructor(){super(...arguments),this.key=G}render(e,i){return this.key=e,i}update(e,[i,t]){return i!==this.key&&(((e,i=ce)=>{e._$AH=i})(e),this.key=i),t}}),Et=["lock","door","presence","illuminance","gate","sliding_gate","smart_plug","custom"],Zt=["switch","smart_plug","lock","gate","sliding_gate"],$t=["static","pulse","none"],Gt="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";let Wt=class extends re{constructor(){super(...arguments),this.label="",this.value="",this.placeholder="",this.type="text",this.disabled=!1}render(){const e="number"===this.type,i={mode:"box"};for(const e of["min","max","step"])void 0!==this[e]&&(i[e]=Number(this[e]));return E`
      <ha-form .hass=${this.hass}
        .data=${{value:e&&""!==this.value?Number(this.value):this.value}}
        .schema=${[{name:"value",selector:e?{number:i}:{text:{}}}]}
        .disabled=${this.disabled}
        .computeLabel=${()=>this.label}
        .computeHelper=${()=>this.placeholder}
        @value-changed=${e=>{var i,t;e.stopPropagation(),this.disabled||(this.value=String(null!==(t=null===(i=e.detail.value)||void 0===i?void 0:i.value)&&void 0!==t?t:""),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}}
      ></ha-form>
    `}};Wt.styles=s`:host { display: block; width: 100%; }`,e([dt({attribute:!1})],Wt.prototype,"hass",void 0),e([dt()],Wt.prototype,"label",void 0),e([dt()],Wt.prototype,"value",void 0),e([dt()],Wt.prototype,"placeholder",void 0),e([dt()],Wt.prototype,"type",void 0),e([dt()],Wt.prototype,"step",void 0),e([dt()],Wt.prototype,"min",void 0),e([dt()],Wt.prototype,"max",void 0),e([dt({type:Boolean,reflect:!0})],Wt.prototype,"disabled",void 0),Wt=e([lt("space-hub-textfield")],Wt);let Pt=class extends re{constructor(){super(...arguments),this._pages=[],this._cardGuiMode=!0,this._cardGuiAvailable=!0,this._haElementsRequested=!1}setConfig(e){this._config=St(e);const i=this._pages.findIndex((e=>"appearance"!==e.kind&&"card-picker"!==e.kind&&void 0===this._getNestedValue(e.path)));-1!==i&&(this._pages=this._pages.slice(0,i))}connectedCallback(){super.connectedCallback(),this._loadHAElements()}async _loadHAElements(){var e,i,t,a,n;if(this._haElementsRequested)return;this._haElementsRequested=!0;const r=e=>Promise.race([customElements.whenDefined(e),new Promise((e=>setTimeout(e,1500)))]);try{const o=await(null===(i=(e=window).loadCardHelpers)||void 0===i?void 0:i.call(e));if(o)for(const e of[{type:"entities",entities:[]},{type:"tile",entity:"sun.sun"},{type:"vertical-stack",cards:[]}]){const i=await(null===(t=o.createCardElement)||void 0===t?void 0:t.call(o,e));i&&(i.hass=this.hass);const s=`hui-${e.type}-card`;await r(s),await(null===(n=null===(a=customElements.get(s))||void 0===a?void 0:a.getConfigElement)||void 0===n?void 0:n.call(a))}}catch(e){}const o=["ha-form","ha-formfield","ha-selector","ha-switch","ha-sortable","hui-action-editor","hui-card-element-editor","hui-card-picker","ha-button","ha-icon-button-prev","ha-expansion-panel","ha-yaml-editor"];try{await Promise.all(o.map(r))}catch(e){}this.requestUpdate()}_fireConfigChanged(){ft(this,"config-changed",{config:St(this._config)}),this.requestUpdate()}_valueChanged(e,i){var t,a,n;const r=e.split(".");if(/^headers\.\d+\.weather\.metrics\.\d+(?:\.|$)/.test(e)){const e=null===(a=null===(t=this._config.headers)||void 0===t?void 0:t[Number(r[1])])||void 0===a?void 0:a.weather;e&&!(null===(n=e.metrics)||void 0===n?void 0:n.length)&&(e.metrics=St(this._defaultWeatherMetrics(e)))}let o=this._config;for(let e=0;e<r.length-1;e++){const i=r[e],t=Number(i);if(Number.isFinite(t)){if(!Array.isArray(o))return;o[t]||(o[t]={}),o=o[t]}else void 0===o[i]&&(o[i]={}),o=o[i]}const s=r[r.length-1];""===i||null==i?delete o[s]:o[s]=i,this._fireConfigChanged()}_getNestedValue(e){var i;const t=e.split(".");let a=this._config;for(let e=0;e<t.length;e++){if(null==a)return;const n=t[e];if(3===e&&"headers"===t[0]&&"weather"===t[2]&&"metrics"===n)a=(null===(i=a.metrics)||void 0===i?void 0:i.length)?a.metrics:this._defaultWeatherMetrics(a);else{const e=Number(n);a=Number.isFinite(e)?a[e]:a[n]}}return a}_checkedFromEvent(e){var i;return!!(null===(i=e.currentTarget)||void 0===i?void 0:i.checked)}_renderEnabledToggle(e,i){return E`
      <ha-formfield label="Show tile">
        <ha-switch
          .checked=${!1!==i}
          @change=${i=>this._valueChanged(`${e}.enabled`,!!this._checkedFromEvent(i)&&void 0)}
        ></ha-switch>
      </ha-formfield>
    `}_reorderArray(e,i,t,a=[]){var n;const r=null!==(n=this._getNestedValue(e))&&void 0!==n?n:a;if(!Array.isArray(r)||!Number.isInteger(i)||!Number.isInteger(t)||i<0||t<0||i>=r.length||t>=r.length||i===t)return!1;const o=[...r],[s]=o.splice(i,1);return o.splice(t,0,s),this._remapPages(e,(e=>e===i?t:i<t&&e>i&&e<=t?e-1:i>t&&e>=t&&e<i?e+1:e)),this._valueChanged(e,o),!0}_renderSortable(e,i,t){return E`
      <ha-sortable data-path=${e} handle-selector=".drag-handle" draggable-selector=".sortable-item"
        @item-moved=${t=>{t.stopPropagation(),this._reorderArray(e,t.detail.oldIndex,t.detail.newIndex,i)}}>
        <div class="sortable-list">
          ${i.map(((a,n)=>E`
            <div class="sortable-item">
              <ha-icon-button class="drag-handle" .label=${"Reorder item "+(n+1)+". Use arrow keys to move."}
                .path=${"M7,19H9V17H7V19M15,17H17V19H15V17M7,13H9V11H7V13M15,11H17V13H15V11M7,7H9V5H7V7M15,5H17V7H15V5Z"}
                @keydown=${t=>{if(!["ArrowUp","ArrowDown"].includes(t.key))return;t.preventDefault(),t.stopPropagation();const a=n+("ArrowUp"===t.key?-1:1);if(this._reorderArray(e,n,a,i)){const e=t.currentTarget.closest("ha-sortable");this.updateComplete.then((()=>{var i;null===(i=null==e?void 0:e.querySelectorAll(":scope > .sortable-list > .sortable-item > .drag-handle")[a])||void 0===i||i.focus()}))}}}>
              </ha-icon-button>
              <div class="sortable-content">${t(a,n)}</div>
            </div>
          `))}
        </div>
      </ha-sortable>
    `}_handleSelectChanged(e,i){this._valueChanged(e,i)}_actionContext(e){const i=e.slice(0,e.lastIndexOf("."));return{parentPath:i,parent:this._getNestedValue(i)||{},switchTap:e.startsWith("switch_rows.")&&e.endsWith(".tap_action")}}_effectiveConfirmation(e){var i;const{parent:t,switchTap:a}=this._actionContext(e),n=Qt(this._getNestedValue(e));return Yt(null!==(i=null==n?void 0:n.confirmation)&&void 0!==i?i:a?t.confirmation:void 0)}_updateAction(e,i){var t;const{parentPath:a,parent:n,switchTap:r}=this._actionContext(e),o=e.slice(e.lastIndexOf(".")+1),s=Qt(i),l=null!==(t=null==s?void 0:s.confirmation)&&void 0!==t?t:this._effectiveConfirmation(e),c=Object.assign({},n);s?(c[o]=Object.assign(Object.assign({},s),void 0!==l?{confirmation:l}:{}),r&&delete c.confirmation):(delete c[o],r&&void 0!==l&&(c.confirmation=l)),this._valueChanged(a,c)}_setActionConfirmation(e,i){const t=this._effectiveConfirmation(e);this._writeActionConfirmation(e,!!i&&(t||!0))}_writeActionConfirmation(e,i){const{parentPath:t,parent:a,switchTap:n}=this._actionContext(e),r=e.slice(e.lastIndexOf(".")+1),o=Qt(this._getNestedValue(e));if(!o&&!n)return;const s=Object.assign({},a);o?(s[r]=Object.assign(Object.assign({},o),{confirmation:i}),n&&delete s.confirmation):s.confirmation=i,this._valueChanged(t,s)}_setSwitchInactiveIcon(e,i){const t=this._getNestedValue(e),a=t&&"object"==typeof t?Object.assign({},t):{},n="string"==typeof i?i.trim():"";n?a.icon=n:delete a.icon,delete a.icon_inactive,delete a.icon_off,delete a["icon-inactive"],delete a["icon-off"],this._valueChanged(e,a)}_renderSelectField(e,i,t,a){const n=t||a[0]||"",r=n&&!a.includes(n)?[n,...a]:[...a],o=r.includes(t||"")?t||"":n;return E`
      <ha-form
        .hass=${this.hass}
        .data=${{selection:o}}
        .schema=${[{name:"selection",selector:{select:{mode:"dropdown",options:r.map((e=>({value:e,label:e})))}}}]}
        .computeLabel=${i=>"selection"===i.name?e:void 0}
        @value-changed=${e=>{var t;e.stopPropagation(),this._handleSelectChanged(i,null===(t=e.detail.value)||void 0===t?void 0:t.selection)}}
      ></ha-form>
    `}_renderEntityField(e,i,t,a={}){return E`
      <ha-form
        .hass=${this.hass}
        .data=${{entity:t||""}}
        .schema=${[{name:"entity",selector:{entity:a}}]}
        .computeLabel=${i=>"entity"===i.name?e:void 0}
        @value-changed=${e=>{var t;e.stopPropagation(),this._valueChanged(i,null===(t=e.detail.value)||void 0===t?void 0:t.entity)}}
      ></ha-form>
    `}_friendlyEntityName(e){var i,t,a;return e&&(null===(t=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===t?void 0:t[e])&&(null===(a=this.hass.states[e].attributes)||void 0===a?void 0:a.friendly_name)||""}_entitySummary(e){if(!e)return"No entity selected";const i=this._friendlyEntityName(e);return i&&i!==e?`${i} • ${e}`:e}_openPage(e,i){this._pages=[...this._pages,{kind:e,path:i}],this._cardGuiMode=!0,this._cardGuiAvailable=!0,this.updateComplete.then((()=>{var e,i;return null===(i=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector(".detail-title"))||void 0===i?void 0:i.focus()}))}_goBack(){const e=this._pages[this._pages.length-1];this._pages=this._pages.slice(0,-1),this.updateComplete.then((()=>{var i,t;const a=null===(i=this.shadowRoot)||void 0===i?void 0:i.querySelectorAll("[data-edit-path]");null===(t=Array.from(a||[]).find((i=>i.dataset.editPath===(null==e?void 0:e.path))))||void 0===t||t.focus()}))}_remapPages(e,i){const t=`${e}.`,a=[];for(const e of this._pages){if(!e.path.startsWith(t)){a.push(e);continue}const[n,...r]=e.path.slice(t.length).split("."),o=i(Number(n));if(o<0)break;a.push(Object.assign(Object.assign({},e),{path:`${t}${[o,...r].join(".")}`}))}this._pages=a}_removeItem(e,i){const t=this._getNestedValue(e);!Array.isArray(t)||i<0||i>=t.length||(this._remapPages(e,(e=>e===i?-1:e>i?e-1:e)),this._valueChanged(e,t.filter(((e,t)=>t!==i))))}_addItem(e,i,t){const a=this._getNestedValue(e)||[];Array.isArray(a)&&(this._valueChanged(e,[...a,i]),this._openPage(t,`${e}.${a.length}`))}_itemTitle(e,i){return(null==e?void 0:e.name)||(null==e?void 0:e.main_name)||(null==e?void 0:e.title)||this._friendlyEntityName(null==e?void 0:e.entity)||(null==e?void 0:e.entity)||("string"==typeof e?e:i)}_pageTitle(e){const i=this._getNestedValue(e.path),t=Number(e.path.split(".").pop())+1;switch(e.kind){case"appearance":return"Card appearance";case"header":return this._itemTitle((null==i?void 0:i.main)||(null==i?void 0:i.weather),`Header ${t}`);case"row":return`Tile row ${t}`;case"card-picker":return"Add card";case"weather":return"Weather tile";case"main":return this._itemTitle(i,"Main tile");case"ac":return"AC tile";case"thermostat":return"Thermostat tile";default:{const a={switch:"Tile",source:"Forecast source",chip:"Chip",metric:"Metric",card:"Card"};return this._itemTitle(i,`${a[e.kind]} ${t}`)}}}_renderListItem(e,i,t,a,n){return E`
      <div class="list-item">
        <div class="item-heading"><span>${e}</span>${i?E`<span class="item-secondary">${i}</span>`:G}</div>
        <ha-icon-button data-edit-path=${a} .path=${"M3,17.25V21H6.75L17.81,9.94L14.06,6.19L3,17.25M20.71,7.04C21.1,6.65 21.1,6.02 20.71,5.63L18.37,3.29C17.98,2.9 17.35,2.9 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04Z"} .label=${`Edit ${e}`}
          @click=${()=>this._openPage(t,a)}></ha-icon-button>
        ${n?E`<ha-icon-button .path=${Gt} .label=${`Remove ${e}`} @click=${n}></ha-icon-button>`:G}
      </div>
    `}render(){if(!this.hass||!this._config)return E``;const e=this._pages[this._pages.length-1];return E`
      <div class="editor-container">
        ${e?E`
          <div class="detail-header">
            <ha-icon-button-prev .label=${this.hass.localize("ui.common.back")||"Back"} @click=${this._goBack}></ha-icon-button-prev>
            <h2 class="detail-title" tabindex="-1">${this._pageTitle(e)}</h2>
          </div>
        `:G}
        ${Ut(e?`${e.kind}:${e.path}`:"overview",e?this._renderPage(e):E`
          ${this._renderHeadersSection()}
          ${this._renderSwitchRowsSection()}
          ${this._renderCardsSection()}
          ${this._renderListItem("Card appearance","Tile sizes, icons, and shadow","appearance","")}
        `)}
      </div>
    `}_renderPage(e){const i=this._getNestedValue(e.path),t=e.path.split("."),a=Number(t.pop()),n=t.join(".");switch(e.kind){case"appearance":return this._renderAppearanceSection();case"header":return this._renderHeader(i,a);case"row":return this._renderSwitchRow(i,a);case"weather":return this._renderWeatherConfig(i,e.path);case"main":return this._renderMainTileConfig(i,e.path);case"ac":return this._renderACConfig(i,e.path);case"thermostat":return this._renderThermostatConfig(i,e.path);case"switch":return this._renderSwitchItem(i,e.path);case"chip":return this._renderSingleChip(i,e.path);case"metric":return this._renderMetricItem(i,n,this._getNestedValue(n),a);case"source":return this._renderForecastSource(i,e.path);case"card":return this._renderEmbeddedCardItem(i,e.path);case"card-picker":return E`
        <hui-card-picker .hass=${this.hass} .lovelace=${this.lovelace}
          @config-changed=${i=>{i.stopPropagation();const t=this._pages[this._pages.length-1];"card-picker"===(null==t?void 0:t.kind)&&t.path===e.path&&!i.detail.error&&i.detail.config&&"string"==typeof i.detail.config.type&&(this._pages=this._pages.slice(0,-1),this._addItem(e.path,St(i.detail.config),"card"))}}></hui-card-picker>
      `}}_renderAppearanceSection(){var e,i,t,a,n;return E`
        <div class="section-content">
          <div class="side-by-side">
            <space-hub-textfield .hass=${this.hass}
              label="Tile Height (px)"
              type="number"
              .value=${String(null!==(e=this._config.tile_height)&&void 0!==e?e:"")}
              @input=${e=>{const i=Number(e.target.value);this._valueChanged("tile_height",Number.isFinite(i)&&i>0?i:void 0)}}
            ></space-hub-textfield>
            <space-hub-textfield .hass=${this.hass}
              label="Main Icon Size (px)"
              type="number"
              .value=${String(null!==(i=this._config.main_icon_size)&&void 0!==i?i:"")}
              @input=${e=>{const i=Number(e.target.value);this._valueChanged("main_icon_size",Number.isFinite(i)&&i>0?i:void 0)}}
            ></space-hub-textfield>
          </div>
          <div class="side-by-side">
            <space-hub-textfield .hass=${this.hass}
              label="Chip Icon Size (px)"
              type="number"
              .value=${String(null!==(t=this._config.chip_icon_size)&&void 0!==t?t:"")}
              @input=${e=>{const i=Number(e.target.value);this._valueChanged("chip_icon_size",Number.isFinite(i)&&i>0?i:void 0)}}
            ></space-hub-textfield>
            <space-hub-textfield .hass=${this.hass}
              label="Chip Font Size (px)"
              type="number"
              .value=${String(null!==(a=this._config.chip_font_size)&&void 0!==a?a:"")}
              @input=${e=>{const i=Number(e.target.value);this._valueChanged("chip_font_size",Number.isFinite(i)&&i>0?i:void 0)}}
            ></space-hub-textfield>
          </div>
          <div class="side-by-side">
            <space-hub-textfield .hass=${this.hass}
              label="Shadow Color"
              .value=${this._config.card_shadow_color||""}
              @input=${e=>this._valueChanged("card_shadow_color",e.target.value)}
            ></space-hub-textfield>
            <space-hub-textfield .hass=${this.hass}
              label="Shadow Intensity (0-1)"
              type="number"
              step="0.05"
              min="0"
              max="1"
              .value=${String(null!==(n=this._config.card_shadow_intensity)&&void 0!==n?n:"")}
              @input=${e=>{const i=Number(e.target.value);this._valueChanged("card_shadow_intensity",Number.isFinite(i)?i:void 0)}}
            ></space-hub-textfield>
          </div>
          <space-hub-textfield .hass=${this.hass}
            label="Unavailable Pulse Color"
            .value=${this._config.unavailable_pulse_color||""}
            @input=${e=>this._valueChanged("unavailable_pulse_color",e.target.value)}
          ></space-hub-textfield>
        </div>
    `}_renderHeadersSection(){const e=this._config.headers||[];return E`
      <section aria-label="Headers">
        <h3>Headers (${e.length})</h3>
        ${this._renderSortable("headers",e,((e,i)=>this._renderListItem(this._itemTitle(e.main||e.weather,`Header ${i+1}`),[e.weather&&"Weather",e.main&&"Main",e.ac&&"AC",e.thermostat&&"Thermostat"].filter(Boolean).join(", "),"header",`headers.${i}`,(()=>this._removeItem("headers",i)))))}
        <ha-button appearance="plain" @click=${()=>this._addItem("headers",{main:{main_name:"New Room"}},"header")}>Add header</ha-button>
      </section>
    `}_renderHeader(e,i){const t=["weather","main","ac","thermostat"],a={weather:"Weather tile",main:"Main tile",ac:"AC tile",thermostat:"Thermostat tile"};return E`
      <section aria-label="Header tiles">
        <p class="empty-hint">Header tiles use fixed positions. Drag headers on the overview to change their order.</p>
        ${t.filter((i=>e[i])).map((t=>this._renderListItem(a[t],this._itemTitle(e[t],""),t,`headers.${i}.${t}`,(()=>this._valueChanged(`headers.${i}.${t}`,void 0)))))}
        <div class="action-row">
          ${t.filter((i=>!e[i])).map((e=>E`
            <ha-button appearance="plain" @click=${()=>{const t=`headers.${i}.${e}`;this._valueChanged(t,"main"===e?{main_name:"Room"}:"weather"===e?{name:"Weather"}:{entity:""}),this._openPage(e,t)}}>Add ${a[e].toLowerCase()}</ha-button>
          `))}
        </div>
      </section>
    `}_renderWeatherConfig(e,i){var t,a,n,r,o,s,l,c,d,g,u,M,h,I,N,p,y,m,D,j,z;const b=e||{};return E`
        <div class="section-content">
            ${this._renderEnabledToggle(i,b.enabled)}
            <div class="side-by-side">
              ${this._renderEntityField("Weather Entity",`${i}.entity`,b.entity,{domain:"weather"})}
            </div>
            <div class="side-by-side">
              ${this._renderEntityField("Temperature Sensor",`${i}.temp_sensor`,b.temp_sensor,{domain:"sensor"})}
              ${this._renderEntityField("Humidity Sensor",`${i}.humidity_sensor`,b.humidity_sensor,{domain:"sensor"})}
            </div>
            ${this._renderEntityField("Feels Like Sensor",`${i}.feels_like_sensor`,b.feels_like_sensor,{domain:"sensor"})}
            ${this._renderForecastSourcesConfig(b,i)}
            ${this._renderMetricsConfig(b.metrics&&b.metrics.length?b.metrics:this._defaultWeatherMetrics(b),i)}
            ${this._renderChipsConfig(b.chips||[],i)}
          <ha-expansion-panel outlined .header=${"Appearance"}>
            <div class="section-content">
            <div class="side-by-side">
              ${this._renderSelectField("Weather Icon Set",`${i}.icon_set`,b.icon_set,["meteocons","custom"])}
            </div>
            ${"custom"===String(b.icon_set||"").toLowerCase()?E`
              <div class="side-by-side">
                <space-hub-textfield .hass=${this.hass}
                  label="Custom Icon Base Path"
                  placeholder="/local/weather-icons"
                  .value=${String(null!==(n=null!==(a=null===(t=b.icon_pack)||void 0===t?void 0:t.base_path)&&void 0!==a?a:b.icon_base_path)&&void 0!==n?n:"")}
                  @input=${e=>{this._valueChanged(`${i}.icon_pack.base_path`,e.target.value)}}
                ></space-hub-textfield>
                <space-hub-textfield .hass=${this.hass}
                  label="Custom Icon Extension"
                  placeholder="svg"
                  .value=${String(null!==(s=null!==(o=null===(r=b.icon_pack)||void 0===r?void 0:r.extension)&&void 0!==o?o:b.icon_extension)&&void 0!==s?s:"")}
                  @input=${e=>{this._valueChanged(`${i}.icon_pack.extension`,e.target.value)}}
                ></space-hub-textfield>
              </div>
            `:G}
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Temperature Size (px)"
                type="number"
                min="18"
                max="56"
                .value=${String(null!==(l=b.temp_size)&&void 0!==l?l:"")}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.temp_size`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Icon Size (px)"
                type="number"
                min="28"
                max="160"
                .value=${String(null!==(c=b.icon_size)&&void 0!==c?c:"")}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.icon_size`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Icon Offset X (px)"
                type="number"
                .value=${String(null!==(d=b.icon_offset_x)&&void 0!==d?d:"")}
                @input=${e=>{const t=e.target.value,a=Number(t);this._valueChanged(`${i}.icon_offset_x`,""!==t&&Number.isFinite(a)?a:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Icon Offset Y (px)"
                type="number"
                .value=${String(null!==(g=b.icon_offset_y)&&void 0!==g?g:"")}
                @input=${e=>{const t=e.target.value,a=Number(t);this._valueChanged(`${i}.icon_offset_y`,""!==t&&Number.isFinite(a)?a:void 0)}}
              ></space-hub-textfield>
            </div>
            </div>
          </ha-expansion-panel>
          <ha-expansion-panel outlined .header=${"Forecast graphs"}>
            <div class="section-content">
            <div class="side-by-side">
              <ha-formfield label="Sync forecast graphs">
                <ha-switch
                  .checked=${!1!==b.sync_graphs}
                  @change=${e=>{this._valueChanged(`${i}.sync_graphs`,!!this._checkedFromEvent(e)&&void 0)}}
                ></ha-switch>
              </ha-formfield>
              ${this._renderSelectField("Forecast Graph Mode",`${i}.forecast_graph_mode`,b.forecast_graph_mode||"separate",["separate","combined"])}
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Stale Glow After (min)"
                type="number"
                min="0"
                .value=${String(null!==(u=b.stale_minutes)&&void 0!==u?u:"")}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.stale_minutes`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Graph Icon Size (px)"
                type="number"
                min="8"
                max="48"
                .value=${String(null!==(M=b.conditions_icon_size)&&void 0!==M?M:15)}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.conditions_icon_size`,Number.isFinite(t)&&t>0&&15!==t?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Temperature Icon Count"
                type="number"
                min="0"
                max="72"
                .value=${String(null!==(h=b.temperature_icon_count)&&void 0!==h?h:"")}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.temperature_icon_count`,Number.isFinite(t)&&t>=0?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Graph Icon Scale"
                type="number"
                min="0.5"
                max="2.5"
                step="0.05"
                .value=${String(null!==(I=b.conditions_icon_scale)&&void 0!==I?I:1)}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.conditions_icon_scale`,Number.isFinite(t)&&t>0&&1!==t?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Temperature Readout Icon Size (px)"
                type="number"
                min="8"
                max="48"
                .value=${String(null!==(N=b.temperature_readout_icon_size)&&void 0!==N?N:15)}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.temperature_readout_icon_size`,Number.isFinite(t)&&t>0&&15!==t?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Temperature Readout Icon Scale"
                type="number"
                min="0.5"
                max="2.5"
                step="0.05"
                .value=${String(null!==(p=b.temperature_readout_icon_scale)&&void 0!==p?p:1)}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.temperature_readout_icon_scale`,Number.isFinite(t)&&t>0&&1!==t?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Daily Forecast Icon Size (px)"
                type="number"
                min="8"
                max="48"
                .value=${String(null!==(y=b.daily_icon_size)&&void 0!==y?y:16)}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.daily_icon_size`,Number.isFinite(t)&&t>0&&16!==t?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Sensor Grid Columns"
                type="number"
                min="1"
                max="4"
                .value=${String(null!==(m=b.metric_columns)&&void 0!==m?m:"")}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.metric_columns`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Forecast Graph Hours"
                type="number"
                min="1"
                max="72"
                .value=${String(null!==(D=b.forecast_slots)&&void 0!==D?D:"")}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.forecast_slots`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Graph Height (px)"
                type="number"
                min="82"
                max="260"
                .value=${String(null!==(j=b.graph_height)&&void 0!==j?j:"")}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.graph_height`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Horizontal Grid Lines"
                type="number"
                min="2"
                max="9"
                .value=${String(null!==(z=b.graph_horizontal_lines)&&void 0!==z?z:5)}
                @input=${e=>{const t=Number(e.target.value);this._valueChanged(`${i}.graph_horizontal_lines`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
            </div>
            </div>
          </ha-expansion-panel>
        </div>
    `}_renderForecastSourcesConfig(e,i){const t=`${i}.forecast_sources`,a=Array.isArray(e.forecast_sources)?e.forecast_sources:[];return E`
      <section aria-label="Forecast sources">
        <h3>Additional forecast sources (${a.length})</h3>
        <p class="empty-hint">Primary forecast comes from Weather Entity. Add other locations to switch between them in the tile.</p>
        ${this._renderSortable(t,a,((e,i)=>this._renderListItem(this._itemTitle(e,`Source ${i+1}`),"","source",`${t}.${i}`,(()=>this._removeItem(t,i)))))}
        <ha-button appearance="plain" @click=${()=>this._addItem(t,{entity:"",name:""},"source")}>Add forecast source</ha-button>
      </section>
    `}_renderForecastSource(e,i){const t="string"==typeof e?{entity:e}:e||{};return E`
      <ha-form .hass=${this.hass} .data=${t}
        .schema=${[{name:"entity",selector:{entity:{domain:"weather"}}},{name:"name",selector:{text:{}}}]}
        .computeLabel=${e=>"entity"===e.name?"Weather Entity":"Display name (optional)"}
        @value-changed=${e=>{e.stopPropagation(),this._valueChanged(i,Object.assign(Object.assign({},t),e.detail.value))}}></ha-form>
    `}_renderMainTileConfig(e,i){const t=e||{};return E`
        <div class="section-content">
            ${this._renderEnabledToggle(i,t.enabled)}
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Name"
                .value=${t.main_name||""}
                @input=${e=>this._valueChanged(`${i}.main_name`,e.target.value)}
              ></space-hub-textfield>
              <ha-selector .required=${!1} .selector=${{icon:{}}}
                .hass=${this.hass}
                label="Icon"
                .value=${t.main_icon||""}
                @value-changed=${e=>this._valueChanged(`${i}.main_icon`,e.detail.value)}
              ></ha-selector>
            </div>
            ${this._renderEntityField("Light Group Entity (tap toggles)",`${i}.light_group_entity`,t.light_group_entity)}
            <div class="side-by-side">
              ${this._renderEntityField("Tap Entity",`${i}.tap_entity`,t.tap_entity)}
              ${this._renderEntityField("Hold Entity (more-info)",`${i}.hold_entity`,t.hold_entity)}
            </div>
            <div class="side-by-side">
              ${this._renderEntityField("Temperature Sensor",`${i}.temp_sensor`,t.temp_sensor,{domain:"sensor"})}
              ${this._renderEntityField("Humidity Sensor",`${i}.humidity_sensor`,t.humidity_sensor,{domain:"sensor"})}
            </div>
            ${this._renderSelectField("Glow Mode",`${i}.glow_mode`,t.glow_mode,$t)}
            ${this._renderChipsConfig(t.chips||[],i)}
            ${this._renderActionConfig("Tap Action",`${i}.tap_action`,t.tap_action)}
            ${this._renderActionConfig("Hold Action",`${i}.hold_action`,t.hold_action)}
            ${this._renderActionConfig("Double Tap Action",`${i}.double_tap_action`,t.double_tap_action)}
        </div>
    `}_renderChipsConfig(e,i){const t=`${i}.chips`;return E`
      <section aria-label="Chips">
        <h3>Chips (${e.length})</h3>
        ${this._renderSortable(t,e,((e,i)=>this._renderListItem(this._itemTitle(e,`Chip ${i+1}`),e.type||"custom","chip",`${t}.${i}`,(()=>this._removeItem(t,i)))))}
        <ha-button appearance="plain" @click=${()=>this._addItem(t,{type:"custom",entity:""},"chip")}>Add chip</ha-button>
      </section>
    `}_renderSingleChip(e,i){return E`
      <div class="section-content">
        <div class="side-by-side">
          ${this._renderSelectField("Type",`${i}.type`,e.type,Et)}
          ${this._renderEntityField("Entity",`${i}.entity`,e.entity)}
        </div>
          <ha-expansion-panel outlined .header=${"Appearance"}>
            <div class="section-content">
        <div class="side-by-side">
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Icon"
            .value=${e.icon||""}
            @value-changed=${e=>this._valueChanged(`${i}.icon`,e.detail.value)}
          ></ha-selector>
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Icon (Active)"
            .value=${e.icon_active||""}
            @value-changed=${e=>this._valueChanged(`${i}.icon_active`,e.detail.value)}
          ></ha-selector>
        </div>
        <div class="side-by-side">
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Icon (Inactive)"
            .value=${e.icon_inactive||""}
            @value-changed=${e=>this._valueChanged(`${i}.icon_inactive`,e.detail.value)}
          ></ha-selector>
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Icon (Unavailable)"
            .value=${e.icon_unavailable||""}
            @value-changed=${e=>this._valueChanged(`${i}.icon_unavailable`,e.detail.value)}
          ></ha-selector>
        </div>
        <div class="side-by-side">
          <space-hub-textfield .hass=${this.hass}
            label="Background (Active)"
            .value=${e.background_active||""}
            @input=${e=>this._valueChanged(`${i}.background_active`,e.target.value)}
          ></space-hub-textfield>
          <space-hub-textfield .hass=${this.hass}
            label="Background (Unavailable)"
            .value=${e.background_unavailable||""}
            @input=${e=>this._valueChanged(`${i}.background_unavailable`,e.target.value)}
          ></space-hub-textfield>
        </div>
        <space-hub-textfield .hass=${this.hass}
          label="Icon Color (Unavailable)"
          .value=${e.icon_color_unavailable||""}
          @input=${e=>this._valueChanged(`${i}.icon_color_unavailable`,e.target.value)}
        ></space-hub-textfield>
            </div>
          </ha-expansion-panel>
      </div>
    `}_defaultWeatherMetrics(e){const i=[{entity:e.wind_speed_sensor,name:"Wind"},{entity:e.wind_gust_sensor,name:"Gust"},{entity:e.temp_min_24h_sensor,name:"24h Min"},{entity:e.temp_max_24h_sensor,name:"24h Max"},{entity:e.uv_sensor,name:"UV"},{entity:e.solar_lux_sensor,name:"Solar"},{entity:e.pressure_sensor,name:"Pressure"}].filter((e=>e.entity));return(e.rain_state_sensor||e.rain_rate_sensor)&&i.splice(4,0,{type:"rain",name:"Rain",rain_state_sensor:e.rain_state_sensor,rain_rate_sensor:e.rain_rate_sensor,rain_rate_threshold:e.rain_rate_threshold}),i}_renderMetricItem(e,i,t,a){var n;const r=e=>{const n=[...this._getNestedValue(i)||t];n[a]=Object.assign(Object.assign({},n[a]),e),this._valueChanged(i,n)},o="rain"===e.type;return E`
      <div class="section-content">
        ${o?E`
          <div class="empty-hint">Shows "No rain" / "Raining" with intensity. A wet sensor with no rate above the threshold counts as no rain.</div>
          ${this._renderEntityField("Rain State Sensor",`${i}.${a}.rain_state_sensor`,e.rain_state_sensor,{domain:"binary_sensor"})}
          ${this._renderEntityField("Rain Rate Sensor",`${i}.${a}.rain_rate_sensor`,e.rain_rate_sensor,{domain:"sensor"})}
          <div class="side-by-side">
            <space-hub-textfield .hass=${this.hass}
              label="Rain Rate Threshold"
              type="number"
              min="0"
              step="0.1"
              .value=${String(null!==(n=e.rain_rate_threshold)&&void 0!==n?n:0)}
              @input=${e=>{const i=Number(e.target.value);r({rain_rate_threshold:Number.isFinite(i)&&i>=0?i:void 0})}}
            ></space-hub-textfield>
            <space-hub-textfield .hass=${this.hass}
              label="Label (optional)"
              .value=${e.name||""}
              @input=${e=>r({name:e.target.value||void 0})}
            ></space-hub-textfield>
          </div>
          <div class="side-by-side">
            <ha-selector .required=${!1} .selector=${{icon:{}}}
              .hass=${this.hass}
              label="Icon (Raining)"
              .value=${e.icon_active||""}
              @value-changed=${e=>r({icon_active:e.detail.value||void 0})}
            ></ha-selector>
            <ha-selector .required=${!1} .selector=${{icon:{}}}
              .hass=${this.hass}
              label="Icon (No Rain)"
              .value=${e.icon_inactive||""}
              @value-changed=${e=>r({icon_inactive:e.detail.value||void 0})}
            ></ha-selector>
          </div>
        `:E`
          ${this._renderEntityField("Entity",`${i}.${a}.entity`,e.entity,{domain:"sensor"})}
          <div class="side-by-side">
            <space-hub-textfield .hass=${this.hass}
              label="Label (optional)"
              .value=${e.name||""}
              @input=${e=>r({name:e.target.value||void 0})}
            ></space-hub-textfield>
            <ha-selector .required=${!1} .selector=${{icon:{}}}
              .hass=${this.hass}
              label="Icon (optional, native if empty)"
              .value=${e.icon||""}
              @value-changed=${e=>r({icon:e.detail.value||void 0})}
            ></ha-selector>
          </div>
        `}
        ${this._renderActionConfig("Tap Action",`${i}.${a}.tap_action`,e.tap_action)}
        ${this._renderActionConfig("Hold Action",`${i}.${a}.hold_action`,e.hold_action)}
        ${this._renderActionConfig("Double Tap Action",`${i}.${a}.double_tap_action`,e.double_tap_action)}
      </div>
    `}_renderMetricsConfig(e,i){const t=`${i}.metrics`;return E`
      <section aria-label="Grid metrics">
        <h3>Grid metrics (${e.length})</h3>
        ${this._renderSortable(t,e,((e,i)=>this._renderListItem(this._itemTitle(e,`Metric ${i+1}`),this._entitySummary(e.entity||e.rain_state_sensor||e.rain_rate_sensor),"metric",`${t}.${i}`,(()=>this._removeItem(t,i)))))}
        <div class="action-row">
          <ha-button appearance="plain" @click=${()=>this._addItem(t,{entity:""},"metric")}>Add metric</ha-button>
          <ha-button appearance="plain" @click=${()=>this._addItem(t,{type:"rain",name:"Rain",icon_active:"mdi:weather-rainy",icon_inactive:"mdi:water-off-outline"},"metric")}>Add rain</ha-button>
        </div>
      </section>
    `}_renderACConfig(e,i){const t=e||{};return E`
        <div class="section-content">
            ${this._renderEnabledToggle(i,t.enabled)}
            ${this._renderEntityField("Climate Entity",`${i}.entity`,t.entity,{domain:"climate"})}
            ${this._renderSelectField("Glow Mode",`${i}.glow_mode`,t.glow_mode,$t)}
            ${this._renderActionConfig("Tap Action",`${i}.tap_action`,t.tap_action)}
            ${this._renderActionConfig("Hold Action",`${i}.hold_action`,t.hold_action)}
        </div>
    `}_renderThermostatConfig(e,i){const t=e||{};return E`
        <div class="section-content">
            ${this._renderEnabledToggle(i,t.enabled)}
            ${this._renderEntityField("Climate Entity",`${i}.entity`,t.entity,{domain:"climate"})}
            ${this._renderSelectField("Glow Mode",`${i}.glow_mode`,t.glow_mode,$t)}
            ${this._renderActionConfig("Tap Action",`${i}.tap_action`,t.tap_action)}
            ${this._renderActionConfig("Hold Action",`${i}.hold_action`,t.hold_action)}
        </div>
    `}_renderSwitchRowsSection(){const e=this._config.switch_rows||[];return E`
      <section aria-label="Tile rows">
        <h3>Tile rows (${e.length})</h3>
        ${this._renderSortable("switch_rows",e,((e,i)=>this._renderListItem(`Row ${i+1}`,(Array.isArray(e)?e:e.row||[]).map((e=>this._itemTitle(e,"New tile"))).join(", "),"row",`switch_rows.${i}`,(()=>this._removeItem("switch_rows",i)))))}
        <ha-button appearance="plain" @click=${()=>this._addItem("switch_rows",{row:[]},"row")}>Add row</ha-button>
      </section>
    `}_renderSwitchRow(e,i){const t=Array.isArray(e)?e:Array.isArray(null==e?void 0:e.row)?e.row:[],a=Array.isArray(e)?`switch_rows.${i}`:`switch_rows.${i}.row`;return E`
      <section aria-label="Tiles">
        <p class="empty-hint">Drag to change the order within this row.</p>
        ${this._renderSortable(a,t,((e,i)=>this._renderListItem(this._itemTitle(e,`Tile ${i+1}`),this._entitySummary(e.entity),"switch",`${a}.${i}`,(()=>this._removeItem(a,i)))))}
        <ha-button appearance="plain" @click=${()=>this._addItem(a,{entity:"",name:"",icon:"mdi:toggle-switch"},"switch")}>Add tile</ha-button>
      </section>
    `}_renderSwitchItem(e,i){return E`
      <div class="section-content">
        ${this._renderEnabledToggle(i,e.enabled)}
        ${this._renderEntityField("Controlled Entity",`${i}.entity`,e.entity)}
        ${this._renderSelectField("Type",`${i}.type`,e.type,Zt)}
        <div class="side-by-side">
          <space-hub-textfield .hass=${this.hass}
            label="Name"
            .value=${e.name||""}
            @input=${e=>this._valueChanged(`${i}.name`,e.target.value)}
          ></space-hub-textfield>
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Inactive State Icon"
            .value=${e.icon_inactive||e.icon_off||e["icon-inactive"]||e["icon-off"]||e.icon||""}
            @value-changed=${e=>this._setSwitchInactiveIcon(i,e.detail.value)}
          ></ha-selector>
        </div>
          <ha-expansion-panel outlined .header=${"Appearance"}>
            <div class="section-content">
        <div class="side-by-side">
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Active State Icon"
            .value=${e.icon_active||""}
            @value-changed=${e=>this._valueChanged(`${i}.icon_active`,e.detail.value)}
          ></ha-selector>
          <space-hub-textfield .hass=${this.hass}
            label="Icon Size"
            .value=${e.icon_size||""}
            @input=${e=>this._valueChanged(`${i}.icon_size`,e.target.value)}
          ></space-hub-textfield>
        </div>
        <div class="side-by-side">
          ${this._renderSelectField("Glow Mode",`${i}.glow_mode`,e.glow_mode,$t)}
        </div>
        <div class="side-by-side">
          <space-hub-textfield .hass=${this.hass}
            label="Font Size"
            .value=${e.font_size||e["font-size"]||""}
            @input=${e=>this._valueChanged(`${i}.font_size`,e.target.value)}
          ></space-hub-textfield>
          <space-hub-textfield .hass=${this.hass}
            label="Font Weight"
            .value=${e.font_weight||e["font-weight"]||""}
            @input=${e=>this._valueChanged(`${i}.font_weight`,e.target.value)}
          ></space-hub-textfield>
        </div>
            </div>
          </ha-expansion-panel>
        ${this._renderEntityField("Hold Entity (more-info on hold)",`${i}.hold_entity`,e.hold_entity)}

        <h3>Actions</h3>
            ${this._renderActionConfig("Tap Action",`${i}.tap_action`,e.tap_action)}
            ${this._renderActionConfig("Hold Action",`${i}.hold_action`,e.hold_action)}
            ${this._renderActionConfig("Double Tap Action",`${i}.double_tap_action`,e.double_tap_action)}

        <ha-expansion-panel outlined .header=${"State styling"}>
          <div class="section-content">
            ${["active_states","pending_states"].map((t=>E`
              <ha-form .hass=${this.hass}
                .data=${{enabled:Array.isArray(e[t]),states:e[t]||[]}}
                .schema=${[{name:"enabled",selector:{boolean:{}}},...Array.isArray(e[t])?[{name:"states",selector:{select:{multiple:!0,custom_value:!0,options:e[t]}}}]:[]]}
                .computeLabel=${e=>"enabled"===e.name?`Customize ${"active_states"===t?"active":"pending"} states`:"States"}
                @value-changed=${e=>{e.stopPropagation(),this._valueChanged(`${i}.${t}`,e.detail.value.enabled?e.detail.value.states||[]:void 0)}}
              ></ha-form>
            `))}
          </div>
        </ha-expansion-panel>
        <ha-expansion-panel outlined .header=${"Info Templates"}>
          <div class="section-content">
            ${this._renderInfoTemplates(e,i)}
          </div>
        </ha-expansion-panel>
      </div>
    `}_renderInfoTemplates(e,i){const t=Array.isArray(e.info_templates)?e.info_templates:e.info_template?[e.info_template]:[];return E`
      ${t.map(((e,a)=>E`
        <div class="side-by-side">
          <space-hub-textfield .hass=${this.hass}
            label="Template ${a+1}"
            .value=${e||""}
            @input=${e=>{const n=[...t];n[a]=e.target.value,this._valueChanged(`${i}.info_templates`,n)}}
          ></space-hub-textfield>
          <ha-icon-button
            .path=${Gt}
            .label=${`Remove template ${a+1}`}
            @click=${()=>{const e=[...t];e.splice(a,1),this._valueChanged(`${i}.info_templates`,e.length?e:void 0)}}
          ></ha-icon-button>
        </div>
      `))}
      ${t.length<2?E`
        <ha-button appearance="plain" @click=${()=>{const e=[...t,""];this._valueChanged(`${i}.info_templates`,e)}}>
          <ha-icon icon="mdi:plus"></ha-icon> Add Template
        </ha-button>
      `:G}
    `}_renderCardsSection(){const e=this._config.cards||[];return E`
      <section aria-label="Embedded cards">
        <h3>Embedded cards (${e.length})</h3>
        ${this._renderSortable("cards",e,((e,i)=>this._renderListItem(this._itemTitle(e,`Card ${i+1}`),e.type||"unknown","card",`cards.${i}`,(()=>this._removeItem("cards",i)))))}
        <ha-button appearance="plain" data-edit-path="cards" @click=${()=>this._openPage("card-picker","cards")}>Add card</ha-button>
      </section>
    `}_renderEmbeddedCardItem(e,i){return E`
      <hui-card-element-editor .hass=${this.hass} .lovelace=${this.lovelace} .value=${e}
        @GUImode-changed=${e=>{e.stopPropagation(),this._cardGuiMode=e.detail.guiMode,this._cardGuiAvailable=e.detail.guiModeAvailable}}
        @config-changed=${t=>{t.stopPropagation();const a=this._pages[this._pages.length-1];"card"===(null==a?void 0:a.kind)&&a.path===i&&(void 0!==t.detail.guiModeAvailable&&(this._cardGuiAvailable=t.detail.guiModeAvailable),!t.detail.error&&t.detail.config&&"string"==typeof t.detail.config.type&&JSON.stringify(t.detail.config)!==JSON.stringify(e)&&this._valueChanged(i,St(t.detail.config)))}}
      ></hui-card-element-editor>
      <ha-button appearance="plain" .disabled=${!this._cardGuiAvailable} @click=${()=>{var e,i,t;null===(t=null===(i=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector("hui-card-element-editor"))||void 0===i?void 0:i.toggleMode)||void 0===t||t.call(i)}}>${this._cardGuiMode?"Show code editor":"Show visual editor"}</ha-button>
    `}_renderActionConfig(e,i,t){const a=Qt(t),n=this._effectiveConfirmation(i),{parent:r,switchTap:o}=this._actionContext(i),s=!!n,l="object"==typeof n?n:{};return E`
      <ha-expansion-panel outlined .header=${e}>
        <div class="section-content">
          ${"fire-dom-event"===(null==a?void 0:a.action)?E`
            <ha-yaml-editor .defaultValue=${a} @value-changed=${e=>{e.stopPropagation(),!1!==e.detail.isValid&&Qt(e.detail.value)&&this._updateAction(i,e.detail.value)}}></ha-yaml-editor>
          `:E`
            <ha-form
              class="action-form" .hass=${this.hass}
              .data=${{action:a,entity:r.entity||r.tap_entity}}
              .schema=${[{name:"action",selector:{ui_action:{}},context:{entity_id:"entity"}}]}
              .computeLabel=${()=>e}
              @value-changed=${e=>{var t;e.stopPropagation(),this._updateAction(i,null===(t=e.detail.value)||void 0===t?void 0:t.action)}}
            ></ha-form>
          `}
          ${"more-info"===(null==a?void 0:a.action)?this._renderEntityField("More-info entity override",`${i}.entity`,a.entity):G}
          ${"navigate"===(null==a?void 0:a.action)?E`
            <ha-form .hass=${this.hass}
              .data=${{navigation_replace:!!a.navigation_replace}}
              .schema=${[{name:"navigation_replace",selector:{boolean:{}}}]}
              .computeLabel=${()=>"Replace current navigation history entry"}
              @value-changed=${e=>{e.stopPropagation(),this._valueChanged(`${i}.navigation_replace`,!!e.detail.value.navigation_replace)}}
            ></ha-form>
          `:G}
          ${a||o?E`
            <ha-form class="confirmation-form" .hass=${this.hass}
              .data=${Object.assign({enabled:s},l)}
              .schema=${[{name:"enabled",selector:{boolean:{}}},...s?["text","title","confirm_text","dismiss_text"].map((e=>({name:e,selector:{text:{}}}))):[]]}
              .computeLabel=${e=>({enabled:"Require confirmation",text:"Confirmation message",title:"Confirmation title",confirm_text:"Confirm button text",dismiss_text:"Cancel button text"}[e.name])}
              @value-changed=${e=>{var t;e.stopPropagation();const a=e.detail.value;if(!!a.enabled!==s)return void this._setActionConfirmation(i,!!a.enabled);const n=Object.assign({},l);for(const e of["text","title","confirm_text","dismiss_text"])(null===(t=a[e])||void 0===t?void 0:t.trim())?n[e]=a[e]:delete n[e];this._writeActionConfirmation(i,Yt(n))}}
            ></ha-form>
          `:G}
        </div>
      </ha-expansion-panel>
    `}};Pt.styles=s`
    :host { display: block; color: var(--primary-text-color); }
    .editor-container, .section-content { display: flex; flex-direction: column; gap: 16px; }
    section { min-width: 0; }
    h3 { font-size: 16px; font-weight: 500; margin: 16px 0 8px; }
    .detail-header { display: flex; align-items: center; gap: 8px; }
    .detail-title { margin: 0; font-size: 20px; font-weight: 500; overflow-wrap: anywhere; }
    .detail-title:focus { outline: none; }
    .sortable-list { display: flex; flex-direction: column; }
    .sortable-item { display: flex; align-items: center; min-width: 0; border-bottom: 1px solid var(--divider-color); }
    .sortable-content { flex: 1; min-width: 0; }
    .drag-handle { flex: 0 0 40px; cursor: grab; color: var(--secondary-text-color); touch-action: none; }
    .drag-handle:active { cursor: grabbing; }
    .list-item { display: flex; align-items: center; min-height: 56px; min-width: 0; gap: 4px; }
    .item-heading { display: flex; flex-direction: column; flex: 1; min-width: 0; padding: 8px 0; overflow-wrap: anywhere; }
    .item-secondary { color: var(--secondary-text-color); font-size: 12px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .list-item ha-icon-button { flex: 0 0 40px; }
    .side-by-side { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 8px; }
    .side-by-side > * { flex: 1 1 220px; min-width: 0; }
    .side-by-side > ha-icon-button { flex: 0 0 40px; }
    .action-row { display: flex; flex-wrap: wrap; gap: 8px; }
    .empty-hint { color: var(--secondary-text-color); margin: 0 0 8px; line-height: 1.5; }
    space-hub-textfield, ha-form, ha-selector { display: block; width: 100%; }
    ha-expansion-panel { display: block; }
    ha-expansion-panel > .section-content { padding: 16px; }
    ha-formfield { display: flex; align-items: center; padding: 4px 0; }
  `,e([dt({attribute:!1})],Pt.prototype,"hass",void 0),e([gt()],Pt.prototype,"_config",void 0),e([dt({attribute:!1})],Pt.prototype,"lovelace",void 0),e([gt()],Pt.prototype,"_pages",void 0),e([gt()],Pt.prototype,"_cardGuiMode",void 0),e([gt()],Pt.prototype,"_cardGuiAvailable",void 0),Pt=e([lt("space-hub-card-editor")],Pt);const Rt=new WeakMap,Vt=e=>{void 0!==e.holdTimer&&(window.clearTimeout(e.holdTimer),e.holdTimer=void 0)},Ft=e=>{void 0!==e.doubleTapTimer&&(window.clearTimeout(e.doubleTapTimer),e.doubleTapTimer=void 0)},Bt=(e,i)=>{if(!e.isConnected)return;const t=new Event("hass-action",{bubbles:!0,composed:!0});t.detail={action:i},e.dispatchEvent(t)},Ht=e=>{const i=Rt.get(e);i&&(i.pointerActive=!1,i.pointerId=void 0,i.held=!1,Vt(i),Ft(i))},Jt=ge(class extends me{update(e,[i]){return this.element=e.element,((e,i={})=>{const t=Rt.get(e);if(t)return void(t.options=i);const a={options:i,held:!1,startX:0,startY:0,pointerActive:!1};Rt.set(e,a),e.addEventListener("contextmenu",(e=>{e.preventDefault(),e.stopPropagation()})),e.addEventListener("pointerdown",(i=>{if(0===i.button)if(!1===i.isPrimary||a.pointerActive&&a.pointerId!==i.pointerId)Ht(e);else if(a.pointerActive=!0,a.pointerId=i.pointerId,a.held=!1,a.startX=i.clientX,a.startY=i.clientY,Vt(a),a.options.hasHold&&(a.holdTimer=window.setTimeout((()=>{a.holdTimer=void 0,a.held=!0}),500),"function"==typeof e.setPointerCapture))try{e.setPointerCapture(i.pointerId)}catch(e){}}),{passive:!0}),e.addEventListener("pointermove",(i=>{if(!a.pointerActive||a.pointerId!==i.pointerId)return;const t=Math.abs(i.clientX-a.startX),n=Math.abs(i.clientY-a.startY);(t>10||n>10)&&Ht(e)}),{passive:!0});const n=()=>{a.pointerActive&&Ht(e)};e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",n),e.addEventListener("lostpointercapture",n),e.addEventListener("blur",(()=>Ht(e))),e.addEventListener("pointerup",(i=>{if(a.pointerActive&&a.pointerId===i.pointerId){if(a.pointerActive=!1,a.pointerId=void 0,Vt(a),"function"==typeof e.releasePointerCapture)try{e.releasePointerCapture(i.pointerId)}catch(e){}if(a.held)return a.held=!1,Ft(a),void Bt(e,"hold");if(a.options.hasDoubleClick)return void 0!==a.doubleTapTimer?(Ft(a),void Bt(e,"double_tap")):void(a.doubleTapTimer=window.setTimeout((()=>{a.doubleTapTimer=void 0,Bt(e,"tap")}),250));Bt(e,"tap")}})),e.addEventListener("keyup",(i=>{"Enter"!==i.key&&" "!==i.key||(i.preventDefault(),Bt(e,"tap"))}))})(this.element,i),$}disconnected(){this.element&&Ht(this.element)}render(e){}});function Xt(e,i){var t;return"lock"===e||null!==(t=null==i?void 0:i.startsWith("lock."))&&void 0!==t&&t}function Kt(e){return["locking","unlocking","opening"].includes((e||"").toLowerCase())}const qt="var(--family-error)",ea="var(--family-active)",ia="var(--status-icon-on-color)";function ta(e,i,t){var a,n,r,o;return i?{bg:null!==(n=null!==(a=t?i.background_active:i.background_inactive)&&void 0!==a?a:i.background)&&void 0!==n?n:e.bg,iconColor:null!==(o=null!==(r=t?i.icon_color_active:i.icon_color_inactive)&&void 0!==r?r:i.icon_color)&&void 0!==o?o:e.iconColor}:e}function aa(e,i){var t,a;const n=(null==i?void 0:i.entity)||(null==i?void 0:i.tap_entity),r=String((null==i?void 0:i.type)||"").toLowerCase(),o=n&&(null==e?void 0:e.hass)?e.hass.states[n]:void 0,s=((null==o?void 0:o.state)||"").toLowerCase(),l=!o||"unavailable"===s||"unknown"===s||""===s,c=!l&&function(e,i,t){return!!i&&(Xt(t,e)?"locked"===i:"on"===i||"open"===i||"opening"===i)}(n,s,r),d=!l&&Xt(r,n)&&(Kt(s)||!!(null===(t=e._isSwitchPending)||void 0===t?void 0:t.call(e,n))),g=function(e,i,t,a,n,r){var o,s,l;return r?null!==(l=null!==(s=null!==(o=null==a?void 0:a.icon_unavailable)&&void 0!==o?o:null==a?void 0:a.icon_inactive)&&void 0!==s?s:null==a?void 0:a.icon)&&void 0!==l?l:"mdi:alert-circle-outline":n&&(null==a?void 0:a.icon_active)?a.icon_active:!n&&(null==a?void 0:a.icon_inactive)?a.icon_inactive:(null==a?void 0:a.icon)?a.icon:Xt(e,i)?n?"mdi:lock":"mdi:lock-open-variant":"door"===e?n?"mdi:door-open":"mdi:door":"presence"===e?"on"===t?"mdi:human-greeting":"mdi:human-handsdown":"smart_plug"===e?"on"===t?"mdi:power-plug":t&&"off"!==t?"mdi:power-plug-outline":"mdi:power-plug-off":"sliding_gate"===e?n?"mdi:gate-open":"mdi:gate-arrow-left":"gate"===e?n?"mdi:gate-open":"mdi:gate":n?"mdi:check-circle":"mdi:checkbox-blank-circle-outline"}(r,n,s,i,c,l),{bg:u,iconColor:M}=d?{bg:"transparent",iconColor:"var(--lock-spinner-color)"}:function(e,i,t,a,n,r){if(r)return function(e){var i,t,a,n,r,o;return{bg:null!==(a=null!==(t=null!==(i=null==e?void 0:e.background_unavailable)&&void 0!==i?i:null==e?void 0:e.background_inactive)&&void 0!==t?t:null==e?void 0:e.background)&&void 0!==a?a:"var(--chip-unavailable-background, rgba(0,0,0,0.12))",iconColor:null!==(o=null!==(r=null!==(n=null==e?void 0:e.icon_color_unavailable)&&void 0!==n?n:null==e?void 0:e.icon_color_inactive)&&void 0!==r?r:null==e?void 0:e.icon_color)&&void 0!==o?o:"var(--state-unavailable-color, var(--disabled-text-color, var(--secondary-text-color)))"}}(a);if(Xt(e,i))return ta(n?{bg:"var(--family-success)",iconColor:ia}:["unlocked","open"].includes(t)?{bg:qt,iconColor:ia}:{bg:"var(--chip-background-color)",iconColor:"var(--secondary-text-color)"},a,n);if("door"===e||"sliding_gate"===e||"gate"===e)return ta(n?{bg:qt,iconColor:ia}:{bg:"var(--family-success)",iconColor:ia},a,n);if("presence"===e){const e="on"===t;return ta(e?{bg:ea,iconColor:ia}:{bg:"var(--chip-background-color)",iconColor:"var(--secondary-text-color)"},a,e)}if("smart_plug"===e)return ta(n?{bg:"var(--switch-smart-on-color)",iconColor:ia}:{bg:"var(--chip-background-color)",iconColor:"var(--secondary-text-color)"},a,n);return ta(n?{bg:ea,iconColor:ia}:{bg:"var(--chip-background-color)",iconColor:"var(--secondary-text-color)"},a,n)}(r,n,s,i,c,l),h=`chip${l?" chip-unavailable":""}${d?" chip-pending":""}`,I=l?"icon-unavailable":"",N=d&&!Kt(s)?"pending":null!==(a=null==o?void 0:o.state)&&void 0!==a?a:"unavailable";return E`
    <div
      class=${h}
      style=${d?`background:${u};color:${M}`:`background:${u}`}
      title=${N}
      data-state=${s||"unavailable"}
      role="img"
      aria-label=${r?`${r} ${N}`:N}
      aria-busy=${d?"true":"false"}
    >
      ${d?ve():E`<ha-icon .icon=${g} class=${I} style=${`color:${M}`}></ha-icon>`}
    </div>
  `}const na=new Set(["entity","entity_id","forecast_entity","selected_forecast_entity","tap_entity","hold_entity","double_tap_entity","light_group_entity","temp_sensor","temp_min_24h_sensor","temp_max_24h_sensor","humidity_sensor","feels_like_sensor","dewpoint_sensor","wind_speed_sensor","wind_gust_sensor","wind_direction_sensor","rain_state_sensor","rain_today_sensor","rain_rate_sensor","uv_sensor","solar_lux_sensor","pressure_sensor","camera_image"]);function ra(e,i){return Je(null==e?void 0:e.hass,i)}function oa(e,i){return!!(null==e?void 0:e.hass)&&function(e){const i=new Set,t=new WeakSet,a=e=>{!function(e){return"string"==typeof e&&/^[a-z0-9_]+\.[a-z0-9_]+$/i.test(e.trim())}(e)?Array.isArray(e)&&e.forEach(a):i.add(e.trim())},n=e=>{if(!e||"object"!=typeof e)return;const i=e;t.has(i)||(t.add(i),Array.isArray(e)?e.forEach(n):Object.entries(e).forEach((([e,i])=>{na.has(e)?a(i):i&&"object"==typeof i&&n(i)})))};return n(e),[...i]}(i).some((i=>ra(e,i)))}const sa={weak:"rgba(255,193,7,0.16)",strong:"rgba(255,193,7,0.30)"},la={weak:"rgba(0,200,83,0.16)",strong:"rgba(0,200,83,0.30)"},ca={weak:"rgba(229,57,53,0.16)",strong:"rgba(229,57,53,0.30)"},da={weak:"var(--unavail-weak, rgba(255,59,48,0.18))",strong:"var(--unavail-strong, rgba(255,59,48,0.36))"};const ga={weak:"rgba(255,112,67,0.12)",strong:"rgba(255,112,67,0.26)"};function ua(e,i,t,a="static",n=!1){const r=oa(e,i),o=r?ke(da,"pulse",!0):ke(t,a,n);return Object.assign(Object.assign({},o),{unavailable:r})}function Ma(e,i){var t;const a=(null==i?void 0:i.icon)||"mdi:sofa-outline",n=(null==i?void 0:i.name)||"",r=(i,t,a)=>"function"==typeof(null==e?void 0:e._fmt2)?e._fmt2(i,t,a):`—${a}`,o=!(!(null==i?void 0:i.double_tap_action)&&!(null===(t=null==e?void 0:e._config)||void 0===t?void 0:t.double_tap_action)),s=!!(null==i?void 0:i.light_group_entity),l=(null==i?void 0:i.light_group_entity)||(null==i?void 0:i.tap_entity)||(null==i?void 0:i.entity),c=s&&"function"==typeof(null==e?void 0:e._isOn)&&e._isOn(l),d=l,g=(null==i?void 0:i.glow_mode)||((null==i?void 0:i.room_header)?"none":"static"),u=s&&c&&"none"!==g,{style:M,overlay:h,unavailable:I}=ua(e,i,sa,g,u),N=!!(null==i?void 0:i.room_header)&&"none"===g&&!I,p=Array.isArray(null==i?void 0:i.chips)?i.chips:[],y=e=>"illuminance"===String((null==e?void 0:e.type)||"").toLowerCase(),m=p.find(y),D=p.filter((e=>!y(e))).map((i=>aa(e,i))),j=!!(null==i?void 0:i.temp_sensor)&&ra(e,i.temp_sensor),z=t=>{const a=(i,a,r)=>t&&i?E`<button type="button" class="reading-button" data-entity=${i} title=${`${a} history`}
          @click=${()=>{var t;return null===(t=null==e?void 0:e._openMoreInfo)||void 0===t?void 0:t.call(e,i)}}>
          <span class="family-visually-hidden">${[n,a.toLowerCase()].filter(Boolean).join(" ")}</span>${r}
        </button>`:r,o=[];return(null==i?void 0:i.temp_sensor)&&o.push(a(i.temp_sensor,"Temperature",E`<span class=${"temperature-value"+(j?" missing":"")}>${j?"Unavailable":r(i.temp_sensor,1,"°")}</span>`)),((null==i?void 0:i.humidity_sensor)||m)&&o.push(E`
        <span class="main-secondary">
          ${m?a(m.entity||m.tap_entity,"Illuminance",function(e,i){const t=(null==i?void 0:i.entity)||(null==i?void 0:i.tap_entity),a="function"==typeof(null==e?void 0:e._fmt2)?e._fmt2(t,0," lx"):"— lx";return E`
    <span class="main-reading">
      <ha-icon .icon=${(null==i?void 0:i.icon)||"mdi:brightness-5"}></ha-icon>
      <span class="illuminance-value">${a}</span>
    </span>
  `}(e,m)):G}
          ${(null==i?void 0:i.humidity_sensor)?a(i.humidity_sensor,"Humidity",E`
            <span class="main-reading">
              <ha-icon icon="mdi:water-percent"></ha-icon>
              <span class="humidity-value">${r(i.humidity_sensor,0,"%")}</span>
            </span>
          `):G}
        </span>
      `),o},b=z(!1);return E`
    <div class=${`tile-wrap main-wrap${N?" flat-wrap":""}${I?" tile-unavailable":""}`}>
      <!-- glow rendered as a sibling so it can appear under/around the tile -->
      <div class="glow-under" style=${M}>${h}</div>
      <ha-control-button
        class=${`main-tile${c?" on":""}${N?" flat":""}`}
        @hass-action=${t=>{"function"==typeof(null==e?void 0:e._onMainAction)&&e._onMainAction(t,i,null==i?void 0:i.tap_entity,null==i?void 0:i.hold_entity,d)}}
        .actionHandler=${Jt({hasHold:!0,hasDoubleClick:o})}
        role="button" tabindex="0"
      >
        <div class="main-inner">
          <span class="main-disc"><ha-icon class="main-icon" .icon=${a}></ha-icon></span>
          <span class="main-text">
            ${n?E`<span class="main-name">${n}</span>`:G}
            ${s||D.length?E`
              <span class="main-chips" data-role="chips">
                ${s?function(e,i,t){const a=ra(e,i),n=a?"Lights unavailable":t?"Lights on":"Lights off";return E`
    <div class=${`chip main-light-chip ${t?"on":"off"}${a?" chip-unavailable":""}`} title=${n}>
      <ha-icon .icon=${a?"mdi:lightbulb-alert-outline":"mdi:lightbulb"}></ha-icon>
      <span class="family-visually-hidden">${n}</span>
    </div>
  `}(e,i.light_group_entity,c):G}
                ${D}
              </span>
            `:G}
          </span>
          <!-- keeps the room for the readings, which lie above this button -->
          ${b.length?E`<span class="main-readings">${b}</span>`:G}
        </div>
      </ha-control-button>
      ${b.length?E`<div class="main-readings live">${z(!0)}</div>`:G}
    </div>
  `}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ha extends ue{constructor(e){if(super(e),this.et=G,e.type!==de)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===G||null==e)return this.ft=void 0,this.et=e;if(e===$)return e;if("string"!=typeof e)throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.et)return this.ft;this.et=e;const i=[e];return i.raw=i,this.ft={_$litType$:this.constructor.resultType,strings:i,values:[]}}}ha.directiveName="unsafeHTML",ha.resultType=1;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class Ia extends ha{}Ia.directiveName="unsafeSVG",Ia.resultType=2;const Na=ge(Ia),pa={barometer:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImJhcm9tZXRlciI+CjxnIGlkPSJCYXJvbWV0ZXIiPgo8Y2lyY2xlIGlkPSJIb3VzaW5nIiBjeD0iNjQiIGN5PSI2NCIgcj0iMzkuNSIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NDNfODA5MykiIHN0cm9rZT0iIzFFMjkzQiIvPgo8ZyBpZD0iTGluZXMiPgo8cGF0aCBpZD0iTGluZSAxIiBkPSJNNjQgMzNWNDIiIHN0cm9rZT0iIzY0NzQ4QiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHBhdGggaWQ9IkxpbmUgNyIgZD0iTTQyLjA3OTcgNDIuMDc5N0w0OC40NDM2IDQ4LjQ0MzYiIHN0cm9rZT0iIzY0NzQ4QiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHBhdGggaWQ9IkxpbmUgNSIgZD0iTTg1LjkyMDMgNDIuMDc5N0w3OS41NTY0IDQ4LjQ0MzYiIHN0cm9rZT0iIzY0NzQ4QiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHBhdGggaWQ9IkxpbmUgMyIgZD0iTTk1IDY0TDg2IDY0IiBzdHJva2U9IiM2NDc0OEIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjxwYXRoIGlkPSJMaW5lIDgiIGQ9Ik03OS41NTY0IDc5LjU1NjRMODUuOTIwMyA4NS45MjAzIiBzdHJva2U9IiM2NDc0OEIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjxwYXRoIGlkPSJMaW5lIDYiIGQ9Ik00OC40NDM2IDc5LjU1NjRMNDIuMDc5NyA4NS45MjAzIiBzdHJva2U9IiM2NDc0OEIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjxwYXRoIGlkPSJMaW5lIDQiIGQ9Ik00MiA2NEwzMyA2NCIgc3Ryb2tlPSIjNjQ3NDhCIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L2c+CjwvZz4KPGcgaWQ9IkJhcm9tZXRlcl8yIj4KPGcgaWQ9IlBvaW50ZXIiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODQzXzgwOTMpIj4KPGNpcmNsZSBpZD0iTmVlZGxlIE1vdW50IiBjeD0iNjQiIGN5PSI2NCIgcj0iNSIgdHJhbnNmb3JtPSJyb3RhdGUoNDUgNjQgNjQpIiBmaWxsPSIjRUY0NDQ0Ii8+CjxyZWN0IGlkPSJOZWVkbGUiIHg9Ijc5LjU1NjQiIHk9IjQ1LjYxNTIiIHdpZHRoPSI0IiBoZWlnaHQ9IjMzIiByeD0iMiIgdHJhbnNmb3JtPSJyb3RhdGUoNDUgNzkuNTU2NCA0NS42MTUyKSIgZmlsbD0iI0VGNDQ0NCIvPgo8Y2lyY2xlIGlkPSJIb2xkZXIiIGN4PSI2NCIgY3k9IjY0IiByPSIyLjUiIHRyYW5zZm9ybT0icm90YXRlKDQ1IDY0IDY0KSIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMjkzNjQ5Ii8+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0icm90YXRlIiB2YWx1ZXM9Ii02IDY0IDY0OzYgNjQgNjQ7LTYgNjQgNjQiIGR1cj0iM3MiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg0M184MDkzIiB4MT0iNjQiIHkxPSIyNCIgeDI9IjY0IiB5Mj0iMTA0IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiMzMzQxNTUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMUUyOTNCIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg0M184MDkzIj4KPHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjQ4IiBmaWxsPSJ3aGl0ZSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNzcuNDM1IDQzLjQ5MzkpIHJvdGF0ZSg0NSkiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4=","clear-day":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImNsZWFyLWRheSI+CjxnIGlkPSJTdW4iPgo8Y2lyY2xlIGlkPSJDb3JlIiBjeD0iNjQiIGN5PSI2My45OTk5IiByPSIxOS41IiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTgwMl81MTg2KSIgc3Ryb2tlPSIjRjhBRjE4Ii8+CjxnIGlkPSJSYXlzIj4KPHBhdGggZD0iTTYxIDE5QzYxIDE3LjM0MzEgNjIuMzQzMSAxNiA2NCAxNkM2NS42NTY4IDE2IDY3IDE3LjM0MzEgNjcgMTlWMzNDNjcgMzQuNjU2OSA2NS42NTY4IDM2IDY0IDM2QzYyLjM0MzEgMzYgNjEgMzQuNjU2OSA2MSAzM1YxOVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTkzLjY5ODUgMzAuMDU4OUM5NC44NyAyOC44ODczIDk2Ljc2OTYgMjguODg3MyA5Ny45NDExIDMwLjA1ODlDOTkuMTEyNyAzMS4yMzA0IDk5LjExMjcgMzMuMTI5OSA5Ny45NDExIDM0LjMwMTVMODguMDQxNiA0NC4yMDFDODYuODcwMSA0NS4zNzI2IDg0Ljk3MDYgNDUuMzcyNiA4My43OTkgNDQuMjAxQzgyLjYyNzQgNDMuMDI5NCA4Mi42Mjc0IDQxLjEyOTkgODMuNzk5IDM5Ljk1ODRMOTMuNjk4NSAzMC4wNTg5WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNMTA5IDYxQzExMC42NTcgNjEgMTEyIDYyLjM0MzIgMTEyIDY0QzExMiA2NS42NTY5IDExMC42NTcgNjcgMTA5IDY3SDk1QzkzLjM0MzEgNjcgOTIgNjUuNjU2OSA5MiA2NEM5MiA2Mi4zNDMyIDkzLjM0MzEgNjEgOTUgNjFIMTA5WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNOTcuOTQxMSA5My42OTg1Qzk5LjExMjcgOTQuODcwMSA5OS4xMTI3IDk2Ljc2OTYgOTcuOTQxMSA5Ny45NDExQzk2Ljc2OTYgOTkuMTEyNyA5NC44NzAxIDk5LjExMjcgOTMuNjk4NSA5Ny45NDExTDgzLjc5OSA4OC4wNDE2QzgyLjYyNzQgODYuODcwMSA4Mi42Mjc0IDg0Ljk3MDYgODMuNzk5IDgzLjc5OUM4NC45NzA2IDgyLjYyNzQgODYuODcwMSA4Mi42Mjc0IDg4LjA0MTYgODMuNzk5TDk3Ljk0MTEgOTMuNjk4NVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTYxIDk1QzYxIDkzLjM0MzEgNjIuMzQzMSA5MiA2NCA5MkM2NS42NTY4IDkyIDY3IDkzLjM0MzEgNjcgOTVWMTA5QzY3IDExMC42NTcgNjUuNjU2OCAxMTIgNjQgMTEyQzYyLjM0MzEgMTEyIDYxIDExMC42NTcgNjEgMTA5Vjk1WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNMzkuOTU4NCA4My43OTlDNDEuMTI5OSA4Mi42Mjc0IDQzLjAyOTQgODIuNjI3NCA0NC4yMDEgODMuNzk5QzQ1LjM3MjYgODQuOTcwNiA0NS4zNzI2IDg2Ljg3MDEgNDQuMjAxIDg4LjA0MTZMMzQuMzAxNSA5Ny45NDExQzMzLjEyOTkgOTkuMTEyNyAzMS4yMzA0IDk5LjExMjcgMzAuMDU4OSA5Ny45NDExQzI4Ljg4NzMgOTYuNzY5NiAyOC44ODczIDk0Ljg3IDMwLjA1ODkgOTMuNjk4NUwzOS45NTg0IDgzLjc5OVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTMzIDYxQzM0LjY1NjkgNjEgMzYgNjIuMzQzMSAzNiA2NEMzNiA2NS42NTY4IDM0LjY1NjkgNjcgMzMgNjdIMTlDMTcuMzQzMSA2NyAxNiA2NS42NTY4IDE2IDY0QzE2IDYyLjM0MzEgMTcuMzQzMSA2MSAxOSA2MUgzM1oiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTQ0LjIwMSAzOS45NTg0QzQ1LjM3MjYgNDEuMTI5OSA0NS4zNzI2IDQzLjAyOTQgNDQuMjAxIDQ0LjIwMUM0My4wMjk0IDQ1LjM3MjYgNDEuMTI5OSA0NS4zNzI2IDM5Ljk1ODQgNDQuMjAxTDMwLjA1ODkgMzQuMzAxNUMyOC44ODczIDMzLjEyOTkgMjguODg3MyAzMS4yMzA1IDMwLjA1ODkgMzAuMDU4OUMzMS4yMzA1IDI4Ljg4NzMgMzMuMTI5OSAyOC44ODczIDM0LjMwMTUgMzAuMDU4OUw0NC4yMDEgMzkuOTU4NFoiIGZpbGw9IiNGOEFGMTgiLz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJyb3RhdGUiIHZhbHVlcz0iMCA2NC4wIDY0LjA7MzYwIDY0LjAgNjQuMCIgZHVyPSI2cyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIvPjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTgwMl81MTg2IiB4MT0iNjQiIHkxPSI0My45OTk5IiB4Mj0iNjQiIHkyPSI4My45OTk5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGQkJGMjQiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRjhBRjE4Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+","clear-night":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImNsZWFyLW5pZ2h0Ij4KPGcgaWQ9Ik1vb24iPgo8cGF0aCBpZD0iTW9vbl8yIiBkPSJNNjAuMzAxOCAzMi41ODJDNTUuMjgxNyA1My42OTk5IDczLjYwMDEgNzQuMzQ3NyA5NS4zMjUyIDcyLjUxNDZDOTEuNTE5MyA4NS43NzAyIDc5LjE5ODYgOTUuNDk5OCA2NC41MzYxIDk1LjVDNDYuODM3NSA5NS41IDMyLjUwMDEgODEuMzQ0NCAzMi41IDYzLjg5ODRDMzIuNSA0Ny44Njg4IDQ0LjYwNjYgMzQuNjI3OCA2MC4zMDE4IDMyLjU4MloiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODM3XzUwODApIiBzdHJva2U9IiM3MkI5RDUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InJvdGF0ZSIgdmFsdWVzPSItNiA2My45IDY0LjA7NiA2My45IDY0LjA7LTYgNjMuOSA2NC4wIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODM3XzUwODAiIHgxPSI2NCIgeTE9IjMyIiB4Mj0iNjQiIHkyPSI5NiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjODZDM0RCIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzcyQjlENSIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+Cjwvc3ZnPg==",cloudy:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImNsb3VkeSIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4NThfODE0NCkiPgo8ZyBpZD0iU2t5Ij4KPGcgaWQ9IkNsb3VkcyI+CjxnIGlkPSJDbG91ZCI+CjxwYXRoIGlkPSJDbG91ZF8yIiBkPSJNNTUuMjYyMyA0OC40NzQ2QzYwLjEyMjcgNDAuNjExMSA3MC4yOTc1IDM3LjM4IDc4LjgxNTEgNDAuOTQzNEM4Ny4zMjE0IDQ0LjUwMjMgOTIuMTM4IDU0LjAwMjYgODkuOTAzIDYyLjk2NDhMODkuNzQxOCA2My42MTQzTDkwLjQxMDggNjMuNTg1Qzk3LjQyMDMgNjMuMjc5MSAxMDMuNSA2OC45OTE3IDEwMy41IDc2LjAyODNDMTAzLjUgODIuODM5NSA5Ny43NzE3IDg4LjQ5OTcgOTAuOTc3MiA4OC41SDM3Ljk1MzdDMzEuMTI3NSA4OC41MDE4IDI1LjIwMjkgODMuMTcwOSAyNC41NTkyIDc2LjM2MDRDMjMuOTE1OCA2OS41NTE4IDI4LjczNjkgNjMuMjEyNCAzNS40NDMgNjEuOTQ1M0wzNS45MjY0IDYxLjg1MzVMMzUuODQyNCA2MS4zNjkxQzM1LjAyNTYgNTYuNjIzOSAzNy4xMjU4IDUxLjcxNjggNDEuMTA1MSA0OS4wMTI3QzQ1LjA5NTEgNDYuMzAxNCA1MC40NDU5IDQ2LjE1MzcgNTQuNTc5NyA0OC42Mzk2TDU1LjAwMjYgNDguODk0NUw1NS4yNjIzIDQ4LjQ3NDZaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTg1OF84MTQ0KSIgc3Ryb2tlPSIjRTZFRkZDIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtMzswIDAiIGR1cj0iM3MiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg1OF84MTQ0IiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF84MTQ0Ij4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+",drizzle:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImRyaXp6bGUiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4Xzg1MTIpIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJDbG91ZHMiPgo8ZyBpZD0iQ2xvdWQiPgo8cGF0aCBpZD0iQ2xvdWRfMiIgZD0iTTU1LjI2MjMgNDguNDc0NkM2MC4xMjI3IDQwLjYxMTEgNzAuMjk3NSAzNy4zOCA3OC44MTUxIDQwLjk0MzRDODcuMzIxNCA0NC41MDIzIDkyLjEzOCA1NC4wMDI2IDg5LjkwMyA2Mi45NjQ4TDg5Ljc0MTggNjMuNjE0M0w5MC40MTA4IDYzLjU4NUM5Ny40MjAzIDYzLjI3OTEgMTAzLjUgNjguOTkxNyAxMDMuNSA3Ni4wMjgzQzEwMy41IDgyLjgzOTUgOTcuNzcxNyA4OC40OTk3IDkwLjk3NzIgODguNUgzNy45NTM3QzMxLjEyNzUgODguNTAxOCAyNS4yMDI5IDgzLjE3MDkgMjQuNTU5MiA3Ni4zNjA0QzIzLjkxNTggNjkuNTUxOCAyOC43MzY5IDYzLjIxMjQgMzUuNDQzIDYxLjk0NTNMMzUuOTI2NCA2MS44NTM1TDM1Ljg0MjQgNjEuMzY5MUMzNS4wMjU2IDU2LjYyMzkgMzcuMTI1OCA1MS43MTY4IDQxLjEwNTEgNDkuMDEyN0M0NS4wOTUxIDQ2LjMwMTQgNTAuNDQ1OSA0Ni4xNTM3IDU0LjU3OTcgNDguNjM5Nkw1NS4wMDI2IDQ4Ljg5NDVMNTUuMjYyMyA0OC40NzQ2WiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfODUxMikiIHN0cm9rZT0iI0U2RUZGQyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+CjwvZz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTM7MCAwIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L2c+CjwvZz4KPGcgaWQ9IlByZWNpcGl0YXRpb24iPgo8ZyBpZD0iUmFpbmRyb3BzIj4KPHBhdGggaWQ9IlJhaW5kcm9wIDEiIGQ9Ik01MiA4N1Y5MCIgc3Ryb2tlPSIjMEE1QUQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjxwYXRoIGlkPSJSYWluZHJvcCAyIiBkPSJNNjQgODdWOTAiIHN0cm9rZT0iIzBBNUFENCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC40cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuNHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IlJhaW5kcm9wIDMiIGQ9Ik03NiA4N1Y5MCIgc3Ryb2tlPSIjMEE1QUQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwLjhzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMC44cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8L2c+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE4NThfODUxMiIgeDE9IjY0LjAwMDgiIHkxPSIzOSIgeDI9IjY0LjAwMDgiIHkyPSI4OSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRjNGN0ZFIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0U2RUZGQyIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NThfODUxMiI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPg==",fog:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImZvZyIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4NThfOTM3NCkiPgo8ZyBpZD0iU2t5Ij4KPGcgaWQ9IkNsb3VkcyI+CjxnIGlkPSJDbG91ZCI+CjxwYXRoIGlkPSJDbG91ZF8yIiBkPSJNNTUuMjYyMyA0OC40NzQ2QzYwLjEyMjcgNDAuNjExMSA3MC4yOTc1IDM3LjM4IDc4LjgxNTEgNDAuOTQzNEM4Ny4zMjE0IDQ0LjUwMjMgOTIuMTM4IDU0LjAwMjYgODkuOTAzIDYyLjk2NDhMODkuNzQxOCA2My42MTQzTDkwLjQxMDggNjMuNTg1Qzk3LjQyMDMgNjMuMjc5MSAxMDMuNSA2OC45OTE3IDEwMy41IDc2LjAyODNDMTAzLjUgODIuODM5NSA5Ny43NzE3IDg4LjQ5OTcgOTAuOTc3MiA4OC41SDM3Ljk1MzdDMzEuMTI3NSA4OC41MDE4IDI1LjIwMjkgODMuMTcwOSAyNC41NTkyIDc2LjM2MDRDMjMuOTE1OCA2OS41NTE4IDI4LjczNjkgNjMuMjEyNCAzNS40NDMgNjEuOTQ1M0wzNS45MjY0IDYxLjg1MzVMMzUuODQyNCA2MS4zNjkxQzM1LjAyNTYgNTYuNjIzOSAzNy4xMjU4IDUxLjcxNjggNDEuMTA1MSA0OS4wMTI3QzQ1LjA5NTEgNDYuMzAxNCA1MC40NDU5IDQ2LjE1MzcgNTQuNTc5NyA0OC42Mzk2TDU1LjAwMjYgNDguODk0NUw1NS4yNjIzIDQ4LjQ3NDZaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTg1OF85Mzc0KSIgc3Ryb2tlPSIjRTZFRkZDIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtMzswIDAiIGR1cj0iM3MiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvZz4KPC9nPgo8ZyBpZD0iUHJlY2lwaXRhdGlvbiI+CjxwYXRoIGlkPSJMaW5lIDIiIGQ9Ik00MCA5NUg4OCIgc3Ryb2tlPSIjRTJFOEYwIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MyAwOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9wYXRoPgo8cGF0aCBpZD0iTGluZSAxIiBkPSJNNDAgMTAzSDg4IiBzdHJva2U9IiNFMkU4RjAiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDszIDA7MCAwIiBkdXI9IjNzIiBiZWdpbj0iMC4ycyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvcGF0aD4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg1OF85Mzc0IiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF85Mzc0Ij4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+",hail:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImhhaWwiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4Xzg3MTgpIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJDbG91ZHMiPgo8ZyBpZD0iQ2xvdWQiPgo8cGF0aCBpZD0iQ2xvdWRfMiIgZD0iTTU1LjI2MjMgNDguNDc0NkM2MC4xMjI3IDQwLjYxMTEgNzAuMjk3NSAzNy4zOCA3OC44MTUxIDQwLjk0MzRDODcuMzIxNCA0NC41MDIzIDkyLjEzOCA1NC4wMDI2IDg5LjkwMyA2Mi45NjQ4TDg5Ljc0MTggNjMuNjE0M0w5MC40MTA4IDYzLjU4NUM5Ny40MjAzIDYzLjI3OTEgMTAzLjUgNjguOTkxNyAxMDMuNSA3Ni4wMjgzQzEwMy41IDgyLjgzOTUgOTcuNzcxNyA4OC40OTk3IDkwLjk3NzIgODguNUgzNy45NTM3QzMxLjEyNzUgODguNTAxOCAyNS4yMDI5IDgzLjE3MDkgMjQuNTU5MiA3Ni4zNjA0QzIzLjkxNTggNjkuNTUxOCAyOC43MzY5IDYzLjIxMjQgMzUuNDQzIDYxLjk0NTNMMzUuOTI2NCA2MS44NTM1TDM1Ljg0MjQgNjEuMzY5MUMzNS4wMjU2IDU2LjYyMzkgMzcuMTI1OCA1MS43MTY4IDQxLjEwNTEgNDkuMDEyN0M0NS4wOTUxIDQ2LjMwMTQgNTAuNDQ1OSA0Ni4xNTM3IDU0LjU3OTcgNDguNjM5Nkw1NS4wMDI2IDQ4Ljg5NDVMNTUuMjYyMyA0OC40NzQ2WiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfODcxOCkiIHN0cm9rZT0iI0U2RUZGQyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+CjwvZz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTM7MCAwIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L2c+CjwvZz4KPGcgaWQ9IlByZWNpcGl0YXRpb24iPgo8ZyBpZD0iSWNlIGJhbGxzIj4KPHBhdGggaWQ9IkljZSBCYWxsIDEiIGQ9Ik01MiA4NkM1MS40MDY3IDg2IDUwLjgyNjYgODYuMTc1OSA1MC4zMzMzIDg2LjUwNTZDNDkuODM5OSA4Ni44MzUyIDQ5LjQ1NTQgODcuMzAzOCA0OS4yMjgzIDg3Ljg1MkM0OS4wMDEzIDg4LjQwMDEgNDguOTQxOSA4OS4wMDMzIDQ5LjA1NzcgODkuNTg1M0M0OS4xNzM0IDkwLjE2NzIgNDkuNDU5MSA5MC43MDE4IDQ5Ljg3ODcgOTEuMTIxM0M1MC4yOTgzIDkxLjU0MDkgNTAuODMyOSA5MS44MjY2IDUxLjQxNDggOTEuOTQyNEM1MS45OTY4IDkyLjA1ODEgNTIuNTk5OCA5MS45OTg3IDUzLjE0OCA5MS43NzE2QzUzLjY5NjEgOTEuNTQ0NiA1NC4xNjQ3IDkxLjE2MDEgNTQuNDk0NCA5MC42NjY3QzU0LjgyNCA5MC4xNzM0IDU1IDg5LjU5MzMgNTUgODlDNTUgODguMjA0NCA1NC42ODM5IDg3LjQ0MTMgNTQuMTIxMyA4Ni44Nzg3QzUzLjU1ODcgODYuMzE2MSA1Mi43OTU3IDg2IDUyIDg2WiIgZmlsbD0iIzg2QzNEQiI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjxwYXRoIGlkPSJJY2UgQmFsbCAyIiBkPSJNNjQgODZDNjMuNDA2NyA4NiA2Mi44MjY2IDg2LjE3NTkgNjIuMzMzMyA4Ni41MDU2QzYxLjgzOTkgODYuODM1MiA2MS40NTU0IDg3LjMwMzggNjEuMjI4MyA4Ny44NTJDNjEuMDAxMyA4OC40MDAxIDYwLjk0MTkgODkuMDAzMyA2MS4wNTc3IDg5LjU4NTNDNjEuMTczNCA5MC4xNjcyIDYxLjQ1OTEgOTAuNzAxOCA2MS44Nzg3IDkxLjEyMTNDNjIuMjk4MyA5MS41NDA5IDYyLjgzMjkgOTEuODI2NiA2My40MTQ4IDkxLjk0MjRDNjMuOTk2OCA5Mi4wNTgxIDY0LjU5OTggOTEuOTk4NyA2NS4xNDggOTEuNzcxNkM2NS42OTYxIDkxLjU0NDYgNjYuMTY0NyA5MS4xNjAxIDY2LjQ5NDQgOTAuNjY2N0M2Ni44MjQgOTAuMTczNCA2NyA4OS41OTMzIDY3IDg5QzY3IDg4LjIwNDQgNjYuNjgzOSA4Ny40NDEzIDY2LjEyMTMgODYuODc4N0M2NS41NTg3IDg2LjMxNjEgNjQuNzk1NyA4NiA2NCA4NloiIGZpbGw9IiM4NkMzREIiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC4zcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuM3MiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IkljZSBCYWxsIDMiIGQ9Ik03NiA4NkM3NS40MDY3IDg2IDc0LjgyNjYgODYuMTc1OSA3NC4zMzMzIDg2LjUwNTZDNzMuODM5OSA4Ni44MzUyIDczLjQ1NTQgODcuMzAzOCA3My4yMjgzIDg3Ljg1MkM3My4wMDEzIDg4LjQwMDEgNzIuOTQxOSA4OS4wMDMzIDczLjA1NzcgODkuNTg1M0M3My4xNzM0IDkwLjE2NzIgNzMuNDU5MSA5MC43MDE4IDczLjg3ODcgOTEuMTIxM0M3NC4yOTgzIDkxLjU0MDkgNzQuODMyOSA5MS44MjY2IDc1LjQxNDggOTEuOTQyNEM3NS45OTY4IDkyLjA1ODEgNzYuNTk5OCA5MS45OTg3IDc3LjE0OCA5MS43NzE2Qzc3LjY5NjEgOTEuNTQ0NiA3OC4xNjQ3IDkxLjE2MDEgNzguNDk0NCA5MC42NjY3Qzc4LjgyNCA5MC4xNzM0IDc5IDg5LjU5MzMgNzkgODlDNzkgODguMjA0NCA3OC42ODM5IDg3LjQ0MTMgNzguMTIxMyA4Ni44Nzg3Qzc3LjU1ODcgODYuMzE2MSA3Ni43OTU3IDg2IDc2IDg2WiIgZmlsbD0iIzg2QzNEQiIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwLjZzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMC42cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8L2c+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE4NThfODcxOCIgeDE9IjY0LjAwMDgiIHkxPSIzOSIgeDI9IjY0LjAwMDgiIHkyPSI4OSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRjNGN0ZFIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0U2RUZGQyIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NThfODcxOCI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPg==","not-available":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Im5vdC1hdmFpbGFibGUiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4Xzc1MzYpIj4KPGcgaWQ9IlRleHQiIGNsaXAtcGF0aD0idXJsKCNjbGlwMV8xODU4Xzc1MzYpIj4KPHBhdGggaWQ9IlRleHRfMiIgZD0iTTQ2Ljg1MzEgNjYuMTY2VjUyLjUwNEg1Mi45MjUyVjc2SDQ2Ljc1NDFMMzguNjAzMSA2Mi40MDRWNzZIMzIuNDk4MVY1Mi41MDRIMzguNjAzMUw0Ni44NTMxIDY2LjE2NlpNNjEuOTM4OCA3Nkg1NS45OTg4TDY1Ljc2NjggNTIuNTA0SDcxLjcwNjhMNjEuOTM4OCA3NlpNOTYuODkwMiA3Nkg5MC4zODkyTDg5LjA2OTIgNzEuOTc0SDgxLjE0OTJMNzkuODI5MiA3Nkg3My4zNjEyTDgxLjk0MTIgNTIuNTA0SDg4LjQ0MjJMOTYuODkwMiA3NlpNODMuNjkwMiA2NC4yNTJMODIuNjM0MiA2Ny40NTNIODcuNjE3Mkw4Ni41NjEyIDY0LjI1Mkw4NS4xMDkyIDU5LjMzNUw4My42OTAyIDY0LjI1MloiIGZpbGw9IiMyMDI5MzkiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NThfNzUzNiI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8Y2xpcFBhdGggaWQ9ImNsaXAxXzE4NThfNzUzNiI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=","partly-cloudy-day":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InBhcnRseS1jbG91ZHktZGF5IiBjbGlwLXBhdGg9InVybCgjY2xpcDBfMTg1OF84MjQxKSI+CjxnIGlkPSJTa3kiPgo8ZyBpZD0iU3VuIj4KPGNpcmNsZSBpZD0iQ29yZSIgY3g9IjM5IiBjeT0iNTEiIHI9IjguNSIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfODI0MSkiIHN0cm9rZT0iI0Y4QUYxOCIvPgo8ZyBpZD0iUmF5cyI+CjxwYXRoIGQ9Ik0zNy42ODc1IDMxLjMxMjVDMzcuNjg3NSAzMC41ODc2IDM4LjI3NTEgMzAgMzkgMzBDMzkuNzI0OSAzMCA0MC4zMTI1IDMwLjU4NzYgNDAuMzEyNSAzMS4zMTI1VjM3LjQzNzVDNDAuMzEyNSAzOC4xNjI0IDM5LjcyNDkgMzguNzUgMzkgMzguNzVDMzguMjc1MSAzOC43NSAzNy42ODc1IDM4LjE2MjQgMzcuNjg3NSAzNy40Mzc1VjMxLjMxMjVaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik01MS45OTMxIDM2LjE1MDhDNTIuNTA1NiAzNS42MzgyIDUzLjMzNjcgMzUuNjM4MiA1My44NDkyIDM2LjE1MDhDNTQuMzYxOCAzNi42NjMzIDU0LjM2MTggMzcuNDk0MyA1My44NDkyIDM4LjAwNjlMNDkuNTE4MiA0Mi4zMzc5QzQ5LjAwNTYgNDIuODUwNSA0OC4xNzQ2IDQyLjg1MDUgNDcuNjYyMSA0Mi4zMzc5QzQ3LjE0OTUgNDEuODI1NCA0Ny4xNDk1IDQwLjk5NDQgNDcuNjYyMSA0MC40ODE4TDUxLjk5MzEgMzYuMTUwOFoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTU4LjY4NzUgNDkuNjg3NUM1OS40MTI0IDQ5LjY4NzUgNjAgNTAuMjc1MSA2MCA1MUM2MCA1MS43MjQ5IDU5LjQxMjQgNTIuMzEyNSA1OC42ODc1IDUyLjMxMjVINTIuNTYyNUM1MS44Mzc2IDUyLjMxMjUgNTEuMjUgNTEuNzI0OSA1MS4yNSA1MUM1MS4yNSA1MC4yNzUxIDUxLjgzNzYgNDkuNjg3NSA1Mi41NjI1IDQ5LjY4NzVINTguNjg3NVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTUzLjg0OTIgNjMuOTkzMUM1NC4zNjE4IDY0LjUwNTcgNTQuMzYxOCA2NS4zMzY3IDUzLjg0OTIgNjUuODQ5MkM1My4zMzY3IDY2LjM2MTggNTIuNTA1NiA2Ni4zNjE4IDUxLjk5MzEgNjUuODQ5Mkw0Ny42NjIxIDYxLjUxODJDNDcuMTQ5NSA2MS4wMDU3IDQ3LjE0OTUgNjAuMTc0NiA0Ny42NjIxIDU5LjY2MjFDNDguMTc0NiA1OS4xNDk1IDQ5LjAwNTcgNTkuMTQ5NSA0OS41MTgyIDU5LjY2MjFMNTMuODQ5MiA2My45OTMxWiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNMzcuNjg3NSA2NC41NjI1QzM3LjY4NzUgNjMuODM3NiAzOC4yNzUxIDYzLjI1IDM5IDYzLjI1QzM5LjcyNDkgNjMuMjUgNDAuMzEyNSA2My44Mzc2IDQwLjMxMjUgNjQuNTYyNVY3MC42ODc1QzQwLjMxMjUgNzEuNDEyNCAzOS43MjQ5IDcyIDM5IDcyQzM4LjI3NTEgNzIgMzcuNjg3NSA3MS40MTI0IDM3LjY4NzUgNzAuNjg3NVY2NC41NjI1WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNMjguNDgxOCA1OS42NjIxQzI4Ljk5NDMgNTkuMTQ5NSAyOS44MjU0IDU5LjE0OTUgMzAuMzM3OSA1OS42NjIxQzMwLjg1MDUgNjAuMTc0NiAzMC44NTA1IDYxLjAwNTYgMzAuMzM3OSA2MS41MTgyTDI2LjAwNjkgNjUuODQ5MkMyNS40OTQzIDY2LjM2MTggMjQuNjYzMyA2Ni4zNjE4IDI0LjE1MDggNjUuODQ5MkMyMy42MzgyIDY1LjMzNjcgMjMuNjM4MiA2NC41MDU2IDI0LjE1MDggNjMuOTkzMUwyOC40ODE4IDU5LjY2MjFaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik0yNS40Mzc1IDQ5LjY4NzVDMjYuMTYyNCA0OS42ODc1IDI2Ljc1IDUwLjI3NTEgMjYuNzUgNTFDMjYuNzUgNTEuNzI0OSAyNi4xNjI0IDUyLjMxMjUgMjUuNDM3NSA1Mi4zMTI1SDE5LjMxMjVDMTguNTg3NiA1Mi4zMTI1IDE4IDUxLjcyNDkgMTggNTFDMTggNTAuMjc1MSAxOC41ODc2IDQ5LjY4NzUgMTkuMzEyNSA0OS42ODc1SDI1LjQzNzVaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik0zMC4zMzc5IDQwLjQ4MThDMzAuODUwNSA0MC45OTQ0IDMwLjg1MDUgNDEuODI1NCAzMC4zMzc5IDQyLjMzNzlDMjkuODI1NCA0Mi44NTA1IDI4Ljk5NDQgNDIuODUwNSAyOC40ODE4IDQyLjMzNzlMMjQuMTUwOCAzOC4wMDY5QzIzLjYzODIgMzcuNDk0NCAyMy42MzgyIDM2LjY2MzMgMjQuMTUwOCAzNi4xNTA4QzI0LjY2MzMgMzUuNjM4MiAyNS40OTQ0IDM1LjYzODIgMjYuMDA2OSAzNi4xNTA4TDMwLjMzNzkgNDAuNDgxOFoiIGZpbGw9IiNGOEFGMTgiLz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJyb3RhdGUiIHZhbHVlcz0iMCAzOS4wIDUxLjA7MzYwIDM5LjAgNTEuMCIgZHVyPSI2cyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIvPjwvZz4KPC9nPgo8ZyBpZD0iQ2xvdWRzIj4KPGcgaWQ9IkNsb3VkIj4KPHBhdGggaWQ9IkNsb3VkXzIiIGQ9Ik01NS4yNjIzIDQ4LjQ3NDZDNjAuMTIyNyA0MC42MTExIDcwLjI5NzUgMzcuMzggNzguODE1MSA0MC45NDM0Qzg3LjMyMTQgNDQuNTAyMyA5Mi4xMzggNTQuMDAyNiA4OS45MDMgNjIuOTY0OEw4OS43NDE4IDYzLjYxNDNMOTAuNDEwOCA2My41ODVDOTcuNDIwMyA2My4yNzkxIDEwMy41IDY4Ljk5MTcgMTAzLjUgNzYuMDI4M0MxMDMuNSA4Mi44Mzk1IDk3Ljc3MTcgODguNDk5NyA5MC45NzcyIDg4LjVIMzcuOTUzN0MzMS4xMjc1IDg4LjUwMTggMjUuMjAyOSA4My4xNzA5IDI0LjU1OTIgNzYuMzYwNEMyMy45MTU4IDY5LjU1MTggMjguNzM2OSA2My4yMTI0IDM1LjQ0MyA2MS45NDUzTDM1LjkyNjQgNjEuODUzNUwzNS44NDI0IDYxLjM2OTFDMzUuMDI1NiA1Ni42MjM5IDM3LjEyNTggNTEuNzE2OCA0MS4xMDUxIDQ5LjAxMjdDNDUuMDk1MSA0Ni4zMDE0IDUwLjQ0NTkgNDYuMTUzNyA1NC41Nzk3IDQ4LjYzOTZMNTUuMDAyNiA0OC44OTQ1TDU1LjI2MjMgNDguNDc0NloiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8xODU4XzgyNDEpIiBzdHJva2U9IiNFNkVGRkMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIvPgo8L2c+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0zOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9nPgo8L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODU4XzgyNDEiIHgxPSIzOSIgeTE9IjQyIiB4Mj0iMzkiIHkyPSI2MCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRkJCRjI0Ii8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0Y4QUYxOCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MV9saW5lYXJfMTg1OF84MjQxIiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF84MjQxIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+","partly-cloudy-night":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InBhcnRseS1jbG91ZHktbmlnaHQiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4XzgyNTIpIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJNb29uIj4KPHBhdGggaWQ9Ik1vb25fMiIgZD0iTTM1LjExNTIgMzQuNTk0N0MzMy4zNzc3IDQzLjE2MjUgNDAuNzUzMiA1MS4yMTQxIDQ5LjMxMzUgNTAuNzgzMkM0Ny42NzMyIDU1LjgzMzggNDIuODg5MSA1OS40OTk5IDM3LjIxNzggNTkuNUMzMC4xODggNTkuNSAyNC41MDAyIDUzLjg3ODYgMjQuNSA0Ni45NTlDMjQuNSA0MC43NDUxIDI5LjA4NzkgMzUuNTgzOCAzNS4xMTUyIDM0LjU5NDdaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTg1OF84MjUyKSIgc3Ryb2tlPSIjNzJCOUQ1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJyb3RhdGUiIHZhbHVlcz0iLTYgMzYuOSA0Ny4wOzYgMzYuOSA0Ny4wOy02IDM2LjkgNDcuMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9nPgo8ZyBpZD0iQ2xvdWRzIj4KPGcgaWQ9IkNsb3VkIj4KPHBhdGggaWQ9IkNsb3VkXzIiIGQ9Ik01NS4yNjIzIDQ4LjQ3NDZDNjAuMTIyNyA0MC42MTExIDcwLjI5NzUgMzcuMzggNzguODE1MSA0MC45NDM0Qzg3LjMyMTQgNDQuNTAyMyA5Mi4xMzggNTQuMDAyNiA4OS45MDMgNjIuOTY0OEw4OS43NDE4IDYzLjYxNDNMOTAuNDEwOCA2My41ODVDOTcuNDIwMyA2My4yNzkxIDEwMy41IDY4Ljk5MTcgMTAzLjUgNzYuMDI4M0MxMDMuNSA4Mi44Mzk1IDk3Ljc3MTcgODguNDk5NyA5MC45NzcyIDg4LjVIMzcuOTUzN0MzMS4xMjc1IDg4LjUwMTggMjUuMjAyOSA4My4xNzA5IDI0LjU1OTIgNzYuMzYwNEMyMy45MTU4IDY5LjU1MTggMjguNzM2OSA2My4yMTI0IDM1LjQ0MyA2MS45NDUzTDM1LjkyNjQgNjEuODUzNUwzNS44NDI0IDYxLjM2OTFDMzUuMDI1NiA1Ni42MjM5IDM3LjEyNTggNTEuNzE2OCA0MS4xMDUxIDQ5LjAxMjdDNDUuMDk1MSA0Ni4zMDE0IDUwLjQ0NTkgNDYuMTUzNyA1NC41Nzk3IDQ4LjYzOTZMNTUuMDAyNiA0OC44OTQ1TDU1LjI2MjMgNDguNDc0NloiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8xODU4XzgyNTIpIiBzdHJva2U9IiNFNkVGRkMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIvPgo8L2c+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0zOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9nPgo8L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODU4XzgyNTIiIHgxPSIzNyIgeTE9IjM0IiB4Mj0iMzciIHkyPSI2MCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjODZDM0RCIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzcyQjlENSIvPgo8L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MV9saW5lYXJfMTg1OF84MjUyIiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF84MjUyIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+","pressure-high":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InByZXNzdXJlLWhpZ2giPgo8ZyBpZD0iQXJyb3dzIj4KPHBhdGggaWQ9IkFycm93IDMiIGQ9Ik03MC42Njc4IDc2Ljk5NzRDNzAuMzE3NSA3Ni45OTkxIDY5Ljk4IDc2Ljg1OTkgNjkuNzI1MyA3Ni42MDg2TDY0LjAwMTIgNzAuOTE2Mkw1OC4yNzYxIDc2LjYxMTRDNTguMDIwNCA3Ni44NjEyIDU3LjY4MzQgNzcuMDAwMiA1Ny4zMzMzIDc3LjAwMDJDNTYuOTgzMiA3Ny4wMDAyIDU2LjY0NjIgNzYuODYxMiA1Ni4zOTA1IDc2LjYxMTRDNTYuMjY3MyA3Ni40OTE0IDU2LjE2OSA3Ni4zNDYzIDU2LjEwMTkgNzYuMTg0OUM1Ni4wMzQ3IDc2LjAyMzYgNTYgNzUuODQ5NSA1NiA3NS42NzM1QzU2IDc1LjQ5NzYgNTYuMDM0NyA3NS4zMjM1IDU2LjEwMTkgNzUuMTYyMkM1Ni4xNjkgNzUuMDAwOCA1Ni4yNjczIDc0Ljg1NTYgNTYuMzkwNSA3NC43MzU3TDYzLjA1NzEgNjguMTAzMkM2My4zMTI4IDY3Ljg1MzQgNjMuNjQ5OSA2Ny43MTQ0IDY0IDY3LjcxNDRDNjQuMzUwMSA2Ny43MTQ0IDY0LjY4NzEgNjcuODUzNCA2NC45NDI4IDY4LjEwMzJMNzEuNjA5NCA3NC43MzU3QzcxLjczMjcgNzQuODU1NiA3MS44MzA5IDc1LjAwMDggNzEuODk4MSA3NS4xNjIyQzcxLjk2NTMgNzUuMzIzNSA3MS45OTk5IDc1LjQ5NzYgNzEuOTk5OSA3NS42NzM1QzcxLjk5OTkgNzUuODQ5NSA3MS45NjUzIDc2LjAyMzYgNzEuODk4MSA3Ni4xODQ5QzcxLjgzMDkgNzYuMzQ2MyA3MS43MzI3IDc2LjQ5MTQgNzEuNjA5NCA3Ni42MTE0QzcxLjM1NDYgNzYuODYxNSA3MS4wMTc1IDc2Ljk5OTYgNzAuNjY3OCA3Ni45OTc0WiIgZmlsbD0iI0VGNDQ0NCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTQ7MCAwIiBkdXI9IjJzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L3BhdGg+CjxwYXRoIGlkPSJBcnJvdyAyIiBkPSJNNzAuNjY3OCA2OC42NDAyQzcwLjMxNzUgNjguNjQyIDY5Ljk4IDY4LjUwMjcgNjkuNzI1MyA2OC4yNTE0TDY0LjAwMTIgNjIuNTU5TDU4LjI3NjEgNjguMjU0MkM1OC4wMjA0IDY4LjUwNDEgNTcuNjgzNCA2OC42NDMxIDU3LjMzMzMgNjguNjQzMUM1Ni45ODMyIDY4LjY0MzEgNTYuNjQ2MiA2OC41MDQxIDU2LjM5MDUgNjguMjU0MkM1Ni4yNjczIDY4LjEzNDIgNTYuMTY5IDY3Ljk4OTEgNTYuMTAxOSA2Ny44Mjc3QzU2LjAzNDcgNjcuNjY2NCA1NiA2Ny40OTIzIDU2IDY3LjMxNjRDNTYgNjcuMTQwNCA1Ni4wMzQ3IDY2Ljk2NjMgNTYuMTAxOSA2Ni44MDVDNTYuMTY5IDY2LjY0MzcgNTYuMjY3MyA2Ni40OTg1IDU2LjM5MDUgNjYuMzc4NUw2My4wNTcxIDU5Ljc0NkM2My4zMTI4IDU5LjQ5NjIgNjMuNjQ5OSA1OS4zNTcyIDY0IDU5LjM1NzJDNjQuMzUwMSA1OS4zNTcyIDY0LjY4NzEgNTkuNDk2MiA2NC45NDI4IDU5Ljc0Nkw3MS42MDk0IDY2LjM3ODVDNzEuNzMyNyA2Ni40OTg1IDcxLjgzMDkgNjYuNjQzNyA3MS44OTgxIDY2LjgwNUM3MS45NjUzIDY2Ljk2NjMgNzEuOTk5OSA2Ny4xNDA0IDcxLjk5OTkgNjcuMzE2NEM3MS45OTk5IDY3LjQ5MjMgNzEuOTY1MyA2Ny42NjY0IDcxLjg5ODEgNjcuODI3N0M3MS44MzA5IDY3Ljk4OTEgNzEuNzMyNyA2OC4xMzQyIDcxLjYwOTQgNjguMjU0MkM3MS4zNTQ2IDY4LjUwNDMgNzEuMDE3NSA2OC42NDI1IDcwLjY2NzggNjguNjQwMloiIGZpbGw9IiNFRjQ0NDQiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC00OzAgMCIgZHVyPSIycyIgYmVnaW49IjAuM3MiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L3BhdGg+CjxwYXRoIGlkPSJBcnJvdyAxIiBkPSJNNzAuNjY3OCA2MC4yODNDNzAuMzE3NSA2MC4yODQ4IDY5Ljk4IDYwLjE0NTYgNjkuNzI1MyA1OS44OTQzTDY0LjAwMTIgNTQuMjAxOEw1OC4yNzYxIDU5Ljg5N0M1OC4wMjA0IDYwLjE0NjkgNTcuNjgzNCA2MC4yODU5IDU3LjMzMzMgNjAuMjg1OUM1Ni45ODMyIDYwLjI4NTkgNTYuNjQ2MiA2MC4xNDY5IDU2LjM5MDUgNTkuODk3QzU2LjI2NzMgNTkuNzc3MSA1Ni4xNjkgNTkuNjMxOSA1Ni4xMDE5IDU5LjQ3MDZDNTYuMDM0NyA1OS4zMDkyIDU2IDU5LjEzNTEgNTYgNTguOTU5MkM1NiA1OC43ODMyIDU2LjAzNDcgNTguNjA5MiA1Ni4xMDE5IDU4LjQ0NzhDNTYuMTY5IDU4LjI4NjUgNTYuMjY3MyA1OC4xNDEzIDU2LjM5MDUgNTguMDIxM0w2My4wNTcxIDUxLjM4ODlDNjMuMzEyOCA1MS4xMzkgNjMuNjQ5OSA1MSA2NCA1MUM2NC4zNTAxIDUxIDY0LjY4NzEgNTEuMTM5IDY0Ljk0MjggNTEuMzg4OUw3MS42MDk0IDU4LjAyMTNDNzEuNzMyNyA1OC4xNDEzIDcxLjgzMDkgNTguMjg2NSA3MS44OTgxIDU4LjQ0NzhDNzEuOTY1MyA1OC42MDkyIDcxLjk5OTkgNTguNzgzMiA3MS45OTk5IDU4Ljk1OTJDNzEuOTk5OSA1OS4xMzUxIDcxLjk2NTMgNTkuMzA5MiA3MS44OTgxIDU5LjQ3MDZDNzEuODMwOSA1OS42MzE5IDcxLjczMjcgNTkuNzc3MSA3MS42MDk0IDU5Ljg5N0M3MS4zNTQ2IDYwLjE0NzEgNzEuMDE3NSA2MC4yODUzIDcwLjY2NzggNjAuMjgzWiIgZmlsbD0iI0VGNDQ0NCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTQ7MCAwIiBkdXI9IjJzIiBiZWdpbj0iMC42cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvcGF0aD4KPC9nPgo8L2c+Cjwvc3ZnPg==",rain:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InJhaW4iIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4XzgzNzApIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJDbG91ZHMiPgo8ZyBpZD0iQ2xvdWQiPgo8cGF0aCBpZD0iQ2xvdWRfMiIgZD0iTTU1LjI2MjMgNDguNDc0NkM2MC4xMjI3IDQwLjYxMTEgNzAuMjk3NSAzNy4zOCA3OC44MTUxIDQwLjk0MzRDODcuMzIxNCA0NC41MDIzIDkyLjEzOCA1NC4wMDI2IDg5LjkwMyA2Mi45NjQ4TDg5Ljc0MTggNjMuNjE0M0w5MC40MTA4IDYzLjU4NUM5Ny40MjAzIDYzLjI3OTEgMTAzLjUgNjguOTkxNyAxMDMuNSA3Ni4wMjgzQzEwMy41IDgyLjgzOTUgOTcuNzcxNyA4OC40OTk3IDkwLjk3NzIgODguNUgzNy45NTM3QzMxLjEyNzUgODguNTAxOCAyNS4yMDI5IDgzLjE3MDkgMjQuNTU5MiA3Ni4zNjA0QzIzLjkxNTggNjkuNTUxOCAyOC43MzY5IDYzLjIxMjQgMzUuNDQzIDYxLjk0NTNMMzUuOTI2NCA2MS44NTM1TDM1Ljg0MjQgNjEuMzY5MUMzNS4wMjU2IDU2LjYyMzkgMzcuMTI1OCA1MS43MTY4IDQxLjEwNTEgNDkuMDEyN0M0NS4wOTUxIDQ2LjMwMTQgNTAuNDQ1OSA0Ni4xNTM3IDU0LjU3OTcgNDguNjM5Nkw1NS4wMDI2IDQ4Ljg5NDVMNTUuMjYyMyA0OC40NzQ2WiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfODM3MCkiIHN0cm9rZT0iI0U2RUZGQyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+CjwvZz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTM7MCAwIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L2c+CjwvZz4KPGcgaWQ9IlByZWNpcGl0YXRpb24iPgo8ZyBpZD0iUmFpbmRyb3BzIj4KPHBhdGggaWQ9IlJhaW5kcm9wIDEiIGQ9Ik01MiA4M1Y5NSIgc3Ryb2tlPSIjMEE1QUQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjxwYXRoIGlkPSJSYWluZHJvcCAyIiBkPSJNNjQgODNWOTUiIHN0cm9rZT0iIzBBNUFENCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC40cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuNHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IlJhaW5kcm9wIDMiIGQ9Ik03NiA4M1Y5NSIgc3Ryb2tlPSIjMEE1QUQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwLjhzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMC44cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8L2c+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE4NThfODM3MCIgeDE9IjY0LjAwMDgiIHkxPSIzOSIgeDI9IjY0LjAwMDgiIHkyPSI4OSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRjNGN0ZFIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0U2RUZGQyIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NThfODM3MCI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPg==",raindrop:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InJhaW5kcm9wIj4KPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjQuNSw2NC4yKSI+PGcgaWQ9IlJhaW5kcm9wIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNjQuNSwtNjQuMikiPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNNjQuNSAzNC45MDcyQzcwLjI1MTggNDMuNjE0MiA3NC45NjEzIDUwLjcwNDYgNzguMjU4OCA1Ni45NTUxQzgxLjYzMzkgNjMuMzUyNyA4My41IDY4LjgxNzggODMuNSA3NC4xNzQ4QzgzLjUgODQuODU2NSA3NC45ODk4IDkzLjUgNjQuNSA5My41QzU0LjAxMDYgOTMuNSA0NS41IDg0LjgzMiA0NS41IDc0LjE3NDhDNDUuNSA2OC44MzA1IDQ3LjM2NiA2My4zNzE1IDUwLjc0MTIgNTYuOTczNkM1NC4wMzg4IDUwLjcyMyA1OC43NDgxIDQzLjYyNjMgNjQuNSAzNC45MDcyWiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfMjM0KSIgc3Ryb2tlPSIjMUQ0RUQ4IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0ic2NhbGUiIHZhbHVlcz0iMSAxOzEuMSAxLjE7MSAxIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiIGFkZGl0aXZlPSJzdW0iLz48L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODU4XzIzNCIgeDE9IjY0LjUiIHkxPSIzNCIgeDI9IjY0LjUiIHkyPSI5NCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjMjU2M0VCIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFENEVEOCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+Cjwvc3ZnPg==",raindrops:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InJhaW5kcm9wcyI+CjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0LjUsNjQuMikiPjxnIGlkPSJSYWluZHJvcCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTU0LjUsLTY0LjIpIj4KPHBhdGggaWQ9IlZlY3RvciIgZD0iTTU0LjUgMzQuOTA3MkM2MC4yNTE4IDQzLjYxNDIgNjQuOTYxMyA1MC43MDQ2IDY4LjI1ODggNTYuOTU1MUM3MS42MzM5IDYzLjM1MjcgNzMuNSA2OC44MTc4IDczLjUgNzQuMTc0OEM3My41IDg0Ljg1NjUgNjQuOTg5OCA5My41IDU0LjUgOTMuNUM0NC4wMTA2IDkzLjUgMzUuNSA4NC44MzIgMzUuNSA3NC4xNzQ4QzM1LjUgNjguODMwNSAzNy4zNjYgNjMuMzcxNSA0MC43NDEyIDU2Ljk3MzZDNDQuMDM4OCA1MC43MjMgNDguNzQ4MSA0My42MjYzIDU0LjUgMzQuOTA3MloiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODU4XzI1NCkiIHN0cm9rZT0iIzFENEVEOCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+CjwvZz48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InNjYWxlIiB2YWx1ZXM9IjEgMTsxLjEgMS4xOzEgMSIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIiBhZGRpdGl2ZT0ic3VtIi8+PC9nPgo8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3NC41LDY0LjIpIj48ZyBpZD0iUmFpbmRyb3BfMiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTc0LjUsLTY0LjIpIj4KPHBhdGggaWQ9IlZlY3Rvcl8yIiBkPSJNNzQuNSAzNC45MDcyQzgwLjI1MTggNDMuNjE0MiA4NC45NjEzIDUwLjcwNDYgODguMjU4OCA1Ni45NTUxQzkxLjYzMzkgNjMuMzUyNyA5My41IDY4LjgxNzggOTMuNSA3NC4xNzQ4QzkzLjUgODQuODU2NSA4NC45ODk4IDkzLjUgNzQuNSA5My41QzY0LjAxMDYgOTMuNSA1NS41IDg0LjgzMiA1NS41IDc0LjE3NDhDNTUuNSA2OC44MzA1IDU3LjM2NiA2My4zNzE1IDYwLjc0MTIgNTYuOTczNkM2NC4wMzg4IDUwLjcyMyA2OC43NDgxIDQzLjYyNjMgNzQuNSAzNC45MDcyWiIgZmlsbD0idXJsKCNwYWludDFfbGluZWFyXzE4NThfMjU0KSIgc3Ryb2tlPSIjMUQ0RUQ4IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0ic2NhbGUiIHZhbHVlcz0iMSAxOzEuMSAxLjE7MSAxIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiIGFkZGl0aXZlPSJzdW0iLz48L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODU4XzI1NCIgeDE9IjU0LjUiIHkxPSIzNCIgeDI9IjU0LjUiIHkyPSI5NCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjMjU2M0VCIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFENEVEOCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MV9saW5lYXJfMTg1OF8yNTQiIHgxPSI3NC41IiB5MT0iMzQiIHgyPSI3NC41IiB5Mj0iOTQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iIzI1NjNFQiIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxRDRFRDgiLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8L3N2Zz4=",sleet:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InNsZWV0IiBjbGlwLXBhdGg9InVybCgjY2xpcDBfMTg1OF85MDkwKSI+CjxnIGlkPSJTa3kiPgo8ZyBpZD0iQ2xvdWRzIj4KPGcgaWQ9IkNsb3VkIj4KPHBhdGggaWQ9IkNsb3VkXzIiIGQ9Ik01NS4yNjIzIDQ4LjQ3NDZDNjAuMTIyNyA0MC42MTExIDcwLjI5NzUgMzcuMzggNzguODE1MSA0MC45NDM0Qzg3LjMyMTQgNDQuNTAyMyA5Mi4xMzggNTQuMDAyNiA4OS45MDMgNjIuOTY0OEw4OS43NDE4IDYzLjYxNDNMOTAuNDEwOCA2My41ODVDOTcuNDIwMyA2My4yNzkxIDEwMy41IDY4Ljk5MTcgMTAzLjUgNzYuMDI4M0MxMDMuNSA4Mi44Mzk1IDk3Ljc3MTcgODguNDk5NyA5MC45NzcyIDg4LjVIMzcuOTUzN0MzMS4xMjc1IDg4LjUwMTggMjUuMjAyOSA4My4xNzA5IDI0LjU1OTIgNzYuMzYwNEMyMy45MTU4IDY5LjU1MTggMjguNzM2OSA2My4yMTI0IDM1LjQ0MyA2MS45NDUzTDM1LjkyNjQgNjEuODUzNUwzNS44NDI0IDYxLjM2OTFDMzUuMDI1NiA1Ni42MjM5IDM3LjEyNTggNTEuNzE2OCA0MS4xMDUxIDQ5LjAxMjdDNDUuMDk1MSA0Ni4zMDE0IDUwLjQ0NTkgNDYuMTUzNyA1NC41Nzk3IDQ4LjYzOTZMNTUuMDAyNiA0OC44OTQ1TDU1LjI2MjMgNDguNDc0NloiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODU4XzkwOTApIiBzdHJva2U9IiNFNkVGRkMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIvPgo8L2c+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0zOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9nPgo8L2c+CjxnIGlkPSJQcmVjaXBpdGF0aW9uIj4KPGcgaWQ9IlNub3dmbGFrZXMiPgo8cGF0aCBpZD0iU25vd2ZsYWtlIDEiIGQ9Ik01Mi41NzgxIDkwLjM2Nkw1MS4zNzM1IDg5LjY3NzVDNTEuNDc5NCA4OS4yMzI2IDUxLjQ3ODYgODguNzY4NyA1MS4zNzA4IDg4LjMyNDFMNTIuNTc4MSA4Ny42MzQ1QzUyLjY3MzggODcuNTgwNSA1Mi43NTc3IDg3LjUwNzkgNTIuODI1MiA4Ny40MjFDNTIuODkyNiA4Ny4zMzQyIDUyLjk0MjMgODcuMjM0NyA1Mi45NzExIDg3LjEyODRDNTIuOTk5OCA4Ny4wMjIxIDUzLjAwNzEgODYuOTExMiA1Mi45OTI2IDg2LjgwMkM1Mi45NzgyIDg2LjY5MjggNTIuOTQyMiA4Ni41ODc2IDUyLjg4NjggODYuNDkyNkM1Mi43NzMyIDg2LjI5OTggNTIuNTg4NiA4Ni4xNTk3IDUyLjM3MjggODYuMTAyNUM1Mi4xNTcgODYuMDQ1MiA1MS45Mjc2IDg2LjA3NTQgNTEuNzMzOSA4Ni4xODY2TDUwLjUyNzggODYuODc2M0M1MC4xOTMxIDg2LjU1ODYgNDkuNzg2OCA4Ni4zMjY0IDQ5LjM0MzcgODYuMTk5NVY4NC44MjAyQzQ5LjMzNjggODQuNjAwMyA0OS4yNDUgODQuMzkxOCA0OS4wODc1IDg0LjIzODdDNDguOTMgODQuMDg1NiA0OC43MTkyIDg0IDQ4LjQ5OTggODRDNDguMjgwNSA4NCA0OC4wNjk5IDg0LjA4NTYgNDcuOTEyNCA4NC4yMzg3QzQ3Ljc1NDggODQuMzkxOCA0Ny42NjI4IDg0LjYwMDMgNDcuNjU2IDg0LjgyMDJWODYuMTk5NUM0Ny4yMTQgODYuMzI4OSA0Ni44MDgxIDg2LjU1OTggNDYuNDcwNiA4Ni44NzRMNDUuMjY2MiA4Ni4xODUzQzQ1LjA3MjQgODYuMDc0MiA0NC44NDI4IDg2LjA0NCA0NC42MjcgODYuMTAxM0M0NC40MTEzIDg2LjE1ODUgNDQuMjI2NyA4Ni4yOTg2IDQ0LjExMyA4Ni40OTEzQzQ0LjA1NzYgODYuNTg2NCA0NC4wMjE3IDg2LjY5MTYgNDQuMDA3MiA4Ni44MDA3QzQzLjk5MjggODYuOTA5OSA0NCA4Ny4wMjA5IDQ0LjAyODggODcuMTI3MUM0NC4wNTc1IDg3LjIzMzQgNDQuMTA3MiA4Ny4zMzI5IDQ0LjE3NDcgODcuNDE5OEM0NC4yNDIxIDg3LjUwNjcgNDQuMzI2IDg3LjU3OTIgNDQuNDIxNyA4Ny42MzMyTDQ1LjYyNjQgODguMzIxNkM0NS41MjA0IDg4Ljc2NjYgNDUuNTIxMyA4OS4yMzA1IDQ1LjYyOSA4OS42NzVMNDQuNDIxNyA5MC4zNjQ3QzQ0LjMyNiA5MC40MTg3IDQ0LjI0MjEgOTAuNDkxMiA0NC4xNzQ3IDkwLjU3ODFDNDQuMTA3MiA5MC42NjUgNDQuMDU3NSA5MC43NjQ1IDQ0LjAyODggOTAuODcwOEM0NCA5MC45NzcxIDQzLjk5MjggOTEuMDg4IDQ0LjAwNzIgOTEuMTk3MkM0NC4wMjE3IDkxLjMwNjMgNDQuMDU3NiA5MS40MTE1IDQ0LjExMyA5MS41MDY2QzQ0LjIyNjcgOTEuNjk5MiA0NC40MTEzIDkxLjgzOTIgNDQuNjI3IDkxLjg5NjVDNDQuODQyOCA5MS45NTM3IDQ1LjA3MjQgOTEuOTIzNiA0NS4yNjYyIDkxLjgxMjZMNDYuNDcyMSA5MS4xMjI5QzQ2LjgwNjMgOTEuNDQwOSA0Ny4yMTI4IDkxLjY3MjYgNDcuNjU2MiA5MS43OTc5VjkzLjE3OThDNDcuNjYzMSA5My4zOTk3IDQ3Ljc1NSA5My42MDgyIDQ3LjkxMjYgOTMuNzYxM0M0OC4wNzAxIDkzLjkxNDQgNDguMjgwNyA5NCA0OC41IDk0QzQ4LjcxOTQgOTQgNDguOTMwMiA5My45MTQ0IDQ5LjA4NzcgOTMuNzYxM0M0OS4yNDUyIDkzLjYwODIgNDkuMzM3IDkzLjM5OTcgNDkuMzQzOSA5My4xNzk4VjkxLjc5NzVDNDkuNzg1MyA5MS42NjgzIDUwLjE5MDcgOTEuNDM3OCA1MC41Mjc4IDkxLjEyNDJMNTEuNzM0MSA5MS44MTM4QzUxLjkyNzggOTEuOTI0OCA1Mi4xNTczIDkxLjk1NSA1Mi4zNzMgOTEuODk3N0M1Mi41ODg4IDkxLjg0MDUgNTIuNzczMyA5MS43MDA1IDUyLjg4NyA5MS41MDc5QzUyLjk0MjQgOTEuNDEyOCA1Mi45Nzg0IDkxLjMwNzYgNTIuOTkyOCA5MS4xOTg0QzUzLjAwNzMgOTEuMDg5MiA1Mi45OTk4IDkwLjk3ODMgNTIuOTcxMSA5MC44NzJDNTIuOTQyMyA5MC43NjU3IDUyLjg5MjkgOTAuNjY2MiA1Mi44MjU0IDkwLjU3OTNDNTIuNzU3OSA5MC40OTI1IDUyLjY3MzggOTAuNDE5OSA1Mi41NzgxIDkwLjM2NlpNNDcuODY2NCA5MC4wODYxQzQ3LjcyMjkgOTAuMDA1IDQ3LjU5NjggODkuODk2MSA0Ny40OTU2IDg5Ljc2NTdDNDcuMzk0NCA4OS42MzUzIDQ3LjMyMDIgODkuNDg2IDQ3LjI3NzEgODkuMzI2NkM0Ny4yMzM5IDg5LjE2NzEgNDcuMjIyOCA4OS4wMDA3IDQ3LjI0NDMgODguODM2OUM0Ny4yNjU4IDg4LjY3MzEgNDcuMzE5NyA4OC41MTUyIDQ3LjQwMjYgODguMzcyNEM0Ny41NzM1IDg4LjA4NCA0Ny44NTAzIDg3Ljg3NDMgNDguMTczNiA4Ny43ODgzQzQ4LjQ5NyA4Ny43MDIzIDQ4Ljg0MTEgODcuNzQ3IDQ5LjEzMjEgODcuOTEyNkM0OS4yNzU2IDg3Ljk5MzggNDkuNDAxNiA4OC4xMDI3IDQ5LjUwMjggODguMjMzMUM0OS42MDQgODguMzYzNSA0OS42NzgyIDg4LjUxMjcgNDkuNzIxNCA4OC42NzIyQzQ5Ljc2NDUgODguODMxNiA0OS43NzU3IDg4Ljk5ODEgNDkuNzU0MSA4OS4xNjE5QzQ5LjczMjYgODkuMzI1NyA0OS42Nzg3IDg5LjQ4MzYgNDkuNTk1OCA4OS42MjYzQzQ5LjQyNSA4OS45MTQ5IDQ5LjE0ODIgOTAuMTI0NyA0OC44MjQ4IDkwLjIxMDhDNDguNTAxNCA5MC4yOTY5IDQ4LjE1NzQgOTAuMjUyMyA0Ny44NjY0IDkwLjA4NjdWOTAuMDg2MVoiIGZpbGw9IiM4NkMzREIiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC4ycyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuMnMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IlNub3dmbGFrZSAyIiBkPSJNNjcuNTc4MSA5MC4zNjZMNjYuMzczNSA4OS42Nzc1QzY2LjQ3OTQgODkuMjMyNiA2Ni40Nzg2IDg4Ljc2ODcgNjYuMzcwOCA4OC4zMjQxTDY3LjU3ODEgODcuNjM0NUM2Ny42NzM4IDg3LjU4MDUgNjcuNzU3NyA4Ny41MDc5IDY3LjgyNTIgODcuNDIxQzY3Ljg5MjYgODcuMzM0MiA2Ny45NDIzIDg3LjIzNDcgNjcuOTcxMSA4Ny4xMjg0QzY3Ljk5OTggODcuMDIyMSA2OC4wMDcxIDg2LjkxMTIgNjcuOTkyNiA4Ni44MDJDNjcuOTc4MiA4Ni42OTI4IDY3Ljk0MjIgODYuNTg3NiA2Ny44ODY4IDg2LjQ5MjZDNjcuNzczMiA4Ni4yOTk4IDY3LjU4ODYgODYuMTU5NyA2Ny4zNzI4IDg2LjEwMjVDNjcuMTU3IDg2LjA0NTIgNjYuOTI3NiA4Ni4wNzU0IDY2LjczMzkgODYuMTg2Nkw2NS41Mjc4IDg2Ljg3NjNDNjUuMTkzMSA4Ni41NTg2IDY0Ljc4NjggODYuMzI2NCA2NC4zNDM3IDg2LjE5OTVWODQuODIwMkM2NC4zMzY4IDg0LjYwMDMgNjQuMjQ1IDg0LjM5MTggNjQuMDg3NSA4NC4yMzg3QzYzLjkzIDg0LjA4NTYgNjMuNzE5MiA4NCA2My40OTk4IDg0QzYzLjI4MDUgODQgNjMuMDY5OSA4NC4wODU2IDYyLjkxMjQgODQuMjM4N0M2Mi43NTQ4IDg0LjM5MTggNjIuNjYyOCA4NC42MDAzIDYyLjY1NiA4NC44MjAyVjg2LjE5OTVDNjIuMjE0IDg2LjMyODkgNjEuODA4MSA4Ni41NTk4IDYxLjQ3MDYgODYuODc0TDYwLjI2NjIgODYuMTg1M0M2MC4wNzI0IDg2LjA3NDIgNTkuODQyOCA4Ni4wNDQgNTkuNjI3IDg2LjEwMTNDNTkuNDExMyA4Ni4xNTg1IDU5LjIyNjcgODYuMjk4NiA1OS4xMTMgODYuNDkxM0M1OS4wNTc2IDg2LjU4NjQgNTkuMDIxNyA4Ni42OTE2IDU5LjAwNzIgODYuODAwN0M1OC45OTI4IDg2LjkwOTkgNTkgODcuMDIwOSA1OS4wMjg4IDg3LjEyNzFDNTkuMDU3NSA4Ny4yMzM0IDU5LjEwNzIgODcuMzMyOSA1OS4xNzQ3IDg3LjQxOThDNTkuMjQyMSA4Ny41MDY3IDU5LjMyNiA4Ny41NzkyIDU5LjQyMTcgODcuNjMzMkw2MC42MjY0IDg4LjMyMTZDNjAuNTIwNCA4OC43NjY2IDYwLjUyMTMgODkuMjMwNSA2MC42MjkgODkuNjc1TDU5LjQyMTcgOTAuMzY0N0M1OS4zMjYgOTAuNDE4NyA1OS4yNDIxIDkwLjQ5MTIgNTkuMTc0NyA5MC41NzgxQzU5LjEwNzIgOTAuNjY1IDU5LjA1NzUgOTAuNzY0NSA1OS4wMjg4IDkwLjg3MDhDNTkgOTAuOTc3MSA1OC45OTI4IDkxLjA4OCA1OS4wMDcyIDkxLjE5NzJDNTkuMDIxNyA5MS4zMDYzIDU5LjA1NzYgOTEuNDExNSA1OS4xMTMgOTEuNTA2NkM1OS4yMjY3IDkxLjY5OTIgNTkuNDExMyA5MS44MzkyIDU5LjYyNyA5MS44OTY1QzU5Ljg0MjggOTEuOTUzNyA2MC4wNzI0IDkxLjkyMzYgNjAuMjY2MiA5MS44MTI2TDYxLjQ3MjEgOTEuMTIyOUM2MS44MDYzIDkxLjQ0MDkgNjIuMjEyOCA5MS42NzI2IDYyLjY1NjIgOTEuNzk3OVY5My4xNzk4QzYyLjY2MzEgOTMuMzk5NyA2Mi43NTUgOTMuNjA4MiA2Mi45MTI2IDkzLjc2MTNDNjMuMDcwMSA5My45MTQ0IDYzLjI4MDcgOTQgNjMuNSA5NEM2My43MTk0IDk0IDYzLjkzMDIgOTMuOTE0NCA2NC4wODc3IDkzLjc2MTNDNjQuMjQ1MiA5My42MDgyIDY0LjMzNyA5My4zOTk3IDY0LjM0MzkgOTMuMTc5OFY5MS43OTc1QzY0Ljc4NTMgOTEuNjY4MyA2NS4xOTA3IDkxLjQzNzggNjUuNTI3OCA5MS4xMjQyTDY2LjczNDEgOTEuODEzOEM2Ni45Mjc4IDkxLjkyNDggNjcuMTU3MyA5MS45NTUgNjcuMzczIDkxLjg5NzdDNjcuNTg4OCA5MS44NDA1IDY3Ljc3MzMgOTEuNzAwNSA2Ny44ODcgOTEuNTA3OUM2Ny45NDI0IDkxLjQxMjggNjcuOTc4NCA5MS4zMDc2IDY3Ljk5MjggOTEuMTk4NEM2OC4wMDczIDkxLjA4OTIgNjcuOTk5OCA5MC45NzgzIDY3Ljk3MTEgOTAuODcyQzY3Ljk0MjMgOTAuNzY1NyA2Ny44OTI5IDkwLjY2NjIgNjcuODI1NCA5MC41NzkzQzY3Ljc1NzkgOTAuNDkyNSA2Ny42NzM4IDkwLjQxOTkgNjcuNTc4MSA5MC4zNjZaTTYyLjg2NjQgOTAuMDg2MUM2Mi43MjI5IDkwLjAwNSA2Mi41OTY4IDg5Ljg5NjEgNjIuNDk1NiA4OS43NjU3QzYyLjM5NDQgODkuNjM1MyA2Mi4zMjAyIDg5LjQ4NiA2Mi4yNzcxIDg5LjMyNjZDNjIuMjMzOSA4OS4xNjcxIDYyLjIyMjggODkuMDAwNyA2Mi4yNDQzIDg4LjgzNjlDNjIuMjY1OCA4OC42NzMxIDYyLjMxOTcgODguNTE1MiA2Mi40MDI2IDg4LjM3MjRDNjIuNTczNSA4OC4wODQgNjIuODUwMyA4Ny44NzQzIDYzLjE3MzYgODcuNzg4M0M2My40OTcgODcuNzAyMyA2My44NDExIDg3Ljc0NyA2NC4xMzIxIDg3LjkxMjZDNjQuMjc1NiA4Ny45OTM4IDY0LjQwMTYgODguMTAyNyA2NC41MDI4IDg4LjIzMzFDNjQuNjA0IDg4LjM2MzUgNjQuNjc4MiA4OC41MTI3IDY0LjcyMTQgODguNjcyMkM2NC43NjQ1IDg4LjgzMTYgNjQuNzc1NyA4OC45OTgxIDY0Ljc1NDEgODkuMTYxOUM2NC43MzI2IDg5LjMyNTcgNjQuNjc4NyA4OS40ODM2IDY0LjU5NTggODkuNjI2M0M2NC40MjUgODkuOTE0OSA2NC4xNDgyIDkwLjEyNDcgNjMuODI0OCA5MC4yMTA4QzYzLjUwMTQgOTAuMjk2OSA2My4xNTc0IDkwLjI1MjMgNjIuODY2NCA5MC4wODY3VjkwLjA4NjFaIiBmaWxsPSIjODZDM0RCIiBvcGFjaXR5PSIwIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAyMCIgZHVyPSIxcyIgYmVnaW49IjAuN3MiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAxIDEiLz48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjA7MTsxOzAiIGR1cj0iMXMiIGJlZ2luPSIwLjdzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjxwYXRoIGlkPSJTbm93Zmxha2UgMyIgZD0iTTgyLjU3ODEgOTAuMzY2TDgxLjM3MzUgODkuNjc3NUM4MS40Nzk0IDg5LjIzMjYgODEuNDc4NiA4OC43Njg3IDgxLjM3MDggODguMzI0MUw4Mi41NzgxIDg3LjYzNDVDODIuNjczOCA4Ny41ODA1IDgyLjc1NzcgODcuNTA3OSA4Mi44MjUyIDg3LjQyMUM4Mi44OTI2IDg3LjMzNDIgODIuOTQyMyA4Ny4yMzQ3IDgyLjk3MTEgODcuMTI4NEM4Mi45OTk4IDg3LjAyMjEgODMuMDA3MSA4Ni45MTEyIDgyLjk5MjYgODYuODAyQzgyLjk3ODIgODYuNjkyOCA4Mi45NDIyIDg2LjU4NzYgODIuODg2OCA4Ni40OTI2QzgyLjc3MzIgODYuMjk5OCA4Mi41ODg2IDg2LjE1OTcgODIuMzcyOCA4Ni4xMDI1QzgyLjE1NyA4Ni4wNDUyIDgxLjkyNzYgODYuMDc1NCA4MS43MzM5IDg2LjE4NjZMODAuNTI3OCA4Ni44NzYzQzgwLjE5MzEgODYuNTU4NiA3OS43ODY4IDg2LjMyNjQgNzkuMzQzNyA4Ni4xOTk1Vjg0LjgyMDJDNzkuMzM2OCA4NC42MDAzIDc5LjI0NSA4NC4zOTE4IDc5LjA4NzUgODQuMjM4N0M3OC45MyA4NC4wODU2IDc4LjcxOTIgODQgNzguNDk5OCA4NEM3OC4yODA1IDg0IDc4LjA2OTkgODQuMDg1NiA3Ny45MTI0IDg0LjIzODdDNzcuNzU0OCA4NC4zOTE4IDc3LjY2MjggODQuNjAwMyA3Ny42NTYgODQuODIwMlY4Ni4xOTk1Qzc3LjIxNCA4Ni4zMjg5IDc2LjgwODEgODYuNTU5OCA3Ni40NzA2IDg2Ljg3NEw3NS4yNjYyIDg2LjE4NTNDNzUuMDcyNCA4Ni4wNzQyIDc0Ljg0MjggODYuMDQ0IDc0LjYyNyA4Ni4xMDEzQzc0LjQxMTMgODYuMTU4NSA3NC4yMjY3IDg2LjI5ODYgNzQuMTEzIDg2LjQ5MTNDNzQuMDU3NiA4Ni41ODY0IDc0LjAyMTcgODYuNjkxNiA3NC4wMDcyIDg2LjgwMDdDNzMuOTkyOCA4Ni45MDk5IDc0IDg3LjAyMDkgNzQuMDI4OCA4Ny4xMjcxQzc0LjA1NzUgODcuMjMzNCA3NC4xMDcyIDg3LjMzMjkgNzQuMTc0NyA4Ny40MTk4Qzc0LjI0MjEgODcuNTA2NyA3NC4zMjYgODcuNTc5MiA3NC40MjE3IDg3LjYzMzJMNzUuNjI2NCA4OC4zMjE2Qzc1LjUyMDQgODguNzY2NiA3NS41MjEzIDg5LjIzMDUgNzUuNjI5IDg5LjY3NUw3NC40MjE3IDkwLjM2NDdDNzQuMzI2IDkwLjQxODcgNzQuMjQyMSA5MC40OTEyIDc0LjE3NDcgOTAuNTc4MUM3NC4xMDcyIDkwLjY2NSA3NC4wNTc1IDkwLjc2NDUgNzQuMDI4OCA5MC44NzA4Qzc0IDkwLjk3NzEgNzMuOTkyOCA5MS4wODggNzQuMDA3MiA5MS4xOTcyQzc0LjAyMTcgOTEuMzA2MyA3NC4wNTc2IDkxLjQxMTUgNzQuMTEzIDkxLjUwNjZDNzQuMjI2NyA5MS42OTkyIDc0LjQxMTMgOTEuODM5MiA3NC42MjcgOTEuODk2NUM3NC44NDI4IDkxLjk1MzcgNzUuMDcyNCA5MS45MjM2IDc1LjI2NjIgOTEuODEyNkw3Ni40NzIxIDkxLjEyMjlDNzYuODA2MyA5MS40NDA5IDc3LjIxMjggOTEuNjcyNiA3Ny42NTYyIDkxLjc5NzlWOTMuMTc5OEM3Ny42NjMxIDkzLjM5OTcgNzcuNzU1IDkzLjYwODIgNzcuOTEyNiA5My43NjEzQzc4LjA3MDEgOTMuOTE0NCA3OC4yODA3IDk0IDc4LjUgOTRDNzguNzE5NCA5NCA3OC45MzAyIDkzLjkxNDQgNzkuMDg3NyA5My43NjEzQzc5LjI0NTIgOTMuNjA4MiA3OS4zMzcgOTMuMzk5NyA3OS4zNDM5IDkzLjE3OThWOTEuNzk3NUM3OS43ODUzIDkxLjY2ODMgODAuMTkwNyA5MS40Mzc4IDgwLjUyNzggOTEuMTI0Mkw4MS43MzQxIDkxLjgxMzhDODEuOTI3OCA5MS45MjQ4IDgyLjE1NzMgOTEuOTU1IDgyLjM3MyA5MS44OTc3QzgyLjU4ODggOTEuODQwNSA4Mi43NzMzIDkxLjcwMDUgODIuODg3IDkxLjUwNzlDODIuOTQyNCA5MS40MTI4IDgyLjk3ODQgOTEuMzA3NiA4Mi45OTI4IDkxLjE5ODRDODMuMDA3MyA5MS4wODkyIDgyLjk5OTggOTAuOTc4MyA4Mi45NzExIDkwLjg3MkM4Mi45NDIzIDkwLjc2NTcgODIuODkyOSA5MC42NjYyIDgyLjgyNTQgOTAuNTc5M0M4Mi43NTc5IDkwLjQ5MjUgODIuNjczOCA5MC40MTk5IDgyLjU3ODEgOTAuMzY2Wk03Ny44NjY0IDkwLjA4NjFDNzcuNzIyOSA5MC4wMDUgNzcuNTk2OCA4OS44OTYxIDc3LjQ5NTYgODkuNzY1N0M3Ny4zOTQ0IDg5LjYzNTMgNzcuMzIwMiA4OS40ODYgNzcuMjc3MSA4OS4zMjY2Qzc3LjIzMzkgODkuMTY3MSA3Ny4yMjI4IDg5LjAwMDcgNzcuMjQ0MyA4OC44MzY5Qzc3LjI2NTggODguNjczMSA3Ny4zMTk3IDg4LjUxNTIgNzcuNDAyNiA4OC4zNzI0Qzc3LjU3MzUgODguMDg0IDc3Ljg1MDMgODcuODc0MyA3OC4xNzM2IDg3Ljc4ODNDNzguNDk3IDg3LjcwMjMgNzguODQxMSA4Ny43NDcgNzkuMTMyMSA4Ny45MTI2Qzc5LjI3NTYgODcuOTkzOCA3OS40MDE2IDg4LjEwMjcgNzkuNTAyOCA4OC4yMzMxQzc5LjYwNCA4OC4zNjM1IDc5LjY3ODIgODguNTEyNyA3OS43MjE0IDg4LjY3MjJDNzkuNzY0NSA4OC44MzE2IDc5Ljc3NTcgODguOTk4MSA3OS43NTQxIDg5LjE2MTlDNzkuNzMyNiA4OS4zMjU3IDc5LjY3ODcgODkuNDgzNiA3OS41OTU4IDg5LjYyNjNDNzkuNDI1IDg5LjkxNDkgNzkuMTQ4MiA5MC4xMjQ3IDc4LjgyNDggOTAuMjEwOEM3OC41MDE0IDkwLjI5NjkgNzguMTU3NCA5MC4yNTIzIDc3Ljg2NjQgOTAuMDg2N1Y5MC4wODYxWiIgZmlsbD0iIzg2QzNEQiIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIxLjJzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMS4ycyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8L2c+CjxnIGlkPSJSYWluZHJvcHMiPgo8cGF0aCBpZD0iUmFpbmRyb3AgMSIgZD0iTTUyIDg4VjkxIiBzdHJva2U9IiMwQTVBRDQiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAyMCIgZHVyPSIxcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IlJhaW5kcm9wIDIiIGQ9Ik02NCA4OFY5MSIgc3Ryb2tlPSIjMEE1QUQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwLjRzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMC40cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8cGF0aCBpZD0iUmFpbmRyb3AgMyIgZD0iTTc2IDg4VjkxIiBzdHJva2U9IiMwQTVBRDQiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBvcGFjaXR5PSIwIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAyMCIgZHVyPSIxcyIgYmVnaW49IjAuOHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAxIDEiLz48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjA7MTsxOzAiIGR1cj0iMXMiIGJlZ2luPSIwLjhzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg1OF85MDkwIiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF85MDkwIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+",snow:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InNub3ciIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4Xzg4NjApIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJDbG91ZHMiPgo8ZyBpZD0iQ2xvdWQiPgo8cGF0aCBpZD0iQ2xvdWRfMiIgZD0iTTU1LjI2MjMgNDguNDc0NkM2MC4xMjI3IDQwLjYxMTEgNzAuMjk3NSAzNy4zOCA3OC44MTUxIDQwLjk0MzRDODcuMzIxNCA0NC41MDIzIDkyLjEzOCA1NC4wMDI2IDg5LjkwMyA2Mi45NjQ4TDg5Ljc0MTggNjMuNjE0M0w5MC40MTA4IDYzLjU4NUM5Ny40MjAzIDYzLjI3OTEgMTAzLjUgNjguOTkxNyAxMDMuNSA3Ni4wMjgzQzEwMy41IDgyLjgzOTUgOTcuNzcxNyA4OC40OTk3IDkwLjk3NzIgODguNUgzNy45NTM3QzMxLjEyNzUgODguNTAxOCAyNS4yMDI5IDgzLjE3MDkgMjQuNTU5MiA3Ni4zNjA0QzIzLjkxNTggNjkuNTUxOCAyOC43MzY5IDYzLjIxMjQgMzUuNDQzIDYxLjk0NTNMMzUuOTI2NCA2MS44NTM1TDM1Ljg0MjQgNjEuMzY5MUMzNS4wMjU2IDU2LjYyMzkgMzcuMTI1OCA1MS43MTY4IDQxLjEwNTEgNDkuMDEyN0M0NS4wOTUxIDQ2LjMwMTQgNTAuNDQ1OSA0Ni4xNTM3IDU0LjU3OTcgNDguNjM5Nkw1NS4wMDI2IDQ4Ljg5NDVMNTUuMjYyMyA0OC40NzQ2WiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfODg2MCkiIHN0cm9rZT0iI0U2RUZGQyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+CjwvZz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTM7MCAwIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L2c+CjwvZz4KPGcgaWQ9IlByZWNpcGl0YXRpb24iPgo8ZyBpZD0iU25vd2ZsYWtlcyI+CjxwYXRoIGlkPSJTbm93Zmxha2UgMSIgZD0iTTUyLjU3ODEgOTAuMzY2TDUxLjM3MzUgODkuNjc3NUM1MS40Nzk0IDg5LjIzMjYgNTEuNDc4NiA4OC43Njg3IDUxLjM3MDggODguMzI0MUw1Mi41NzgxIDg3LjYzNDVDNTIuNjczOCA4Ny41ODA1IDUyLjc1NzcgODcuNTA3OSA1Mi44MjUyIDg3LjQyMUM1Mi44OTI2IDg3LjMzNDIgNTIuOTQyMyA4Ny4yMzQ3IDUyLjk3MTEgODcuMTI4NEM1Mi45OTk4IDg3LjAyMjEgNTMuMDA3MSA4Ni45MTEyIDUyLjk5MjYgODYuODAyQzUyLjk3ODIgODYuNjkyOCA1Mi45NDIyIDg2LjU4NzYgNTIuODg2OCA4Ni40OTI2QzUyLjc3MzIgODYuMjk5OCA1Mi41ODg2IDg2LjE1OTcgNTIuMzcyOCA4Ni4xMDI1QzUyLjE1NyA4Ni4wNDUyIDUxLjkyNzYgODYuMDc1NCA1MS43MzM5IDg2LjE4NjZMNTAuNTI3OCA4Ni44NzYzQzUwLjE5MzEgODYuNTU4NiA0OS43ODY4IDg2LjMyNjQgNDkuMzQzNyA4Ni4xOTk1Vjg0LjgyMDJDNDkuMzM2OCA4NC42MDAzIDQ5LjI0NSA4NC4zOTE4IDQ5LjA4NzUgODQuMjM4N0M0OC45MyA4NC4wODU2IDQ4LjcxOTIgODQgNDguNDk5OCA4NEM0OC4yODA1IDg0IDQ4LjA2OTkgODQuMDg1NiA0Ny45MTI0IDg0LjIzODdDNDcuNzU0OCA4NC4zOTE4IDQ3LjY2MjggODQuNjAwMyA0Ny42NTYgODQuODIwMlY4Ni4xOTk1QzQ3LjIxNCA4Ni4zMjg5IDQ2LjgwODEgODYuNTU5OCA0Ni40NzA2IDg2Ljg3NEw0NS4yNjYyIDg2LjE4NTNDNDUuMDcyNCA4Ni4wNzQyIDQ0Ljg0MjggODYuMDQ0IDQ0LjYyNyA4Ni4xMDEzQzQ0LjQxMTMgODYuMTU4NSA0NC4yMjY3IDg2LjI5ODYgNDQuMTEzIDg2LjQ5MTNDNDQuMDU3NiA4Ni41ODY0IDQ0LjAyMTcgODYuNjkxNiA0NC4wMDcyIDg2LjgwMDdDNDMuOTkyOCA4Ni45MDk5IDQ0IDg3LjAyMDkgNDQuMDI4OCA4Ny4xMjcxQzQ0LjA1NzUgODcuMjMzNCA0NC4xMDcyIDg3LjMzMjkgNDQuMTc0NyA4Ny40MTk4QzQ0LjI0MjEgODcuNTA2NyA0NC4zMjYgODcuNTc5MiA0NC40MjE3IDg3LjYzMzJMNDUuNjI2NCA4OC4zMjE2QzQ1LjUyMDQgODguNzY2NiA0NS41MjEzIDg5LjIzMDUgNDUuNjI5IDg5LjY3NUw0NC40MjE3IDkwLjM2NDdDNDQuMzI2IDkwLjQxODcgNDQuMjQyMSA5MC40OTEyIDQ0LjE3NDcgOTAuNTc4MUM0NC4xMDcyIDkwLjY2NSA0NC4wNTc1IDkwLjc2NDUgNDQuMDI4OCA5MC44NzA4QzQ0IDkwLjk3NzEgNDMuOTkyOCA5MS4wODggNDQuMDA3MiA5MS4xOTcyQzQ0LjAyMTcgOTEuMzA2MyA0NC4wNTc2IDkxLjQxMTUgNDQuMTEzIDkxLjUwNjZDNDQuMjI2NyA5MS42OTkyIDQ0LjQxMTMgOTEuODM5MiA0NC42MjcgOTEuODk2NUM0NC44NDI4IDkxLjk1MzcgNDUuMDcyNCA5MS45MjM2IDQ1LjI2NjIgOTEuODEyNkw0Ni40NzIxIDkxLjEyMjlDNDYuODA2MyA5MS40NDA5IDQ3LjIxMjggOTEuNjcyNiA0Ny42NTYyIDkxLjc5NzlWOTMuMTc5OEM0Ny42NjMxIDkzLjM5OTcgNDcuNzU1IDkzLjYwODIgNDcuOTEyNiA5My43NjEzQzQ4LjA3MDEgOTMuOTE0NCA0OC4yODA3IDk0IDQ4LjUgOTRDNDguNzE5NCA5NCA0OC45MzAyIDkzLjkxNDQgNDkuMDg3NyA5My43NjEzQzQ5LjI0NTIgOTMuNjA4MiA0OS4zMzcgOTMuMzk5NyA0OS4zNDM5IDkzLjE3OThWOTEuNzk3NUM0OS43ODUzIDkxLjY2ODMgNTAuMTkwNyA5MS40Mzc4IDUwLjUyNzggOTEuMTI0Mkw1MS43MzQxIDkxLjgxMzhDNTEuOTI3OCA5MS45MjQ4IDUyLjE1NzMgOTEuOTU1IDUyLjM3MyA5MS44OTc3QzUyLjU4ODggOTEuODQwNSA1Mi43NzMzIDkxLjcwMDUgNTIuODg3IDkxLjUwNzlDNTIuOTQyNCA5MS40MTI4IDUyLjk3ODQgOTEuMzA3NiA1Mi45OTI4IDkxLjE5ODRDNTMuMDA3MyA5MS4wODkyIDUyLjk5OTggOTAuOTc4MyA1Mi45NzExIDkwLjg3MkM1Mi45NDIzIDkwLjc2NTcgNTIuODkyOSA5MC42NjYyIDUyLjgyNTQgOTAuNTc5M0M1Mi43NTc5IDkwLjQ5MjUgNTIuNjczOCA5MC40MTk5IDUyLjU3ODEgOTAuMzY2Wk00Ny44NjY0IDkwLjA4NjFDNDcuNzIyOSA5MC4wMDUgNDcuNTk2OCA4OS44OTYxIDQ3LjQ5NTYgODkuNzY1N0M0Ny4zOTQ0IDg5LjYzNTMgNDcuMzIwMiA4OS40ODYgNDcuMjc3MSA4OS4zMjY2QzQ3LjIzMzkgODkuMTY3MSA0Ny4yMjI4IDg5LjAwMDcgNDcuMjQ0MyA4OC44MzY5QzQ3LjI2NTggODguNjczMSA0Ny4zMTk3IDg4LjUxNTIgNDcuNDAyNiA4OC4zNzI0QzQ3LjU3MzUgODguMDg0IDQ3Ljg1MDMgODcuODc0MyA0OC4xNzM2IDg3Ljc4ODNDNDguNDk3IDg3LjcwMjMgNDguODQxMSA4Ny43NDcgNDkuMTMyMSA4Ny45MTI2QzQ5LjI3NTYgODcuOTkzOCA0OS40MDE2IDg4LjEwMjcgNDkuNTAyOCA4OC4yMzMxQzQ5LjYwNCA4OC4zNjM1IDQ5LjY3ODIgODguNTEyNyA0OS43MjE0IDg4LjY3MjJDNDkuNzY0NSA4OC44MzE2IDQ5Ljc3NTcgODguOTk4MSA0OS43NTQxIDg5LjE2MTlDNDkuNzMyNiA4OS4zMjU3IDQ5LjY3ODcgODkuNDgzNiA0OS41OTU4IDg5LjYyNjNDNDkuNDI1IDg5LjkxNDkgNDkuMTQ4MiA5MC4xMjQ3IDQ4LjgyNDggOTAuMjEwOEM0OC41MDE0IDkwLjI5NjkgNDguMTU3NCA5MC4yNTIzIDQ3Ljg2NjQgOTAuMDg2N1Y5MC4wODYxWiIgZmlsbD0iIzg2QzNEQiIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwLjJzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMC4ycyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8cGF0aCBpZD0iU25vd2ZsYWtlIDIiIGQ9Ik02Ny41NzgxIDkwLjM2Nkw2Ni4zNzM1IDg5LjY3NzVDNjYuNDc5NCA4OS4yMzI2IDY2LjQ3ODYgODguNzY4NyA2Ni4zNzA4IDg4LjMyNDFMNjcuNTc4MSA4Ny42MzQ1QzY3LjY3MzggODcuNTgwNSA2Ny43NTc3IDg3LjUwNzkgNjcuODI1MiA4Ny40MjFDNjcuODkyNiA4Ny4zMzQyIDY3Ljk0MjMgODcuMjM0NyA2Ny45NzExIDg3LjEyODRDNjcuOTk5OCA4Ny4wMjIxIDY4LjAwNzEgODYuOTExMiA2Ny45OTI2IDg2LjgwMkM2Ny45NzgyIDg2LjY5MjggNjcuOTQyMiA4Ni41ODc2IDY3Ljg4NjggODYuNDkyNkM2Ny43NzMyIDg2LjI5OTggNjcuNTg4NiA4Ni4xNTk3IDY3LjM3MjggODYuMTAyNUM2Ny4xNTcgODYuMDQ1MiA2Ni45Mjc2IDg2LjA3NTQgNjYuNzMzOSA4Ni4xODY2TDY1LjUyNzggODYuODc2M0M2NS4xOTMxIDg2LjU1ODYgNjQuNzg2OCA4Ni4zMjY0IDY0LjM0MzcgODYuMTk5NVY4NC44MjAyQzY0LjMzNjggODQuNjAwMyA2NC4yNDUgODQuMzkxOCA2NC4wODc1IDg0LjIzODdDNjMuOTMgODQuMDg1NiA2My43MTkyIDg0IDYzLjQ5OTggODRDNjMuMjgwNSA4NCA2My4wNjk5IDg0LjA4NTYgNjIuOTEyNCA4NC4yMzg3QzYyLjc1NDggODQuMzkxOCA2Mi42NjI4IDg0LjYwMDMgNjIuNjU2IDg0LjgyMDJWODYuMTk5NUM2Mi4yMTQgODYuMzI4OSA2MS44MDgxIDg2LjU1OTggNjEuNDcwNiA4Ni44NzRMNjAuMjY2MiA4Ni4xODUzQzYwLjA3MjQgODYuMDc0MiA1OS44NDI4IDg2LjA0NCA1OS42MjcgODYuMTAxM0M1OS40MTEzIDg2LjE1ODUgNTkuMjI2NyA4Ni4yOTg2IDU5LjExMyA4Ni40OTEzQzU5LjA1NzYgODYuNTg2NCA1OS4wMjE3IDg2LjY5MTYgNTkuMDA3MiA4Ni44MDA3QzU4Ljk5MjggODYuOTA5OSA1OSA4Ny4wMjA5IDU5LjAyODggODcuMTI3MUM1OS4wNTc1IDg3LjIzMzQgNTkuMTA3MiA4Ny4zMzI5IDU5LjE3NDcgODcuNDE5OEM1OS4yNDIxIDg3LjUwNjcgNTkuMzI2IDg3LjU3OTIgNTkuNDIxNyA4Ny42MzMyTDYwLjYyNjQgODguMzIxNkM2MC41MjA0IDg4Ljc2NjYgNjAuNTIxMyA4OS4yMzA1IDYwLjYyOSA4OS42NzVMNTkuNDIxNyA5MC4zNjQ3QzU5LjMyNiA5MC40MTg3IDU5LjI0MjEgOTAuNDkxMiA1OS4xNzQ3IDkwLjU3ODFDNTkuMTA3MiA5MC42NjUgNTkuMDU3NSA5MC43NjQ1IDU5LjAyODggOTAuODcwOEM1OSA5MC45NzcxIDU4Ljk5MjggOTEuMDg4IDU5LjAwNzIgOTEuMTk3MkM1OS4wMjE3IDkxLjMwNjMgNTkuMDU3NiA5MS40MTE1IDU5LjExMyA5MS41MDY2QzU5LjIyNjcgOTEuNjk5MiA1OS40MTEzIDkxLjgzOTIgNTkuNjI3IDkxLjg5NjVDNTkuODQyOCA5MS45NTM3IDYwLjA3MjQgOTEuOTIzNiA2MC4yNjYyIDkxLjgxMjZMNjEuNDcyMSA5MS4xMjI5QzYxLjgwNjMgOTEuNDQwOSA2Mi4yMTI4IDkxLjY3MjYgNjIuNjU2MiA5MS43OTc5VjkzLjE3OThDNjIuNjYzMSA5My4zOTk3IDYyLjc1NSA5My42MDgyIDYyLjkxMjYgOTMuNzYxM0M2My4wNzAxIDkzLjkxNDQgNjMuMjgwNyA5NCA2My41IDk0QzYzLjcxOTQgOTQgNjMuOTMwMiA5My45MTQ0IDY0LjA4NzcgOTMuNzYxM0M2NC4yNDUyIDkzLjYwODIgNjQuMzM3IDkzLjM5OTcgNjQuMzQzOSA5My4xNzk4VjkxLjc5NzVDNjQuNzg1MyA5MS42NjgzIDY1LjE5MDcgOTEuNDM3OCA2NS41Mjc4IDkxLjEyNDJMNjYuNzM0MSA5MS44MTM4QzY2LjkyNzggOTEuOTI0OCA2Ny4xNTczIDkxLjk1NSA2Ny4zNzMgOTEuODk3N0M2Ny41ODg4IDkxLjg0MDUgNjcuNzczMyA5MS43MDA1IDY3Ljg4NyA5MS41MDc5QzY3Ljk0MjQgOTEuNDEyOCA2Ny45Nzg0IDkxLjMwNzYgNjcuOTkyOCA5MS4xOTg0QzY4LjAwNzMgOTEuMDg5MiA2Ny45OTk4IDkwLjk3ODMgNjcuOTcxMSA5MC44NzJDNjcuOTQyMyA5MC43NjU3IDY3Ljg5MjkgOTAuNjY2MiA2Ny44MjU0IDkwLjU3OTNDNjcuNzU3OSA5MC40OTI1IDY3LjY3MzggOTAuNDE5OSA2Ny41NzgxIDkwLjM2NlpNNjIuODY2NCA5MC4wODYxQzYyLjcyMjkgOTAuMDA1IDYyLjU5NjggODkuODk2MSA2Mi40OTU2IDg5Ljc2NTdDNjIuMzk0NCA4OS42MzUzIDYyLjMyMDIgODkuNDg2IDYyLjI3NzEgODkuMzI2NkM2Mi4yMzM5IDg5LjE2NzEgNjIuMjIyOCA4OS4wMDA3IDYyLjI0NDMgODguODM2OUM2Mi4yNjU4IDg4LjY3MzEgNjIuMzE5NyA4OC41MTUyIDYyLjQwMjYgODguMzcyNEM2Mi41NzM1IDg4LjA4NCA2Mi44NTAzIDg3Ljg3NDMgNjMuMTczNiA4Ny43ODgzQzYzLjQ5NyA4Ny43MDIzIDYzLjg0MTEgODcuNzQ3IDY0LjEzMjEgODcuOTEyNkM2NC4yNzU2IDg3Ljk5MzggNjQuNDAxNiA4OC4xMDI3IDY0LjUwMjggODguMjMzMUM2NC42MDQgODguMzYzNSA2NC42NzgyIDg4LjUxMjcgNjQuNzIxNCA4OC42NzIyQzY0Ljc2NDUgODguODMxNiA2NC43NzU3IDg4Ljk5ODEgNjQuNzU0MSA4OS4xNjE5QzY0LjczMjYgODkuMzI1NyA2NC42Nzg3IDg5LjQ4MzYgNjQuNTk1OCA4OS42MjYzQzY0LjQyNSA4OS45MTQ5IDY0LjE0ODIgOTAuMTI0NyA2My44MjQ4IDkwLjIxMDhDNjMuNTAxNCA5MC4yOTY5IDYzLjE1NzQgOTAuMjUyMyA2Mi44NjY0IDkwLjA4NjdWOTAuMDg2MVoiIGZpbGw9IiM4NkMzREIiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC43cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuN3MiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IlNub3dmbGFrZSAzIiBkPSJNODIuNTc4MSA5MC4zNjZMODEuMzczNSA4OS42Nzc1QzgxLjQ3OTQgODkuMjMyNiA4MS40Nzg2IDg4Ljc2ODcgODEuMzcwOCA4OC4zMjQxTDgyLjU3ODEgODcuNjM0NUM4Mi42NzM4IDg3LjU4MDUgODIuNzU3NyA4Ny41MDc5IDgyLjgyNTIgODcuNDIxQzgyLjg5MjYgODcuMzM0MiA4Mi45NDIzIDg3LjIzNDcgODIuOTcxMSA4Ny4xMjg0QzgyLjk5OTggODcuMDIyMSA4My4wMDcxIDg2LjkxMTIgODIuOTkyNiA4Ni44MDJDODIuOTc4MiA4Ni42OTI4IDgyLjk0MjIgODYuNTg3NiA4Mi44ODY4IDg2LjQ5MjZDODIuNzczMiA4Ni4yOTk4IDgyLjU4ODYgODYuMTU5NyA4Mi4zNzI4IDg2LjEwMjVDODIuMTU3IDg2LjA0NTIgODEuOTI3NiA4Ni4wNzU0IDgxLjczMzkgODYuMTg2Nkw4MC41Mjc4IDg2Ljg3NjNDODAuMTkzMSA4Ni41NTg2IDc5Ljc4NjggODYuMzI2NCA3OS4zNDM3IDg2LjE5OTVWODQuODIwMkM3OS4zMzY4IDg0LjYwMDMgNzkuMjQ1IDg0LjM5MTggNzkuMDg3NSA4NC4yMzg3Qzc4LjkzIDg0LjA4NTYgNzguNzE5MiA4NCA3OC40OTk4IDg0Qzc4LjI4MDUgODQgNzguMDY5OSA4NC4wODU2IDc3LjkxMjQgODQuMjM4N0M3Ny43NTQ4IDg0LjM5MTggNzcuNjYyOCA4NC42MDAzIDc3LjY1NiA4NC44MjAyVjg2LjE5OTVDNzcuMjE0IDg2LjMyODkgNzYuODA4MSA4Ni41NTk4IDc2LjQ3MDYgODYuODc0TDc1LjI2NjIgODYuMTg1M0M3NS4wNzI0IDg2LjA3NDIgNzQuODQyOCA4Ni4wNDQgNzQuNjI3IDg2LjEwMTNDNzQuNDExMyA4Ni4xNTg1IDc0LjIyNjcgODYuMjk4NiA3NC4xMTMgODYuNDkxM0M3NC4wNTc2IDg2LjU4NjQgNzQuMDIxNyA4Ni42OTE2IDc0LjAwNzIgODYuODAwN0M3My45OTI4IDg2LjkwOTkgNzQgODcuMDIwOSA3NC4wMjg4IDg3LjEyNzFDNzQuMDU3NSA4Ny4yMzM0IDc0LjEwNzIgODcuMzMyOSA3NC4xNzQ3IDg3LjQxOThDNzQuMjQyMSA4Ny41MDY3IDc0LjMyNiA4Ny41NzkyIDc0LjQyMTcgODcuNjMzMkw3NS42MjY0IDg4LjMyMTZDNzUuNTIwNCA4OC43NjY2IDc1LjUyMTMgODkuMjMwNSA3NS42MjkgODkuNjc1TDc0LjQyMTcgOTAuMzY0N0M3NC4zMjYgOTAuNDE4NyA3NC4yNDIxIDkwLjQ5MTIgNzQuMTc0NyA5MC41NzgxQzc0LjEwNzIgOTAuNjY1IDc0LjA1NzUgOTAuNzY0NSA3NC4wMjg4IDkwLjg3MDhDNzQgOTAuOTc3MSA3My45OTI4IDkxLjA4OCA3NC4wMDcyIDkxLjE5NzJDNzQuMDIxNyA5MS4zMDYzIDc0LjA1NzYgOTEuNDExNSA3NC4xMTMgOTEuNTA2NkM3NC4yMjY3IDkxLjY5OTIgNzQuNDExMyA5MS44MzkyIDc0LjYyNyA5MS44OTY1Qzc0Ljg0MjggOTEuOTUzNyA3NS4wNzI0IDkxLjkyMzYgNzUuMjY2MiA5MS44MTI2TDc2LjQ3MjEgOTEuMTIyOUM3Ni44MDYzIDkxLjQ0MDkgNzcuMjEyOCA5MS42NzI2IDc3LjY1NjIgOTEuNzk3OVY5My4xNzk4Qzc3LjY2MzEgOTMuMzk5NyA3Ny43NTUgOTMuNjA4MiA3Ny45MTI2IDkzLjc2MTNDNzguMDcwMSA5My45MTQ0IDc4LjI4MDcgOTQgNzguNSA5NEM3OC43MTk0IDk0IDc4LjkzMDIgOTMuOTE0NCA3OS4wODc3IDkzLjc2MTNDNzkuMjQ1MiA5My42MDgyIDc5LjMzNyA5My4zOTk3IDc5LjM0MzkgOTMuMTc5OFY5MS43OTc1Qzc5Ljc4NTMgOTEuNjY4MyA4MC4xOTA3IDkxLjQzNzggODAuNTI3OCA5MS4xMjQyTDgxLjczNDEgOTEuODEzOEM4MS45Mjc4IDkxLjkyNDggODIuMTU3MyA5MS45NTUgODIuMzczIDkxLjg5NzdDODIuNTg4OCA5MS44NDA1IDgyLjc3MzMgOTEuNzAwNSA4Mi44ODcgOTEuNTA3OUM4Mi45NDI0IDkxLjQxMjggODIuOTc4NCA5MS4zMDc2IDgyLjk5MjggOTEuMTk4NEM4My4wMDczIDkxLjA4OTIgODIuOTk5OCA5MC45NzgzIDgyLjk3MTEgOTAuODcyQzgyLjk0MjMgOTAuNzY1NyA4Mi44OTI5IDkwLjY2NjIgODIuODI1NCA5MC41NzkzQzgyLjc1NzkgOTAuNDkyNSA4Mi42NzM4IDkwLjQxOTkgODIuNTc4MSA5MC4zNjZaTTc3Ljg2NjQgOTAuMDg2MUM3Ny43MjI5IDkwLjAwNSA3Ny41OTY4IDg5Ljg5NjEgNzcuNDk1NiA4OS43NjU3Qzc3LjM5NDQgODkuNjM1MyA3Ny4zMjAyIDg5LjQ4NiA3Ny4yNzcxIDg5LjMyNjZDNzcuMjMzOSA4OS4xNjcxIDc3LjIyMjggODkuMDAwNyA3Ny4yNDQzIDg4LjgzNjlDNzcuMjY1OCA4OC42NzMxIDc3LjMxOTcgODguNTE1MiA3Ny40MDI2IDg4LjM3MjRDNzcuNTczNSA4OC4wODQgNzcuODUwMyA4Ny44NzQzIDc4LjE3MzYgODcuNzg4M0M3OC40OTcgODcuNzAyMyA3OC44NDExIDg3Ljc0NyA3OS4xMzIxIDg3LjkxMjZDNzkuMjc1NiA4Ny45OTM4IDc5LjQwMTYgODguMTAyNyA3OS41MDI4IDg4LjIzMzFDNzkuNjA0IDg4LjM2MzUgNzkuNjc4MiA4OC41MTI3IDc5LjcyMTQgODguNjcyMkM3OS43NjQ1IDg4LjgzMTYgNzkuNzc1NyA4OC45OTgxIDc5Ljc1NDEgODkuMTYxOUM3OS43MzI2IDg5LjMyNTcgNzkuNjc4NyA4OS40ODM2IDc5LjU5NTggODkuNjI2M0M3OS40MjUgODkuOTE0OSA3OS4xNDgyIDkwLjEyNDcgNzguODI0OCA5MC4yMTA4Qzc4LjUwMTQgOTAuMjk2OSA3OC4xNTc0IDkwLjI1MjMgNzcuODY2NCA5MC4wODY3VjkwLjA4NjFaIiBmaWxsPSIjODZDM0RCIiBvcGFjaXR5PSIwIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAyMCIgZHVyPSIxcyIgYmVnaW49IjEuMnMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAxIDEiLz48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjA7MTsxOzAiIGR1cj0iMXMiIGJlZ2luPSIxLjJzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg1OF84ODYwIiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF84ODYwIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+","sun-hot":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InN1bi1ob3QiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODc4XzQ2NzMpIj4KPGcgaWQ9Ik1hc2sgZ3JvdXAiPgo8bWFzayBpZD0ibWFzazBfMTg3OF80NjczIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+CjxwYXRoIGlkPSJNYXNrIiBkPSJNMCAwSDEyOEwwIDEyOFYwWiIgZmlsbD0iYmxhY2siLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzE4NzhfNDY3MykiPgo8ZyBpZD0iU3VuIj4KPGNpcmNsZSBpZD0iQ29yZSIgY3g9IjY0IiBjeT0iNjQiIHI9IjE5LjUiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODc4XzQ2NzMpIiBzdHJva2U9IiNGOEFGMTgiLz4KPGcgaWQ9IlJheXMiPgo8cGF0aCBkPSJNNjEgMTlDNjEgMTcuMzQzMSA2Mi4zNDMxIDE2IDY0IDE2QzY1LjY1NjggMTYgNjcgMTcuMzQzMSA2NyAxOVYzM0M2NyAzNC42NTY5IDY1LjY1NjggMzYgNjQgMzZDNjIuMzQzMSAzNiA2MSAzNC42NTY5IDYxIDMzVjE5WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNOTMuNjk4NSAzMC4wNTg5Qzk0Ljg3IDI4Ljg4NzMgOTYuNzY5NiAyOC44ODczIDk3Ljk0MTEgMzAuMDU4OUM5OS4xMTI3IDMxLjIzMDQgOTkuMTEyNyAzMy4xMjk5IDk3Ljk0MTEgMzQuMzAxNUw4OC4wNDE2IDQ0LjIwMUM4Ni44NzAxIDQ1LjM3MjYgODQuOTcwNiA0NS4zNzI2IDgzLjc5OSA0NC4yMDFDODIuNjI3NCA0My4wMjk0IDgyLjYyNzQgNDEuMTI5OSA4My43OTkgMzkuOTU4NEw5My42OTg1IDMwLjA1ODlaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik0xMDkgNjFDMTEwLjY1NyA2MSAxMTIgNjIuMzQzMiAxMTIgNjRDMTEyIDY1LjY1NjkgMTEwLjY1NyA2NyAxMDkgNjdIOTVDOTMuMzQzMSA2NyA5MiA2NS42NTY5IDkyIDY0QzkyIDYyLjM0MzIgOTMuMzQzMSA2MSA5NSA2MUgxMDlaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik05Ny45NDExIDkzLjY5ODVDOTkuMTEyNyA5NC44NzAxIDk5LjExMjcgOTYuNzY5NiA5Ny45NDExIDk3Ljk0MTFDOTYuNzY5NiA5OS4xMTI3IDk0Ljg3MDEgOTkuMTEyNyA5My42OTg1IDk3Ljk0MTFMODMuNzk5IDg4LjA0MTZDODIuNjI3NCA4Ni44NzAxIDgyLjYyNzQgODQuOTcwNiA4My43OTkgODMuNzk5Qzg0Ljk3MDYgODIuNjI3NCA4Ni44NzAxIDgyLjYyNzQgODguMDQxNiA4My43OTlMOTcuOTQxMSA5My42OTg1WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNNjEgOTVDNjEgOTMuMzQzMSA2Mi4zNDMxIDkyIDY0IDkyQzY1LjY1NjggOTIgNjcgOTMuMzQzMSA2NyA5NVYxMDlDNjcgMTEwLjY1NyA2NS42NTY4IDExMiA2NCAxMTJDNjIuMzQzMSAxMTIgNjEgMTEwLjY1NyA2MSAxMDlWOTVaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik0zOS45NTg0IDgzLjc5OUM0MS4xMjk5IDgyLjYyNzQgNDMuMDI5NCA4Mi42Mjc0IDQ0LjIwMSA4My43OTlDNDUuMzcyNiA4NC45NzA2IDQ1LjM3MjYgODYuODcwMSA0NC4yMDEgODguMDQxNkwzNC4zMDE1IDk3Ljk0MTFDMzMuMTI5OSA5OS4xMTI3IDMxLjIzMDQgOTkuMTEyNyAzMC4wNTg5IDk3Ljk0MTFDMjguODg3MyA5Ni43Njk2IDI4Ljg4NzMgOTQuODcgMzAuMDU4OSA5My42OTg1TDM5Ljk1ODQgODMuNzk5WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNMzMgNjFDMzQuNjU2OSA2MSAzNiA2Mi4zNDMxIDM2IDY0QzM2IDY1LjY1NjggMzQuNjU2OSA2NyAzMyA2N0gxOUMxNy4zNDMxIDY3IDE2IDY1LjY1NjggMTYgNjRDMTYgNjIuMzQzMSAxNy4zNDMxIDYxIDE5IDYxSDMzWiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNNDQuMjAxIDM5Ljk1ODRDNDUuMzcyNiA0MS4xMjk5IDQ1LjM3MjYgNDMuMDI5NCA0NC4yMDEgNDQuMjAxQzQzLjAyOTQgNDUuMzcyNiA0MS4xMjk5IDQ1LjM3MjYgMzkuOTU4NCA0NC4yMDFMMzAuMDU4OSAzNC4zMDE1QzI4Ljg4NzMgMzMuMTI5OSAyOC44ODczIDMxLjIzMDUgMzAuMDU4OSAzMC4wNTg5QzMxLjIzMDUgMjguODg3MyAzMy4xMjk5IDI4Ljg4NzMgMzQuMzAxNSAzMC4wNTg5TDQ0LjIwMSAzOS45NTg0WiIgZmlsbD0iI0Y4QUYxOCIvPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InJvdGF0ZSIgdmFsdWVzPSIwIDY0LjAgNjQuMDszNjAgNjQuMCA2NC4wIiBkdXI9IjZzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIi8+PC9nPgo8L2c+CjwvZz4KPC9nPgo8cGF0aCBpZD0icGF0aCIgZD0iTTQ3LjEwNDggOTYuMzk1MkM0NS42MzE3IDkyLjIxMTUgNDYuOTg3IDkwLjg1NjIgNTEuMTcwNyA5Mi4zMjk0QzU1LjM1NDQgOTMuODAyNSA1Ni43MDk3IDkyLjQ0NzIgNTUuMjM2NSA4OC4yNjM1QzUzLjc2MzQgODQuMDc5OCA1NS4xMTg3IDgyLjcyNDUgNTkuMzAyNCA4NC4xOTc3QzYzLjQ4NjEgODUuNjcwOCA2NC44NDE0IDg0LjMxNTUgNjMuMzY4MyA4MC4xMzE4QzYxLjg5NTEgNzUuOTQ4MSA2My4yNTA0IDc0LjU5MjggNjcuNDM0MSA3Ni4wNjU5QzcxLjYxNzkgNzcuNTM5MSA3Mi45NzMxIDc2LjE4MzggNzEuNSA3Mi4wMDAxQzcwLjAyNjkgNjcuODE2MyA3MS4zODIyIDY2LjQ2MTEgNzUuNTY1OSA2Ny45MzQyQzc5Ljc0OTYgNjkuNDA3MyA4MS4xMDQ5IDY4LjA1MiA3OS42MzE3IDYzLjg2ODNDNzguMTU4NiA1OS42ODQ2IDc5LjUxMzkgNTguMzI5MyA4My42OTc2IDU5LjgwMjVDODcuODgxMyA2MS4yNzU2IDg5LjIzNjYgNTkuOTIwMyA4Ny43NjM1IDU1LjczNjZDODYuMjkwMyA1MS41NTI5IDg3LjY0NTYgNTAuMTk3NiA5MS44MjkzIDUxLjY3MDdDOTYuMDEzIDUzLjE0MzkgOTcuMzY4MyA1MS43ODg2IDk1Ljg5NTIgNDcuNjA0OSIgc3Ryb2tlPSIjRTJFOEYwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8cGF0aCBpZD0icGF0aF8yIiBkPSJNNjIuMTA0OCA5Ni4zOTUyQzYwLjYzMTcgOTIuMjExNSA2MS45ODcgOTAuODU2MiA2Ni4xNzA3IDkyLjMyOTRDNzAuMzU0NCA5My44MDI1IDcxLjcwOTcgOTIuNDQ3MiA3MC4yMzY1IDg4LjI2MzVDNjguNzYzNCA4NC4wNzk4IDcwLjExODcgODIuNzI0NSA3NC4zMDI0IDg0LjE5NzdDNzguNDg2MSA4NS42NzA4IDc5Ljg0MTQgODQuMzE1NSA3OC4zNjgzIDgwLjEzMThDNzYuODk1MSA3NS45NDgxIDc4LjI1MDQgNzQuNTkyOCA4Mi40MzQxIDc2LjA2NTlDODYuNjE3OSA3Ny41MzkxIDg3Ljk3MzEgNzYuMTgzOCA4Ni41IDcyLjAwMDFDODUuMDI2OSA2Ny44MTYzIDg2LjM4MjIgNjYuNDYxMSA5MC41NjU5IDY3LjkzNDJDOTQuNzQ5NiA2OS40MDczIDk2LjEwNDkgNjguMDUyIDk0LjYzMTcgNjMuODY4M0M5My4xNTg2IDU5LjY4NDYgOTQuNTEzOSA1OC4zMjkzIDk4LjY5NzYgNTkuODAyNUMxMDIuODgxIDYxLjI3NTYgMTA0LjIzNyA1OS45MjAzIDEwMi43NjMgNTUuNzM2NkMxMDEuMjkgNTEuNTUyOSAxMDIuNjQ2IDUwLjE5NzYgMTA2LjgyOSA1MS42NzA3QzExMS4wMTMgNTMuMTQzOSAxMTIuMzY4IDUxLjc4ODYgMTEwLjg5NSA0Ny42MDQ5IiBzdHJva2U9IiNFMkU4RjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODc4XzQ2NzMiIHgxPSI2NCIgeTE9IjQ0IiB4Mj0iNjQiIHkyPSI4NCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRkJCRjI0Ii8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0Y4QUYxOCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NzhfNDY3MyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPg==","thermometer-colder":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InRoZXJtb21ldGVyLWNvbGRlciIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4NDRfMTU2NzMpIj4KPGcgaWQ9IlRoZXJtb21ldGVyIE1lcmN1cnkiPgo8Y2lyY2xlIGlkPSJSZXNlcnZvaXIiIGN4PSI2NCIgY3k9IjgzIiByPSI5IiBmaWxsPSIjMjU2M0VCIi8+CjxyZWN0IGlkPSJWYWx1ZSIgeD0iNjEiIHk9IjUwIiB3aWR0aD0iNiIgaGVpZ2h0PSIyOSIgcng9IjMiIGZpbGw9IiMyNTYzRUIiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0yOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9yZWN0Pgo8L2c+CjxnIGlkPSJUaGVybW9tZXRlciBHbGFzcyI+CjxwYXRoIGlkPSJHbGFzcyIgZD0iTTUwLjUgODMuMTkxNEM1MC40OTUyIDgxLjA1NjYgNTEuMDE3NSA3OC45NTEgNTIuMDIzNCA3Ny4wNTE4QzUzLjAyOTQgNzUuMTUyNSA1NC40OTAxIDczLjUxNCA1Ni4yODQxIDcyLjI3NTRDNTYuNDE5MiA3Mi4xODIxIDU2LjQ5OTkgNzIuMDI4NCA1Ni41IDcxLjg2NDNWMzguNzc5M0M1Ni41IDM2Ljg1MzQgNTcuMjg2NCAzNS4wMDI5IDU4LjY5MTQgMzMuNjM2N0M2MC4wOTY5IDMyLjI3IDYyLjAwNjQgMzEuNSA2NCAzMS41QzY1Ljk5MzUgMzEuNSA2Ny45MDMgMzIuMjcgNjkuMzA4NiAzMy42MzY3QzcwLjcxMzYgMzUuMDAyOSA3MS41IDM2Ljg1MzQgNzEuNSAzOC43NzkzVjQyLjA0NjlINjVDNjQuNzIzOSA0Mi4wNDY5IDY0LjUgNDIuMjcwOCA2NC41IDQyLjU0NjlDNjQuNSA0Mi44MjMgNjQuNzIzOCA0My4wNDY5IDY1IDQzLjA0NjlINzEuNVY0OS44MjYySDY1QzY0LjcyMzggNDkuODI2MiA2NC41IDUwLjA1IDY0LjUgNTAuMzI2MkM2NC41MDAxIDUwLjYwMjIgNjQuNzIzOSA1MC44MjYyIDY1IDUwLjgyNjJINzEuNVY1Ny42MDQ1SDY1QzY0LjcyNCA1Ny42MDQ1IDY0LjUwMDIgNTcuODI4NiA2NC41IDU4LjEwNDVDNjQuNSA1OC4zODA2IDY0LjcyMzggNTguNjA0NSA2NSA1OC42MDQ1SDcxLjVWNzEuODM5OEM3MS41IDcyLjAwNCA3MS41ODA3IDcyLjE1NzYgNzEuNzE1OCA3Mi4yNTFDNzMuNTEzMiA3My40OTE5IDc0Ljk3NjMgNzUuMTM0NCA3NS45ODI0IDc3LjAzODFDNzYuOTg4NCA3OC45NDE2IDc3LjUwODYgODEuMDUxOCA3Ny41IDgzLjE5MDRWODMuMTkyNEM3Ny40OTk5IDkwLjU0MzEgNzEuNDgwMSA5Ni41IDY0IDk2LjVDNTYuNTE5OSA5Ni41IDUwLjUgOTAuNTQzMSA1MC41IDgzLjE5MjRWODMuMTkxNFoiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODQ0XzE1NjczKSIgc3Ryb2tlPSIjQkZEQkZFIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPGcgaWQ9IkFycm93cyI+CjxwYXRoIGlkPSJBcnJvdyAzIiBkPSJNOTIuNjY3OCA0NS4wMDI5QzkyLjMxNzUgNDUuMDAxMSA5MS45OCA0NS4xNDAzIDkxLjcyNTMgNDUuMzkxNkw4Ni4wMDEyIDUxLjA4NDFMODAuMjc2MSA0NS4zODg5QzgwLjAyMDQgNDUuMTM5IDc5LjY4MzQgNDUgNzkuMzMzMyA0NUM3OC45ODMyIDQ1IDc4LjY0NjIgNDUuMTM5IDc4LjM5MDUgNDUuMzg4OUM3OC4yNjczIDQ1LjUwODggNzguMTY5IDQ1LjY1NCA3OC4xMDE5IDQ1LjgxNTNDNzguMDM0NyA0NS45NzY3IDc4IDQ2LjE1MDcgNzggNDYuMzI2N0M3OCA0Ni41MDI2IDc4LjAzNDcgNDYuNjc2NyA3OC4xMDE5IDQ2LjgzODFDNzguMTY5IDQ2Ljk5OTQgNzguMjY3MyA0Ny4xNDQ2IDc4LjM5MDUgNDcuMjY0Nkw4NS4wNTcxIDUzLjg5N0M4NS4zMTI4IDU0LjE0NjkgODUuNjQ5OSA1NC4yODU5IDg2IDU0LjI4NTlDODYuMzUwMSA1NC4yODU5IDg2LjY4NzEgNTQuMTQ2OSA4Ni45NDI4IDUzLjg5N0w5My42MDk0IDQ3LjI2NDZDOTMuNzMyNyA0Ny4xNDQ2IDkzLjgzMDkgNDYuOTk5NCA5My44OTgxIDQ2LjgzODFDOTMuOTY1MyA0Ni42NzY3IDkzLjk5OTkgNDYuNTAyNiA5My45OTk5IDQ2LjMyNjdDOTMuOTk5OSA0Ni4xNTA3IDkzLjk2NTMgNDUuOTc2NyA5My44OTgxIDQ1LjgxNTNDOTMuODMwOSA0NS42NTQgOTMuNzMyNyA0NS41MDg4IDkzLjYwOTQgNDUuMzg4OUM5My4zNTQ2IDQ1LjEzODggOTMuMDE3NSA0NS4wMDA2IDkyLjY2NzggNDUuMDAyOVoiIGZpbGw9IiMyNTYzRUIiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC00OzAgMCIgZHVyPSIycyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9wYXRoPgo8cGF0aCBpZD0iQXJyb3cgMiIgZD0iTTkyLjY2NzggNTMuMzZDOTIuMzE3NSA1My4zNTgzIDkxLjk4IDUzLjQ5NzUgOTEuNzI1MyA1My43NDg4TDg2LjAwMTIgNTkuNDQxM0w4MC4yNzYxIDUzLjc0NkM4MC4wMjA0IDUzLjQ5NjIgNzkuNjgzNCA1My4zNTcyIDc5LjMzMzMgNTMuMzU3MkM3OC45ODMyIDUzLjM1NzIgNzguNjQ2MiA1My40OTYyIDc4LjM5MDUgNTMuNzQ2Qzc4LjI2NzMgNTMuODY2IDc4LjE2OSA1NC4wMTEyIDc4LjEwMTkgNTQuMTcyNUM3OC4wMzQ3IDU0LjMzMzkgNzggNTQuNTA3OSA3OCA1NC42ODM5Qzc4IDU0Ljg1OTggNzguMDM0NyA1NS4wMzM5IDc4LjEwMTkgNTUuMTk1MkM3OC4xNjkgNTUuMzU2NiA3OC4yNjczIDU1LjUwMTggNzguMzkwNSA1NS42MjE3TDg1LjA1NzEgNjIuMjU0MkM4NS4zMTI4IDYyLjUwNDEgODUuNjQ5OSA2Mi42NDMxIDg2IDYyLjY0MzFDODYuMzUwMSA2Mi42NDMxIDg2LjY4NzEgNjIuNTA0MSA4Ni45NDI4IDYyLjI1NDJMOTMuNjA5NCA1NS42MjE3QzkzLjczMjcgNTUuNTAxOCA5My44MzA5IDU1LjM1NjYgOTMuODk4MSA1NS4xOTUyQzkzLjk2NTMgNTUuMDMzOSA5My45OTk5IDU0Ljg1OTggOTMuOTk5OSA1NC42ODM5QzkzLjk5OTkgNTQuNTA3OSA5My45NjUzIDU0LjMzMzkgOTMuODk4MSA1NC4xNzI1QzkzLjgzMDkgNTQuMDExMiA5My43MzI3IDUzLjg2NiA5My42MDk0IDUzLjc0NkM5My4zNTQ2IDUzLjQ5NiA5My4wMTc1IDUzLjM1NzggOTIuNjY3OCA1My4zNloiIGZpbGw9IiMyNTYzRUIiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC00OzAgMCIgZHVyPSIycyIgYmVnaW49IjAuM3MiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L3BhdGg+CjxwYXRoIGlkPSJBcnJvdyAxIiBkPSJNOTIuNjY3OCA2MS43MTcyQzkyLjMxNzUgNjEuNzE1NSA5MS45OCA2MS44NTQ3IDkxLjcyNTMgNjIuMTA2TDg2LjAwMTIgNjcuNzk4NEw4MC4yNzYxIDYyLjEwMzJDODAuMDIwNCA2MS44NTM0IDc5LjY4MzQgNjEuNzE0NCA3OS4zMzMzIDYxLjcxNDRDNzguOTgzMiA2MS43MTQ0IDc4LjY0NjIgNjEuODUzNCA3OC4zOTA1IDYyLjEwMzJDNzguMjY3MyA2Mi4yMjMyIDc4LjE2OSA2Mi4zNjgzIDc4LjEwMTkgNjIuNTI5N0M3OC4wMzQ3IDYyLjY5MSA3OCA2Mi44NjUxIDc4IDYzLjA0MTFDNzggNjMuMjE3IDc4LjAzNDcgNjMuMzkxMSA3OC4xMDE5IDYzLjU1MjRDNzguMTY5IDYzLjcxMzggNzguMjY3MyA2My44NTkgNzguMzkwNSA2My45Nzg5TDg1LjA1NzEgNzAuNjExNEM4NS4zMTI4IDcwLjg2MTIgODUuNjQ5OSA3MS4wMDAyIDg2IDcxLjAwMDJDODYuMzUwMSA3MS4wMDAyIDg2LjY4NzEgNzAuODYxMiA4Ni45NDI4IDcwLjYxMTRMOTMuNjA5NCA2My45Nzg5QzkzLjczMjcgNjMuODU5IDkzLjgzMDkgNjMuNzEzOCA5My44OTgxIDYzLjU1MjRDOTMuOTY1MyA2My4zOTExIDkzLjk5OTkgNjMuMjE3IDkzLjk5OTkgNjMuMDQxMUM5My45OTk5IDYyLjg2NTEgOTMuOTY1MyA2Mi42OTEgOTMuODk4MSA2Mi41Mjk3QzkzLjgzMDkgNjIuMzY4MyA5My43MzI3IDYyLjIyMzIgOTMuNjA5NCA2Mi4xMDMyQzkzLjM1NDYgNjEuODUzMSA5My4wMTc1IDYxLjcxNSA5Mi42Njc4IDYxLjcxNzJaIiBmaWxsPSIjMjU2M0VCIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtNDswIDAiIGR1cj0iMnMiIGJlZ2luPSIwLjZzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9wYXRoPgo8L2c+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE4NDRfMTU2NzMiIHgxPSI2NCIgeTE9IjMxIiB4Mj0iNjQiIHkyPSI5Ny4xMjE1IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNEQkVBRkUiIHN0b3Atb3BhY2l0eT0iMC4yNSIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNCRkRCRkUiIHN0b3Atb3BhY2l0eT0iMC4yNSIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NDRfMTU2NzMiPgo8cmVjdCB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4=","thermometer-warmer":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InRoZXJtb21ldGVyLXdhcm1lciIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4NDRfMTU2ODYpIj4KPGcgaWQ9IlRoZXJtb21ldGVyIE1lcmN1cnkiPgo8Y2lyY2xlIGlkPSJSZXNlcnZvaXIiIGN4PSI2NCIgY3k9IjgzIiByPSI5IiBmaWxsPSIjREMyNjI2Ii8+CjxyZWN0IGlkPSJWYWx1ZSIgeD0iNjEiIHk9IjUwIiB3aWR0aD0iNiIgaGVpZ2h0PSIyOSIgcng9IjMiIGZpbGw9IiNEQzI2MjYiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0yOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9yZWN0Pgo8L2c+CjxnIGlkPSJUaGVybW9tZXRlciBHbGFzcyI+CjxwYXRoIGlkPSJHbGFzcyIgZD0iTTUwLjUgODMuMTkxNEM1MC40OTUyIDgxLjA1NjYgNTEuMDE3NSA3OC45NTEgNTIuMDIzNCA3Ny4wNTE4QzUzLjAyOTQgNzUuMTUyNSA1NC40OTAxIDczLjUxNCA1Ni4yODQxIDcyLjI3NTRDNTYuNDE5MiA3Mi4xODIxIDU2LjQ5OTkgNzIuMDI4NCA1Ni41IDcxLjg2NDNWMzguNzc5M0M1Ni41IDM2Ljg1MzQgNTcuMjg2NCAzNS4wMDI5IDU4LjY5MTQgMzMuNjM2N0M2MC4wOTY5IDMyLjI3IDYyLjAwNjQgMzEuNSA2NCAzMS41QzY1Ljk5MzUgMzEuNSA2Ny45MDMgMzIuMjcgNjkuMzA4NiAzMy42MzY3QzcwLjcxMzYgMzUuMDAyOSA3MS41IDM2Ljg1MzQgNzEuNSAzOC43NzkzVjQyLjA0NjlINjVDNjQuNzIzOSA0Mi4wNDY5IDY0LjUgNDIuMjcwOCA2NC41IDQyLjU0NjlDNjQuNSA0Mi44MjMgNjQuNzIzOCA0My4wNDY5IDY1IDQzLjA0NjlINzEuNVY0OS44MjYySDY1QzY0LjcyMzggNDkuODI2MiA2NC41IDUwLjA1IDY0LjUgNTAuMzI2MkM2NC41MDAxIDUwLjYwMjIgNjQuNzIzOSA1MC44MjYyIDY1IDUwLjgyNjJINzEuNVY1Ny42MDQ1SDY1QzY0LjcyNCA1Ny42MDQ1IDY0LjUwMDIgNTcuODI4NiA2NC41IDU4LjEwNDVDNjQuNSA1OC4zODA2IDY0LjcyMzggNTguNjA0NSA2NSA1OC42MDQ1SDcxLjVWNzEuODM5OEM3MS41IDcyLjAwNCA3MS41ODA3IDcyLjE1NzYgNzEuNzE1OCA3Mi4yNTFDNzMuNTEzMiA3My40OTE5IDc0Ljk3NjMgNzUuMTM0NCA3NS45ODI0IDc3LjAzODFDNzYuOTg4NCA3OC45NDE2IDc3LjUwODYgODEuMDUxOCA3Ny41IDgzLjE5MDRWODMuMTkyNEM3Ny40OTk5IDkwLjU0MzEgNzEuNDgwMSA5Ni41IDY0IDk2LjVDNTYuNTE5OSA5Ni41IDUwLjUgOTAuNTQzMSA1MC41IDgzLjE5MjRWODMuMTkxNFoiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODQ0XzE1Njg2KSIgc3Ryb2tlPSIjQkZEQkZFIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPGcgaWQ9IkFycm93cyI+CjxwYXRoIGlkPSJBcnJvdyAzIiBkPSJNOTIuNjY3OCA3MC45OTc0QzkyLjMxNzUgNzAuOTk5MSA5MS45OCA3MC44NTk5IDkxLjcyNTMgNzAuNjA4Nkw4Ni4wMDEyIDY0LjkxNjJMODAuMjc2MSA3MC42MTE0QzgwLjAyMDQgNzAuODYxMiA3OS42ODM0IDcxLjAwMDIgNzkuMzMzMyA3MS4wMDAyQzc4Ljk4MzIgNzEuMDAwMiA3OC42NDYyIDcwLjg2MTIgNzguMzkwNSA3MC42MTE0Qzc4LjI2NzMgNzAuNDkxNCA3OC4xNjkgNzAuMzQ2MyA3OC4xMDE5IDcwLjE4NDlDNzguMDM0NyA3MC4wMjM2IDc4IDY5Ljg0OTUgNzggNjkuNjczNUM3OCA2OS40OTc2IDc4LjAzNDcgNjkuMzIzNSA3OC4xMDE5IDY5LjE2MjJDNzguMTY5IDY5LjAwMDggNzguMjY3MyA2OC44NTU2IDc4LjM5MDUgNjguNzM1N0w4NS4wNTcxIDYyLjEwMzJDODUuMzEyOCA2MS44NTM0IDg1LjY0OTkgNjEuNzE0NCA4NiA2MS43MTQ0Qzg2LjM1MDEgNjEuNzE0NCA4Ni42ODcxIDYxLjg1MzQgODYuOTQyOCA2Mi4xMDMyTDkzLjYwOTQgNjguNzM1N0M5My43MzI3IDY4Ljg1NTYgOTMuODMwOSA2OS4wMDA4IDkzLjg5ODEgNjkuMTYyMkM5My45NjUzIDY5LjMyMzUgOTMuOTk5OSA2OS40OTc2IDkzLjk5OTkgNjkuNjczNUM5My45OTk5IDY5Ljg0OTUgOTMuOTY1MyA3MC4wMjM2IDkzLjg5ODEgNzAuMTg0OUM5My44MzA5IDcwLjM0NjMgOTMuNzMyNyA3MC40OTE0IDkzLjYwOTQgNzAuNjExNEM5My4zNTQ2IDcwLjg2MTUgOTMuMDE3NSA3MC45OTk2IDkyLjY2NzggNzAuOTk3NFoiIGZpbGw9IiNFRjQ0NDQiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC00OzAgMCIgZHVyPSIycyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9wYXRoPgo8cGF0aCBpZD0iQXJyb3cgMiIgZD0iTTkyLjY2NzggNjIuNjQwMkM5Mi4zMTc1IDYyLjY0MiA5MS45OCA2Mi41MDI3IDkxLjcyNTMgNjIuMjUxNEw4Ni4wMDEyIDU2LjU1OUw4MC4yNzYxIDYyLjI1NDJDODAuMDIwNCA2Mi41MDQxIDc5LjY4MzQgNjIuNjQzMSA3OS4zMzMzIDYyLjY0MzFDNzguOTgzMiA2Mi42NDMxIDc4LjY0NjIgNjIuNTA0MSA3OC4zOTA1IDYyLjI1NDJDNzguMjY3MyA2Mi4xMzQyIDc4LjE2OSA2MS45ODkxIDc4LjEwMTkgNjEuODI3N0M3OC4wMzQ3IDYxLjY2NjQgNzggNjEuNDkyMyA3OCA2MS4zMTY0Qzc4IDYxLjE0MDQgNzguMDM0NyA2MC45NjYzIDc4LjEwMTkgNjAuODA1Qzc4LjE2OSA2MC42NDM3IDc4LjI2NzMgNjAuNDk4NSA3OC4zOTA1IDYwLjM3ODVMODUuMDU3MSA1My43NDZDODUuMzEyOCA1My40OTYyIDg1LjY0OTkgNTMuMzU3MiA4NiA1My4zNTcyQzg2LjM1MDEgNTMuMzU3MiA4Ni42ODcxIDUzLjQ5NjIgODYuOTQyOCA1My43NDZMOTMuNjA5NCA2MC4zNzg1QzkzLjczMjcgNjAuNDk4NSA5My44MzA5IDYwLjY0MzcgOTMuODk4MSA2MC44MDVDOTMuOTY1MyA2MC45NjYzIDkzLjk5OTkgNjEuMTQwNCA5My45OTk5IDYxLjMxNjRDOTMuOTk5OSA2MS40OTIzIDkzLjk2NTMgNjEuNjY2NCA5My44OTgxIDYxLjgyNzdDOTMuODMwOSA2MS45ODkxIDkzLjczMjcgNjIuMTM0MiA5My42MDk0IDYyLjI1NDJDOTMuMzU0NiA2Mi41MDQzIDkzLjAxNzUgNjIuNjQyNSA5Mi42Njc4IDYyLjY0MDJaIiBmaWxsPSIjRUY0NDQ0Ij48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtNDswIDAiIGR1cj0iMnMiIGJlZ2luPSIwLjNzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9wYXRoPgo8cGF0aCBpZD0iQXJyb3cgMSIgZD0iTTkyLjY2NzggNTQuMjgzQzkyLjMxNzUgNTQuMjg0OCA5MS45OCA1NC4xNDU2IDkxLjcyNTMgNTMuODk0M0w4Ni4wMDEyIDQ4LjIwMThMODAuMjc2MSA1My44OTdDODAuMDIwNCA1NC4xNDY5IDc5LjY4MzQgNTQuMjg1OSA3OS4zMzMzIDU0LjI4NTlDNzguOTgzMiA1NC4yODU5IDc4LjY0NjIgNTQuMTQ2OSA3OC4zOTA1IDUzLjg5N0M3OC4yNjczIDUzLjc3NzEgNzguMTY5IDUzLjYzMTkgNzguMTAxOSA1My40NzA2Qzc4LjAzNDcgNTMuMzA5MiA3OCA1My4xMzUxIDc4IDUyLjk1OTJDNzggNTIuNzgzMiA3OC4wMzQ3IDUyLjYwOTIgNzguMTAxOSA1Mi40NDc4Qzc4LjE2OSA1Mi4yODY1IDc4LjI2NzMgNTIuMTQxMyA3OC4zOTA1IDUyLjAyMTNMODUuMDU3MSA0NS4zODg5Qzg1LjMxMjggNDUuMTM5IDg1LjY0OTkgNDUgODYgNDVDODYuMzUwMSA0NSA4Ni42ODcxIDQ1LjEzOSA4Ni45NDI4IDQ1LjM4ODlMOTMuNjA5NCA1Mi4wMjEzQzkzLjczMjcgNTIuMTQxMyA5My44MzA5IDUyLjI4NjUgOTMuODk4MSA1Mi40NDc4QzkzLjk2NTMgNTIuNjA5MiA5My45OTk5IDUyLjc4MzIgOTMuOTk5OSA1Mi45NTkyQzkzLjk5OTkgNTMuMTM1MSA5My45NjUzIDUzLjMwOTIgOTMuODk4MSA1My40NzA2QzkzLjgzMDkgNTMuNjMxOSA5My43MzI3IDUzLjc3NzEgOTMuNjA5NCA1My44OTdDOTMuMzU0NiA1NC4xNDcxIDkzLjAxNzUgNTQuMjg1MyA5Mi42Njc4IDU0LjI4M1oiIGZpbGw9IiNFRjQ0NDQiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC00OzAgMCIgZHVyPSIycyIgYmVnaW49IjAuNnMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L3BhdGg+CjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg0NF8xNTY4NiIgeDE9IjY0IiB5MT0iMzEiIHgyPSI2NCIgeTI9Ijk3LjEyMTUiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iI0RCRUFGRSIgc3RvcC1vcGFjaXR5PSIwLjI1Ii8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0JGREJGRSIgc3RvcC1vcGFjaXR5PSIwLjI1Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg0NF8xNTY4NiI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPg==",thunderstorms:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InRodW5kZXJzdG9ybXMiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4Xzk5MTEpIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJDbG91ZHMiPgo8ZyBpZD0iQ2xvdWQiPgo8cGF0aCBpZD0iQ2xvdWRfMiIgZD0iTTU1LjI2MjUgNDguNDc0NkM2MC4xMjI4IDQwLjYxMTEgNzAuMjk3NiAzNy4zOCA3OC44MTUyIDQwLjk0MzRDODcuMzIxNSA0NC41MDIzIDkyLjEzODEgNTQuMDAyNiA4OS45MDMxIDYyLjk2NDhMODkuNzQxOSA2My42MTQzTDkwLjQxMDkgNjMuNTg1Qzk3LjQyMDUgNjMuMjc5MSAxMDMuNSA2OC45OTE3IDEwMy41IDc2LjAyODNDMTAzLjUgODIuODM5NSA5Ny43NzE5IDg4LjQ5OTcgOTAuOTc3MyA4OC41SDM3Ljk1MzlDMzEuMTI3NiA4OC41MDE4IDI1LjIwMyA4My4xNzA5IDI0LjU1OTMgNzYuMzYwNEMyMy45MTU5IDY5LjU1MTggMjguNzM3MSA2My4yMTI0IDM1LjQ0MzEgNjEuOTQ1M0wzNS45MjY1IDYxLjg1MzVMMzUuODQyNSA2MS4zNjkxQzM1LjAyNTggNTYuNjIzOSAzNy4xMjU5IDUxLjcxNjggNDEuMTA1MiA0OS4wMTI3QzQ1LjA5NTIgNDYuMzAxNCA1MC40NDYxIDQ2LjE1MzcgNTQuNTc5OCA0OC42Mzk2TDU1LjAwMjcgNDguODk0NUw1NS4yNjI1IDQ4LjQ3NDZaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTg1OF85OTExKSIgc3Ryb2tlPSIjRTZFRkZDIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtMzswIDAiIGR1cj0iM3MiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvZz4KPC9nPgo8ZyBpZD0iTGlnaHRuaW5nIj4KPHBhdGggaWQ9IkxpZ2h0bmluZyBCb2x0IiBkPSJNNzEuMTcyOSA2OC41TDYzLjU1NjYgODMuMDQxTDYzLjE3MjkgODMuNzcyNUg3NS4wMDJMNTYuOTUyMSAxMDcuODkyTDYwLjQ4OTMgOTEuMDExN0w2MC42MTYyIDkwLjQwOTJINTIuNzA0MUw2MC4zNTU1IDY4LjVINzEuMTcyOVoiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8xODU4Xzk5MTEpIiBzdHJva2U9IiNGNkE4MjMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCI+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIxOzE7MDsxOzA7MTswOzE7MSIgZHVyPSIycyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4yNTswLjMzOzAuNDI7MC41OzAuNTc7MC42MzswLjY3OzEiLz48L3BhdGg+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE4NThfOTkxMSIgeDE9IjY0LjAwMDkiIHkxPSIzOSIgeDI9IjY0LjAwMDkiIHkyPSI4OSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRjNGN0ZFIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0U2RUZGQyIvPgo8L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MV9saW5lYXJfMTg1OF85OTExIiB4MT0iNjQuNTI4IiB5MT0iNjYuMDM3NyIgeDI9Ijg0LjQxNDQiIHkyPSI3Ny40NTcyIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGN0IyM0IiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRjZBODIzIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF85OTExIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+","thunderstorms-rain":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InRodW5kZXJzdG9ybXMtcmFpbiIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4NThfOTkzMykiPgo8ZyBpZD0iU2t5Ij4KPGcgaWQ9IkNsb3VkcyI+CjxnIGlkPSJDbG91ZCI+CjxwYXRoIGlkPSJDbG91ZF8yIiBkPSJNNTUuMjYyNSA0OC40NzQ2QzYwLjEyMjggNDAuNjExMSA3MC4yOTc2IDM3LjM4IDc4LjgxNTIgNDAuOTQzNEM4Ny4zMjE1IDQ0LjUwMjMgOTIuMTM4MSA1NC4wMDI2IDg5LjkwMzEgNjIuOTY0OEw4OS43NDE5IDYzLjYxNDNMOTAuNDEwOSA2My41ODVDOTcuNDIwNSA2My4yNzkxIDEwMy41IDY4Ljk5MTcgMTAzLjUgNzYuMDI4M0MxMDMuNSA4Mi44Mzk1IDk3Ljc3MTkgODguNDk5NyA5MC45NzczIDg4LjVIMzcuOTUzOUMzMS4xMjc2IDg4LjUwMTggMjUuMjAzIDgzLjE3MDkgMjQuNTU5MyA3Ni4zNjA0QzIzLjkxNTkgNjkuNTUxOCAyOC43MzcxIDYzLjIxMjQgMzUuNDQzMSA2MS45NDUzTDM1LjkyNjUgNjEuODUzNUwzNS44NDI1IDYxLjM2OTFDMzUuMDI1OCA1Ni42MjM5IDM3LjEyNTkgNTEuNzE2OCA0MS4xMDUyIDQ5LjAxMjdDNDUuMDk1MiA0Ni4zMDE0IDUwLjQ0NjEgNDYuMTUzNyA1NC41Nzk4IDQ4LjYzOTZMNTUuMDAyNyA0OC44OTQ1TDU1LjI2MjUgNDguNDc0NloiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODU4Xzk5MzMpIiBzdHJva2U9IiNFNkVGRkMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIvPgo8L2c+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0zOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9nPgo8L2c+CjxnIGlkPSJQcmVjaXBpdGF0aW9uIj4KPGcgaWQ9IlJhaW5kcm9wcyI+CjxwYXRoIGlkPSJSYWluZHJvcCAxIiBkPSJNNTIgODNWOTUiIHN0cm9rZT0iIzBBNUFENCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAxIDEiLz48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjA7MTsxOzAiIGR1cj0iMXMiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8cGF0aCBpZD0iUmFpbmRyb3AgMiIgZD0iTTY0IDgzVjk1IiBzdHJva2U9IiMwQTVBRDQiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBvcGFjaXR5PSIwIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAyMCIgZHVyPSIxcyIgYmVnaW49IjAuNHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAxIDEiLz48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjA7MTsxOzAiIGR1cj0iMXMiIGJlZ2luPSIwLjRzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjxwYXRoIGlkPSJSYWluZHJvcCAzIiBkPSJNNzYgODNWOTUiIHN0cm9rZT0iIzBBNUFENCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC44cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuOHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPC9nPgo8L2c+CjxnIGlkPSJMaWdodG5pbmciPgo8cGF0aCBpZD0iTGlnaHRuaW5nIEJvbHQiIGQ9Ik03MS4xNzI5IDY4LjVMNjMuNTU2NiA4My4wNDFMNjMuMTcyOSA4My43NzI1SDc1LjAwMkw1Ni45NTIxIDEwNy44OTJMNjAuNDg5MyA5MS4wMTE3TDYwLjYxNjIgOTAuNDA5Mkg1Mi43MDQxTDYwLjM1NTUgNjguNUg3MS4xNzI5WiIgZmlsbD0idXJsKCNwYWludDFfbGluZWFyXzE4NThfOTkzMykiIHN0cm9rZT0iI0Y2QTgyMyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIj48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjE7MTswOzE7MDsxOzA7MTsxIiBkdXI9IjJzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjI1OzAuMzM7MC40MjswLjU7MC41NzswLjYzOzAuNjc7MSIvPjwvcGF0aD4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg1OF85OTMzIiB4MT0iNjQuMDAwOSIgeTE9IjM5IiB4Mj0iNjQuMDAwOSIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQxX2xpbmVhcl8xODU4Xzk5MzMiIHgxPSI2NC41MjgiIHkxPSI2Ni4wMzc3IiB4Mj0iODQuNDE0NCIgeTI9Ijc3LjQ1NzIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iI0Y3QjIzQiIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGNkE4MjMiLz4KPC9saW5lYXJHcmFkaWVudD4KPGNsaXBQYXRoIGlkPSJjbGlwMF8xODU4Xzk5MzMiPgo8cmVjdCB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4=","uv-index":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InV2LWluZGV4IiBjbGlwLXBhdGg9InVybCgjY2xpcDBfMTgzN180OTMwKSI+CjxnIGlkPSJVViBTdW4iPgo8bWFzayBpZD0ibWFzazBfMTgzN180OTMwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+CjxwYXRoIGlkPSJDdXRvdXQiIGQ9Ik0xMjggMEgwVjEyOEg2NFY4NUM2NCA3My40MDIgNzMuNDAyIDY0IDg1IDY0SDEyOFYwWiIgZmlsbD0iYmxhY2siLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzE4MzdfNDkzMCkiPgo8ZyBpZD0iU3VuIj4KPGNpcmNsZSBpZD0iQ29yZSIgY3g9IjY0IiBjeT0iNjMuOTk5OSIgcj0iMTkuNSIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4MzdfNDkzMCkiIHN0cm9rZT0iI0Y4QUYxOCIvPgo8ZyBpZD0iUmF5cyI+CjxwYXRoIGQ9Ik02MSAxOUM2MSAxNy4zNDMxIDYyLjM0MzEgMTYgNjQgMTZDNjUuNjU2OCAxNiA2NyAxNy4zNDMxIDY3IDE5VjMzQzY3IDM0LjY1NjkgNjUuNjU2OCAzNiA2NCAzNkM2Mi4zNDMxIDM2IDYxIDM0LjY1NjkgNjEgMzNWMTlaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik05My42OTg1IDMwLjA1ODlDOTQuODcgMjguODg3MyA5Ni43Njk2IDI4Ljg4NzMgOTcuOTQxMSAzMC4wNTg5Qzk5LjExMjcgMzEuMjMwNCA5OS4xMTI3IDMzLjEyOTkgOTcuOTQxMSAzNC4zMDE1TDg4LjA0MTYgNDQuMjAxQzg2Ljg3MDEgNDUuMzcyNiA4NC45NzA2IDQ1LjM3MjYgODMuNzk5IDQ0LjIwMUM4Mi42Mjc0IDQzLjAyOTQgODIuNjI3NCA0MS4xMjk5IDgzLjc5OSAzOS45NTg0TDkzLjY5ODUgMzAuMDU4OVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTEwOSA2MUMxMTAuNjU3IDYxIDExMiA2Mi4zNDMyIDExMiA2NEMxMTIgNjUuNjU2OSAxMTAuNjU3IDY3IDEwOSA2N0g5NUM5My4zNDMxIDY3IDkyIDY1LjY1NjkgOTIgNjRDOTIgNjIuMzQzMiA5My4zNDMxIDYxIDk1IDYxSDEwOVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTk3Ljk0MTEgOTMuNjk4NUM5OS4xMTI3IDk0Ljg3MDEgOTkuMTEyNyA5Ni43Njk2IDk3Ljk0MTEgOTcuOTQxMUM5Ni43Njk2IDk5LjExMjcgOTQuODcwMSA5OS4xMTI3IDkzLjY5ODUgOTcuOTQxMUw4My43OTkgODguMDQxNkM4Mi42Mjc0IDg2Ljg3MDEgODIuNjI3NCA4NC45NzA2IDgzLjc5OSA4My43OTlDODQuOTcwNiA4Mi42Mjc0IDg2Ljg3MDEgODIuNjI3NCA4OC4wNDE2IDgzLjc5OUw5Ny45NDExIDkzLjY5ODVaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik02MSA5NUM2MSA5My4zNDMxIDYyLjM0MzEgOTIgNjQgOTJDNjUuNjU2OCA5MiA2NyA5My4zNDMxIDY3IDk1VjEwOUM2NyAxMTAuNjU3IDY1LjY1NjggMTEyIDY0IDExMkM2Mi4zNDMxIDExMiA2MSAxMTAuNjU3IDYxIDEwOVY5NVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTM5Ljk1ODQgODMuNzk5QzQxLjEyOTkgODIuNjI3NCA0My4wMjk0IDgyLjYyNzQgNDQuMjAxIDgzLjc5OUM0NS4zNzI2IDg0Ljk3MDYgNDUuMzcyNiA4Ni44NzAxIDQ0LjIwMSA4OC4wNDE2TDM0LjMwMTUgOTcuOTQxMUMzMy4xMjk5IDk5LjExMjcgMzEuMjMwNCA5OS4xMTI3IDMwLjA1ODkgOTcuOTQxMUMyOC44ODczIDk2Ljc2OTYgMjguODg3MyA5NC44NyAzMC4wNTg5IDkzLjY5ODVMMzkuOTU4NCA4My43OTlaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik0zMyA2MUMzNC42NTY5IDYxIDM2IDYyLjM0MzEgMzYgNjRDMzYgNjUuNjU2OCAzNC42NTY5IDY3IDMzIDY3SDE5QzE3LjM0MzEgNjcgMTYgNjUuNjU2OCAxNiA2NEMxNiA2Mi4zNDMxIDE3LjM0MzEgNjEgMTkgNjFIMzNaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik00NC4yMDEgMzkuOTU4NEM0NS4zNzI2IDQxLjEyOTkgNDUuMzcyNiA0My4wMjk0IDQ0LjIwMSA0NC4yMDFDNDMuMDI5NCA0NS4zNzI2IDQxLjEyOTkgNDUuMzcyNiAzOS45NTg0IDQ0LjIwMUwzMC4wNTg5IDM0LjMwMTVDMjguODg3MyAzMy4xMjk5IDI4Ljg4NzMgMzEuMjMwNSAzMC4wNTg5IDMwLjA1ODlDMzEuMjMwNSAyOC44ODczIDMzLjEyOTkgMjguODg3MyAzNC4zMDE1IDMwLjA1ODlMNDQuMjAxIDM5Ljk1ODRaIiBmaWxsPSIjRjhBRjE4Ii8+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0icm90YXRlIiB2YWx1ZXM9IjAgNjQuMCA2NC4wOzM2MCA2NC4wIDY0LjAiIGR1cj0iNnMiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiLz48L2c+CjwvZz4KPHBhdGggaWQ9IkZpeCIgZD0iTTYzLjUgODMuNUM2NC4wMzU5IDcyLjAzMDUgNzEuNzU2NCA2My44MzEyIDgzLjUgNjMuNTAwMSIgc3Ryb2tlPSIjRjhBRjE4Ii8+CjwvZz4KPC9nPgo8cGF0aCBpZD0iVVYiIGQ9Ik04Ny42MDYgOTcuNDE0Qzg1Ljg0MiA5Ny40MTQgODQuNDg2IDk3IDgzLjUzOCA5Ni4xNzJDODIuNTkgOTUuMzQ0IDgyLjExNiA5NC4xNTYgODIuMTE2IDkyLjYwOFY4NC4xODRIODUuNDgyVjkyLjYyNkM4NS40ODIgOTMuOTgyIDg2LjE5NiA5NC42NiA4Ny42MjQgOTQuNjZDODkuMDQgOTQuNjYgODkuNzQ4IDkzLjk4MiA4OS43NDggOTIuNjI2Vjg0LjE4NEg5My4xMTRWOTIuNjA4QzkzLjExNCA5NC4xNjggOTIuNjQgOTUuMzYyIDkxLjY5MiA5Ni4xOUM5MC43NDQgOTcuMDA2IDg5LjM4MiA5Ny40MTQgODcuNjA2IDk3LjQxNFpNMTAxLjUyNiA4OS40MjJMMTAzLjAyIDg0LjE4NEgxMDYuNDRMMTAyLjMgOTdIOTguNzM2M0w5NC41OTYzIDg0LjE4NEg5OC4wNTIzTDk5LjU2NDMgODkuNDA0TDEwMC41NTQgOTMuNDM2TDEwMS41MjYgODkuNDIyWiIgZmlsbD0iIzIwMjkzOSIvPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTgzN180OTMwIiB4MT0iNjQiIHkxPSI0My45OTk5IiB4Mj0iNjQiIHkyPSI4My45OTk5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGQkJGMjQiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRjhBRjE4Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTgzN180OTMwIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+","weather-alarm":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9IndlYXRoZXItYWxhcm0iIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xOTA1XzE5MDcwKSI+CjxnIGlkPSJTa3kiPgo8ZyBpZD0iQ2xvdWRzIj4KPGcgaWQ9IkNsb3VkIj4KPHBhdGggaWQ9IkNsb3VkXzIiIGQ9Ik01NS4yNjIzIDQ4LjQ3NDZDNjAuMTIyNyA0MC42MTExIDcwLjI5NzUgMzcuMzggNzguODE1MSA0MC45NDM0Qzg3LjMyMTQgNDQuNTAyMyA5Mi4xMzggNTQuMDAyNiA4OS45MDMgNjIuOTY0OEw4OS43NDE4IDYzLjYxNDNMOTAuNDEwOCA2My41ODVDOTcuNDIwMyA2My4yNzkxIDEwMy41IDY4Ljk5MTcgMTAzLjUgNzYuMDI4M0MxMDMuNSA4Mi44Mzk1IDk3Ljc3MTcgODguNDk5NyA5MC45NzcyIDg4LjVIMzcuOTUzN0MzMS4xMjc1IDg4LjUwMTggMjUuMjAyOSA4My4xNzA5IDI0LjU1OTIgNzYuMzYwNEMyMy45MTU4IDY5LjU1MTggMjguNzM2OSA2My4yMTI0IDM1LjQ0MyA2MS45NDUzTDM1LjkyNjQgNjEuODUzNUwzNS44NDI0IDYxLjM2OTFDMzUuMDI1NiA1Ni42MjM5IDM3LjEyNTggNTEuNzE2OCA0MS4xMDUxIDQ5LjAxMjdDNDUuMDk1MSA0Ni4zMDE0IDUwLjQ0NTkgNDYuMTUzNyA1NC41Nzk3IDQ4LjYzOTZMNTUuMDAyNiA0OC44OTQ1TDU1LjI2MjMgNDguNDc0NloiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xOTA1XzE5MDcwKSIgc3Ryb2tlPSIjRTZFRkZDIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtMzswIDAiIGR1cj0iM3MiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvZz4KPC9nPgo8ZyBpZD0iQWxlcnQiPgo8cGF0aCBpZD0iRXhjbGFtYXRpb24iIGQ9Ik04OS44MzUgNjguNzVDOTAuNzk3MiA2Ny4wODMzIDkzLjIwMjggNjcuMDgzMyA5NC4xNjUgNjguNzVMMTA2LjI4OSA4OS43NUMxMDcuMjUxIDkxLjQxNjcgMTA2LjA0OSA5My41IDEwNC4xMjQgOTMuNUg3OS44NzZDNzguMDExNSA5My41IDc2LjgyNDMgOTEuNTQ0NyA3Ny42MjcgODkuOTA3Mkw3Ny43MTA5IDg5Ljc1TDg5LjgzNSA2OC43NVoiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8xOTA1XzE5MDcwKSIgc3Ryb2tlPSIjMjAyOTM5Ii8+CjxwYXRoIGlkPSJFeGNsYW1hdGlvbk1hcmsiIGQ9Ik05Mi43NTgyIDg0LjU5SDkxLjI2NDJMOTAuNDE4MiA3OS41NjhWNzYuMTg0SDkzLjU4NjJWNzkuNTY4TDkyLjc1ODIgODQuNTlaTTkzLjYwNDIgODlIOTAuNDAwMlY4NS45OTRIOTMuNjA0MlY4OVoiIGZpbGw9IndoaXRlIi8+CjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMTsxOzA7MDsxIiBkdXI9IjFzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjI5NDswLjU7MC43OTQ7MSIvPjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE5MDVfMTkwNzAiIHgxPSI2NC4wMDA4IiB5MT0iMzkiIHgyPSI2NC4wMDA4IiB5Mj0iODkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iI0YzRjdGRSIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNFNkVGRkMiLz4KPC9saW5lYXJHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDFfbGluZWFyXzE5MDVfMTkwNzAiIHgxPSI5MiIgeTE9IjY3IiB4Mj0iOTIiIHkyPSI5NCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjMzY0RDZFIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzIwMjkzOSIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE5MDVfMTkwNzAiPgo8cmVjdCB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4=",wind:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9IndpbmQiPgo8ZyBpZD0iV2luZCI+CjxwYXRoIGlkPSJXaW5kIExpbmUgMSIgZD0iTTg3Ljc5IDQwLjEzNTJDOTMuOTc1NiAzMy4zNDcgMTA1IDM4LjQwNDkgMTA1IDQ3LjQ0NjNDMTA1IDUzLjI3NDYgMTAwLjUyMiA1OCA5NSA1OEgyNCIgc3Ryb2tlPSIjRTJFOEYwIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtZGFzaGFycmF5PSI1MCI+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ic3Ryb2tlLWRhc2hvZmZzZXQiIHZhbHVlcz0iMDsxMDAwIiBkdXI9IjZzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIi8+PC9wYXRoPgo8cGF0aCBpZD0iV2luZCBMaW5lIDFfMiIgZD0iTTYwLjEyODEgODcuODY4QzY2LjQyMDIgOTQuNTE4NiA3OCA4OS44NzE3IDc4IDgwLjU1NTZDNzggNzQuNzI2MyA3My4zNTAzIDcwIDY3LjYxNTQgNzBDNjEuODgwNSA3MCAyNCA3MCAyNCA3MCIgc3Ryb2tlPSIjRTJFOEYwIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtZGFzaGFycmF5PSI1MCI+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ic3Ryb2tlLWRhc2hvZmZzZXQiIHZhbHVlcz0iMDsxMDAwIiBkdXI9IjZzIiBiZWdpbj0iMC4ycyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiLz48L3BhdGg+CjwvZz4KPC9nPgo8L3N2Zz4=","wind-alert":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9IndpbmQtYWxlcnQiPgo8ZyBpZD0iQWxlcnQiPgo8cGF0aCBpZD0iRXhjbGFtYXRpb24iIGQ9Ik05OC44MzUgNzAuNzVDOTkuNzk3MiA2OS4wODMzIDEwMi4yMDMgNjkuMDgzMyAxMDMuMTY1IDcwLjc1TDExNS4yODkgOTEuNzVDMTE2LjI1MSA5My40MTY3IDExNS4wNDkgOTUuNSAxMTMuMTI0IDk1LjVIODguODc2Qzg3LjAxMTUgOTUuNSA4NS44MjQzIDkzLjU0NDcgODYuNjI3IDkxLjkwNzJMODYuNzEwOSA5MS43NUw5OC44MzUgNzAuNzVaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTg2OF80Mzc0KSIgc3Ryb2tlPSIjMjAyOTM5Ii8+CjxwYXRoIGlkPSJFeGNsYW1hdGlvbk1hcmsiIGQ9Ik0xMDEuNzU4IDg2LjU5SDEwMC4yNjRMOTkuNDE4MiA4MS41NjhWNzguMTg0SDEwMi41ODZWODEuNTY4TDEwMS43NTggODYuNTlaTTEwMi42MDQgOTFIOTkuNDAwMlY4Ny45OTRIMTAyLjYwNFY5MVoiIGZpbGw9IndoaXRlIi8+CjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMTsxOzA7MDsxIiBkdXI9IjFzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjI5NDswLjU7MC43OTQ7MSIvPjwvZz4KPGcgaWQ9IldpbmQiPgo8cGF0aCBpZD0iV2luZCBMaW5lIDEiIGQ9Ik04Ny43OSA0MC4xMzUyQzkzLjk3NTYgMzMuMzQ3IDEwNSAzOC40MDQ5IDEwNSA0Ny40NDYzQzEwNSA1My4yNzQ2IDEwMC41MjIgNTggOTUgNThIMjQiIHN0cm9rZT0iI0UyRThGMCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWRhc2hhcnJheT0iNTAiPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9InN0cm9rZS1kYXNob2Zmc2V0IiB2YWx1ZXM9IjA7MTAwMCIgZHVyPSI2cyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIvPjwvcGF0aD4KPHBhdGggaWQ9IldpbmQgTGluZSAxXzIiIGQ9Ik02MC4xMjgxIDg3Ljg2OEM2Ni40MjAyIDk0LjUxODYgNzggODkuODcxNyA3OCA4MC41NTU2Qzc4IDc0LjcyNjMgNzMuMzUwMyA3MCA2Ny42MTU0IDcwQzYxLjg4MDUgNzAgMjQgNzAgMjQgNzAiIHN0cm9rZT0iI0UyRThGMCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWRhc2hhcnJheT0iNTAiPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9InN0cm9rZS1kYXNob2Zmc2V0IiB2YWx1ZXM9IjA7MTAwMCIgZHVyPSI2cyIgYmVnaW49IjAuMnMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIi8+PC9wYXRoPgo8L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODY4XzQzNzQiIHgxPSIxMDEiIHkxPSI2OSIgeDI9IjEwMSIgeTI9Ijk2IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiMzNjRENkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMjAyOTM5Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+"},ya=new Set(["","unknown","unavailable"]),ma=["temperature","precipitation_probability"],Da=new Set(["meteocons","custom"]),ja={temp:"temperature",temperature:"temperature",rain_chance:"precipitation_probability",precipitation_probability:"precipitation_probability",precip_probability:"precipitation_probability",probability:"precipitation_probability",pop:"precipitation_probability",rain:"precipitation",precipitation:"precipitation",humidity:"humidity",hum:"humidity",wind:"wind_speed",wind_speed:"wind_speed",gust:"wind_gust_speed",wind_gust:"wind_gust_speed",wind_gust_speed:"wind_gust_speed",uv:"uv_index",uv_index:"uv_index",cloud:"cloud_coverage",clouds:"cloud_coverage",cloud_coverage:"cloud_coverage"},za={"clear-night":"clear-night",cloudy:"cloudy",exceptional:"weather-alarm",fog:"fog",hail:"hail",lightning:"thunderstorms","lightning-rainy":"thunderstorms-rain",partlycloudy:"partly-cloudy-day",pouring:"rain",rainy:"rain",snowy:"snow","snowy-rainy":"sleet",sunny:"clear-day",windy:"wind","windy-variant":"wind-alert"},ba=new Map;function xa(e){return e<=0?"#3aa7ff":e<=8?"#50c5d8":e<=15?"#9bd57b":e<=22?"#ffd34a":e<=28?"#ff9d24":"#ff5d38"}function wa(e,i){var t;if(i&&(null==e?void 0:e.hass))return null===(t=e.hass.states)||void 0===t?void 0:t[i]}function va(e,i){var t,a;const n=wa(e,i),r=null===(t=null==n?void 0:n.attributes)||void 0===t?void 0:t.friendly_name;return"string"==typeof r&&r.trim()?r.trim():(null===(a=String(i||"").split(".").pop())||void 0===a?void 0:a.replace(/_/g," ").replace(/\b\w/g,(e=>e.toUpperCase())))||"Forecast"}function Aa(e){const i=void 0===(null==e?void 0:e.state)||null===(null==e?void 0:e.state)?"":String(e.state);return ya.has(i.toLowerCase())?"":i}function fa(e,i){const t=Aa(wa(e,i));if(!t)return;const a=Number(t);return Number.isFinite(a)?a:void 0}function Ta(e,i,t,a=!1){if(null==i||""===i)return"—";const n=Number(i);return Number.isFinite(n)?a&&Math.abs(n)>=1e3?`${Ze(null==e?void 0:e.hass,n/1e3,{digits:1})}k`:Ze(null==e?void 0:e.hass,n,{digits:t}):String(i)}function Oa(e,i){var t;const a=wa(e,i),n=Aa(a);if(!n)return"—";const r=(null===(t=null==a?void 0:a.attributes)||void 0===t?void 0:t.unit_of_measurement)||"",o=Number(n);if(!Number.isFinite(o))return r?`${n} ${r}`:n;const s=Ta(e,o,Number.isInteger(o)?0:1);return r?`${s} ${r}`:s}function ka(e,i){const t=fa(e,i);return void 0===t?"—°":`${Ta(e,t,1)}°`}function Sa(e,i,t){const a=Number(e);if(Number.isFinite(a)&&!(a<=0))return Math.max(i,Math.min(t,a))}function La(e){if(!e)return"Weather";const i={"clear-night":"Clear night",partlycloudy:"Partly cloudy","lightning-rainy":"Storm rain","snowy-rainy":"Sleet","windy-variant":"Windy"};return i[e]?i[e]:e.replace(/[-_]/g," ").replace(/\b\w/g,(e=>e.toUpperCase()))}function _a(e){return(e||"unknown").replace(/[^a-z0-9_-]/gi,"-").toLowerCase()}function Ca(e){return za[e]||"partly-cloudy-day"}function Ya(e){return pa[e]}function Qa(e,i){const t=e.replace(/\/+$/,""),a=i.replace(/^\/+/,"");return t?`${t}/${a}`:a}function Ua(e,i,t,a,n="img"){const r="string"==typeof e?void 0:e,o=r?function(e){const i=String(e.icon_set||"").trim().toLowerCase();return Da.has(i)?i:"meteocons"}(r):e,s=r&&"custom"===o?function(e,i){const t=e.icon_pack||{},a=(t.icons||e.icon_map||{})[i],n=String(t.base_path||e.icon_base_path||"").trim();if(a){const e=String(a).trim();return e?function(e){return/^(data:|https?:\/\/|\/\/|\/)/i.test(e)}(e)||!n?e:Qa(n,e):""}return n?Qa(n,`${i}.${String(t.extension||e.icon_extension||"svg").trim().replace(/^\./,"")||"svg"}`):""}(r,i):"";if(s)return E`
      <img
        class=${t}
        src=${s}
        alt=${a}
        draggable="false"
      />
    `;const l=Ya(i);if("inline"===n){const e=function(e){const i=ba.get(e);if(void 0!==i)return i;const[,t]=String(Ya(e)||"").split("base64,");let a="";if(t&&"function"==typeof atob)try{a=atob(t)}catch(e){a=""}return ba.set(e,a),a}(i);return e?E`
        <span class=${t} role="img" aria-label=${a}>
          ${Na(e)}
        </span>
      `:E`
      <img
        class=${t}
        src=${l}
        alt=${a}
        draggable="false"
      />
    `}return E`
    <img
      class=${t}
      src=${l}
      alt=${a}
      draggable="false"
    />
  `}function Ea(e,i){return e&&e.includes(":")?e:i}function Za(e,i){const t=function(e,i){const t=Number.isFinite(Number(i.rain_rate_threshold))?Number(i.rain_rate_threshold):0,a=fa(e,i.rain_rate_sensor);return void 0!==a?a>t:"on"===Aa(wa(e,i.rain_state_sensor)).toLowerCase()}(e,i),a=i.name||"Rain",n=i.rain_rate_sensor||i.rain_state_sensor,r=i.rain_state_sensor||i.rain_rate_sensor,o=t?Ea(i.icon_active||i.icon,"mdi:weather-rainy"):Ea(i.icon_inactive||i.icon,"mdi:water-off-outline");let s;if(t){const t=function(e,i,t,a=!1){var n;const r=wa(e,i),o=Aa(r);if(!o)return"—";const s=(null===(n=null==r?void 0:r.attributes)||void 0===n?void 0:n.unit_of_measurement)||"",l=Ta(e,o,t,a);return s?`${l} ${s}`:l}(e,i.rain_rate_sensor,1);s="—"===t?"Raining":t}else s="No rain";return{label:a,value:s,entity:n,stateEntity:r,active:t,mdi:o,tap_action:i.tap_action,hold_action:i.hold_action,double_tap_action:i.double_tap_action}}function $a(e,i){const t=Array.isArray(i.metrics)&&i.metrics.length?i.metrics:function(e){const i=[{entity:e.wind_speed_sensor,name:"Wind"},{entity:e.wind_gust_sensor,name:"Gust"},{entity:e.temp_min_24h_sensor,name:"24h Min"},{entity:e.temp_max_24h_sensor,name:"24h Max"},{type:"uv",entity:e.uv_sensor,name:"UV"},{entity:e.solar_lux_sensor,name:"Solar"},{entity:e.pressure_sensor,name:"Pressure"}].filter((e=>e.entity));(e.rain_state_sensor||e.rain_rate_sensor)&&i.splice(4,0,{type:"rain",name:"Rain",rain_state_sensor:e.rain_state_sensor,rain_rate_sensor:e.rain_rate_sensor,rain_rate_threshold:e.rain_rate_threshold});return i}(i);return t.filter((e=>e&&("rain"===e.type?e.rain_state_sensor||e.rain_rate_sensor:e.entity))).map((t=>{var a,n;if("rain"===t.type)return Za(e,t);const r=wa(e,t.entity),o=t.name||(null===(a=null==r?void 0:r.attributes)||void 0===a?void 0:a.friendly_name)||t.entity||"",s=function(e,i,t){var a,n;const r=String(i.type||"").toLowerCase(),o=String((null===(a=null==t?void 0:t.attributes)||void 0===a?void 0:a.unit_of_measurement)||"").toLowerCase(),s=String((null===(n=null==t?void 0:t.attributes)||void 0===n?void 0:n.device_class)||"").toLowerCase();return"uv"===r||i.entity===e.uv_sensor||o.includes("uv index")||"ultraviolet_index"===s}(i,t,r)?function(e,i){const t=fa(e,i);if(void 0===t)return{value:"—"};const a=function(e){return e<3?{label:"Low",color:"#4caf50"}:e<6?{label:"Moderate",color:"#fbc02d"}:e<8?{label:"High",color:"#fb8c00"}:e<11?{label:"Very High",color:"#e53935"}:{label:"Extreme",color:"#ab47bc"}}(t);return{value:`${Ta(e,t,Number.isInteger(t)?0:1)} · ${a.label}`,color:a.color}}(e,t.entity):void 0;return{label:o,value:null!==(n=null==s?void 0:s.value)&&void 0!==n?n:Oa(e,t.entity),valueColor:null==s?void 0:s.color,entity:t.entity,mdi:t.icon||void 0,stateEntity:t.entity,tap_action:t.tap_action,hold_action:t.hold_action,double_tap_action:t.double_tap_action}}))}function Ga(e){return Array.isArray(e)?e.filter((e=>!!e&&"object"==typeof e)).map((e=>({condition:"string"==typeof e.condition?e.condition:void 0,datetime:"string"==typeof e.datetime?e.datetime:void 0,temperature:e.temperature,precipitation_probability:e.precipitation_probability,precipitation:e.precipitation,humidity:e.humidity,wind_speed:e.wind_speed,wind_gust_speed:e.wind_gust_speed,uv_index:e.uv_index,cloud_coverage:e.cloud_coverage,templow:e.templow}))):[]}function Wa(e,i){return void 0===Va(i)?"":Ge(null==e?void 0:e.hass,i.datetime)}function Pa(e){if(null==e||"string"==typeof e&&!e.trim())return;const i=Number(e);return Number.isFinite(i)?i:void 0}function Ra(e,i){return Pa(e[i])}function Va(e){if(!e.datetime)return;const i=new Date(e.datetime).getTime();return Number.isFinite(i)?i:void 0}function Fa(e,i){return e.reduce(((e,t)=>{var a;const n=Va(t);return void 0!==n&&e.push({t:n,v:null!==(a=Ra(t,i))&&void 0!==a?a:null,data:t}),e}),[]).sort(((e,i)=>e.t-i.t))}function Ba(e){return e.filter((e=>null!==e.v))}function Ha(e){return Ba(e).length>=2}function Ja(e){const i=e.slice(1).map(((i,t)=>i.t-e[t].t));return i.map(((e,t)=>{const a=[i[t-1],i[t+1]].filter((e=>void 0!==e&&e>0));return 2===a.length&&a.every((i=>e>1.5*i))}))}function Xa(e){const i=Ja(e);return e.flatMap(((t,a)=>i[a]?[t,{t:(t.t+e[a+1].t)/2,v:null}]:[t]))}function Ka(e){const i=Ja(e),t=e.slice(1).map(((i,t)=>i.t-e[t].t)).filter(((e,t)=>e>0&&!i[t]));return 1.5*(t.length?Math.max(...t):36e5)}function qa(e,i){if(!i)return"";const t=new Date(i);if(Number.isNaN(t.getTime()))return"";const a=new Intl.DateTimeFormat("en-US",{timeZone:_e(null==e?void 0:e.hass),year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(t),n=e=>{var i;return(null===(i=a.find((i=>i.type===e)))||void 0===i?void 0:i.value)||""};return`${n("year")}-${n("month")}-${n("day")}`}function en(e,i){return Pa(e[i])}function tn(e,i,t){return Math.max(0,Math.min(100,(e-i)/(t-i)*100))}function an(e){return Sa(e.graph_height,82,260)||118}function nn(e){return Sa(e.graph_horizontal_lines,2,9)||5}function rn(e,i,t,a){const n=t.slice(0,7);if(!n.length)return G;const r=function(e,i){const t=new Map;return i.forEach((i=>{const a=qa(e,i.datetime),n=Ra(i,"temperature");if(!a||void 0===n)return;const r={item:i,value:n},o=t.get(a)||{};(!o.low||n<o.low.value)&&(o.low=r),(!o.high||n>o.high.value)&&(o.high=r),t.set(a,o)})),t}(e,a),{min:o,max:s}=function(e,i){const t=[];if(e.forEach((e=>{const i=en(e,"templow"),a=en(e,"temperature");void 0!==i&&t.push(i),void 0!==a&&t.push(a)})),i.forEach((e=>{const i=Ra(e,"temperature");void 0!==i&&t.push(i)})),!t.length)return{min:0,max:1};const a=5*Math.floor((Math.min(...t)-2)/5);let n=5*Math.ceil((Math.max(...t)+2)/5);return n<=a&&(n=a+1),{min:a,max:n}}(n,a),l=qa(e,(new Date).toISOString()),c=function(e,i){return fa(e,i.temp_sensor)}(e,i);return E`
    <section class="weather-daily-forecast">
      <div class="weather-daily-forecast-heading">
        <span>Daily Forecast</span>
      </div>
      ${n.map((t=>{var a,n,d,g;const u=qa(e,t.datetime),M=r.get(u),h=null!==(a=en(t,"templow"))&&void 0!==a?a:null===(n=null==M?void 0:M.low)||void 0===n?void 0:n.value,I=null!==(d=en(t,"temperature"))&&void 0!==d?d:null===(g=null==M?void 0:M.high)||void 0===g?void 0:g.value;if(void 0===h||void 0===I)return G;const N=tn(h,o,s),p=tn(I,o,s),y=Math.max(4,p-N),m=String(t.condition||""),D=Pa(t.precipitation_probability),j=void 0!==D?`Rain ${Math.round(D)}%`:"",z=u===l&&void 0!==c?tn(c,o,s):void 0;return E`
          <div class="weather-daily-row">
            <div class="weather-daily-day">
              <span class="weather-daily-day-name">${function(e,i){var t,a;if(!i)return"";const n=new Date(i);return Number.isNaN(n.getTime())?"":new Intl.DateTimeFormat(null===(a=null===(t=null==e?void 0:e.hass)||void 0===t?void 0:t.locale)||void 0===a?void 0:a.language,{weekday:"long",timeZone:_e(null==e?void 0:e.hass)}).format(n)}(e,t.datetime)}</span>
              <span class="weather-daily-date">${function(e,i){var t,a;if(!i)return"";const n=new Date(i);return Number.isNaN(n.getTime())?"":new Intl.DateTimeFormat(null===(a=null===(t=null==e?void 0:e.hass)||void 0===t?void 0:t.locale)||void 0===a?void 0:a.language,{day:"numeric",month:"long",timeZone:_e(null==e?void 0:e.hass)}).format(n)}(e,t.datetime)}</span>
            </div>
            <div class="weather-daily-condition">
              ${Ua(i,Ca(m),`weather-daily-icon weather-condition-${_a(m)}`,La(m))}
              ${j?E`<span title="Chance of precipitation">${j}</span>`:G}
            </div>
            <div class="weather-daily-low">
              <span>${h.toFixed(0)}°</span>
              ${(null==M?void 0:M.low)?E`<small>${Wa(e,M.low.item)}</small>`:G}
            </div>
            <div class="weather-daily-range">
              <div class="weather-daily-track"></div>
              <div
                class="weather-daily-segment"
                style=${`left:${N.toFixed(1)}%;width:${y.toFixed(1)}%;background:linear-gradient(90deg, ${xa(h)}, ${xa(I)});`}
              ></div>
              ${void 0!==z?E`
                <span class="weather-daily-current-dot" style=${`left:${z.toFixed(1)}%;`}></span>
              `:G}
            </div>
            <div class="weather-daily-high">
              <span>${I.toFixed(0)}°</span>
              ${(null==M?void 0:M.high)?E`<small>${Wa(e,M.high.item)}</small>`:G}
            </div>
          </div>
        `}))}
    </section>
  `}function on(e){e.stopPropagation()}function sn(e,i,t){i.preventDefault(),i.stopPropagation(),t&&"function"==typeof(null==e?void 0:e._openMoreInfo)&&e._openMoreInfo(t)}function ln(e,i,t){"Enter"!==i.key&&" "!==i.key||sn(e,i,t)}function cn(e,i){const t=void 0===i||""===i?void 0:new Date(i);if(!t||Number.isNaN(t.getTime()))return"";const a=We(null==e?void 0:e.hass,t)===We(null==e?void 0:e.hass,new Date)?Ge(null==e?void 0:e.hass,t):Pe(null==e?void 0:e.hass,t,{year:!1});return a?`since ${a}`:""}function dn(e,i){var t;return cn(e,null===(t=wa(e,i))||void 0===t?void 0:t.last_changed)}function gn(e,i,t,a){i.preventDefault(),i.stopPropagation(),t&&a&&"function"==typeof(null==e?void 0:e._setWeatherForecastSourceSelection)&&e._setWeatherForecastSourceSelection(t,a)}function un(e,i){return`${Ze(null==e?void 0:e.hass,Math.round(i)||0,{digits:0})}°`}function Mn(e,i){return`${Ze(null==e?void 0:e.hass,Math.round(i)||0,{digits:0})}%`}function hn(e,i,t){return{id:"temperature",label:"Temperature",points:i,curve:"smooth",maxGapMs:t,colorAt:e=>xa(e.v),colorBlend:"smooth",extremes:!0,format:i=>un(e,i)}}function In(e,i,t,a="primary"){return{id:"precipitation",label:"Chance of precipitation",points:i,curve:"smooth",maxGapMs:t,axis:a,color:"var(--space-hub-rain-color, #38c7f3)",format:i=>Mn(e,i)}}function Nn(e){return{pad:0,minSpan:1,integer:!0,format:i=>un(e,i)}}function pn(e){return{min:0,max:100,format:i=>Mn(e,i)}}function yn(e,i,t){return Object.assign(Object.assign({},t),{hass:null==e?void 0:e.hass,height:an(i),lines:nn(i)})}function mn(e,i,t,a){var n,r,o;const s=null===(o=null===(r=null===(n=t.selection)||void 0===n?void 0:n.values.find((e=>e.point)))||void 0===r?void 0:r.point)||void 0===o?void 0:o.data,l=String((null==s?void 0:s.condition)||""),c=a&&s?Ua(i,Ca(l),`weather-conditions-selected-icon weather-condition-${_a(l)}`,La(l),"inline"):G;return et(t,{hass:null==e?void 0:e.hass,extra:c})}function Dn(e,i,t){const a=function(e,i){if(i<=0||!e.length)return[];const t=(e,i=e.t)=>({item:e.data,t:i});if(e.length<=i)return e.map((e=>t(e)));const a=e[0].t,n=e[e.length-1].t-a;if(!Number.isFinite(n)||n<=0)return[];const r=i=>e.reduce(((e,t)=>Math.abs(t.t-i)<Math.abs(e.t-i)?t:e),e[0]);if(1===i){const e=a+n/2;return[t(r(e),e)]}return Array.from({length:i},((e,o)=>{const s=a+o/(i-1)*n;return t(r(s),s)}))}(Ba(t),function(e){const i=Number(e.temperature_icon_count);return Number.isFinite(i)?Math.max(0,Math.min(72,Math.floor(i))):8}(e));return a.length?E`
    <div class="weather-conditions-icons">
      ${a.map((t=>{const a=String(t.item.condition||"");return E`
          <span class="weather-conditions-icon-slot" style=${`left:${i.xPercent(t.t).toFixed(2)}%;`}>
            ${Ua(e,Ca(a),`weather-conditions-icon weather-condition-${_a(a)}`,La(a))}
          </span>
        `}))}
    </div>
  `:G}function jn(e,i,t,a,n,r){if(t.length<2)return G;if("combined"===function(e){return"combined"===String(e.forecast_graph_mode||"").toLowerCase()?"combined":"separate"}(i)&&(a.includes("temperature")||a.includes("precipitation_probability"))){const a=function(e,i,t,a){const n=null==e?void 0:e._charts,r=Fa(t,"temperature"),o=Fa(t,"precipitation_probability"),s=Ha(r),l=Ha(o);if(!n||!s&&!l)return G;const c=Ka(s?r:o),d=[];s&&d.push(hn(e,Xa(r),c)),l&&d.push(In(e,Xa(o),c,"secondary"));const g=n.render(yn(e,i,{id:a,label:"Temperature and precipitation forecast graph",series:d,axes:{primary:Nn(e),secondary:pn(e)}}));return Ki({className:"weather-conditions-graph weather-conditions-combined",title:"Temperature & Precipitation",readout:mn(e,i,g.model,!0),legend:d.length>1?it(d):G,above:s?Dn(i,g.model,r):G,body:g.svg})}(e,i,t,`${n}-combined`);return a===G?G:E`
      <div class="weather-conditions-panel">
        ${a}
      </div>
    `}const o=`${n}-temperature`,s=`${n}-precipitation`,l=`${n}-sync`,c=a.includes("temperature")?function(e,i,t,a,n){const r=null==e?void 0:e._charts,o=Fa(t,"temperature");if(!r||!Ha(o))return G;const s=r.render(yn(e,i,{id:a,label:"Temperature forecast graph",selectionGroup:n,series:[hn(e,Xa(o),Ka(o))],axes:{primary:Nn(e)}}));return Ki({className:"weather-conditions-graph weather-conditions-temp",title:"Temperature",readout:mn(e,i,s.model,!0),above:Dn(i,s.model,o),body:s.svg})}(e,i,t,o,r?l:o):G,d=a.includes("precipitation_probability")?function(e,i,t,a,n){const r=null==e?void 0:e._charts,o=Fa(t,"precipitation_probability");if(!r||!Ha(o))return G;const s=r.render(yn(e,i,{id:a,label:"Chance of precipitation forecast graph",selectionGroup:n,series:[In(e,Xa(o),Ka(o))],axes:{primary:pn(e)}}));return Ki({className:"weather-conditions-graph weather-conditions-rain",title:"Chance of Precipitation",readout:mn(e,i,s.model,!1),body:s.svg})}(e,i,t,s,r?l:s):G;return c===G&&d===G?G:E`
    <div class="weather-conditions-panel">
      ${c}
      ${d}
    </div>
  `}function zn(e,i){var t,a,n;const r=Array.isArray(i.forecast_sources)?i.forecast_sources.filter((e=>null==e?void 0:e.entity)):[],o=i.selected_forecast_entity||i.forecast_entity||i.entity,s=Aa(wa(e,o)).toLowerCase(),l=i.name||"Weather",c=ka(e,i.temp_sensor),d=function(e,i){const t=fa(e,i);return void 0===t?"—%":`${Ta(e,t,0)}%`}(e,i.humidity_sensor),g=ka(e,i.feels_like_sensor),u=$a(e,i),M=!1===i.show_forecast?[]:Ga(i.forecast),h=!1===i.show_forecast?[]:Ga(i.daily_forecast),I=!1!==i.show_forecast&&r.length>1,N=Number(i.forecast_slots),p=Number.isFinite(N)&&N>0?Math.min(Math.floor(N),72):8,y=function(e){const i=Array.isArray(e)?e:"string"==typeof e?e.split(","):ma,t=[];return i.forEach((e=>{const i=ja[String(e||"").trim().toLowerCase().replace(/[-\s]/g,"_")];i&&!t.includes(i)&&t.push(i)})),t.length?t:ma}(i.forecast_fields),m=M.slice(0,p),D=String((null===(t=M[0])||void 0===t?void 0:t.condition)||s||"").toLowerCase()||s,j=`weather-icon weather-condition-${_a(D)}`,z=i.forecast_graph_key||`weather-${i.entity||l}`,b=!1!==i.sync_graphs,x=jn(e,i,m,y,z,b),w=rn(e,i,h,M),v=Array.isArray(i.chips)?i.chips:[],A=Sa(null!==(a=i.temp_size)&&void 0!==a?a:i.temperature_size,18,56),f=Sa(i.icon_size,28,160),T=Number(i.icon_offset_x),O=Number(i.icon_offset_y),k=Sa(i.conditions_icon_size,8,48),S=Sa(i.conditions_icon_scale,.5,2.5),L=Sa(i.temperature_readout_icon_size,8,48),_=Sa(i.temperature_readout_icon_scale,.5,2.5),C=Sa(i.daily_icon_size,8,48),Y=Number(i.metric_columns),Q=Number.isFinite(Y)&&Y>0?Math.max(1,Math.min(4,Math.round(Y))):3,U=function(e,i){const t=[i.temp_sensor,i.humidity_sensor,i.feels_like_sensor].filter(Boolean),a=t.length?t:[i.entity].filter(Boolean);let n=0;return a.forEach((i=>{const t=wa(e,i),a=Date.parse((null==t?void 0:t.last_reported)||(null==t?void 0:t.last_updated)||"");Number.isFinite(a)&&(n=Math.max(n,a))})),n}(e,i),Z=function(e,i){const t=Number(e.stale_minutes);return!(!Number.isFinite(t)||t<=0||!i)&&Date.now()-i>6e4*t}(i,U),$=Z?cn(e,U):"",W=!1!==i.show_forecast&&ra(e,o),P=(null===(n=r.find((e=>e.entity===o)))||void 0===n?void 0:n.name)||va(e,o),R=W?dn(e,o):"",V=[A?`--weather-temp-size:${A}px;`:"",f?`--weather-icon-size:${f}px;--weather-icon-bg-size:${f+16}px;`:"",Number.isFinite(T)?`--weather-icon-x:${T}px;`:"",Number.isFinite(O)?`--weather-icon-y:${O}px;`:"",k?`--weather-conditions-icon-size:${k}px;`:"",S?`--weather-conditions-icon-scale:${S};`:"",L?`--weather-conditions-selected-icon-size:${L}px;`:"",_?`--weather-conditions-selected-icon-scale:${_};`:"",C?`--weather-daily-icon-size:${C}px;`:"",`--weather-metric-columns:${Q};`].filter(Boolean).join(""),F=I?E`
    <div class="weather-source-picker weather-forecast-source-picker" role="tablist" aria-label="Weather forecast source">
      ${r.map((t=>{const a=t.entity===o,n=t.name||va(e,t.entity),r=ra(e,t.entity),s=r?dn(e,t.entity):"";return E`
          <button
            class=${`weather-source-option${a?" active":""}${r?" weather-source-down":""}`}
            type="button"
            role="tab"
            aria-selected=${a?"true":"false"}
            aria-label=${r?`${n}, not updating`:n}
            title=${r?`Use ${n} forecast (not updating${s?` ${s}`:""})`:`Use ${n} forecast`}
            @pointerdown=${on}
            @click=${a=>gn(e,a,i.forecast_source_key,t.entity)}
            @keyup=${a=>function(e,i,t,a){"Enter"!==i.key&&" "!==i.key||gn(e,i,t,a)}(e,a,i.forecast_source_key,t.entity)}
          ><span class="weather-source-label">${n}</span>${r?E`<span class="weather-source-dot" aria-hidden="true"></span>`:G}</button>
        `}))}
    </div>
  `:G;return E`
    <div class="tile-wrap weather-tile-container">
      <div class=${"weather-tile-wrap"+(Z?" weather-tile-stale":"")} style=${V}>
        <div class="weather-tile">
          <div class=${"weather-content"+(v.length?" weather-content-chips":"")}>
          <div class="weather-top">
            <div class="weather-heading">
              <div class="weather-primary">
                <span
                  class="weather-temp weather-clickable"
                  role="button"
                  tabindex="0"
                  aria-label="Open outdoor temperature details"
                  @pointerdown=${on}
                  @pointerup=${on}
                  @click=${t=>sn(e,t,i.temp_sensor)}
                  @keyup=${t=>ln(e,t,i.temp_sensor)}
                >${c}</span>
                <span
                  class="weather-humidity weather-clickable"
                  role="button"
                  tabindex="0"
                  aria-label="Open outdoor humidity details"
                  @pointerdown=${on}
                  @pointerup=${on}
                  @click=${t=>sn(e,t,i.humidity_sensor)}
                  @keyup=${t=>ln(e,t,i.humidity_sensor)}
                >${d}</span>
              </div>
              <div
                class="weather-feels weather-clickable"
                role="button"
                tabindex="0"
                aria-label="Open feels like temperature details"
                @pointerdown=${on}
                @pointerup=${on}
                @click=${t=>sn(e,t,i.feels_like_sensor)}
                @keyup=${t=>ln(e,t,i.feels_like_sensor)}
              >Feels like ${g}</div>
              ${Z?function(e){const i=e.ariaLabel?[e.ariaLabel,e.secondary].filter(Boolean).join(", "):void 0,t=E`${we(e.icon)}<span
      class="family-chip-text"
      aria-hidden=${ze(i?"true":void 0)}
      ><span>${e.label}</span>${e.secondary?E`<span class="family-chip-secondary">${e.secondary}</span>`:G}</span
    >${i&&!e.onClick?E`<span class="family-visually-hidden">${i}</span>`:G}`,a=`family-chip ${e.className||""}`;return e.onClick?E`<button
        type="button"
        class=${a}
        data-tone=${e.tone||"neutral"}
        title=${e.title||e.label}
        aria-label=${ze(i)}
        aria-haspopup=${ze(e.hasPopup)}
        @click=${e.onClick}
      >
        ${t}
      </button>`:E`<span
        class=${a}
        data-tone=${e.tone||"neutral"}
        title=${e.title||e.label}
        >${t}</span
      >`}({label:"Data stale",icon:"mdi:clock-alert-outline",tone:"warning",secondary:$||void 0,ariaLabel:"Station data stale",className:"weather-stale"}):G}
            </div>
            <div class="weather-icon-wrap" aria-hidden="true">
              ${i.icon?E`<ha-icon class=${j} .icon=${i.icon}></ha-icon>`:Ua(i,Ca(D),j,La(D),"inline")}
            </div>
          </div>

          <div class="weather-grid">
            ${u.map((i=>E`
              <div
                class=${"weather-metric weather-clickable"+(i.active?" active":"")}
                title=${i.entity||i.label}
                role="button"
                tabindex="0"
                aria-label=${`Open ${i.label} details`}
                @hass-action=${t=>{"function"==typeof(null==e?void 0:e._onWeatherMetricAction)&&e._onWeatherMetricAction(t,i)}}
                .actionHandler=${Jt({hasHold:!0,hasDoubleClick:!!i.double_tap_action})}
              >
                ${i.mdi?E`<ha-icon class="weather-metric-icon" .icon=${i.mdi}></ha-icon>`:i.icon?Ua("meteocons",i.icon,"weather-metric-icon",i.label):function(e,i){const t=wa(e,i.stateEntity);return(null==e?void 0:e.hass)&&t?E`<ha-state-icon class="weather-metric-icon" .hass=${e.hass} .stateObj=${t}></ha-state-icon>`:E`<ha-icon class="weather-metric-icon" icon="mdi:gauge"></ha-icon>`}(e,i)}
                <span class="weather-metric-label">${i.label}</span>
                <span class="weather-metric-value" style=${i.valueColor?`color:${i.valueColor}`:G}>${i.value}</span>
              </div>
            `))}
          </div>

          ${F}
          ${W?fe({tone:"warning",icon:"mdi:cloud-alert-outline",message:`${P} has not updated${R?` ${R}`:""}. Showing the last forecast received.`,role:"status",className:"weather-forecast-outage"}):G}
          ${x}
          ${w}
          </div>

          ${v.length?E`<div class="weather-chips-bottom-right">
                ${v.map((i=>E`
                  <div
                    class="weather-chip-hit weather-clickable"
                    role="button"
                    tabindex="0"
                    aria-label=${`Open ${(null==i?void 0:i.entity)||"chip"} details`}
                    @pointerdown=${on}
                    @pointerup=${on}
                    @click=${t=>sn(e,t,(null==i?void 0:i.entity)||(null==i?void 0:i.tap_entity))}
                    @keyup=${t=>ln(e,t,(null==i?void 0:i.entity)||(null==i?void 0:i.tap_entity))}
                  >
                    ${aa(e,i)}
                  </div>
                `))}
              </div>`:G}
        </div>
      </div>
    </div>
  `}const bn={off:"Off",cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto",default:"On"};const xn={heating:"Heating",idle:"Idle",off:"Off",unavailable:"Unavailable"};const wn=(...e)=>e.filter(Boolean).join(" ");function vn(e,i){return i&&i.length?E`${i.map(((i,t)=>function(e,i,t){const a=i,n=(Array.isArray(i)?i:Array.isArray(null==a?void 0:a.row)?a.row:[]).filter((e=>!1!==(null==e?void 0:e.enabled)));let r=Array.isArray(null==a?void 0:a.cards)?a.cards:Array.isArray(null==a?void 0:a.extra_cards)?a.extra_cards:[];if(!Array.isArray(r)||!r.length){const e=(null==a?void 0:a.card)||(null==a?void 0:a.extra_card);e&&"object"==typeof e&&(r=[e])}const o=Math.max(1,n.length||1),s=Array.isArray(r)&&r.length&&"function"==typeof(null==e?void 0:e._renderEmbeddedRowCard)?E`<div class="switch-row-cards">
        ${r.map(((i,a)=>e._renderEmbeddedRowCard(i,`switch-row-${t}-card-${a}`)))}
      </div>`:G;return n.length||s!==G?E`
    <div class="switch-row-wrap">
      <div class="switch-row" style=${`--cols:${o}`}>${n.map((i=>function(e,i){var t,a,n,r,o,s,l,c,d,g;const u="string"==typeof(null==i?void 0:i.entity)?i.entity:"",M=(null==i?void 0:i.icon)||"",h=(null==i?void 0:i.name)||"",I=(null===(r=null===(n=null===(a=null===(t=null==e?void 0:e.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[u])||void 0===n?void 0:n.attributes)||void 0===r?void 0:r.friendly_name)||"",N=h||I||u,p=String((null==i?void 0:i.type)||"switch").toLowerCase(),y="smart_plug"===p,m="lock"===p||u.startsWith("lock."),D="gate"===p||"sliding_gate"===p,j=m||D,z=String((null===(l=null===(s=null===(o=null==e?void 0:e.hass)||void 0===o?void 0:o.states)||void 0===s?void 0:s[u])||void 0===l?void 0:l.state)||"").toLowerCase(),b=e=>Array.isArray(e)&&!["","unknown","unavailable"].includes(z)&&e.some((e=>"string"==typeof e&&e.toLowerCase()===z)),x=Array.isArray(null==i?void 0:i.active_states)?b(i.active_states):D?["on","open","opening","closing"].includes(z):"function"==typeof(null==e?void 0:e._isSwitchActive)?e._isSwitchActive(u,p):m?"unlocked"===((null===(g=null===(d=null===(c=null==e?void 0:e.hass)||void 0===c?void 0:c.states)||void 0===d?void 0:d[u])||void 0===g?void 0:g.state)||"").toLowerCase():"function"==typeof(null==e?void 0:e._isOn)&&e._isOn(u),w=(null==i?void 0:i.icon_size)||(null==i?void 0:i["icon-size"]),v=(null==i?void 0:i.font_weight)||(null==i?void 0:i["font-weight"]),A=(null==i?void 0:i.font_size)||(null==i?void 0:i["font-size"]),f=(null==i?void 0:i.icon_active)||(null==i?void 0:i.icon_on)||(null==i?void 0:i["icon-active"])||(null==i?void 0:i["icon-on"]),T=(null==i?void 0:i.icon_inactive)||(null==i?void 0:i.icon_off)||(null==i?void 0:i["icon-inactive"])||(null==i?void 0:i["icon-off"]),O=x?f||M||T:T||M,k=e=>{if(null==e||""===e)return"";const i=String(e).trim();return i?/^-?\d+(\.\d+)?$/.test(i)?`${i}px`:i:""},S=k(w),L=k(A),_=[S&&`--family-device-icon-size:${S}`,L&&`--family-device-name-size:${L}`,v&&`--family-device-name-weight:${v}`].filter(Boolean).join(";"),C="undefined"!=typeof customElements&&!!customElements.get("ha-control-button"),Y=y?"smart":j?"lock":"",Q=x?"on":"off",U="function"==typeof(null==e?void 0:e._resolveSwitchTemplates)?e._resolveSwitchTemplates(i):[],Z=(ae=Array.isArray(U)?U.map((e=>e&&"object"==typeof e?e.value:e)):[],ae.map((e=>null==e?"":String(e).trim())).filter(Boolean).slice(0,2)),$=Je(null==e?void 0:e.hass,u),W=$?void 0:Z.find((e=>!/\d/.test(e))),P=!$&&function(e,i){const t=i?e?.states?.[i]:void 0;return!(!i||!t||!["on","off"].includes(String(t.state).toLowerCase())||"binary_sensor"===He(i)&&t.attributes?.device_class)}(null==e?void 0:e.hass,u),R=null!=W?W:P?"":Xe(null==e?void 0:e.hass,u),V=P?String("on"===z):G,F=Z.filter((e=>e!==W)),B=b(null==i?void 0:i.pending_states)||"function"==typeof(null==e?void 0:e._isSwitchPending)&&e._isSwitchPending(u),H=wn("switch-tile",Y,Q,B&&"pending"),J=t=>{"function"==typeof(null==e?void 0:e._onSwitchAction)&&e._onSwitchAction(t,i)},X=(null==i?void 0:i.glow_mode)||"static",K=j?ca:y?la:sa,{style:q,overlay:ee,unavailable:ie}=ua(e,i,K,X,x&&"none"!==X),te=function(e){const i=e.unavailable?"mdi:alert-circle-outline":e.icon,t=e.controlUnavailable&&!e.unavailable,a=e.controlUnavailableLabel||"Control unavailable",n=e.unavailable?"Unavailable":e.state,r=(e.readings||[]).filter(Boolean).slice(0,2),o=["family-device-disc",e.on&&!e.unavailable?"on":"",e.unavailable?"unavailable":""].filter(Boolean).join(" ");return E`<div
    class=${`family-device-tile ${e.className||""}`.trim()}
    style=${e.style||G}
  >
    <div class="family-device-layout">
      ${i||e.pending?E`<span class=${o} data-device-tone=${e.tone||"on"}
            >${e.pending?ve():E`<ha-icon .icon=${i} aria-hidden="true"></ha-icon>`}</span
          >`:G}
      <span class="family-device-text">
        ${e.name?E`<span class="family-device-name">${e.name}</span>`:G}
        ${n||t?E`<span class="family-device-state"
              >${t?E`<ha-icon
                    .icon=${"mdi:alert-circle-outline"}
                    title=${a}
                    aria-hidden=${n?G:"true"}
                    role=${n?"img":G}
                    aria-label=${n?a:G}
                  ></ha-icon>`:G}<span>${n||a}</span></span
            >`:G}
      </span>
      ${r.length?E`<span class="family-device-readings"
            >${r.map((e=>E`<span>${e}</span>`))}</span
          >`:G}
    </div>
  </div>`}({name:N,icon:O,on:x,tone:j?"alert":y?"power":"on",state:R,readings:F,pending:B,unavailable:$,controlUnavailable:ie&&!$,style:_});var ae;if(C)return E`
      <div class=${"tile-wrap"+(ie?" tile-unavailable":"")}>
        <div class="glow-under" style=${q}>${ee}</div>
        <ha-control-button
          class=${wn("switch-tile-btn",Y,Q,B&&"pending")}
          @hass-action=${J}
          .actionHandler=${Jt({hasHold:!0,hasDoubleClick:!!(null==i?void 0:i.double_tap_action)})}
          role="button" tabindex="0" aria-pressed=${V} aria-busy=${B?"true":"false"}
        >${te}</ha-control-button>
      </div>
    `;return E`
    <div class=${`tile-wrap ${H}${ie?" tile-unavailable":""}`}
         @hass-action=${J}
         .actionHandler=${Jt({hasHold:!0,hasDoubleClick:!!(null==i?void 0:i.double_tap_action)})}
         role="button" tabindex="0" aria-pressed=${V} aria-busy=${B?"true":"false"}>
      <div class="glow-under" style=${q}>${ee}</div>
      <div class="switch-face">${te}</div>
    </div>
  `}(e,i)))}</div>
      ${s}
    </div>
  `:E``}(e,i,t)))}`:G}const An=[Se,s`
  .metrics, .metrics * { box-sizing: border-box; }
  button:focus-visible, [role=button]:focus-visible, ha-control-button:focus-visible { outline:3px solid var(--primary-color); outline-offset:-3px; }
  button, ha-control-button { min-width:44px; min-height:44px; }
  @media (prefers-reduced-motion:reduce) { *, *::before, *::after { animation:none!important;transition:none!important; } }


  ha-card {
    border-radius: var(--family-radius, var(--ha-card-border-radius, 24px));
    background: var(--ha-card-background, var(--card-background-color));
    box-shadow: 0 10px 30px var(--panel-shadow-color);
    padding: var(--tile-padding-large);
    color: var(--primary-text-color);
    transition: filter 0.12s ease, box-shadow 0.12s ease;
    position: relative;
    /* Glows may fill tile gutters but must never spill onto another HA card. */
    overflow: clip;
  }

  /* Everything below is sized for the card's own width, not the screen's. */
  .metrics {
    container: space-hub / inline-size;
    --large-gap: 8px;
  }

  /* Single stacking context for all tiles so every glow stays strictly below
   * every tile surface (a tile's glow can never paint over an adjacent tile). */
  .root { display: grid; gap: var(--large-gap); isolation: isolate; }

  /* ==============================================
   * TILE SYSTEM
   * ============================================== */

  /* Base tile-wrap container so sibling glow-under can position reliably.
   * NOTE: no isolation here on purpose — tiles (z-index:1) and glows
   * (z-index:0) resolve within the shared .root stacking context so a glow
   * never renders on top of a neighbouring tile. */
  .tile-wrap { position: relative; width: 100%; min-width: 0; min-height: var(--tile-h); display: grid; }
  .tile-wrap.tile-unavailable { --tile-fault-color: var(--family-error); }

  .tile-wrap > ha-control-button,
  .switch-face {
    position: relative;
    z-index: 1;
    width: 100%;
    height: auto;
    min-width: 0;
    box-sizing: border-box;
    border-radius: var(--tile-border-radius);
    overflow: hidden;
    background: var(--tile-face);
    color: var(--primary-text-color);
    transition: background-color 0.16s ease;
    /* Home Assistant's button draws its own tint, padding and radius. */
    --control-button-border-radius: var(--tile-border-radius);
    --control-button-background-opacity: 0;
    --control-button-padding: 0px;
    --control-button-icon-color: var(--primary-text-color);
  }
  .tile-wrap > ha-control-button.on,
  .switch-tile.on > .switch-face { background: var(--tile-face-active); }

  .extra-cards {
    display: flex;
    flex-direction: column;
    gap: var(--large-gap);
    width: 100%;
  }

  .extra-cards .embedded-card,
  .extra-cards .embedded-card > * {
    width: 100%;
  }

  /* Embedded cards are foreground surfaces too. Keep Space Hub's glows below
   * their hosts without clipping focus outlines or altering card internals. */
  .embedded-card {
    position: relative;
    z-index: 1;
  }

  /* Header row grid: room, then AC and thermostat */
  .header-row { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--large-gap); align-items: stretch; --tile-h: var(--header-h); }
  .header-row.main-plus-one { grid-template-columns: minmax(0, 1fr) var(--climate-w, 88px); }
  .header-row.main-plus-two { grid-template-columns: minmax(0, 1fr) var(--climate-w, 88px) var(--climate-w, 88px); }
  .header-row.weather-row { align-items: start; }
  .header-row.weather-row > * { display: block; height: auto; min-height: 0; }

  @container space-hub (max-width: 480px) {
    .header-row.main-plus-two { --climate-w: 76px; }
  }
  @container space-hub (max-width: 430px) {
    .header-row { --climate-w: 76px; }
    /* A phone has no room for two climate tiles beside the name: they get their own row. */
    .header-row.main-plus-two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .header-row.main-plus-two > .main-wrap { grid-column: 1 / -1; }
    .header-row.main-plus-two > .climate-wrap { min-height: min(var(--tile-h), 60px); }
  }
  @container space-hub (max-width: 300px) {
    .header-row { --climate-w: 68px; }
  }

  .clickable { cursor: pointer; }
`],fn=s`
  /* ==============================================
   * CHIP STYLING SYSTEM
   * ============================================== */

  /* Base chip styling - used by all chip types */
  .chip {
    padding: var(--chip-padding);
    border-radius: var(--chip-border-radius);
    display:flex; align-items:center; justify-content:center;
    line-height:0; 
    background: var(--chip-background-color);
    min-width: var(--chip-icon-size);
    min-height: var(--chip-icon-size);
  }

  .chip ha-icon { 
    --mdc-icon-size: var(--chip-icon-size); 
    width: var(--chip-icon-size); 
    height: var(--chip-icon-size); 
    display:flex; 
    align-items:center; 
    justify-content:center; 
    margin:0; 
    padding:0; 
    line-height:0; 
    pointer-events:none; 
    color: var(--secondary-text-color); 
  }

  /* Lock movement: the shared pendingIndicator() at the chip icon size. */
  .chip .family-pending-indicator {
    width: var(--chip-icon-size);
    height: var(--chip-icon-size);
    flex-basis: var(--chip-icon-size);
  }

  .chip-unavailable {
    background: var(--chip-unavailable-background, rgba(0,0,0,0.12)) !important;
    opacity: 0.88;
  }

  .chip-unavailable ha-icon,
  ha-icon.icon-unavailable {
    color: var(--state-unavailable-color, var(--disabled-text-color, var(--secondary-text-color))) !important;
  }

  /* Ensure native HA elements pick up theme border radiuses */
  ha-chip, ha-badge { 
    border-radius: var(--chip-border-radius); 
  }

  /* ==============================================
   * ROOM STATUS CHIPS (under the room name)
   * ============================================== */

  .main-chips {
    display: flex;
    /* The light chip comes first in the markup and last on screen. */
    flex-direction: row-reverse;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 4px;
    --chip-background-color: var(--disc-rest);
    --chip-unavailable-background: var(--disc-rest);
    --status-icon-on-color: var(--icon-on-fill);
  }
  .main-chips .chip {
    box-sizing: border-box;
    width: calc(var(--chip-icon-size) + var(--chip-pad, 10px));
    height: calc(var(--chip-icon-size) + var(--chip-pad, 10px));
    padding: 0;
    border-radius: 50%;
  }
  .main-light-chip { color: var(--secondary-text-color); transition: background-color 0.16s ease, color 0.16s ease; }
  .main-light-chip.on { background: var(--switch-on-color); color: var(--icon-on-fill); }
  .main-light-chip ha-icon { color: inherit; }
`,Tn=s`
  /* ==============================================
   * ANIMATION KEYFRAMES
   * ============================================== */

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  /* ==============================================
   * ANIMATION UTILITIES
   * ============================================== */

  .spinning {
    animation: spin 1.5s linear infinite;
  }

  .glow-pulse {
    animation: glowPulse 2.8s ease-in-out infinite;
  }

  /* ==============================================
   * TRANSFORM UTILITIES
   * ============================================== */

  /* ==============================================
   * TRANSITION UTILITIES
   * ============================================== */

  .transition-fast {
    transition: all 0.12s ease;
  }

  .transition-medium {
    transition: all 0.18s ease;
  }

  .transition-slow {
    transition: all 0.28s ease;
  }

  .transition-transform {
    transition: transform 0.12s ease;
  }

  .transition-shadow {
    transition: box-shadow 0.12s ease;
  }

  .transition-colors {
    transition: background-color 0.12s ease, color 0.12s ease;
  }
`,On=s`
  /* The header of a card about one room needs no surface of its own. */
  .tile-wrap > ha-control-button.main-tile.flat { background: transparent; }

  .main-wrap { --readings-inset: 14px; }
  .main-wrap.flat-wrap { --readings-inset: 10px; }
  .main-inner {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 4px var(--readings-inset) 4px 10px;
    box-sizing: border-box;
    text-align: start;
  }
  .main-tile.flat .main-inner { gap: 10px; padding-left: 4px; }

  .main-disc {
    /* Room for the icon inside the tile, whatever size either is set to. */
    --disc: min(max(42px, calc(var(--main-icon-size, 26px) + 16px)), calc(var(--tile-h) - 14px));
    flex: none;
    width: var(--disc);
    height: var(--disc);
    display: grid;
    place-items: center;
    border-radius: calc(var(--disc) * 0.31);
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .main-tile.on .main-disc { background: var(--switch-on-color); color: var(--icon-on-fill); }
  .main-icon {
    --glyph: min(var(--main-icon-size, 26px), calc(var(--disc) - 12px));
    display: flex;
    width: var(--glyph);
    height: var(--glyph);
    --mdc-icon-size: var(--glyph);
    color: inherit;
  }

  .main-text { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
  .main-name {
    font-size: 16px;
    line-height: 20px;
    font-weight: 600;
    color: var(--primary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .main-readings {
    flex: none;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .main-tile .main-readings { visibility: hidden; }
  /* Above the tile face, on the exact place of the hidden copy. The buttons share the whole
   * height of the tile, so each is as easy to hit as its size allows. */
  .main-readings.live {
    position: absolute;
    z-index: 2;
    inset: 0 0 0 auto;
    align-items: stretch;
    pointer-events: none;
  }
  .live > * { flex: 1 1 auto; }
  .live > .reading-button { align-items: flex-end; }
  .live > .reading-button:only-child { align-items: center; }
  .live > .main-secondary { align-items: stretch; justify-content: flex-end; gap: 0; }
  .live > .main-secondary > * { padding-left: 4px; padding-right: 4px; }
  .live > .main-secondary > :first-child { padding-left: 12px; }
  .live > .main-secondary > :last-child { padding-right: var(--readings-inset); }
  .live > .main-secondary:only-child > * { align-items: center; }
  .reading-button {
    display: flex;
    align-items: flex-start;
    justify-content: flex-end;
    min-width: 0;
    min-height: 0;
    margin: 0;
    padding: 0 var(--readings-inset) 0 12px;
    border: 0;
    border-radius: var(--tile-border-radius);
    background: none;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    text-align: end;
    white-space: nowrap;
    cursor: pointer;
    pointer-events: auto;
    -webkit-tap-highlight-color: transparent;
  }
  .reading-button > :last-child { border-radius: 4px; transition: background-color 0.12s ease, box-shadow 0.12s ease; }
  @media (hover: hover) {
    .reading-button:hover > :last-child { --hover: color-mix(in srgb, var(--primary-color) 18%, var(--tile-face)); background: var(--hover); box-shadow: 0 0 0 3px var(--hover); }
  }
  .reading-button:active > :last-child { --hover: color-mix(in srgb, var(--primary-color) 28%, var(--tile-face)); background: var(--hover); box-shadow: 0 0 0 3px var(--hover); }

  .temperature-value { font-size: 22px; line-height: 25px; font-weight: 600; letter-spacing: -0.01em; }
  .temperature-value.missing { font-size: 14px; letter-spacing: 0; color: var(--family-error); }
  .main-secondary,
  .main-reading { display: flex; align-items: center; }
  .main-secondary {
    gap: 8px;
    font-size: calc(var(--chip-text-font-size) + 1px);
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .main-reading { gap: 2px; }
  .main-reading ha-icon {
    display: flex;
    width: var(--chip-icon-size);
    height: var(--chip-icon-size);
    --mdc-icon-size: var(--chip-icon-size);
  }

  .room-header .main-name { font-size: 18px; line-height: 22px; font-weight: 700; }
  .room-header .main-text { gap: 6px; }
  .room-header .temperature-value { font-size: 28px; line-height: 30px; }
  .room-header .temperature-value.missing { font-size: 14px; }

  @container space-hub (max-width: 430px) {
    .main-inner, .main-tile.flat .main-inner { gap: 8px; }
    .main-disc { --disc: min(46px, calc(var(--tile-h) - 14px)); }
    /* Four chips on one line beside a thermostat. */
    .main-chips { --chip-pad: 6px; gap: 3px; }
  }
  @container space-hub (max-width: 330px) {
    .main-wrap.flat-wrap { --readings-inset: 4px; }
    .main-disc { --disc: 42px; }
    .room-header .main-name { font-size: 16px; }
    .room-header .temperature-value { font-size: 22px; }
    .room-header .temperature-value.missing { font-size: 12px; }
  }
  @container space-hub (max-width: 300px) {
    .main-wrap { --readings-inset: 8px; }
    .main-inner { gap: 6px; padding-left: 6px; }
    .main-tile.flat .main-inner { gap: 6px; padding-left: 2px; }
    .main-disc { --disc: 36px; }
    .main-name, .room-header .main-name { font-size: 15px; }
  }
`,kn=s`
  .weather-tile-container {
    height: auto;
    align-self: start;
    overflow: visible;
  }

  .weather-tile-wrap {
    position: relative;
    z-index: 1;
    width: 100%;
    height: auto;
    align-self: start;
    border-radius: var(--tile-border-radius);
    background: var(--space-hub-tile-background, var(--family-tile));
    backdrop-filter: blur(10px);
    box-shadow: var(--tile-shadow-default);
    overflow: hidden;
    clip-path: inset(0 round var(--tile-border-radius));
    background-clip: padding-box;
    -webkit-mask-image: -webkit-radial-gradient(white, black);
    mask-image: radial-gradient(circle, white 99%, transparent 100%);
    --weather-temp-size: 31px;
    --weather-icon-size: 42px;
    --weather-icon-bg-size: 58px;
    --control-button-border-radius: var(--tile-border-radius);
  }

  .weather-tile {
    position: relative;
    width: 100%;
    height: auto;
    border-radius: inherit;
    box-shadow: none;
    background: transparent;
    backdrop-filter: none;
    overflow: visible;
    clip-path: none;
    background-clip: border-box;
    --ha-ripple-color: transparent;
    --control-button-border-radius: inherit;
    transition: transform 0.12s ease, box-shadow 0.12s ease, filter 0.12s ease;
  }

  .weather-tile:hover,
  .weather-tile::part(button):hover {
    background: transparent;
    transform: none;
    filter: none;
  }

  .weather-tile::part(button) {
    width: 100%;
    height: auto;
    display: block;
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    border-radius: var(--tile-border-radius);
    overflow: hidden;
    clip-path: inset(0 round var(--tile-border-radius));
    background-clip: padding-box;
  }

  .weather-content {
    position: relative;
    padding: var(--tile-padding-large);
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    color: var(--primary-text-color);
    pointer-events: auto;
  }

  .weather-clickable {
    pointer-events: auto;
    cursor: pointer;
    border-radius: 6px;
    transition: background 0.12s ease, box-shadow 0.12s ease, color 0.12s ease;
  }

  .weather-clickable:hover {
    background: color-mix(in srgb, var(--primary-color) 12%, transparent);
  }

  /* Outline rather than box-shadow, so active metrics keep a visible ring. */
  .weather-clickable:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }

  .weather-top {
    position: relative;
    display: block;
    min-width: 0;
  }

  .weather-icon-wrap {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 1;
    display: grid;
    place-items: center;
    width: var(--weather-icon-bg-size);
    height: var(--weather-icon-bg-size);
    color: var(--state-weather-sunny-color, #f6a000);
    background: transparent;
    pointer-events: none;
    transform: translate(var(--weather-icon-x, 0px), var(--weather-icon-y, 0px));
  }

  .weather-icon {
    width: var(--weather-icon-size);
    height: var(--weather-icon-size);
    --mdc-icon-size: var(--weather-icon-size);
    color: inherit;
    transform-origin: 50% 50%;
    overflow: visible;
    border: 0;
    will-change: transform;
  }

  .weather-icon,
  .weather-conditions-icon,
  .weather-conditions-selected-icon,
  .weather-daily-icon,
  .weather-metric-icon {
    display: block;
    object-fit: contain;
    user-select: none;
    pointer-events: none;
  }

  .weather-icon > svg,
  .weather-conditions-icon > svg,
  .weather-conditions-selected-icon > svg,
  .weather-daily-icon > svg,
  .weather-metric-icon > svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
    background: transparent;
  }

  .weather-heading {
    position: relative;
    z-index: 3;
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
    display: grid;
    gap: 3px;
    padding: 3px 4px;
    margin: -3px -4px;
  }

  .weather-condition {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-weight: 500;
    font-size: 11px;
    line-height: 1.2;
    color: var(--secondary-text-color);
  }

  /* Segmented source picker: full width, equal columns, 44px targets. */
  .weather-source-picker {
    width: 100%;
    min-width: 0;
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 4px;
    padding: 3px;
    border-radius: var(--tile-border-radius, 12px);
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    box-sizing: border-box;
  }

  .weather-source-option {
    position: relative;
    min-width: 0;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border: 0;
    border-radius: calc(var(--tile-border-radius, 12px) - 3px);
    padding: 4px 8px;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 13px;
    line-height: 1.2;
    font-weight: 600;
    cursor: pointer;
  }

  /* Narrow columns wrap the name onto a second line before it truncates. */
  .weather-source-label {
    min-width: 0;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    overflow: hidden;
    overflow-wrap: break-word;
    text-align: center;
    line-height: 1.15;
  }

  /* A source that stopped updating keeps its label and gets a warning dot. */
  /* Pinned in the corner so it never takes width from the name. */
  .weather-source-dot {
    position: absolute;
    top: 6px;
    right: 6px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--family-warning);
  }

  .weather-source-option:hover {
    background: color-mix(in srgb, var(--primary-color) 12%, transparent);
  }

  .weather-source-option.active {
    background: color-mix(in srgb, var(--primary-color) 24%, transparent);
    color: var(--primary-text-color);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-color) 28%, transparent);
  }

  /* The ring sits inside the option, clear of its neighbour. */
  .weather-source-option:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }

  .weather-primary {
    display: inline-flex;
    align-items: baseline;
    justify-content: start;
    gap: 7px;
    white-space: nowrap;
    color: var(--primary-text-color);
    padding-top: 1px;
  }

  /* 44px targets: text sits on the shared baseline at the bottom of each target. */
  .weather-temp,
  .weather-humidity {
    display: inline-flex;
    align-items: flex-end;
    min-width: 44px;
    min-height: 44px;
    box-sizing: border-box;
    margin: 0 -3px;
  }

  .weather-temp {
    font-size: var(--weather-temp-size);
    line-height: 1;
    font-weight: 700;
    padding: 2px 3px;
  }

  .weather-humidity {
    font-size: calc(var(--weather-temp-size) * 0.43);
    line-height: 1;
    font-weight: 700;
    color: var(--secondary-text-color);
    padding: 2px 3px;
  }

  .weather-feels {
    width: fit-content;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--secondary-text-color);
    font-size: 11px;
    line-height: 1.1;
    font-weight: 650;
    /* Vertical padding makes a 44px target around the single line. */
    padding: calc((44px - 1.1em) / 2) 3px;
    margin: 0 -3px;
  }

  .weather-stale {
    justify-self: start;
  }

  .weather-grid {
    position: relative;
    z-index: 4;
    display: grid;
    grid-template-columns: repeat(var(--weather-metric-columns, 2), minmax(0, 1fr));
    gap: 5px;
    min-width: 0;
  }

  .weather-conditions-panel {
    width: 100%;
    min-width: 0;
    display: grid;
    gap: 8px;
    overflow: hidden;
    pointer-events: auto;
    /* The shared chart frame (chartStyles) draws the graph card; inside the tile its
       corners follow the daily forecast panel. */
    --family-chart-radius: calc(var(--tile-border-radius) - 4px);
  }

  .weather-conditions-selected-icon {
    flex: 0 0 auto;
    align-self: center;
    width: var(--weather-conditions-selected-icon-size, 15px);
    height: var(--weather-conditions-selected-icon-size, 15px);
    --mdc-icon-size: var(--weather-conditions-selected-icon-size, 15px);
    color: var(--state-weather-sunny-color, #f6a000);
    transform: scale(var(--weather-conditions-selected-icon-scale, 1));
    transform-origin: 50% 50%;
  }

  /* Condition icons above the temperature graph, placed with the chart's xPercent. */
  .weather-conditions-icons {
    position: relative;
    width: 100%;
    min-width: 0;
    height: var(--weather-conditions-icon-size, 15px);
    box-sizing: border-box;
    color: var(--state-weather-sunny-color, #f6a000);
    pointer-events: none;
  }

  .weather-conditions-icon-slot {
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .weather-conditions-icon {
    flex: 0 0 auto;
    width: var(--weather-conditions-icon-size, 15px);
    height: var(--weather-conditions-icon-size, 15px);
    --mdc-icon-size: var(--weather-conditions-icon-size, 15px);
    color: inherit;
    transform: scale(var(--weather-conditions-icon-scale, 1));
    transform-origin: 50% 50%;
  }

  .weather-daily-forecast {
    min-width: 0;
    display: grid;
    gap: 1px;
    padding: 6px 8px 7px;
    border-radius: calc(var(--tile-border-radius) - 4px);
    background: rgba(3, 169, 244, 0.08);
    color: var(--secondary-text-color);
    pointer-events: auto;
  }

  .weather-daily-forecast-heading {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
    min-height: 18px;
    color: var(--primary-text-color);
    font-size: 12px;
    line-height: 1.15;
    font-weight: 850;
    letter-spacing: 0;
  }

  .weather-daily-row {
    min-width: 0;
    min-height: 30px;
    display: grid;
    grid-template-columns: minmax(58px, 0.9fr) minmax(34px, 0.52fr) minmax(30px, auto) minmax(56px, 1fr) minmax(30px, auto);
    align-items: center;
    gap: 4px;
    border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }

  .weather-daily-forecast-heading + .weather-daily-row {
    border-top: 0;
  }

  .weather-daily-day {
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    text-align: left;
    gap: 1px;
  }

  .weather-daily-day-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
  }

  .weather-daily-date {
    color: var(--secondary-text-color);
    font-size: 10px;
    font-weight: 600;
    line-height: 1;
  }

  .weather-daily-day-name,
  .weather-daily-low span,
  .weather-daily-high span {
    color: var(--primary-text-color);
    font-size: 12px;
    line-height: 1;
    font-weight: 800;
  }

  .weather-daily-condition,
  .weather-daily-low,
  .weather-daily-high {
    min-width: 0;
    display: grid;
    justify-items: center;
    gap: 1px;
  }

  .weather-daily-high {
    justify-items: end;
  }

  .weather-daily-condition span,
  .weather-daily-low small,
  .weather-daily-high small {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--secondary-text-color);
    font-size: 7.6px;
    line-height: 1;
    font-weight: 750;
  }

  .weather-daily-icon {
    width: var(--weather-daily-icon-size, 16px);
    height: var(--weather-daily-icon-size, 16px);
    --mdc-icon-size: var(--weather-daily-icon-size, 16px);
    color: var(--state-weather-sunny-color, #f6a000);
  }

  .weather-daily-range {
    position: relative;
    height: 18px;
    min-width: 0;
  }

  .weather-daily-track,
  .weather-daily-segment {
    position: absolute;
    top: 7px;
    height: 4px;
    border-radius: 999px;
  }

  .weather-daily-track {
    inset-inline: 0;
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
  }

  .weather-daily-segment {
    box-shadow: 0 0 8px rgba(255, 211, 74, 0.22);
  }

  .weather-daily-current-dot {
    position: absolute;
    top: 4px;
    width: 9px;
    height: 9px;
    border: 2px solid rgba(255, 255, 255, 0.82);
    border-radius: 50%;
    background: var(--primary-text-color);
    transform: translateX(-50%);
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.26);
  }

  .weather-metric {
    min-width: 0;
    min-height: 44px;
    box-sizing: border-box;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: auto auto;
    column-gap: 5px;
    row-gap: 1px;
    align-items: center;
    padding: 4px 6px;
    border-radius: calc(var(--tile-border-radius) - 4px);
    background: var(--chip-background-color);
    color: var(--secondary-text-color);
  }

  .weather-metric.weather-clickable:hover {
    background: color-mix(in srgb, var(--primary-color) 16%, transparent);
  }

  .weather-metric.active {
    background: rgba(33, 150, 243, 0.28);
    color: var(--primary-text-color);
    box-shadow: inset 0 0 0 1px rgba(56, 199, 243, 0.6), 0 0 10px rgba(56, 199, 243, 0.28);
  }

  .weather-metric.active .weather-metric-icon {
    color: #38c7f3;
  }

  .weather-metric.active .weather-metric-value {
    color: var(--primary-text-color);
  }

  .weather-metric ha-icon,
  .weather-metric .weather-metric-icon {
    grid-row: 1 / span 2;
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    color: currentColor;
  }

  .weather-metric-label,
  .weather-metric-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.05;
  }

  .weather-metric-label {
    font-size: 9px;
    font-weight: 600;
    color: var(--secondary-text-color);
  }

  .weather-metric-value {
    font-size: 11px;
    font-weight: 700;
    color: var(--primary-text-color);
  }

  /* Adjacent 44px chip targets touch without overlapping. The strip stays
   * 5px inside the rounded, clipped tile edge, so no target corner is trimmed;
   * the chip (icon + 2px chip padding) sits centred in its target. */
  .weather-tile-wrap {
    --weather-chip-inset: max(5px, calc(var(--tile-padding) - (44px - var(--chip-icon-size, 14px) - 4px) / 2));
  }

  .weather-chips-bottom-right {
    position: absolute;
    right: var(--weather-chip-inset);
    bottom: var(--weather-chip-inset);
    z-index: var(--chip-z-index);
    display: inline-flex;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: flex-start;
    gap: 0;
    flex-wrap: wrap;
    max-width: calc(100% - 16px);
  }

  /* Reserve the strip's row so chip targets never sit over the last metrics
   * or forecast row. */
  .weather-content.weather-content-chips {
    padding-bottom: calc(var(--weather-chip-inset) + 44px);
  }

  .weather-chip-hit {
    display: inline-grid;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    line-height: 0;
  }

  /* The ring surrounds the visible chip, which keeps it inside the tile clip. */
  .weather-chip-hit.weather-clickable:focus-visible {
    outline: none;
  }

  .weather-chip-hit:focus-visible > .chip {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }

`,Sn=s`
  .ac-inner { --ac-color: var(--secondary-text-color); }
  .ac-inner.ac-mode-cool { --ac-color: var(--ac-fan-color-cool); }
  .ac-inner.ac-mode-heat { --ac-color: var(--ac-fan-color-heat); }
  .ac-inner.ac-mode-dry { --ac-color: var(--ac-fan-color-dry); }
  .ac-inner.ac-mode-fan { --ac-color: var(--ac-fan-color-fan); }
  .ac-inner.ac-mode-auto { --ac-color: var(--ac-fan-color-auto); }
  .ac-inner.ac-mode-default { --ac-color: var(--primary-text-color); }
  .ac-inner.unavailable { --ac-color: var(--family-error); }

  /* Beside the room: the mode in words, the fan under it. */
  .ac-inner { grid-template: "state" auto "disc" auto / auto; }
  .ac-inner .climate-disc ha-icon { width: 24px; height: 24px; --mdc-icon-size: 24px; }
  .ac-mode-icon { display: flex; width: 16px; height: 16px; --mdc-icon-size: 16px; color: var(--ac-color); }
  .ac-fan { color: var(--ac-color); }
  /* "Unavailable" needs the full width, so the alert icon stands where the fan was. */
  .ac-inner.unavailable .climate-disc { display: none; }
  .ac-inner.unavailable .climate-state { flex-direction: column; }

  @container space-hub (max-width: 430px) {
    .main-plus-two .ac-inner { grid-template: "disc name" auto "disc state" auto / 36px minmax(0, 1fr); }
    .main-plus-two .ac-inner .climate-disc { display: grid; }
    .main-plus-two .ac-inner .climate-disc ha-icon { width: 20px; height: 20px; --mdc-icon-size: 20px; }
    .main-plus-two .ac-inner .climate-state { flex-direction: row; }
    .main-plus-two .climate-name { grid-area: name; display: block; font-size: 14px; line-height: 18px; font-weight: 600; }
    .main-plus-two .ac-tile.on .climate-disc { background: var(--ac-color); }
    .main-plus-two .ac-tile.on .ac-fan { color: var(--icon-on-fill); }
  }
  @container space-hub (max-width: 300px) {
    .main-plus-two .climate-inner { gap: 0 8px; padding: 4px 8px; }
    .main-plus-two .ac-inner.unavailable .ac-mode-icon { display: none; }
  }
`,Ln=s`
  /* Beside the room: icon and state on one line, the value under them. */
  .climate-inner {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template: "disc state" auto "value value" auto / auto auto;
    align-content: center;
    justify-content: center;
    align-items: center;
    justify-items: center;
    gap: 2px 4px;
    padding: 4px;
    box-sizing: border-box;
  }
  .climate-disc { grid-area: disc; display: grid; place-items: center; }
  .climate-disc ha-icon { display: flex; width: 18px; height: 18px; --mdc-icon-size: 18px; }
  .climate-state {
    grid-area: state;
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  .climate-value {
    grid-area: value;
    font-size: 18px;
    line-height: 22px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .climate-name { display: none; }
  /* No value to show: the word takes its line. */
  .climate-inner.unavailable:not(.ac-inner) { grid-template: "disc" auto "state" auto / auto; }

  .thermostat-icon { color: var(--thermostat-idle-color); }
  .thermostat-icon.heating { color: var(--thermostat-heating-color); }
  .thermostat-icon.off { color: var(--secondary-text-color); }
  .thermostat-icon.unavailable { color: var(--family-error); }

  /* On their own row on a phone: the same shape as the device tiles below. */
  @container space-hub (max-width: 430px) {
    .main-plus-two .climate-inner {
      grid-template: "disc value" auto "disc state" auto / 36px minmax(0, 1fr);
      justify-content: stretch;
      justify-items: start;
      gap: 0 10px;
      padding: 4px 10px;
    }
    .main-plus-two .climate-inner.unavailable:not(.ac-inner) { grid-template: "disc state" auto / 36px minmax(0, 1fr); }
    .main-plus-two .climate-disc { width: 36px; height: 36px; border-radius: 50%; background: var(--disc-rest); }
    .main-plus-two .climate-disc ha-icon { width: 20px; height: 20px; --mdc-icon-size: 20px; }
    .main-plus-two .climate-value { font-size: 14px; line-height: 18px; }
    .main-plus-two .climate-inner.heating .climate-disc { background: var(--thermostat-heating-color); }
    .main-plus-two .climate-inner.heating .thermostat-icon { color: var(--icon-on-fill); }
  }
`,_n=s`
  .switch-row-wrap { display:flex; flex-direction:column; gap: var(--large-gap); width:100%; }
  .switch-row { display:grid; grid-template-columns: repeat(var(--cols,3), minmax(0, 1fr)); gap: var(--large-gap); }
  .switch-row-cards { display:flex; flex-direction:column; gap: var(--large-gap); width:100%; }
  .switch-row-cards .embedded-card { width:100%; }
  .switch-row-cards .embedded-card > * { width:100%; }
  .switch-face { display: grid; }
  .switch-tile.pending > .switch-face,
  .switch-tile-btn.pending { filter: saturate(0.94); }
`;var Cn;let Yn=Cn=class extends re{constructor(){super(...arguments),this._visiblePendingSwitches=new Set,this._weatherForecastSourceSelections=new Map,this._charts=new Xi(this),this._rowCardElements=new Map,this._rowCardConfigs=new Map,this._rowCardPromises=new Map,this._switchTemplateValues=new Map,this._weatherForecastValues=new Map,this._pendingSwitches=new Map,this._switchPendingDelayMs=300,this._switchPendingTimeoutMs=1e4}static getConfigElement(){return document.createElement("space-hub-card-editor")}static getStubConfig(){return{chip_icon_size:14,chip_font_size:12,card_shadow_color:"#000000",card_shadow_intensity:.5,unavailable_pulse_color:"#ff3b30",switch_rows:[],cards:[]}}setConfig(e){if(!e)throw new Error("Configuration is required");this._validateConfig(e,{allowIncomplete:!0});const i=St(e||{});Array.isArray(i.headers)||(i.headers=[]),Array.isArray(i.switch_rows)||(i.switch_rows=[]),Array.isArray(i.cards)||(i.cards=[]),this._clearRowCardCache(),this._config=i,this._syncTemplateEntries(i.switch_rows),this._syncWeatherForecastEntries(i.headers)}_isValidEntityId(e){return"string"==typeof e&&e.includes(".")&&!e.includes(" ")}_validateConfig(e,i={}){const t=!!i.allowIncomplete,a=[];e.headers&&Array.isArray(e.headers)&&e.headers.forEach(((e,i)=>{if(e){if(e.ac&&(e.ac.entity?this._isValidEntityId(e.ac.entity)||a.push(`Header ${i+1}: AC entity '${e.ac.entity}' must be a valid entity ID (e.g., 'climate.living_room')`):t||a.push(`Header ${i+1}: AC tile requires an 'entity' field`)),e.thermostat&&(e.thermostat.entity?this._isValidEntityId(e.thermostat.entity)||a.push(`Header ${i+1}: Thermostat entity '${e.thermostat.entity}' must be a valid entity ID (e.g., 'climate.bedroom')`):t||a.push(`Header ${i+1}: Thermostat tile requires an 'entity' field`)),e.main){const n=e.main;!!(n.main_name||n.main_icon||n.tap_entity||n.light_group_entity||n.temp_sensor||n.humidity_sensor||Array.isArray(n.chips)&&n.chips.length>0)||t||a.push(`Header ${i+1}: Main tile must have at least one of: main_name, main_icon, tap_entity, light_group_entity, temp_sensor, humidity_sensor, or chips`);["tap_entity","hold_entity","light_group_entity","temp_sensor","humidity_sensor"].forEach((e=>{const t=n[e];t&&!this._isValidEntityId(t)&&a.push(`Header ${i+1}: Main tile ${e} '${t}' must be a valid entity ID`)}))}if(e.weather){const n=e.weather;!!(n.name||n.icon||n.entity||void 0!==n.animated_icons||void 0!==n.show_forecast||n.icon_set||n.icon_pack||n.icon_base_path||n.icon_map||n.forecast_slots||n.forecast_fields||n.forecast_graph_mode||n.graph_horizontal_lines||Array.isArray(n.forecast_sources)&&n.forecast_sources.length>0||n.height||n.temp_size||n.temperature_size||n.icon_size||n.graph_height||n.conditions_icon_scale||n.temperature_readout_icon_size||n.temperature_readout_icon_scale||n.temperature_icon_count||n.metric_columns||n.temp_sensor||n.temp_min_24h_sensor||n.temp_max_24h_sensor||n.humidity_sensor||n.feels_like_sensor||n.dewpoint_sensor||n.wind_speed_sensor||n.wind_gust_sensor||n.wind_direction_sensor||n.rain_state_sensor||n.rain_today_sensor||n.rain_rate_sensor||n.uv_sensor||n.solar_lux_sensor||n.pressure_sensor||Array.isArray(n.chips)&&n.chips.length>0)||t||a.push(`Header ${i+1}: Weather tile must have at least one weather entity, sensor, name, icon, or chip`);["entity","temp_sensor","temp_min_24h_sensor","temp_max_24h_sensor","humidity_sensor","feels_like_sensor","dewpoint_sensor","wind_speed_sensor","wind_gust_sensor","wind_direction_sensor","rain_state_sensor","rain_today_sensor","rain_rate_sensor","uv_sensor","solar_lux_sensor","pressure_sensor"].forEach((e=>{const t=n[e];t&&!this._isValidEntityId(t)&&a.push(`Header ${i+1}: Weather tile ${e} '${t}' must be a valid entity ID`)})),Array.isArray(n.forecast_sources)&&n.forecast_sources.forEach(((e,t)=>{const n="string"==typeof e?e:null==e?void 0:e.entity;n&&!this._isValidEntityId(n)&&a.push(`Header ${i+1}: Weather tile forecast_sources ${t+1} '${n}' must be a valid weather entity ID`)}));if(["height","temp_size","temperature_size","icon_size","graph_height","conditions_icon_scale","temperature_readout_icon_size","temperature_readout_icon_scale"].forEach((e=>{const t=n[e];if(null!=t){const n=Number(t);(!Number.isFinite(n)||n<=0)&&a.push(`Header ${i+1}: Weather tile ${e} must be a positive number, got: ${t}`)}})),void 0!==n.temperature_icon_count&&null!==n.temperature_icon_count){const e=Number(n.temperature_icon_count);(!Number.isFinite(e)||e<0)&&a.push(`Header ${i+1}: Weather tile temperature_icon_count must be zero or a positive number, got: ${n.temperature_icon_count}`)}if(void 0!==n.graph_horizontal_lines&&null!==n.graph_horizontal_lines){const e=Number(n.graph_horizontal_lines);(!Number.isFinite(e)||e<2)&&a.push(`Header ${i+1}: Weather tile graph_horizontal_lines must be 2 or greater, got: ${n.graph_horizontal_lines}`)}if(void 0!==n.metric_columns&&null!==n.metric_columns){const e=Number(n.metric_columns);(!Number.isFinite(e)||e<1)&&a.push(`Header ${i+1}: Weather tile metric_columns must be a positive number, got: ${n.metric_columns}`)}if(void 0!==n.icon_set&&null!==n.icon_set){const e=String(n.icon_set).trim().toLowerCase();e&&"meteocons"!==e&&"custom"!==e&&a.push(`Header ${i+1}: Weather tile icon_set must be 'meteocons' or 'custom', got: ${n.icon_set}`)}if(void 0!==n.forecast_slots&&null!==n.forecast_slots){const e=Number(n.forecast_slots);(!Number.isFinite(e)||e<=0)&&a.push(`Header ${i+1}: Weather tile forecast graph hours must be a positive number, got: ${n.forecast_slots}`)}if(void 0!==n.forecast_graph_mode&&null!==n.forecast_graph_mode){const e=String(n.forecast_graph_mode).trim().toLowerCase();e&&"separate"!==e&&"combined"!==e&&a.push(`Header ${i+1}: Weather tile forecast_graph_mode must be 'separate' or 'combined', got: ${n.forecast_graph_mode}`)}if(void 0!==n.forecast_fields&&null!==n.forecast_fields){const e=Array.isArray(n.forecast_fields)?n.forecast_fields:String(n.forecast_fields).split(","),t=new Set(["temp","temperature","rain_chance","precipitation_probability","precip_probability","probability","pop","rain","precipitation","hum","humidity","wind","wind_speed","gust","wind_gust","wind_gust_speed","uv","uv_index","cloud","clouds","cloud_coverage"]);e.forEach((e=>{const n=String(e||"").trim().toLowerCase().replace(/[-\s]/g,"_");n&&!t.has(n)&&a.push(`Header ${i+1}: Weather tile forecast field '${e}' is not supported`)}))}}!e.ac&&!e.thermostat||e.main||t||a.push(`Header ${i+1}: AC and Thermostat tiles require a 'main' configuration block`)}else a.push(`Header ${i+1}: Header configuration cannot be empty`)})),e.switch_rows&&Array.isArray(e.switch_rows)&&e.switch_rows.forEach(((e,i)=>{if(!e)return void a.push(`Switch row ${i+1}: Switch row configuration cannot be empty`);const n=Array.isArray(e)?e:Array.isArray(e.row)?e.row:[];Array.isArray(n)&&0!==n.length||t?n.forEach(((e,n)=>{e&&e.entity?this._isValidEntityId(e.entity)||a.push(`Switch row ${i+1}, item ${n+1}: Switch entity '${e.entity}' must be a valid entity ID`):t||a.push(`Switch row ${i+1}, item ${n+1}: Switch item requires an 'entity' field`),(null==e?void 0:e.hold_entity)&&!this._isValidEntityId(e.hold_entity)&&a.push(`Switch row ${i+1}, item ${n+1}: hold_entity '${e.hold_entity}' must be a valid entity ID`)})):a.push(`Switch row ${i+1}: Switch row must contain at least one switch item`)}));if(Object.entries({tile_height:"Tile height",chip_icon_size:"Chip icon size",main_icon_size:"Main icon size",chip_font_size:"Chip font size",card_shadow_intensity:"Card shadow intensity"}).forEach((([i,t])=>{const n=e[i];if(null!=n){const e=Number(n);(!Number.isFinite(e)||e<0)&&a.push(`${t} must be a positive number, got: ${n}`)}})),void 0!==e.card_shadow_intensity&&null!==e.card_shadow_intensity){const i=Number(e.card_shadow_intensity);Number.isFinite(i)&&(i<0||i>1)&&a.push(`Card shadow intensity must be between 0 and 1, got: ${i}`)}if(["card_shadow_color","unavailable_pulse_color"].forEach((i=>{const t=e[i];if(t&&"string"==typeof t){/^(#[0-9a-fA-F]{3,8}|rgb\(|rgba\(|hsl\(|hsla\(|[a-zA-Z]+).*$/.test(t)||a.push(`${i.replace(/_/g," ")} '${t}' is not a valid color format`)}})),a.length>0)throw new Error(`Invalid space-hub-card configuration:\n${a.map((e=>`• ${e}`)).join("\n")}`)}getCardSize(){const e=this._config||{},{header:i,tile:t}=this._rowSizes(e);let a=24;(Array.isArray(e.headers)?e.headers:[]).forEach((t=>{t&&"object"==typeof t&&(this._hasWeatherForCardSize(t.weather)&&(a+=this._weatherHeightForCardSize(t.weather||{},this._positiveNumber(e.tile_height)||80)+8),this._hasMainForCardSize(t)&&(a+=i+8))}));const n=Array.isArray(e.switch_rows)?e.switch_rows.filter((e=>{const i=Array.isArray(e)?e:Array.isArray(null==e?void 0:e.row)?e.row:[],t=Array.isArray(null==e?void 0:e.cards)?e.cards:Array.isArray(null==e?void 0:e.extra_cards)?e.extra_cards:[];return i.some((e=>!1!==(null==e?void 0:e.enabled)))||t.length>0||!!(null==e?void 0:e.card)||!!(null==e?void 0:e.extra_card)})).length:0;a+=n*(t+8);const r=Array.isArray(e.cards)?e.cards.length:0;return a+=120*r,Math.max(6,Math.ceil(a/50))}_positiveNumber(e){const i=Number(e);return Number.isFinite(i)&&i>0?i:void 0}_isRoomCard(e){const i=(Array.isArray(e.headers)?e.headers:[]).filter((e=>e&&"object"==typeof e&&this._hasMainForCardSize(e))),t=[e.switch_rows,e.cards].some((e=>Array.isArray(e)&&e.length>0));return 1===i.length&&t}_rowSizes(e){const i=this._positiveNumber(e.tile_height),t=this._isRoomCard(e);return{header:i||(t?68:60),tile:i||60,icon:t?30:26}}_hasMainForCardSize(e){const i=e.main||{};return!1!==i.enabled&&!(!i||!(i.main_name||i.name||i.light_group_entity||i.entity||i.main_icon||i.icon||i.temp_sensor||i.humidity_sensor||Array.isArray(i.chips)&&i.chips.length))}_hasWeatherForCardSize(e){return!1!==(null==e?void 0:e.enabled)&&!(!e||!(e.name||e.main_name||e.icon||e.main_icon||void 0!==e.animated_icons||void 0!==e.show_forecast||e.icon_set||e.icon_pack||e.icon_base_path||e.icon_map||e.forecast_slots||e.forecast_fields||e.forecast_graph_mode||e.graph_horizontal_lines||Array.isArray(e.forecast_sources)&&e.forecast_sources.length>0||e.height||e.temp_size||e.temperature_size||e.icon_size||e.graph_height||e.conditions_icon_scale||e.temperature_readout_icon_size||e.temperature_readout_icon_scale||e.temperature_icon_count||e.metric_columns||e.entity||e.temp_sensor||e.temp_min_24h_sensor||e.temp_max_24h_sensor||e.humidity_sensor||e.feels_like_sensor||e.dewpoint_sensor||e.wind_speed_sensor||e.wind_gust_sensor||e.wind_direction_sensor||e.rain_state_sensor||e.rain_today_sensor||e.rain_rate_sensor||e.uv_sensor||e.solar_lux_sensor||e.pressure_sensor||Array.isArray(e.chips)&&e.chips.length))}_weatherHeightForCardSize(e,i){const t=Math.max(82,Math.min(260,this._positiveNumber(e.graph_height)||118)),a=Math.max(1,Math.min(4,Math.round(this._positiveNumber(e.metric_columns)||3))),n=this._weatherMetricCountForCardSize(e),r=n>0?Math.ceil(n/a):0,o=this._weatherForecastFieldsForCardSize(e),s="combined"===String(e.forecast_graph_mode||"").toLowerCase(),l=!1!==e.show_forecast&&e.entity?s?Math.min(1,o.size):o.size:0,c=Number(e.temperature_icon_count),d=Number.isFinite(c)?Math.floor(c):8,g=l>0&&(s||o.has("temperature"))&&d>0?Math.max(8,Math.min(48,this._positiveNumber(e.conditions_icon_size)||15))+5:0,u=l>0&&s&&o.size>1?21:0,M=96+40*r+(r>1?5*(r-1):0)+(l>0?l*(t+36)+g+u+8*(l-1):0)+(l>0?250:0)+32;return Math.max(M,i)}_weatherMetricCountForCardSize(e){if(Array.isArray(e.metrics)&&e.metrics.length)return e.metrics.filter((e=>!!e&&("rain"===e.type?!(!e.rain_state_sensor&&!e.rain_rate_sensor):!!e.entity))).length;let i=[e.wind_speed_sensor,e.wind_gust_sensor,e.temp_min_24h_sensor,e.temp_max_24h_sensor,e.uv_sensor,e.solar_lux_sensor,e.pressure_sensor].filter(Boolean).length;return(e.rain_state_sensor||e.rain_rate_sensor)&&(i+=1),i}_weatherForecastFieldsForCardSize(e){const i={temp:"temperature",temperature:"temperature",rain_chance:"precipitation_probability",precipitation_probability:"precipitation_probability",precip_probability:"precipitation_probability",probability:"precipitation_probability",pop:"precipitation_probability"},t=Array.isArray(e.forecast_fields)?e.forecast_fields:"string"==typeof e.forecast_fields?e.forecast_fields.split(","):["temperature","precipitation_probability"],a=new Set;return t.forEach((e=>{const t=i[String(e||"").trim().toLowerCase().replace(/[-\s]/g,"_")];t&&a.add(t)})),a.size?a:new Set(["temperature","precipitation_probability"])}render(){var e,i,t,a,n,r,o;if(!this._config)return G;const s=Cn.getStubConfig(),l=this._config||{},c={chip_icon_size:null!==(e=l.chip_icon_size)&&void 0!==e?e:s.chip_icon_size,chip_font_size:null!==(i=l.chip_font_size)&&void 0!==i?i:s.chip_font_size,card_shadow_color:null!==(t=l.card_shadow_color)&&void 0!==t?t:s.card_shadow_color,card_shadow_intensity:null!==(a=l.card_shadow_intensity)&&void 0!==a?a:s.card_shadow_intensity,unavailable_pulse_color:null!==(n=l.unavailable_pulse_color)&&void 0!==n?n:s.unavailable_pulse_color,headers:Array.isArray(l.headers)&&l.headers.length?l.headers:[],switch_rows:Array.isArray(l.switch_rows)?l.switch_rows:[],cards:Array.isArray(l.cards)?l.cards:[],tap_action:l.tap_action,hold_action:l.hold_action,double_tap_action:l.double_tap_action},d=Array.isArray(c.headers)&&c.headers.length?c.headers:[],g=this._isRoomCard(l),{header:u,tile:M,icon:h}=this._rowSizes(l),I=Number(c.chip_icon_size)||Number(s.chip_icon_size)||14,N=Number(c.chip_font_size)||Number(s.chip_font_size)||12,p=d[0]||{},y=Number(null!==(r=null==p?void 0:p.main_icon_size)&&void 0!==r?r:null==p?void 0:p.maicon_size),m=Number.isFinite(y)&&y>0?y:this._positiveNumber(l.main_icon_size)||h,D=this._rgbaFromColor(c.card_shadow_color||s.card_shadow_color,null!==(o=c.card_shadow_intensity)&&void 0!==o?o:s.card_shadow_intensity),j=c.unavailable_pulse_color||s.unavailable_pulse_color||"#ff3b30",z=this._rgbaFromColor(j,.18),b=this._rgbaFromColor(j,.36);return E`
      <ha-card style=${`--panel-shadow-color:${D}; --unavail-weak:${z}; --unavail-strong:${b}`}>
        <div class="metrics" style=${`--tile-h:${M}px; --header-h:${u}px; --chip-icon-size:${I}px; --main-icon-size:${m}px; --chip-font-size:${N}px;`}>
          <div class=${g?"root room-card":"root"}>
            ${d.map(((e,i)=>this._renderHeaderRow(e,i,g)))}
            ${vn(this,c.switch_rows)}
            ${Array.isArray(c.cards)&&c.cards.length?E`
                  <div class="extra-cards">
                    ${c.cards.map(((e,i)=>this._renderEmbeddedRowCard(e,`standalone-card-${i}`)))}
                  </div>
                `:G}
          </div>
        </div>
      </ha-card>
    `}updated(e){super.updated(e),e.has("hass")&&(this._rowCardElements.forEach((e=>{e&&(e.hass=this.hass)})),this._resumeTemplateSubscriptions(),this._resumeWeatherForecastSubscriptions(),this._syncPendingSwitches())}connectedCallback(){super.connectedCallback(),this._resumeTemplateSubscriptions(),this._resumeWeatherForecastSubscriptions()}disconnectedCallback(){super.disconnectedCallback(),this._switchTemplateValues.forEach((e=>this._disposeTemplateEntry(e))),this._weatherForecastValues.forEach((e=>this._disposeWeatherForecastEntry(e))),this._clearAllPendingSwitches()}_renderHeaderRow(e,i,t){const a=e.main||{},n=e.weather||{},r={entity:a.entity,tap_entity:a.tap_entity,hold_entity:a.hold_entity||a.tap_entity,glow_mode:a.glow_mode,light_group_entity:a.light_group_entity,name:a.main_name||a.name,icon:a.main_icon||a.icon,temp_sensor:a.temp_sensor,humidity_sensor:a.humidity_sensor,chips:Array.isArray(a.chips)?a.chips:[],tap_action:a.tap_action,hold_action:a.hold_action,double_tap_action:a.double_tap_action,room_header:t},o=this._weatherForecastSources(n),s=`weather-${i}-forecast-source`,l=this._getWeatherForecastSourceSelection(s,o)||n.entity,c={entity:n.entity,forecast_entity:l,selected_forecast_entity:l,forecast_sources:o,forecast_source_key:s,name:n.name||n.main_name,icon:n.icon||n.main_icon,height:n.height,temp_size:n.temp_size,temperature_size:n.temperature_size,icon_size:n.icon_size,icon_offset_x:n.icon_offset_x,icon_offset_y:n.icon_offset_y,conditions_icon_size:n.conditions_icon_size,conditions_icon_scale:n.conditions_icon_scale,temperature_icon_count:n.temperature_icon_count,temperature_readout_icon_size:n.temperature_readout_icon_size,temperature_readout_icon_scale:n.temperature_readout_icon_scale,daily_icon_size:n.daily_icon_size,graph_height:n.graph_height,graph_horizontal_lines:n.graph_horizontal_lines,metric_columns:n.metric_columns,icon_set:n.icon_set,icon_pack:n.icon_pack,icon_base_path:n.icon_base_path,icon_extension:n.icon_extension,icon_map:n.icon_map,animated_icons:n.animated_icons,show_forecast:n.show_forecast,sync_graphs:n.sync_graphs,stale_minutes:n.stale_minutes,rain_rate_threshold:n.rain_rate_threshold,forecast_slots:n.forecast_slots,forecast_fields:n.forecast_fields,forecast_graph_mode:n.forecast_graph_mode,forecast_graph_key:`weather-${i}-${l||"default"}`,temp_sensor:n.temp_sensor,temp_min_24h_sensor:n.temp_min_24h_sensor,temp_max_24h_sensor:n.temp_max_24h_sensor,humidity_sensor:n.humidity_sensor,feels_like_sensor:n.feels_like_sensor,dewpoint_sensor:n.dewpoint_sensor,wind_speed_sensor:n.wind_speed_sensor,wind_gust_sensor:n.wind_gust_sensor,wind_direction_sensor:n.wind_direction_sensor,rain_state_sensor:n.rain_state_sensor,rain_today_sensor:n.rain_today_sensor,rain_rate_sensor:n.rain_rate_sensor,uv_sensor:n.uv_sensor,solar_lux_sensor:n.solar_lux_sensor,pressure_sensor:n.pressure_sensor,metrics:Array.isArray(n.metrics)?n.metrics:void 0,chips:Array.isArray(n.chips)?n.chips:[],tap_action:n.tap_action,hold_action:n.hold_action,double_tap_action:n.double_tap_action,forecast:!1===n.show_forecast?[]:this._getWeatherForecast(l,"hourly"),daily_forecast:!1===n.show_forecast?[]:this._getWeatherForecast(l,"daily")},d=e.ac||{},g=e.thermostat||{},u=!1!==(null==d?void 0:d.enabled)&&!!(null==d?void 0:d.entity),M=!1!==(null==g?void 0:g.enabled)&&!!(null==g?void 0:g.entity),h=!1!==a.enabled&&!(!a||!(a.main_name||a.name||a.light_group_entity||a.entity||a.main_icon||a.icon||a.temp_sensor||a.humidity_sensor||Array.isArray(a.chips)&&a.chips.length)),I=!1!==n.enabled&&!(!n||!(n.name||n.main_name||n.icon||n.main_icon||void 0!==n.animated_icons||void 0!==n.show_forecast||n.icon_set||n.icon_pack||n.icon_base_path||n.icon_map||n.forecast_slots||n.forecast_fields||n.forecast_graph_mode||n.graph_horizontal_lines||Array.isArray(n.forecast_sources)&&n.forecast_sources.length>0||n.height||n.temp_size||n.temperature_size||n.icon_size||n.graph_height||n.conditions_icon_scale||n.temperature_readout_icon_size||n.temperature_readout_icon_scale||n.temperature_icon_count||n.metric_columns||n.entity||n.temp_sensor||n.temp_min_24h_sensor||n.temp_max_24h_sensor||n.humidity_sensor||n.feels_like_sensor||n.dewpoint_sensor||n.wind_speed_sensor||n.wind_gust_sensor||n.wind_direction_sensor||n.rain_state_sensor||n.rain_today_sensor||n.rain_rate_sensor||n.uv_sensor||n.solar_lux_sensor||n.pressure_sensor||Array.isArray(n.chips)&&n.chips.length)),N=h&&u,p=h&&M;h||!u&&!M||console.warn("space-hub-card: header contains `ac`/`thermostat` outside of `main` — ignoring per configured rules.");const y=`header-row${[""," main-plus-one"," main-plus-two"][Number(N)+Number(p)]}${t?" room-header":""}`;return E`
      ${I?E`
        <div class="header-row weather-row">
          ${zn(this,c)}
        </div>
      `:G}
      ${h?E`<div class=${y}>
        ${h?Ma(this,r):G}
        ${N?function(e,i){var t,a,n,r;const o=(null==i?void 0:i.entity)||"",s=((null===(n=null===(a=null===(t=null==e?void 0:e.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[o])||void 0===n?void 0:n.state)||"").toLowerCase(),l=ra(e,o),c=!l&&!!s&&"off"!==s,d="function"==typeof(null==e?void 0:e._acChip)?e._acChip(s):{icon:"mdi:air-conditioner"},g=l?"mdi:alert-circle-outline":(null==d?void 0:d.icon)||"mdi:air-conditioner",u=function(e){const i=(e||"").toLowerCase();return i&&"off"!==i?i.includes("cool")?"cool":i.includes("heat")?"heat":i.includes("dry")?"dry":i.includes("fan")?"fan":i.includes("auto")?"auto":"default":"off"}(s),M=l?"Unavailable":"heat_cool"===s?"Heat/Cool":bn[u],{style:h,overlay:I,unavailable:N}=ua(e,i,function(e){const i=(e||"").toLowerCase();return i&&"off"!==i?i.includes("cool")?{weak:"rgba(0,170,255,0.12)",strong:"rgba(0,170,255,0.26)"}:i.includes("heat")?{weak:"rgba(255,112,67,0.12)",strong:"rgba(255,112,67,0.26)"}:i.includes("dry")?{weak:"rgba(255,202,40,0.12)",strong:"rgba(255,202,40,0.26)"}:i.includes("fan")?{weak:"rgba(102,187,106,0.12)",strong:"rgba(102,187,106,0.26)"}:i.includes("auto")?{weak:"rgba(38,198,218,0.12)",strong:"rgba(38,198,218,0.26)"}:{weak:"rgba(0,0,0,0.06)",strong:"rgba(0,0,0,0.12)"}:{weak:"rgba(0,0,0,0.00)",strong:"rgba(0,0,0,0.00)"}}(s),null!==(r=null==i?void 0:i.glow_mode)&&void 0!==r?r:"static",c),p=l?"unavailable":`ac-mode-${u}`;return E`
    <div class=${"tile-wrap climate-wrap"+(N?" tile-unavailable":"")}>
      <div class="glow-under" style=${h}>${I}</div>
      <ha-control-button
        class=${`climate-tile ac-tile${c?" on":""}${l?" ac-unavailable":""}`}
        @hass-action=${t=>{"function"==typeof(null==e?void 0:e._onACAction)&&e._onACAction(t,i)}}
        .actionHandler=${Jt({hasHold:!0,hasDoubleClick:!1})}
        role="button" tabindex="0"
      >
        <div class=${`climate-inner ac-inner ${p}`}>
          <span class="climate-disc">
            <ha-icon class=${"ac-fan"+(c?" spinning":"")} icon="mdi:fan"></ha-icon>
          </span>
          <span class="climate-name">AC</span>
          <span class="climate-state">
            <ha-icon class="ac-mode-icon" .icon=${g}></ha-icon>
            <span class="ac-mode-text">${M}</span>
          </span>
        </div>
      </ha-control-button>
    </div>
  `}(this,d):G}
        ${p?function(e,i){var t,a,n,r,o,s,l,c,d;const g=(null==i?void 0:i.entity)||"",u=null===(a=null===(t=null==e?void 0:e.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[g],M=ra(e,g),h="function"==typeof(null==e?void 0:e._fmtNumber)?e._fmtNumber.bind(e):e=>null==e?"—":String(e),I=null!==(s=null!==(r=null===(n=null==u?void 0:u.attributes)||void 0===n?void 0:n.temperature)&&void 0!==r?r:null===(o=null==u?void 0:u.attributes)||void 0===o?void 0:o.target_temp)&&void 0!==s?s:null===(l=null==u?void 0:u.attributes)||void 0===l?void 0:l.target_temperature,N=((null===(c=null==u?void 0:u.attributes)||void 0===c?void 0:c.hvac_action)||"").toLowerCase(),p=((null==u?void 0:u.state)||"").toLowerCase(),y=!M&&"heating"===N,m=M?"unavailable":"off"===p?"off":y?"heating":"idle",{style:D,overlay:j,unavailable:z}=ua(e,i,ga,null!==(d=null==i?void 0:i.glow_mode)&&void 0!==d?d:"static",y);return E`
    <div class=${"tile-wrap climate-wrap"+(z?" tile-unavailable":"")}>
      <div class="glow-under" style=${D}>${j}</div>
      <ha-control-button
        class=${`climate-tile thermostat-tile ${m}${y?" on":""}`}
        @hass-action=${t=>{"function"==typeof(null==e?void 0:e._onThermostatAction)&&e._onThermostatAction(t,i)}}
        .actionHandler=${Jt({hasHold:!0,hasDoubleClick:!1})}
        role="button" tabindex="0"
      >
        <div class=${`climate-inner ${m}`}>
          <span class="climate-disc">
            <ha-icon class=${`thermostat-icon ${m}`} .icon=${M?"mdi:alert-circle-outline":"mdi:thermostat"}></ha-icon>
          </span>
          <span class="climate-state">${xn[m]}</span>
          ${M?G:E`<span class="climate-value thermostat-target">${h(I,1)}°</span>`}
        </div>
      </ha-control-button>
    </div>
  `}(this,g):G}
      </div>`:G}
    `}_renderEmbeddedRowCard(e,i){if(!e||"object"!=typeof e)return G;this._rowCardConfigs.get(i)!==e&&(this._rowCardElements.delete(i),this._rowCardPromises.delete(i)),this._rowCardConfigs.set(i,e);const t=this._rowCardElements.get(i);if(t)return t.hass=this.hass,E`<div class="embedded-card">${t}</div>`;const a=this._createRowCardElement(i,e).then((e=>(e.hass=this.hass,E`${e}`))).catch((i=>{const t=i instanceof Error?i.message:String(i),a=this._createErrorCard(t,e);return a.hass=this.hass,E`${a}`}));return E`<div class="embedded-card">${st(a,G)}</div>`}async _createRowCardElement(e,i){const t=this._rowCardPromises.get(e);if(t)return t;const a=(async()=>{const t=await this._getCardHelpers();let a;try{a=(null==t?void 0:t.createCardElement)?await t.createCardElement(i):kt(i)}catch(e){const t=e instanceof Error?e.message:String(e);a=this._createErrorCard(t,i)}return a.addEventListener("ll-rebuild",(t=>{if(t.stopPropagation(),this._rowCardElements.get(e)!==a)return;this._rowCardElements.delete(e),this._rowCardPromises.delete(e);const n=this._rowCardConfigs.get(e)||i;this._createRowCardElement(e,n).then((()=>this.requestUpdate()))})),a})().then((t=>(this._rowCardPromises.get(e)===a&&this._rowCardConfigs.get(e)===i&&(this._rowCardElements.set(e,t),this._rowCardPromises.delete(e)),t)));return this._rowCardPromises.set(e,a),a}_createErrorCard(e,i){try{const t=document.createElement("hui-error-card");return t.setConfig({type:"error",error:e,origConfig:i}),t}catch(t){return kt({type:"hui-error-card",error:e,origConfig:i})}}async _getCardHelpers(){if(!this._helpersPromise){const e=window.loadCardHelpers;this._helpersPromise="function"==typeof e?e():Promise.resolve(void 0)}return this._helpersPromise}_clearRowCardCache(){this._rowCardElements.clear(),this._rowCardConfigs.clear(),this._rowCardPromises.clear()}_dispatchNativeAction(e,i){const t=new Event("hass-action",{bubbles:!0,composed:!0});t.detail={action:e,config:i},this.dispatchEvent(t)}_withActionOverrides(e,i){const t=Object.assign({},e);"string"==typeof(null==i?void 0:i.entity)&&i.entity&&(t.entity=i.entity);const a=Qt(null==i?void 0:i.tap_action);a&&(t.tap_action=a);const n=Qt(null==i?void 0:i.hold_action);n&&(t.hold_action=n);const r=Qt(null==i?void 0:i.double_tap_action);return r&&(t.double_tap_action=r),t}_dispatchActionEnvelope(e,i){("double_tap"===e?i.double_tap_action:"hold"===e?i.hold_action:i.tap_action)&&this._dispatchNativeAction(e,i)}_selectedAction(e,i){return"double_tap"===e?i.double_tap_action:"hold"===e?i.hold_action:i.tap_action}_isLockSwitch(e,i){return"lock"===String(e||"").toLowerCase()||!!(null==i?void 0:i.startsWith("lock."))}_buildDefaultSwitchTapAction(e,i,t){var a,n,r;if(e){if(this._isLockSwitch(i,e)){return{action:"perform-action",perform_action:"unlocked"===((null===(r=null===(n=null===(a=this.hass)||void 0===a?void 0:a.states)||void 0===n?void 0:n[e])||void 0===r?void 0:r.state)||"").toLowerCase()?"lock.lock":"lock.unlock",target:{entity_id:e},confirmation:t}}return{action:"toggle",confirmation:t}}}_applySwitchTapConfirmation(e,i){if(void 0===i||!e.tap_action)return e;return void 0!==Yt(e.tap_action.confirmation)?e:Object.assign(Object.assign({},e),{tap_action:Object.assign(Object.assign({},e.tap_action),{confirmation:i})})}_entityState(e){var i,t,a;const n=null===(a=null===(t=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===t?void 0:t[e])||void 0===a?void 0:a.state;return null==n?"":String(n)}_targetContainsEntity(e,i){if(!e||"object"!=typeof e)return!1;const t=e.entity_id;return Array.isArray(t)?t.includes(i):t===i}_actionCanChangeSwitchEntity(e,i,t){if(!i||"hold"===e)return!1;const a=this._selectedAction(e,t);return!!a&&("toggle"===a.action?t.entity===i:"perform-action"===a.action&&(this._targetContainsEntity(a.target,i)||this._targetContainsEntity(a.data,i)))}_setPendingSwitchVisible(e,i){if(this._visiblePendingSwitches.has(e)===i)return;const t=new Set(this._visiblePendingSwitches);i?t.add(e):t.delete(e),this._visiblePendingSwitches=t}_clearPendingSwitch(e){const i=this._pendingSwitches.get(e);i?(void 0!==i.showTimer&&window.clearTimeout(i.showTimer),void 0!==i.timeoutTimer&&window.clearTimeout(i.timeoutTimer),this._pendingSwitches.delete(e),this._setPendingSwitchVisible(e,!1)):this._setPendingSwitchVisible(e,!1)}_clearAllPendingSwitches(){[...this._pendingSwitches.keys()].forEach((e=>this._clearPendingSwitch(e)))}_trackPendingSwitch(e,i,t){if(!e||!this.hass||!this._actionCanChangeSwitchEntity(i,e,t))return;this._clearPendingSwitch(e);const a=this._entityState(e),n={initialState:a};n.showTimer=window.setTimeout((()=>{this._entityState(e)===a?this._setPendingSwitchVisible(e,!0):this._clearPendingSwitch(e)}),this._switchPendingDelayMs),n.timeoutTimer=window.setTimeout((()=>{this._clearPendingSwitch(e)}),this._switchPendingTimeoutMs),this._pendingSwitches.set(e,n)}_syncPendingSwitches(){this._pendingSwitches.forEach(((e,i)=>{this._entityState(i)!==e.initialState&&this._clearPendingSwitch(i)}))}_onMainAction(e,i,t,a,n){e.stopPropagation();const r=e.detail&&e.detail.action||"tap",o=n||t,s=a||t||n,l={entity:o,tap_action:o?{action:"toggle"}:void 0,hold_action:s?{action:"more-info",entity:s}:void 0},c=Ct(i)?i:Ct(this._config)?this._config:void 0;this._dispatchActionEnvelope(r,this._withActionOverrides(l,c))}_onWeatherAction(e,i){e.stopPropagation();const t=e.detail&&e.detail.action||"tap",a=(null==i?void 0:i.entity)||(null==i?void 0:i.temp_sensor)||(null==i?void 0:i.humidity_sensor),n={entity:a,tap_action:a?{action:"more-info",entity:a}:void 0,hold_action:a?{action:"more-info",entity:a}:void 0};this._dispatchActionEnvelope(t,this._withActionOverrides(n,i))}_onWeatherMetricAction(e,i){e.stopPropagation();const t=e.detail&&e.detail.action||"tap",a=(null==i?void 0:i.entity)||(null==i?void 0:i.stateEntity),n={entity:a,tap_action:a?{action:"more-info",entity:a}:void 0,hold_action:a?{action:"more-info",entity:a}:void 0};this._dispatchActionEnvelope(t,this._withActionOverrides(n,i))}_onACAction(e,i){var t,a,n;e.stopPropagation();const r=e.detail&&e.detail.action||"tap",o=null==i?void 0:i.entity;if(!o)return;const s=((null===(n=null===(a=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[o])||void 0===n?void 0:n.state)||"").toLowerCase(),l={entity:o,tap_action:{action:"perform-action",perform_action:!!s&&"off"!==s?"climate.turn_off":"climate.turn_on",target:{entity_id:o}},hold_action:{action:"more-info",entity:o}};this._dispatchActionEnvelope(r,this._withActionOverrides(l,i))}_onThermostatAction(e,i){var t,a,n;e.stopPropagation();const r=e.detail&&e.detail.action||"tap",o=null==i?void 0:i.entity;if(!o)return;const s={entity:o,tap_action:{action:"perform-action",perform_action:"climate.set_hvac_mode",target:{entity_id:o},data:{hvac_mode:"off"===((null===(n=null===(a=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[o])||void 0===n?void 0:n.state)||"").toLowerCase()?"heat":"off"}},hold_action:{action:"more-info",entity:o}};this._dispatchActionEnvelope(r,this._withActionOverrides(s,i))}_onSwitchAction(e,i){var t;e.stopPropagation();const a=e.detail&&e.detail.action||"tap",n="string"==typeof(null==i?void 0:i.entity)?i.entity:void 0,r="string"==typeof(null==i?void 0:i.hold_entity)?i.hold_entity:n,o=Yt(null==i?void 0:i.confirmation),s={entity:n,tap_action:this._buildDefaultSwitchTapAction(n,null==i?void 0:i.type,o),hold_action:r?{action:"more-info",entity:r}:void 0,double_tap_action:n?{action:"toggle"}:void 0},l=this._withActionOverrides(s,i),c=this._applySwitchTapConfirmation(l,o),d=this._selectedAction(a,c);if(!d||"none"===d.action)return;const g=Yt(d.confirmation),u="object"==typeof g&&(null===(t=g.exemptions)||void 0===t?void 0:t.some((e=>{var i,t;return e.user===(null===(t=null===(i=this.hass)||void 0===i?void 0:i.user)||void 0===t?void 0:t.id)})));g&&!u||this._trackPendingSwitch(n,a,c),this._dispatchActionEnvelope(a,c)}_resolveSwitchTemplates(e){const i=this._extractTemplatesFromSwitch(e);return i.length?i.map((e=>({template:e,value:this._getTemplateDisplayValue(e)}))):[]}_extractTemplatesFromSwitch(e){if(!e||"object"!=typeof e)return[];const i=e,t=((...e)=>{for(const t of e)if(t in i)return i[t]})("info_templates","infoTemplates","info-templates","info_template","infoTemplate","info-template","top_right_templates","topRightTemplates","top-right-templates","top_right_template","topRightTemplate","top-right-template");if(null==t)return[];const a=Array.isArray(t)?t:[t],n=[];return a.some((e=>{let i;"string"==typeof e?i=e:e&&"object"==typeof e&&(i=e.template||e.value||e.value_template||e.text);const t="string"==typeof i?i.trim():"";return t&&n.push(t),n.length>=2})),n.slice(0,2)}_syncTemplateEntries(e){const i=this._collectTemplatesFromRows(e);if(!i.size&&!this._switchTemplateValues.size)return;const t=[];this._switchTemplateValues.forEach(((e,a)=>{i.has(a)||t.push(a)})),t.forEach((e=>{const i=this._switchTemplateValues.get(e);i&&this._disposeTemplateEntry(i),this._switchTemplateValues.delete(e)})),i.forEach((e=>this._ensureTemplateEntry(e)))}_collectTemplatesFromRows(e){const i=new Set;return Array.isArray(e)?(e.forEach((e=>{const t=Array.isArray(e)?e:Array.isArray(null==e?void 0:e.row)?e.row:[];Array.isArray(t)&&t.forEach((e=>{this._extractTemplatesFromSwitch(e).forEach((e=>i.add(e)))}))})),i):i}_ensureTemplateEntry(e){const i=(e||"").trim();if(!i)return;let t=this._switchTemplateValues.get(i);return t||(t={value:"",ready:!1},this._switchTemplateValues.set(i,t)),this._startTemplateSubscription(i,t),t}_getTemplateDisplayValue(e){var i;const t=this._ensureTemplateEntry(e);return t?t.error?"!":t.ready?null!==(i=t.value)&&void 0!==i?i:"":"…":""}_startTemplateSubscription(e,i){var t;!(null===(t=this.hass)||void 0===t?void 0:t.connection)||i.unsub||i.pending||(i.pending=!0,this.hass.connection.subscribeMessage((e=>{i.ready=!0,i.error=void 0;const t=e&&"object"==typeof e&&"result"in e?e.result:e;i.value=null!=t?String(t):"",this.requestUpdate()}),{type:"render_template",template:e},{resubscribe:!0}).then((e=>{i.unsub=e})).catch((t=>{i.ready=!0,i.error=(null==t?void 0:t.message)||"error",i.unsub=void 0,console.warn(`[space-hub-card] Template subscription failed for "${e}":`,t),this.requestUpdate()})).finally((()=>{i.pending=!1})))}_disposeTemplateEntry(e){if(e.unsub){try{e.unsub()}catch(e){}e.unsub=void 0}e.pending=!1}_resumeTemplateSubscriptions(){this.hass&&this._switchTemplateValues.forEach(((e,i)=>this._startTemplateSubscription(i,e)))}_normalizeForecastType(e){return"daily"===String(e||"hourly")?"daily":"hourly"}_weatherForecastSources(e){const i=[],t=(e,t)=>{let a="",n="";if("string"==typeof e)a=e.trim();else if(e&&"object"==typeof e){const i=e;a="string"==typeof i.entity?i.entity.trim():"",n="string"==typeof i.name?i.name.trim():""}if(!a||i.some((e=>e.entity===a)))return;const r="string"==typeof t?t.trim():"";i.push({entity:a,name:n||r||void 0})};return t(null==e?void 0:e.entity,(null==e?void 0:e.name)||(null==e?void 0:e.main_name)),Array.isArray(null==e?void 0:e.forecast_sources)&&e.forecast_sources.forEach((e=>t(e))),i}_getWeatherForecastSourceSelection(e,i){if(!i.length)return;const t=e?this._weatherForecastSourceSelections.get(e):void 0;return t&&i.some((e=>e.entity===t))?t:i[0].entity}_setWeatherForecastSourceSelection(e,i){if(!e||!i)return;if(this._weatherForecastSourceSelections.get(e)===i)return;const t=new Map(this._weatherForecastSourceSelections);t.set(e,i),this._weatherForecastSourceSelections=t}_weatherForecastKey(e,i){const t="string"==typeof e?e.trim():"";return t?`${t}|${this._normalizeForecastType(i)}`:""}_collectWeatherForecastKeys(e){const i=new Set;return Array.isArray(e)?(e.forEach((e=>{const t=null==e?void 0:e.weather;t&&!1!==t.show_forecast&&this._weatherForecastSources(t).forEach((e=>{const t=this._weatherForecastKey(e.entity,"hourly");t&&i.add(t);const a=this._weatherForecastKey(e.entity,"daily");a&&i.add(a)}))})),i):i}_syncWeatherForecastEntries(e){const i=this._collectWeatherForecastKeys(e),t=[];this._weatherForecastValues.forEach(((e,a)=>{i.has(a)||t.push(a)})),t.forEach((e=>{const i=this._weatherForecastValues.get(e);i&&this._disposeWeatherForecastEntry(i),this._weatherForecastValues.delete(e)})),i.forEach((e=>this._ensureWeatherForecastEntry(e)))}_ensureWeatherForecastEntry(e){const i=(e||"").trim();if(!i)return;let t=this._weatherForecastValues.get(i);return t||(t={forecast:[],ready:!1},this._weatherForecastValues.set(i,t)),this._startWeatherForecastSubscription(i,t),t}_getWeatherForecast(e,i){const t=this._weatherForecastKey(e,i);if(!t)return[];const a=this._ensureWeatherForecastEntry(t);return a&&Array.isArray(a.forecast)?a.forecast:[]}_extractForecast(e){var i,t;if(!e||"object"!=typeof e)return[];const a=e;return Array.isArray(a.forecast)?a.forecast:Array.isArray(null===(i=a.event)||void 0===i?void 0:i.forecast)?a.event.forecast:Array.isArray(null===(t=a.result)||void 0===t?void 0:t.forecast)?a.result.forecast:[]}_startWeatherForecastSubscription(e,i){var t;if(!(null===(t=this.hass)||void 0===t?void 0:t.connection)||i.unsub||i.pending)return;const[a,n]=e.split("|"),r=this._normalizeForecastType(n);a&&(i.pending=!0,this.hass.connection.subscribeMessage((e=>{i.ready=!0,i.error=void 0,i.forecast=this._extractForecast(e),this.requestUpdate()}),{type:"weather/subscribe_forecast",entity_id:a,forecast_type:r},{resubscribe:!0}).then((e=>{i.unsub=e})).catch((t=>{i.ready=!0,i.error=(null==t?void 0:t.message)||"error",i.unsub=void 0,console.warn(`[space-hub-card] Weather forecast subscription failed for "${e}":`,t),this.requestUpdate()})).finally((()=>{i.pending=!1})))}_disposeWeatherForecastEntry(e){if(e.unsub)try{e.unsub()}catch(e){}e.unsub=void 0,e.pending=!1}_resumeWeatherForecastSubscriptions(){this.hass&&this._weatherForecastValues.forEach(((e,i)=>this._startWeatherForecastSubscription(i,e)))}_fmt2(e,i,t){if(!e||!this.hass)return"—"+(t||"");const a=this.hass.states[e];if(!a||""===a.state||"unknown"===a.state||"unavailable"===a.state)return"—"+(t||"");return(Ee(a.state)?Ze(this.hass,a.state,{digits:i}):String(a.state))+(t||"")}_fmtNumber(e,i){return null==e||""===e||"unknown"===e||"unavailable"===e?"—":Ee(e)?Ze(this.hass,e,{digits:i}):String(e)}_acChip(e){return e&&"off"!==e?e.includes("cool")?{icon:"mdi:snowflake"}:e.includes("heat")?{icon:"mdi:fire"}:e.includes("dry")?{icon:"mdi:water-percent"}:e.includes("fan")?{icon:"mdi:fan"}:e.includes("auto")?{icon:"mdi:autorenew"}:{icon:"mdi:air-conditioner"}:{icon:"mdi:power"}}_openMoreInfo(e){e&&function(e,i){e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:i},bubbles:!0,composed:!0}))}(this,e)}_acToggle(e){if(!e||!this.hass)return;const i=this.hass.states[e],t=((null==i?void 0:i.state)||"").toLowerCase(),a=!!t&&"off"!==t;this.hass.callService("climate",a?"turn_off":"turn_on",{entity_id:e})}_thermostatToggle(e){if(!e||!this.hass)return;const i=this.hass.states[e],t="off"===((null==i?void 0:i.state)||"").toLowerCase()?"heat":"off";this.hass.callService("climate","set_hvac_mode",{entity_id:e,hvac_mode:t})}_toggleGeneric(e){if(!e||!this.hass)return;const i=e.split(".")[0],t="switch"===i||"light"===i?`${i}.toggle`:"homeassistant.toggle",[a,n]=t.split(".");this.hass.callService(a,n,{entity_id:e})}_isOn(e){if(!e||!this.hass)return!1;const i=this.hass.states[e];return"on"===((null==i?void 0:i.state)||"").toLowerCase()}_isSwitchActive(e,i){if(!e||!this.hass)return!1;const t=this.hass.states[e];return this._isLockSwitch(i,e)?"unlocked"===((null==t?void 0:t.state)||"").toLowerCase():"on"===((null==t?void 0:t.state)||"").toLowerCase()}_isSwitchPending(e){return!!e&&(this._visiblePendingSwitches.has(e)||e.startsWith("lock.")&&Kt(this._entityState(e)))}_rgbaFromColor(e,i=.5){const t=Math.max(0,Math.min(1,Number(i)||0));if(!e||"string"!=typeof e)return`rgba(0,0,0,${t})`;const a=e.trim();if(a.startsWith("rgba(")||a.startsWith("rgb(")||a.startsWith("hsl(")||a.startsWith("var("))return a;const n=a.replace("#",""),r=e=>parseInt(e,16);if(3===n.length){return`rgba(${r(n[0]+n[0])},${r(n[1]+n[1])},${r(n[2]+n[2])},${t})`}if(n.length>=6){return`rgba(${r(n.slice(0,2))},${r(n.slice(2,4))},${r(n.slice(4,6))},${t})`}return`rgba(0,0,0,${t})`}};Yn.styles=[se,le,Oe,tt,Re,An,fn,Tn,On,kn,Ln,Sn,_n],e([dt({attribute:!1})],Yn.prototype,"hass",void 0),e([gt()],Yn.prototype,"_config",void 0),e([gt()],Yn.prototype,"_visiblePendingSwitches",void 0),e([gt()],Yn.prototype,"_weatherForecastSourceSelections",void 0),Yn=Cn=e([lt("space-hub-card")],Yn),window.customCards=window.customCards||[],window.customCards.push({type:"space-hub-card",name:"Space Hub Card",description:"Space control hub card",preview:!1,version:"2.5.2"});try{const e=window;if(!e.__SPACE_HUB_CARD_LOGGED__){const i="background:#3f51b5;color:#fff;padding:2px 6px;border-radius:4px 0 0 4px;font-weight:700",t="background:#e0e0e0;color:#111;padding:2px 6px;border-radius:0 4px 4px 0;";console.info("%c🚀 Space hub card%c v2.5.2",i,t),e.__SPACE_HUB_CARD_LOGGED__=!0}}catch(ha){}var Qn=Yn;export{Yn as SpaceHubCard,Qn as default};
