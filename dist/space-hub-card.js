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
function i(i,e,t,a){var n,o=arguments.length,r=o<3?e:null===a?a=Object.getOwnPropertyDescriptor(e,t):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(i,e,t,a);else for(var s=i.length-1;s>=0;s--)(n=i[s])&&(r=(o<3?n(r):o>3?n(e,t,r):n(e,t))||r);return o>3&&r&&Object.defineProperty(e,t,r),r
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */}const e=window,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,a=Symbol(),n=new WeakMap;class o{constructor(i,e,t){if(this._$cssResult$=!0,t!==a)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o;const e=this.t;if(t&&void 0===i){const t=void 0!==e&&1===e.length;t&&(i=n.get(e)),void 0===i&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&n.set(e,i))}return i}toString(){return this.cssText}}const r=i=>new o("string"==typeof i?i:i+"",void 0,a),s=(i,...e)=>{const t=1===i.length?i[0]:e.reduce(((e,t,a)=>e+(i=>{if(!0===i._$cssResult$)return i.cssText;if("number"==typeof i)return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(t)+i[a+1]),i[0]);return new o(t,i,a)},c=t?i=>i:i=>i instanceof CSSStyleSheet?(i=>{let e="";for(const t of i.cssRules)e+=t.cssText;return r(e)})(i):i
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */;var l;const d=window,g=d.trustedTypes,u=g?g.emptyScript:"",M=d.reactiveElementPolyfillSupport,I={toAttribute(i,e){switch(e){case Boolean:i=i?u:null;break;case Object:case Array:i=null==i?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=null!==i;break;case Number:t=null===i?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch(i){t=null}}return t}},N=(i,e)=>e!==i&&(e==e||i==i),h={attribute:!0,type:String,converter:I,reflect:!1,hasChanged:N},D="finalized";class p extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this._$Eu()}static addInitializer(i){var e;this.finalize(),(null!==(e=this.h)&&void 0!==e?e:this.h=[]).push(i)}static get observedAttributes(){this.finalize();const i=[];return this.elementProperties.forEach(((e,t)=>{const a=this._$Ep(t,e);void 0!==a&&(this._$Ev.set(a,t),i.push(a))})),i}static createProperty(i,e=h){if(e.state&&(e.attribute=!1),this.finalize(),this.elementProperties.set(i,e),!e.noAccessor&&!this.prototype.hasOwnProperty(i)){const t="symbol"==typeof i?Symbol():"__"+i,a=this.getPropertyDescriptor(i,t,e);void 0!==a&&Object.defineProperty(this.prototype,i,a)}}static getPropertyDescriptor(i,e,t){return{get(){return this[e]},set(a){const n=this[i];this[e]=a,this.requestUpdate(i,n,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)||h}static finalize(){if(this.hasOwnProperty(D))return!1;this[D]=!0;const i=Object.getPrototypeOf(this);if(i.finalize(),void 0!==i.h&&(this.h=[...i.h]),this.elementProperties=new Map(i.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const i=this.properties,e=[...Object.getOwnPropertyNames(i),...Object.getOwnPropertySymbols(i)];for(const t of e)this.createProperty(t,i[t])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(i){const e=[];if(Array.isArray(i)){const t=new Set(i.flat(1/0).reverse());for(const i of t)e.unshift(c(i))}else void 0!==i&&e.push(c(i));return e}static _$Ep(i,e){const t=e.attribute;return!1===t?void 0:"string"==typeof t?t:"string"==typeof i?i.toLowerCase():void 0}_$Eu(){var i;this._$E_=new Promise((i=>this.enableUpdating=i)),this._$AL=new Map,this._$Eg(),this.requestUpdate(),null===(i=this.constructor.h)||void 0===i||i.forEach((i=>i(this)))}addController(i){var e,t;(null!==(e=this._$ES)&&void 0!==e?e:this._$ES=[]).push(i),void 0!==this.renderRoot&&this.isConnected&&(null===(t=i.hostConnected)||void 0===t||t.call(i))}removeController(i){var e;null===(e=this._$ES)||void 0===e||e.splice(this._$ES.indexOf(i)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach(((i,e)=>{this.hasOwnProperty(e)&&(this._$Ei.set(e,this[e]),delete this[e])}))}createRenderRoot(){var i;const a=null!==(i=this.shadowRoot)&&void 0!==i?i:this.attachShadow(this.constructor.shadowRootOptions);return((i,a)=>{t?i.adoptedStyleSheets=a.map((i=>i instanceof CSSStyleSheet?i:i.styleSheet)):a.forEach((t=>{const a=document.createElement("style"),n=e.litNonce;void 0!==n&&a.setAttribute("nonce",n),a.textContent=t.cssText,i.appendChild(a)}))})(a,this.constructor.elementStyles),a}connectedCallback(){var i;void 0===this.renderRoot&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),null===(i=this._$ES)||void 0===i||i.forEach((i=>{var e;return null===(e=i.hostConnected)||void 0===e?void 0:e.call(i)}))}enableUpdating(i){}disconnectedCallback(){var i;null===(i=this._$ES)||void 0===i||i.forEach((i=>{var e;return null===(e=i.hostDisconnected)||void 0===e?void 0:e.call(i)}))}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$EO(i,e,t=h){var a;const n=this.constructor._$Ep(i,t);if(void 0!==n&&!0===t.reflect){const o=(void 0!==(null===(a=t.converter)||void 0===a?void 0:a.toAttribute)?t.converter:I).toAttribute(e,t.type);this._$El=i,null==o?this.removeAttribute(n):this.setAttribute(n,o),this._$El=null}}_$AK(i,e){var t;const a=this.constructor,n=a._$Ev.get(i);if(void 0!==n&&this._$El!==n){const i=a.getPropertyOptions(n),o="function"==typeof i.converter?{fromAttribute:i.converter}:void 0!==(null===(t=i.converter)||void 0===t?void 0:t.fromAttribute)?i.converter:I;this._$El=n,this[n]=o.fromAttribute(e,i.type),this._$El=null}}requestUpdate(i,e,t){let a=!0;void 0!==i&&(((t=t||this.constructor.getPropertyOptions(i)).hasChanged||N)(this[i],e)?(this._$AL.has(i)||this._$AL.set(i,e),!0===t.reflect&&this._$El!==i&&(void 0===this._$EC&&(this._$EC=new Map),this._$EC.set(i,t))):a=!1),!this.isUpdatePending&&a&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(i){Promise.reject(i)}const i=this.scheduleUpdate();return null!=i&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var i;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach(((i,e)=>this[e]=i)),this._$Ei=void 0);let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),null===(i=this._$ES)||void 0===i||i.forEach((i=>{var e;return null===(e=i.hostUpdate)||void 0===e?void 0:e.call(i)})),this.update(t)):this._$Ek()}catch(i){throw e=!1,this._$Ek(),i}e&&this._$AE(t)}willUpdate(i){}_$AE(i){var e;null===(e=this._$ES)||void 0===e||e.forEach((i=>{var e;return null===(e=i.hostUpdated)||void 0===e?void 0:e.call(i)})),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(i){return!0}update(i){void 0!==this._$EC&&(this._$EC.forEach(((i,e)=>this._$EO(e,this[e],i))),this._$EC=void 0),this._$Ek()}updated(i){}firstUpdated(i){}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var y;p[D]=!0,p.elementProperties=new Map,p.elementStyles=[],p.shadowRootOptions={mode:"open"},null==M||M({ReactiveElement:p}),(null!==(l=d.reactiveElementVersions)&&void 0!==l?l:d.reactiveElementVersions=[]).push("1.6.3");const m=window,j=m.trustedTypes,z=j?j.createPolicy("lit-html",{createHTML:i=>i}):void 0,w=`lit$${(Math.random()+"").slice(9)}$`,b="?"+w,x=`<${b}>`,A=document,v=()=>A.createComment(""),T=i=>null===i||"object"!=typeof i&&"function"!=typeof i,O=Array.isArray,f="[ \t\n\f\r]",S=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,k=/-->/g,L=/>/g,_=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),C=/'/g,Y=/"/g,Q=/^(?:script|style|textarea|title)$/i,U=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),E=U(1),Z=U(2),G=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),W=new WeakMap,P=A.createTreeWalker(A,129,null,!1);function R(i,e){if(!Array.isArray(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==z?z.createHTML(e):e}class V{constructor({strings:i,_$litType$:e},t){let a;this.parts=[];let n=0,o=0;const r=i.length-1,s=this.parts,[c,l]=((i,e)=>{const t=i.length-1,a=[];let n,o=2===e?"<svg>":"",r=S;for(let e=0;e<t;e++){const t=i[e];let s,c,l=-1,d=0;for(;d<t.length&&(r.lastIndex=d,c=r.exec(t),null!==c);)d=r.lastIndex,r===S?"!--"===c[1]?r=k:void 0!==c[1]?r=L:void 0!==c[2]?(Q.test(c[2])&&(n=RegExp("</"+c[2],"g")),r=_):void 0!==c[3]&&(r=_):r===_?">"===c[0]?(r=null!=n?n:S,l=-1):void 0===c[1]?l=-2:(l=r.lastIndex-c[2].length,s=c[1],r=void 0===c[3]?_:'"'===c[3]?Y:C):r===Y||r===C?r=_:r===k||r===L?r=S:(r=_,n=void 0);const g=r===_&&i[e+1].startsWith("/>")?" ":"";o+=r===S?t+x:l>=0?(a.push(s),t.slice(0,l)+"$lit$"+t.slice(l)+w+g):t+w+(-2===l?(a.push(void 0),e):g)}return[R(i,o+(i[t]||"<?>")+(2===e?"</svg>":"")),a]})(i,e);if(this.el=V.createElement(c,t),P.currentNode=this.el.content,2===e){const i=this.el.content,e=i.firstChild;e.remove(),i.append(...e.childNodes)}for(;null!==(a=P.nextNode())&&s.length<r;){if(1===a.nodeType){if(a.hasAttributes()){const i=[];for(const e of a.getAttributeNames())if(e.endsWith("$lit$")||e.startsWith(w)){const t=l[o++];if(i.push(e),void 0!==t){const i=a.getAttribute(t.toLowerCase()+"$lit$").split(w),e=/([.?@])?(.*)/.exec(t);s.push({type:1,index:n,name:e[2],strings:i,ctor:"."===e[1]?X:"?"===e[1]?q:"@"===e[1]?ii:J})}else s.push({type:6,index:n})}for(const e of i)a.removeAttribute(e)}if(Q.test(a.tagName)){const i=a.textContent.split(w),e=i.length-1;if(e>0){a.textContent=j?j.emptyScript:"";for(let t=0;t<e;t++)a.append(i[t],v()),P.nextNode(),s.push({type:2,index:++n});a.append(i[e],v())}}}else if(8===a.nodeType)if(a.data===b)s.push({type:2,index:n});else{let i=-1;for(;-1!==(i=a.data.indexOf(w,i+1));)s.push({type:7,index:n}),i+=w.length-1}n++}}static createElement(i,e){const t=A.createElement("template");return t.innerHTML=i,t}}function F(i,e,t=i,a){var n,o,r,s;if(e===G)return e;let c=void 0!==a?null===(n=t._$Co)||void 0===n?void 0:n[a]:t._$Cl;const l=T(e)?void 0:e._$litDirective$;return(null==c?void 0:c.constructor)!==l&&(null===(o=null==c?void 0:c._$AO)||void 0===o||o.call(c,!1),void 0===l?c=void 0:(c=new l(i),c._$AT(i,t,a)),void 0!==a?(null!==(r=(s=t)._$Co)&&void 0!==r?r:s._$Co=[])[a]=c:t._$Cl=c),void 0!==c&&(e=F(i,c._$AS(i,e.values),c,a)),e}class B{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){var e;const{el:{content:t},parts:a}=this._$AD,n=(null!==(e=null==i?void 0:i.creationScope)&&void 0!==e?e:A).importNode(t,!0);P.currentNode=n;let o=P.nextNode(),r=0,s=0,c=a[0];for(;void 0!==c;){if(r===c.index){let e;2===c.type?e=new H(o,o.nextSibling,this,i):1===c.type?e=new c.ctor(o,c.name,c.strings,this,i):6===c.type&&(e=new ei(o,this,i)),this._$AV.push(e),c=a[++s]}r!==(null==c?void 0:c.index)&&(o=P.nextNode(),r++)}return P.currentNode=A,n}v(i){let e=0;for(const t of this._$AV)void 0!==t&&(void 0!==t.strings?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}}class H{constructor(i,e,t,a){var n;this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=a,this._$Cp=null===(n=null==a?void 0:a.isConnected)||void 0===n||n}get _$AU(){var i,e;return null!==(e=null===(i=this._$AM)||void 0===i?void 0:i._$AU)&&void 0!==e?e:this._$Cp}get parentNode(){let i=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===(null==i?void 0:i.nodeType)&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=F(this,i,e),T(i)?i===$||null==i||""===i?(this._$AH!==$&&this._$AR(),this._$AH=$):i!==this._$AH&&i!==G&&this._(i):void 0!==i._$litType$?this.g(i):void 0!==i.nodeType?this.$(i):(i=>O(i)||"function"==typeof(null==i?void 0:i[Symbol.iterator]))(i)?this.T(i):this._(i)}k(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}$(i){this._$AH!==i&&(this._$AR(),this._$AH=this.k(i))}_(i){this._$AH!==$&&T(this._$AH)?this._$AA.nextSibling.data=i:this.$(A.createTextNode(i)),this._$AH=i}g(i){var e;const{values:t,_$litType$:a}=i,n="number"==typeof a?this._$AC(i):(void 0===a.el&&(a.el=V.createElement(R(a.h,a.h[0]),this.options)),a);if((null===(e=this._$AH)||void 0===e?void 0:e._$AD)===n)this._$AH.v(t);else{const i=new B(n,this),e=i.u(this.options);i.v(t),this.$(e),this._$AH=i}}_$AC(i){let e=W.get(i.strings);return void 0===e&&W.set(i.strings,e=new V(i)),e}T(i){O(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let t,a=0;for(const n of i)a===e.length?e.push(t=new H(this.k(v()),this.k(v()),this,this.options)):t=e[a],t._$AI(n),a++;a<e.length&&(this._$AR(t&&t._$AB.nextSibling,a),e.length=a)}_$AR(i=this._$AA.nextSibling,e){var t;for(null===(t=this._$AP)||void 0===t||t.call(this,!1,!0,e);i&&i!==this._$AB;){const e=i.nextSibling;i.remove(),i=e}}setConnected(i){var e;void 0===this._$AM&&(this._$Cp=i,null===(e=this._$AP)||void 0===e||e.call(this,i))}}class J{constructor(i,e,t,a,n){this.type=1,this._$AH=$,this._$AN=void 0,this.element=i,this.name=e,this._$AM=a,this.options=n,t.length>2||""!==t[0]||""!==t[1]?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=$}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(i,e=this,t,a){const n=this.strings;let o=!1;if(void 0===n)i=F(this,i,e,0),o=!T(i)||i!==this._$AH&&i!==G,o&&(this._$AH=i);else{const a=i;let r,s;for(i=n[0],r=0;r<n.length-1;r++)s=F(this,a[t+r],e,r),s===G&&(s=this._$AH[r]),o||(o=!T(s)||s!==this._$AH[r]),s===$?i=$:i!==$&&(i+=(null!=s?s:"")+n[r+1]),this._$AH[r]=s}o&&!a&&this.j(i)}j(i){i===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,null!=i?i:"")}}class X extends J{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===$?void 0:i}}const K=j?j.emptyScript:"";class q extends J{constructor(){super(...arguments),this.type=4}j(i){i&&i!==$?this.element.setAttribute(this.name,K):this.element.removeAttribute(this.name)}}class ii extends J{constructor(i,e,t,a,n){super(i,e,t,a,n),this.type=5}_$AI(i,e=this){var t;if((i=null!==(t=F(this,i,e,0))&&void 0!==t?t:$)===G)return;const a=this._$AH,n=i===$&&a!==$||i.capture!==a.capture||i.once!==a.once||i.passive!==a.passive,o=i!==$&&(a===$||n);n&&this.element.removeEventListener(this.name,this,a),o&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){var e,t;"function"==typeof this._$AH?this._$AH.call(null!==(t=null===(e=this.options)||void 0===e?void 0:e.host)&&void 0!==t?t:this.element,i):this._$AH.handleEvent(i)}}class ei{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){F(this,i)}}const ti=m.litHtmlPolyfillSupport;null==ti||ti(V,H),(null!==(y=m.litHtmlVersions)&&void 0!==y?y:m.litHtmlVersions=[]).push("2.8.0");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var ai,ni;class oi extends p{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var i,e;const t=super.createRenderRoot();return null!==(i=(e=this.renderOptions).renderBefore)&&void 0!==i||(e.renderBefore=t.firstChild),t}update(i){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=((i,e,t)=>{var a,n;const o=null!==(a=null==t?void 0:t.renderBefore)&&void 0!==a?a:e;let r=o._$litPart$;if(void 0===r){const i=null!==(n=null==t?void 0:t.renderBefore)&&void 0!==n?n:null;o._$litPart$=r=new H(e.insertBefore(v(),i),i,void 0,null!=t?t:{})}return r._$AI(i),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){var i;super.connectedCallback(),null===(i=this._$Do)||void 0===i||i.setConnected(!0)}disconnectedCallback(){var i;super.disconnectedCallback(),null===(i=this._$Do)||void 0===i||i.setConnected(!1)}render(){return G}}oi.finalized=!0,oi._$litElement$=!0,null===(ai=globalThis.litElementHydrateSupport)||void 0===ai||ai.call(globalThis,{LitElement:oi});const ri=globalThis.litElementPolyfillSupport;null==ri||ri({LitElement:oi}),(null!==(ni=globalThis.litElementVersions)&&void 0!==ni?ni:globalThis.litElementVersions=[]).push("3.3.3");const si=s`
  ${r("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: rgba(0,0,0,0.06);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    --tile-border-radius: var(--ha-card-border-radius, 12px);\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n\n    /* Shadow variables */\n    --tile-shadow-default: 0 6px 18px rgba(0,0,0,0.10);\n    --tile-shadow-hover: 0 12px 24px rgba(0,0,0,0.16);\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,ci=s`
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
 */;const li={},di=2,gi=i=>(...e)=>({_$litDirective$:i,values:e});
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ui{constructor(i){}get _$AU(){return this._$AM._$AU}_$AT(i,e,t){this._$Ct=i,this._$AM=e,this._$Ci=t}_$AS(i,e){return this.update(i,e)}update(i,e){return this.render(...e)}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Mi=(i,e)=>{var t,a;const n=i._$AN;if(void 0===n)return!1;for(const i of n)null===(a=(t=i)._$AO)||void 0===a||a.call(t,e,!1),Mi(i,e);return!0},Ii=i=>{let e,t;do{if(void 0===(e=i._$AM))break;t=e._$AN,t.delete(i),i=e}while(0===(null==t?void 0:t.size))},Ni=i=>{for(let e;e=i._$AM;i=e){let t=e._$AN;if(void 0===t)e._$AN=t=new Set;else if(t.has(i))break;t.add(i),pi(e)}};function hi(i){void 0!==this._$AN?(Ii(this),this._$AM=i,Ni(this)):this._$AM=i}function Di(i,e=!1,t=0){const a=this._$AH,n=this._$AN;if(void 0!==n&&0!==n.size)if(e)if(Array.isArray(a))for(let i=t;i<a.length;i++)Mi(a[i],!1),Ii(a[i]);else null!=a&&(Mi(a,!1),Ii(a));else Mi(this,i)}const pi=i=>{var e,t,a,n;i.type==di&&(null!==(e=(a=i)._$AP)&&void 0!==e||(a._$AP=Di),null!==(t=(n=i)._$AQ)&&void 0!==t||(n._$AQ=hi))};class yi extends ui{constructor(){super(...arguments),this._$AN=void 0}_$AT(i,e,t){super._$AT(i,e,t),Ni(this),this.isConnected=i._$AU}_$AO(i,e=!0){var t,a;i!==this.isConnected&&(this.isConnected=i,i?null===(t=this.reconnected)||void 0===t||t.call(this):null===(a=this.disconnected)||void 0===a||a.call(this)),e&&(Mi(this,i),Ii(this))}setValue(i){if((i=>void 0===i.strings)(this._$Ct))this._$Ct._$AI(i,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=i,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}}const mi=new WeakMap,ji=gi(class extends yi{render(i){return $}update(i,[e]){var t;const a=e!==this.G;return a&&void 0!==this.G&&this.ot(void 0),(a||this.rt!==this.lt)&&(this.G=e,this.dt=null===(t=i.options)||void 0===t?void 0:t.host,this.ot(this.lt=i.element)),$}ot(i){var e;if("function"==typeof this.G){const t=null!==(e=this.dt)&&void 0!==e?e:globalThis;let a=mi.get(t);void 0===a&&(a=new WeakMap,mi.set(t,a)),void 0!==a.get(this.G)&&this.G.call(this.dt,void 0),a.set(this.G,i),void 0!==i&&this.G.call(this.dt,i)}else this.G.value=i}get rt(){var i,e,t;return"function"==typeof this.G?null===(e=mi.get(null!==(i=this.dt)&&void 0!==i?i:globalThis))||void 0===e?void 0:e.get(this.G):null===(t=this.G)||void 0===t?void 0:t.value}disconnected(){this.rt===this.lt&&this.ot(void 0)}reconnected(){this.ot(this.lt)}}),zi=i=>null!=i?i:$,wi=s`
  .family-level-meter {
    position: relative;
    height: 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    overflow: hidden;
  }
  .family-level-fill {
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
`,bi={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"},xi=i=>i?E`<ha-icon .icon=${i} aria-hidden="true"></ha-icon>`:$;
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ai(){return E`<span class="family-pending-indicator" aria-hidden="true"></span>`}function vi(i){return E`<button
    type="button"
    class="family-action ${function(i){return i.emphasis&&"secondary"!==i.emphasis?i.emphasis:[i.primary?"primary":"",i.destructive?"destructive":""].filter(Boolean).join(" ")}(i)} ${i.className||""}"
    title=${i.title||i.label}
    aria-label=${zi(i.ariaLabel)}
    aria-haspopup=${zi(i.hasPopup)}
    ?data-family-initial-focus=${!!i.initialFocus}
    ?disabled=${i.disabled||i.pending}
    aria-busy=${i.pending?"true":"false"}
    @click=${i.onClick}
  >
    ${i.pending?Ai():xi(i.icon)}${i.pending?i.pendingLabel||"Saving…":i.label}
  </button>`}function Ti(i){const e=i.tone||"neutral",t=!1===i.icon?void 0:i.icon||bi[e],a=[...i.action?[i.action]:[],...i.actions||[]];return E`<div
    class="family-notice ${i.className||""}"
    data-tone=${e}
    role=${i.role||("error"===e?"alert":"status")}
  >
    ${t?E`<ha-icon class="family-notice-icon" .icon=${t} aria-hidden="true"></ha-icon>`:$}<div class="family-notice-content">
      ${i.title?E`<strong class="family-notice-title">${i.title}</strong>`:$}<span class="family-notice-message">${i.message}</span>${i.body?E`<div class="family-notice-body">${i.body}</div>`:$}
    </div>${a.length?E`<div class="family-notice-actions">${a.map((i=>vi(i)))}</div>`:$}
  </div>`}function Oi(i){return"loading"===i.state?E`<div class="family-async-state" role="status">
      ${Ai()}<span>${i.message||"Loading…"}</span>
    </div>`:"empty"===i.state?E`<div class="family-async-state" role="status">
      <span>${i.message||"Nothing to show yet"}</span>
    </div>`:Ti({tone:"error",message:i.message||"Could not load data",action:i.onRetry?{label:i.retryLabel||"Try again",icon:"mdi:refresh",onClick:i.onRetry,pending:i.retrying,pendingLabel:"Retrying…"}:void 0})}const fi=s`
  ${wi}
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
`;function Si(i,e="static",t=!1){if(!i||"none"===e||!t)return{style:"",overlay:$};return{style:`${`--pulse-weak: ${i.weak}; --pulse-strong: ${i.strong};`} ${"pulse"===e?"animation: glowPulse 2.4s ease-in-out infinite;":""} ${`box-shadow: 0 18px 40px var(--pulse-strong, ${i.strong}), 0 6px 18px var(--pulse-weak, ${i.weak});`}`,overlay:E`<div class="glow-overlay" aria-hidden="true"></div>`}}const ki=s`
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
`,Li=i=>i?.locale?.language||i?.language||"en";function _i(i){const e=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==i?.locale?.time_zone||!e||"UTC"===e)return i?.config?.time_zone||void 0}const Ci=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function Yi(i){if("number"==typeof i)return Number.isFinite(i)?i:void 0;if("string"!=typeof i||!Ci.test(i.trim()))return;const e=Number(i.trim());return Number.isFinite(e)?e:void 0}function Qi(i){try{return i()}catch{return"Unavailable"}}const Ui=i=>"none"!==i?.locale?.number_format;function Ei(i){return void 0!==Yi(i)}function Zi(i,e,t={}){const a=Yi(e);if(void 0===a)return"Unavailable";const n=Qi((()=>new Intl.NumberFormat(function(i){switch(i?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return Li(i)}}(i),{minimumFractionDigits:t.digits??t.minimumFractionDigits,maximumFractionDigits:t.digits??t.maximumFractionDigits,signDisplay:t.signDisplay,useGrouping:Ui(i)}).format(a)));return t.unit&&"Unavailable"!==n?`${n} ${t.unit}`:n}function Gi(i,e,t){const a=function(i){if(null==i||""===i)return;const e=i instanceof Date?i:new Date(i);return Number.isFinite(e.getTime())?e:void 0}(e);if(!a)return"Unavailable";const n="hour"in t||"minute"in t?function(i){switch(i?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const i=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===i||"h12"===i}default:return}}(i):void 0,o=void 0===n?{}:{hourCycle:n?"h12":"h23"},r=e=>new Intl.DateTimeFormat(Li(i),{...t,...o,timeZone:e}).format(a);return Qi((()=>{try{return r(_i(i))}catch{return r(void 0)}}))}function $i(i,e,t={}){return Gi(i,e,{hour:"numeric",minute:"2-digit",...t.seconds?{second:"2-digit"}:{}})}function Wi(i,e,t={}){return Gi(i,e,{day:"numeric",month:"short",...!1===t.year?{}:{year:"numeric"},...t.weekday?{weekday:"short"}:{}})}function Pi(i,e,t={}){return Gi(i,e,{day:"numeric",month:"short",...!1===t.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...t.seconds?{second:"2-digit"}:{}})}const Ri=15,Vi=24,Fi=8,Bi=36,Hi=[9e5,18e5,36e5,72e5,108e5,144e5,216e5,288e5,432e5,576e5,864e5,1728e5,6048e5],Ji=[82,360],Xi=(i,e,t)=>Math.min(t,Math.max(e,i)),Ki=i=>"number"==typeof i&&Number.isFinite(i),qi=i=>Number(i.toPrecision(12));function ie(i){return Xi(Math.round(i)||0,Ji[0],Ji[1])}function ee(i,e){const[t,a]=i,[n,o]=e,r=a-t,s=i=>0===r?(n+o)/2:n+(i-t)/r*(o-n);return s.invert=i=>o===n||0===r?t:t+(i-n)/(o-n)*r,s.domain=[t,a],s.range=[n,o],s}const te=[1,2,2.5,3,4,5,6,8];function ae(i,e={}){if(!(i>0&&Number.isFinite(i)))return 1;if(e.integer&&i<=1)return 1;const t=Math.pow(10,Math.floor(Math.log10(i))),a=i/t,n=e.integer&&t<10?te.filter((i=>2.5!==i)):te,o=n.find((i=>i>=a-1e-9))??10;return qi(o*t)}const ne=[1,1.2,1.25,1.5,2,2.5,3,4,5,6,7.5,8];function oe(i){if(!(i>0&&Number.isFinite(i)))return 0;const e=Xi(2-Math.floor(Math.log10(i)),0,12);let t=0;for(;t<e;){const e=i*Math.pow(10,t),a=Math.round(e);if(a>0&&Math.abs(e-a)<1e-6*e)break;t++}return t}const re=i=>Xi(Math.round(i)||5,2,9);function se(i,e){const t=re(e.lines),a=t-1,n=Ki(e.min)?e.min:void 0;let o=Ki(e.max)?e.max:void 0;void 0===n||void 0===o||o>n||(o=void 0);const r=(i,e)=>{const n=Array.from({length:t},((t,a)=>{const n=qi(i+e*a);return Math.abs(n)<1e-9*Math.abs(e)?0:n}));return{min:n[0],max:n[a],step:qi(e),ticks:n}};if(void 0!==n&&void 0!==o)return r(n,(o-n)/a);const s=i.filter(Ki);let c=s.length?Math.min(...s):0,l=s.length?Math.max(...s):0;e.includeZero&&(c=Math.min(c,0),l=Math.max(l,0)),void 0!==n&&(c=n),void 0!==o&&(l=o);const d=Ki(e.minSpan)&&e.minSpan>0?e.minSpan:0,g=Math.max(d,l>c?0:1),u=l-c<g;if(u)if(void 0!==n||0===c)l=c+g;else if(void 0!==o||0===l)c=l-g;else{const i=(c+l)/2;c=i-g/2,l=i+g/2}const M=c,I=l,N=u?0:(l-c)*(Ki(e.pad)?Math.max(0,e.pad):.04);void 0===o&&0!==l&&(l=l<0?Math.min(0,l+N):l+N),void 0===n&&0!==c&&(c=c>0?Math.max(0,c-N):c-N);const h=ae((I-M)/a,e),D=Ki(e.decimals)?Xi(Math.round(e.decimals),0,12):0,p=i=>void 0!==o?(M-i.min)/(i.max-i.min):(i.max-I)/(i.max-i.min),y=i=>r(void 0!==o?l-i*a:c,i),m=i=>{if(p(i)<=.25)return i;const t=Math.max(D,oe(i.step)),n=i=>oe(i.step)<=t&&!(void 0!==o?i.min<0&&M>=0:i.max>0&&I<=0);let r=i;const s=y(h);if(h<i.step&&p(s)>=-1e-9&&n(s)){if(p(s)<=.25)return s;r=s}const d=(l-c)/a,g=y(function(i,e,t){if(e)return Math.max(1,Math.ceil(i-1e-9));const a=Math.pow(10,Math.floor(Math.log10(i)));return ne.map((i=>qi(i*a))).find((e=>e>=i-1e-9*a&&oe(e)<=t))??qi(10*a)}(d,e.integer,t));if(g.step<r.step&&p(g)<=.25&&n(g))return g;const u=y(d);return e.integer||!n(u)?r:u};if(void 0!==o){const i=ae((l-c)/a,e);return m(c>=0&&l-i*a<0&&l>0?r(0,l/a):r(l-i*a,i))}if(void 0!==n){const i=ae((l-c)/a,e);return m(r(c,l<=0&&c+i*a>0&&c<0?-c/a:i))}const j=(i,e,t)=>{const n=Math.floor(qi(e/i));return(n+a)*i>=t-1e-9*Math.abs(i)?n:void 0},z=(i,n)=>{for(let o=0;o<40;o++){const o=(n?j(i,c,l):void 0)??j(i,M,I);if(void 0!==o){const e=Array.from({length:t},((e,t)=>qi((o+t)*i)));return{min:e[0],max:e[a],step:i,ticks:e}}i=ae(1.000001*i,e)}},w=z(ae((l-c)/a,e),!0);if(w){const i=w.max-w.min;if(i-(I-M)<=.25*i)return w;const e=z(h,!1);return e&&e.step<w.step&&oe(e.step)<=Math.max(D,oe(w.step))?e:w}const b=ae((l-c)/4,e),x=[qi(Math.floor(qi(c/b))*b),qi(Math.ceil(qi(l/b))*b)];return{min:x[0],max:x[1],step:b,ticks:x}}function ce(i,e=5.8){return i.length*e}const le=(i,e)=>`${i.toFixed(2)} ${e.toFixed(2)}`,de=i=>`M ${le(i.x,i.y)} L ${le(i.x,i.y)}`;function ge(i,e,t,a){return i?`${i} L ${le(t,a)} L ${le(e,a)} Z`:""}function ue(i,e,t,a){const n=Math.max(0,e-i),o=Xi(.9*n,2,14);return{x:i+Math.max(0,(n-o)/2),y:Math.min(t,a),width:o,height:Math.max(1,Math.abs(a-t))}}function Me(i,e){if(!i.length)return-1;let t=0;for(let a=1;a<i.length&&!(i[a].t>e);a++)t=a;return t}function Ie(i,e){let t=-1,a=Number.POSITIVE_INFINITY;return i.forEach(((i,n)=>{const o=Math.abs(i.t-e);o<a&&(a=o,t=n)})),t}function Ne(i){return String(i).replace(/[^a-z0-9_-]/gi,"-")}function he(i,e,t){return`family-chart-${Ne(i)}-${Ne(e)}-${function(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0).toString(36)}(`${i}\0${e}`)}-${t}`}function De(i){return i.color||("secondary"===i.emphasis?"var(--family-chart-series-2, color-mix(in srgb, var(--primary-text-color) 55%, transparent))":"var(--family-chart-series-1, var(--family-active, var(--primary-color)))")}const pe=i=>"bar"===i.kind||"step"===i.curve;function ye(i,e,t){const a=e.filter((i=>Ki(i.v)));if(pe(i)){const e=a[Me(a,t)];return e&&t>=e.t&&t<e.t+i.intervalMs?e:void 0}const n=a[Ie(a,t)],o=(i.maxGapMs??i.intervalMs??1/0)/2;if(!n||Math.abs(n.t-t)>o)return;const r=Math.abs(n.t-t);return e.some((i=>!Ki(i.v)&&Math.abs(i.t-t)<=r))?void 0:n}function me(i){return e=>Pi(i,e,{year:!1})}function je(i,e){const t=Math.max(120,Math.round(e.width)||0),a=ie(i.height),n=re(i.lines??5),o=i.timeLabel??me(i.hass);for(const e of i.series)if(pe(e)&&!((e.intervalMs??0)>0))throw new Error(`Chart "${i.id}": series "${e.id}" needs intervalMs for a ${"bar"===e.kind?"bar":"step"} series.`);const r=i.series.map((i=>({series:i,points:[...i.points].filter((i=>Number.isFinite(i.t))).sort(((i,e)=>i.t-e.t))}))),s=Math.min(...r.map((({points:i})=>i.length?i[0].t:1/0))),c=Math.max(...r.map((({series:i,points:e})=>e.length?e[e.length-1].t+(pe(i)?i.intervalMs??0:0):-1/0))),l=Math.max(0,...i.series.map((i=>i.maxGapMs??0)))/2||18e5,d=i.domain??(c===s&&Number.isFinite(s)?{start:s-l,end:c+l}:{start:s,end:c}),g=r.map((({series:i,points:e})=>({series:i,points:e.filter((e=>((i,e)=>pe(i)?e.t<d.end&&e.t+i.intervalMs>d.start:e.t>=d.start&&e.t<=d.end)(i,e)))}))),u=i.axes.secondary,M=i=>!!u&&"secondary"===i.axis,I=i=>g.filter((({series:e})=>M(e)===i)).flatMap((({points:i})=>i.map((i=>i.v)).filter(Ki))),N=I(!1),h=I(!0),D=!(d.end>d.start)||!N.length&&!h.length,p=se(N,{...i.axes.primary,lines:n}),y=u&&h.length?se(h,{...u,lines:n}):void 0,m=N.length>0||!y,j=m?p.ticks.map((e=>i.axes.primary.format(e,p))):[],z=y&&u?y.ticks.map((i=>u.format(i,y))):void 0,w=i=>Math.max(Bi,function(i){return Math.max(0,...i.map((i=>ce(i))))}(i)+12),b={left:z?w(z):Fi,right:t-(D?Bi:m?w(j):Fi),top:Ri,bottom:a-Vi},x=ee(d.end>d.start?[d.start,d.end]:[0,1],[b.left,Math.max(b.left+1,b.right)]),A=ee([p.min,p.max],[b.bottom,b.top]),v=y?ee([y.min,y.max],[b.bottom,b.top]):void 0,T={width:t,height:a,plot:b,x:x,y:{primary:A,secondary:v},xPercent:i=>x(i)/t*100};if(D)return{...T,empty:!0,gridY:[],axisLabels:{primary:[]},ticks:[],series:[],extremes:[],selectable:[],intervalSelection:!1,hasGaps:!1};const O=!m&&y&&v?y.ticks.map((i=>v(i))):p.ticks.map((i=>A(i))),f={primary:m?p.ticks.map(((i,e)=>({y:A(i),text:j[e]}))):[],secondary:y&&v&&z?y.ticks.map(((i,e)=>({y:v(i),text:z[e]}))):void 0},S=function(i,e,t,a={}){const{start:n,end:o}=i;if(!(o>n))return Number.isFinite(n)?[n]:[];const r=o-n,s=a.charPx??5.8,c=a.gapPx??8,l=new Map,d=i=>{let e=l.get(i);return void 0===e&&(e=ce(t(i),s),l.set(i,e)),e},g=[...a.stepsMs??Hi].filter((i=>i>0)).sort(((i,e)=>i-e));for(const i of g){const t=Math.floor(r/i+1e-9)+1;if(t<2)continue;const a=i/r*e;if(a<c+s)continue;const l=Array.from({length:t},((e,t)=>n+t*i)),g=l[t-1],u=Math.abs(o-g)<1,M=l.slice(1).every(((i,e)=>(0===e?d(l[0]):d(l[e])/2)+(e+1===t-1&&u?d(i):d(i)/2)+c<=a)),I=u||d(g)/2<=(o-g)/r*e+Bi;if(M&&I)return l}return d(n)+d(o)+c<=e?[n,o]:[n]}(d,b.right-b.left,o,{stepsMs:i.tickStepsMs}),k=S.map(((i,e)=>({t:i,x:x(i),text:o(i),anchor:0===e?"start":e===S.length-1&&Math.abs(d.end-i)<1?"end":"middle"}))),L=i=>M(i)&&v?v:A,_=(i,e)=>Xi(i(e),b.top,b.bottom),C=(i,e)=>Math.min(e.t+i.intervalMs,d.end),Y=(i,e)=>pe(i)?x((Math.max(e.t,d.start)+C(i,e))/2):x(e.t);let Q=!1;const U=[],E=g.map((({series:i,points:e})=>{const t=L(i),a=pe(i),n=function(i,e={}){const t=[];let a=[];const n=()=>{a.length&&t.push(a),a=[]};for(const t of i){if(!Ki(t.v)){n();continue}const i=a[a.length-1];if(i){const a=t.t-i.t,o=void 0!==e.intervalMs&&Math.abs(a-e.intervalMs)>=6e4,r=void 0!==e.maxGapMs&&a>e.maxGapMs;(o||r)&&n()}a.push(t)}return n(),t}(e,{intervalMs:a?i.intervalMs:void 0,maxGapMs:i.maxGapMs});(n.length>1||e.some((i=>!Ki(i.v))))&&(Q=!0);const o=n.flat(),r={series:i,segments:[]},s=i=>x(Math.max(i.t,d.start));if("bar"===i.kind){const e=t(Xi(0,t.domain[0],t.domain[1])),a=De(i);r.bars=o.map((n=>({...ue(s(n),x(C(i,n)),_(t,n.v),e),point:n,fill:i.colorAt?.(n)||a})))}else{const e=i.area??"secondary"!==i.emphasis;if(r.segments=n.map((n=>{const o=n.map((e=>({x:s(e),y:_(t,e.v),x1:a?x(C(i,e)):s(e)}))),r=a?function(i){return i.map(((i,e)=>`${e?"L":"M"} ${le(i.x,i.y)} L ${le(i.x1,i.y)}`)).join(" ")}(o):"smooth"===i.curve?function(i){if(!i.length)return"";if(1===i.length)return de(i[0]);let e=`M ${le(i[0].x,i[0].y)}`;for(let t=0;t<i.length-1;t++){const a=i[t],n=i[t+1],o=i[t-1]||a,r=i[t+2]||n,s=a.x+(n.x-o.x)/6,c=a.y+(n.y-o.y)/6,l=n.x-(r.x-a.x)/6,d=n.y-(r.y-a.y)/6;e+=` C ${le(s,c)}, ${le(l,d)}, ${le(n.x,n.y)}`}return e}(o):function(i){return 1===i.length?de(i[0]):i.map(((i,e)=>`${e?"L":"M"} ${le(i.x,i.y)}`)).join(" ")}(o),c=a?o[o.length-1].x1:o[o.length-1].x;return e?{line:r,area:ge(r,o[0].x,c,b.bottom)}:{line:r}})),i.colorAt){const e=i.colorBlend??(a?"hard":"smooth"),t=Math.max(1,b.right-b.left),n=i=>Xi((i-b.left)/t,0,1);r.stops=o.flatMap(((t,r)=>{const c=i.colorAt?.(t);if("smooth"===e)return[{offset:n(x(t.t)),color:c}];const l=o[r+1],d=a?x(C(i,t)):l?x(l.t):s(t);return[{offset:n(s(t)),color:c},{offset:n(d),color:c}]}))}}if(i.extremes){const{min:e,max:a}=function(i){let e,t;for(const a of i)Ki(a.v)&&((!e||a.v<e.v)&&(e=a),(!t||a.v>t.v)&&(t=a));return{min:e,max:t}}(o);if(e&&a&&e.v<a.v)for(const[n,o]of[[a,"H"],[e,"L"]]){const e=_(t,n.v),a="bar"===i.kind&&e>t(0);U.push({x:Y(i,n),y:a?Math.min(e+9,b.bottom+9):Math.max(11,e-9),text:o})}}return r})),Z=g.find((({series:i,points:e})=>!M(i)&&e.some((i=>Ki(i.v)))))??g.find((({points:i})=>i.some((i=>Ki(i.v))))),G=Z?.series,$=(Z?.points??[]).filter((i=>Ki(i.v))),W=pe(G),P=!Ki(e.selectedT),R=e.now;let V,F,B,H=!0;if(P)if(R<d.start||R>d.end)V=R<d.start?0:$.length-1,F=$[V].t,B=Y(G,$[V]);else if(W){V=Me($,R);const i=$[V],e=R>=i.t&&R<i.t+G.intervalMs;F=e?R:i.t,B=e?x(R):Y(G,i)}else V=Ie($,R),F=$[V].t,B=x(F);else{const i=e.selectedT;V=W?Me($,i):Ie($,i),ye(G,Z?.points??[],i)===$[V]?(F=$[V].t,B=Y(G,$[V])):(H=!1,F=i,B=x(Xi(i,d.start,d.end)))}const J=H?$[V]:void 0,X={t:F,x:B,index:V,followsNow:P,values:g.map((({series:i,points:e})=>{let t;return t=i===G?J:ye(i,e,pe(i)?F:J?.t??F),t?{series:i,point:t,y:_(L(i),t.v)}:{series:i}}))},K=x(R),q=!1!==i.nowMarker&&R>=d.start&&R<=d.end&&K>=b.left&&K<=b.right;return{...T,empty:!1,gridY:O,axisLabels:f,ticks:k,series:E,now:q?{x:K}:void 0,extremes:U,selection:X,selectable:$,selectableSeries:G,intervalSelection:W,hasGaps:Q}}class ze{constructor(i,e={}){this.host=i,this.widths=new Map,this.selections=new Map,this.previews=new Map,this.dragging=new Set,this.bodies=new Map,this.bodyIds=new WeakMap,this.refs=new Map,this.clockWanted=!1,this.connected=!1,this.fallbackWidth=e.fallbackWidth??360,this.clockMs=e.clockMs??3e4,i.addController(this)}width(i){return this.widths.get(i)??this.fallbackWidth}setWidth(i,e){const t=Math.round(e);t>0&&this.widths.get(i)!==t&&(this.widths.set(i,t),this.host.requestUpdate())}selected(i){return this.previews.get(i)??this.selections.get(i)}select(i,e){(this.previews.delete(i)||this.selections.get(i)!==e)&&(void 0===e?this.selections.delete(i):this.selections.set(i,e),this.host.requestUpdate())}preview(i,e){this.previews.get(i)!==e&&(void 0===e?this.previews.delete(i):this.previews.set(i,e),this.host.requestUpdate())}hostConnected(){this.connected=!0,this.clockWanted&&this.host.requestUpdate(),this.observer||"undefined"==typeof ResizeObserver||(this.observer=new ResizeObserver((i=>{for(const e of i){const i=this.bodyIds.get(e.target);i&&this.setWidth(i,e.contentRect.width)}})),this.bodies.forEach((i=>this.observer?.observe(i))))}hostUpdate(){this.clockWanted=!1}hostUpdated(){this.clockWanted&&this.connected&&void 0===this.clock?this.clock=setInterval((()=>this.host.requestUpdate()),this.clockMs):this.clockWanted&&this.connected||void 0===this.clock||(clearInterval(this.clock),this.clock=void 0)}hostDisconnected(){this.connected=!1,this.observer?.disconnect(),this.observer=void 0,void 0!==this.clock&&clearInterval(this.clock),this.clock=void 0,this.dragging.clear(),this.previews.clear()}bodyRef(i){let e=this.refs.get(i);return e||(e=e=>{const t=this.bodies.get(i);t!==e&&(t&&this.observer?.unobserve(t),e?(this.bodies.set(i,e),this.bodyIds.set(e,i),this.observer?.observe(e)):this.bodies.delete(i))},this.refs.set(i,e)),e}render(i){const e=i.id,t=i.selectionGroup??e,a=i.timeLabel??me(i.hass),n=i.now??Date.now(),o=je(i,{width:this.width(e),selectedT:this.selected(t),now:n}),[r,s]=o.x.domain;(o.now||!o.empty&&o.selection?.followsNow&&n>=r&&n<=s)&&(this.clockWanted=!0);const c=be(o,{timeLabel:a}),l=xe(i.series);return o.empty?{model:o,readout:c,legend:l,svg:(d=o.height,g={state:"empty",message:i.emptyMessage||"No data for this period"},u=this.bodyRef(e),E`<div
    class="family-chart-body family-chart-empty"
    style=${`min-height:${ie(d)}px`}
    ${u?ji(u):$}
  >
    ${Oi(g)}
  </div>`)}:{model:o,readout:c,legend:l,svg:this.renderSvg(i,o,t,a)};var d,g,u}renderSvg(i,e,t,a){const{id:n}=i,{plot:o,width:r,height:s}=e,c=e.selection,{selectable:l,intervalSelection:d}=e,g=function(i,e){const t=i.selection;if(!t)return"";const a=t.values.length>1;return[e(t.t),...t.values.map((({series:i,point:e})=>{const t=e?i.format(e.v):"No data";return a?`${i.label} ${t}`:t}))].join(" · ")}(e,a),u=(i,e)=>he(n,i.id,e),M=(i,a=!1)=>{const n=i.currentTarget.getBoundingClientRect();if(!n.width||!l.length)return;const s=(i.clientX-n.left)/n.width*r,c=e.x.invert(Math.min(o.right,Math.max(o.left,s))),g=d?Me(l,c):Ie(l,c);g<0||(a?this.preview(t,l[g].t):this.select(t,l[g].t))},I=i=>{this.dragging.delete(n);try{const e=i.currentTarget;e.hasPointerCapture?.(i.pointerId)&&e.releasePointerCapture(i.pointerId)}catch{}},N=i=>{"Enter"!==i.key&&" "!==i.key||i.stopPropagation()},h=e.series.map((({series:i,stops:e,segments:t})=>t.some((i=>i.area))||e?Z`
        ${e?Z`<linearGradient id=${u(i,"stroke")} gradientUnits="userSpaceOnUse"
              x1=${o.left} x2=${o.right} y1="0" y2="0">
              ${e.map((i=>Z`<stop offset=${`${(100*i.offset).toFixed(2)}%`} stop-color=${i.color}></stop>`))}
            </linearGradient>`:$}
        ${t.some((i=>i.area))?Z`<linearGradient id=${u(i,"area")} gradientUnits="userSpaceOnUse"
              x1="0" x2="0" y1=${o.top} y2=${o.bottom}>
              <stop offset="0%" stop-color="white" stop-opacity="0.28"></stop>
              <stop offset="100%" stop-color="white" stop-opacity="0.04"></stop>
            </linearGradient>
            <mask id=${u(i,"fade")} maskUnits="userSpaceOnUse" x="0" y="0" width=${r} height=${s}>
              <rect x="0" y="0" width=${r} height=${s} fill=${`url(#${u(i,"area")})`}></rect>
            </mask>`:$}
      `:$)),D=new Set(c?.values.map((i=>i.point)).filter(Boolean)),p=e.series.map((({series:i,segments:e,bars:t,stops:a})=>{if(t)return t.map((e=>Z`<rect class=${"family-chart-bar"+(D.has(e.point)?" selected":"")}
            data-series=${i.id} x=${e.x} y=${e.y} width=${e.width} height=${e.height} rx="2.5"
            style=${`fill:${e.fill}`}></rect>`));const n="secondary"===i.emphasis?"secondary":"primary",o=((i,e)=>e?`url(#${u(i,"stroke")})`:De(i))(i,a);return Z`
        ${e.map((e=>e.area?Z`<path class="family-chart-area" data-series=${i.id} d=${e.area}
                mask=${`url(#${u(i,"fade")})`}
                style=${`fill:${i.areaColor||o}`}></path>`:$))}
        ${"primary"===n?e.map((i=>Z`<path class="family-chart-shadow" d=${i.line}></path>`)):$}
        ${e.map((e=>Z`<path class="family-chart-line" data-series=${i.id} data-emphasis=${n}
            d=${e.line} style=${`stroke:${o}`}></path>`))}
      `})),y=e.series.find((({series:i})=>"secondary"===i.axis))?.series,m=i.axes.secondary?.color??(y?De(y):void 0);return E`<div class="family-chart-body" ${ji(this.bodyRef(n))}>
      <svg
        class="family-chart"
        data-chart-id=${n}
        viewBox=${`0 0 ${r} ${s}`}
        role="slider"
        tabindex="0"
        aria-label=${i.label}
        aria-valuemin="0"
        aria-valuemax=${Math.max(0,l.length-1)}
        aria-valuenow=${c?.index??0}
        aria-valuetext=${c&&i.valueText?i.valueText(c):g}
        @keydown=${i=>{if(N(i),!c)return;const e=function(i,e,t){if("Escape"===i)return"now";if(t<=0)return;const a=Math.max(1,Math.round(t/8)),n=Xi(e,0,t-1);let o;switch(i){case"ArrowLeft":case"ArrowDown":o=n-1;break;case"ArrowRight":case"ArrowUp":o=n+1;break;case"PageDown":o=n-a;break;case"PageUp":o=n+a;break;case"Home":o=0;break;case"End":o=t-1;break;default:return}return Xi(o,0,t-1)}(i.key,c.index,l.length);void 0!==e&&("now"===e&&c.followsNow||(i.preventDefault(),this.select(t,"now"===e?void 0:l[e].t)))}}
        @keyup=${N}
        @pointerdown=${i=>{i.stopPropagation(),this.dragging.add(n);try{i.currentTarget.setPointerCapture(i.pointerId)}catch{}"touch"!==i.pointerType&&i.preventDefault(),M(i)}}
        @pointermove=${e=>{const t=this.dragging.has(n);("mouse"===e.pointerType&&"press"!==i.selectOn||t)&&("touch"!==e.pointerType&&e.preventDefault(),M(e,!t))}}
        @pointerup=${I}
        @pointercancel=${I}
        @pointerleave=${i=>{I(i),"mouse"===i.pointerType&&this.preview(t,void 0)}}
        @click=${i=>i.stopPropagation()}
      >
        <title>${g}</title>
        <desc>${i.description??`${l.length} points from ${a(e.x.domain[0])} to ${a(e.x.domain[1])}.`}</desc>
        <defs>${h}</defs>
        ${e.gridY.map((i=>Z`<line class="family-chart-grid" x1=${o.left} x2=${o.right} y1=${i} y2=${i}></line>`))}
        ${e.ticks.map((i=>Z`<line class="family-chart-time-line" x1=${i.x} x2=${i.x} y1=${o.top} y2=${o.bottom}></line>`))}
        ${p}
        ${e.now?Z`<line class="family-chart-now" x1=${e.now.x} x2=${e.now.x} y1=${o.top} y2=${o.bottom}></line>`:$}
        ${e.extremes.map((i=>Z`<text class="family-chart-extreme" x=${i.x} y=${i.y}>${i.text}</text>`))}
        ${c?Z`<line class="family-chart-cursor" x1=${c.x} x2=${c.x} y1=${o.top} y2=${o.bottom}></line>
            ${c.values.map((i=>void 0===i.y?$:Z`<g class="family-chart-dot" data-series=${i.series.id} transform=${`translate(${c.x.toFixed(2)} ${i.y.toFixed(2)})`}>
                    <circle class="family-chart-dot-halo" r="8.5"></circle>
                    <circle class="family-chart-dot-ring" r="7"></circle>
                    <circle class="family-chart-dot-core" r="3.5"></circle>
                  </g>`))}`:$}
        ${e.axisLabels.primary.map((e=>Z`<text class="family-chart-axis" x=${r-2} y=${e.y}
            style=${i.axes.primary.color?`fill:${i.axes.primary.color}`:$}>${e.text}</text>`))}
        ${(e.axisLabels.secondary??[]).map((i=>Z`<text class="family-chart-axis family-chart-axis-left" x="2" y=${i.y}
            style=${m?`fill:${m}`:$}>${i.text}</text>`))}
        ${e.ticks.map((i=>Z`<text class=${"family-chart-time"+("start"===i.anchor?" family-chart-time-start":"end"===i.anchor?" family-chart-time-end":"")}
            x=${i.x} y=${s-6}>${i.text}</text>`))}
      </svg>
    </div>`}}function we(i){const e=null!=i.title&&i.title!==$&&""!==i.title,t=null!=i.readout&&i.readout!==$;return E`<div class="family-chart-frame ${i.className||""}">
    ${e||t?E`<div class="family-chart-head">
          ${e?E`<div class="family-chart-title">${i.title}</div>`:$}
          ${t?i.readout:$}
        </div>`:$}
    ${i.legend??$}
    ${i.above??$}
    ${i.body}
  </div>`}function be(i,e={}){const t=i.selection;if(i.empty||!t)return $;const a=e.timeLabel??me(e.hass);return E`<div class="family-chart-readout">
    <span>${a(t.t)}</span>
    ${t.values.map((({series:i,point:e})=>{if(!e)return E`<strong class="family-chart-no-value" data-series=${i.id} role="img" aria-label=${"No data"}>–</strong>`;const t=("secondary"===i.emphasis||"secondary"===i.axis)&&!i.colorAt?De(i):void 0;return E`<strong data-series=${i.id} style=${t?`color:${t}`:$}>${i.format(e.v)}</strong>`}))}
    ${e.extra??$}
  </div>`}function xe(i,e={}){return E`<div class="family-chart-legend">
    ${i.map((i=>E`<span data-series=${i.id}><i style=${`background:${e.swatches?.[i.id]||function(i){if(!i.colorAt)return De(i);const e=[],t=i.points.filter((i=>"number"==typeof i.v&&Number.isFinite(i.v)));for(const a of t.sort(((i,e)=>i.v-e.v))){const t=i.colorAt(a);t&&!e.includes(t)&&e.push(t)}return e.length<2?e[0]||De(i):`linear-gradient(90deg, ${(e.length<=6?e:Array.from({length:6},((i,t)=>e[Math.round(t*(e.length-1)/5)]))).join(", ")})`}(i)}`}></i>${i.label}</span>`))}
    ${e.gapNote&&!1!==e.show?E`<span class="family-chart-gap-note">${e.gapNote}</span>`:$}
  </div>`}const Ae=s`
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
 */;class ve{constructor(i){this.G=i}disconnect(){this.G=void 0}reconnect(i){this.G=i}deref(){return this.G}}class Te{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){var i;null!==(i=this.Y)&&void 0!==i||(this.Y=new Promise((i=>this.Z=i)))}resume(){var i;null===(i=this.Z)||void 0===i||i.call(this),this.Y=this.Z=void 0}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Oe=i=>!(i=>null===i||"object"!=typeof i&&"function"!=typeof i)(i)&&"function"==typeof i.then,fe=1073741823;const Se=gi(class extends yi{constructor(){super(...arguments),this._$C_t=fe,this._$Cwt=[],this._$Cq=new ve(this),this._$CK=new Te}render(...i){var e;return null!==(e=i.find((i=>!Oe(i))))&&void 0!==e?e:G}update(i,e){const t=this._$Cwt;let a=t.length;this._$Cwt=e;const n=this._$Cq,o=this._$CK;this.isConnected||this.disconnected();for(let i=0;i<e.length&&!(i>this._$C_t);i++){const r=e[i];if(!Oe(r))return this._$C_t=i,r;i<a&&r===t[i]||(this._$C_t=fe,a=0,Promise.resolve(r).then((async i=>{for(;o.get();)await o.get();const e=n.deref();if(void 0!==e){const t=e._$Cwt.indexOf(r);t>-1&&t<e._$C_t&&(e._$C_t=t,e.setValue(i))}})))}return G}disconnected(){this._$Cq.disconnect(),this._$CK.pause()}reconnected(){this._$Cq.reconnect(this),this._$CK.resume()}}),ke=i=>e=>"function"==typeof e?((i,e)=>(customElements.define(i,e),e))(i,e):((i,e)=>{const{kind:t,elements:a}=e;return{kind:t,elements:a,finisher(e){customElements.define(i,e)}}})(i,e)
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */,Le=(i,e)=>"method"===e.kind&&e.descriptor&&!("value"in e.descriptor)?{...e,finisher(t){t.createProperty(e.key,i)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:e.key,initializer(){"function"==typeof e.initializer&&(this[e.key]=e.initializer.call(this))},finisher(t){t.createProperty(e.key,i)}};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function _e(i){return(e,t)=>void 0!==t?((i,e,t)=>{e.constructor.createProperty(t,i)})(i,e,t):Le(i,e)
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */}function Ce(i){return _e({...i,state:!0})}
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ye;null===(Ye=window.HTMLSlotElement)||void 0===Ye||Ye.prototype.assignedElements;var Qe="[^\\s]+";function Ue(i,e){for(var t=[],a=0,n=i.length;a<n;a++)t.push(i[a].substr(0,e));return t}var Ee=function(i){return function(e,t){var a=t[i].map((function(i){return i.toLowerCase()})),n=a.indexOf(e.toLowerCase());return n>-1?n:null}};function Ze(i){for(var e=[],t=1;t<arguments.length;t++)e[t-1]=arguments[t];for(var a=0,n=e;a<n.length;a++){var o=n[a];for(var r in o)i[r]=o[r]}return i}var Ge=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],$e=["January","February","March","April","May","June","July","August","September","October","November","December"],We=Ue($e,3),Pe={dayNamesShort:Ue(Ge,3),dayNames:Ge,monthNamesShort:We,monthNames:$e,amPm:["am","pm"],DoFn:function(i){return i+["th","st","nd","rd"][i%10>3?0:(i-i%10!=10?1:0)*i%10]}},Re=(Ze({},Pe),function(i){return+i-1}),Ve=[null,"[1-9]\\d?"],Fe=[null,Qe],Be=["isPm",Qe,function(i,e){var t=i.toLowerCase();return t===e.amPm[0]?0:t===e.amPm[1]?1:null}],He=["timezoneOffset","[^\\s]*?[\\+\\-]\\d\\d:?\\d\\d|[^\\s]*?Z?",function(i){var e=(i+"").match(/([+-]|\d\d)/gi);if(e){var t=60*+e[1]+parseInt(e[2],10);return"+"===e[0]?t:-t}return 0}];Ee("monthNamesShort"),Ee("monthNames");var Je,Xe;!function(){try{(new Date).toLocaleDateString("i")}catch(i){return"RangeError"===i.name}}(),function(){try{(new Date).toLocaleString("i")}catch(i){return"RangeError"===i.name}}(),function(){try{(new Date).toLocaleTimeString("i")}catch(i){return"RangeError"===i.name}}(),function(i){i.language="language",i.system="system",i.comma_decimal="comma_decimal",i.decimal_comma="decimal_comma",i.space_comma="space_comma",i.none="none"}(Je||(Je={})),function(i){i.language="language",i.system="system",i.am_pm="12",i.twenty_four="24"}(Xe||(Xe={}));var Ke=function(i,e,t,a){a=a||{},t=null==t?{}:t;var n=new Event(e,{bubbles:void 0===a.bubbles||a.bubbles,cancelable:Boolean(a.cancelable),composed:void 0===a.composed||a.composed});return n.detail=t,i.dispatchEvent(n),n},qe=new Set(["call-service","divider","section","weblink","cast","select"]),it={alert:"toggle",automation:"toggle",climate:"climate",cover:"cover",fan:"toggle",group:"group",input_boolean:"toggle",input_number:"input-number",input_select:"input-select",input_text:"input-text",light:"toggle",lock:"lock",media_player:"media-player",remote:"toggle",scene:"scene",script:"script",sensor:"sensor",timer:"timer",switch:"toggle",vacuum:"toggle",water_heater:"climate",input_datetime:"input-datetime"},et=function(i,e){void 0===e&&(e=!1);var t=function(i,e){return a("hui-error-card",{type:"error",error:i,config:e})},a=function(i,e){var a=window.document.createElement(i);try{a.setConfig(e)}catch(a){return console.error(i,a),t(a.message,e)}return a};if(!i||"object"!=typeof i||!e&&!i.type)return t("No type defined",i);var n=i.type;if(n&&n.startsWith("custom:"))n=n.substr("custom:".length);else if(e)if(qe.has(n))n="hui-"+n+"-row";else{if(!i.entity)return t("Invalid config given.",i);var o=i.entity.split(".",1)[0];n="hui-"+(it[o]||"text")+"-entity-row"}else n="hui-"+n+"-card";if(customElements.get(n))return a(n,i);var r=t("Custom element doesn't exist: "+i.type+".",i);r.style.display="None";var s=setTimeout((function(){r.style.display=""}),2e3);return customElements.whenDefined(i.type).then((function(){clearTimeout(s),Ke(r,"ll-rebuild",{},r)})),r};function tt(i){return JSON.parse(JSON.stringify(i))}const at=new Set(["more-info","toggle","perform-action","navigate","url","assist","none","fire-dom-event","call-service"]),nt=i=>!!i&&"object"==typeof i&&!Array.isArray(i),ot=i=>!!((null==i?void 0:i.tap_action)||(null==i?void 0:i.hold_action)||(null==i?void 0:i.double_tap_action)),rt=i=>{if(null==i)return;if(!1===i)return!1;if(!0===i)return!0;if("string"==typeof i){const e=i.trim();return!e||{text:e}}if(!nt(i))return;const e={};if("string"==typeof i.text&&i.text.trim()&&(e.text=i.text),"string"==typeof i.title&&i.title.trim()&&(e.title=i.title),"string"==typeof i.confirm_text&&i.confirm_text.trim()&&(e.confirm_text=i.confirm_text),"string"==typeof i.dismiss_text&&i.dismiss_text.trim()&&(e.dismiss_text=i.dismiss_text),Array.isArray(i.exemptions)){const t=i.exemptions.filter((i=>!!i&&"object"==typeof i&&"string"==typeof i.user)).map((i=>({user:i.user})));t.length&&(e.exemptions=t)}return!Object.keys(e).length||e},st=i=>{if(nt(i)&&"string"==typeof i.action&&at.has(i.action)){if("call-service"===i.action||"perform-action"===i.action){return Object.assign(Object.assign({},i),{action:"perform-action",perform_action:"string"==typeof i.perform_action?i.perform_action:"string"==typeof i.service?i.service:void 0,data:nt(i.data)?i.data:nt(i.service_data)?i.service_data:void 0,target:nt(i.target)?i.target:void 0,confirmation:rt(i.confirmation)})}return Object.assign(Object.assign({},i),{confirmation:rt(i.confirmation)})}},ct=gi(class extends ui{constructor(){super(...arguments),this.key=$}render(i,e){return this.key=i,e}update(i,[e,t]){return e!==this.key&&(((i,e=li)=>{i._$AH=e})(i),this.key=e),t}}),lt=["lock","door","presence","illuminance","gate","sliding_gate","smart_plug","custom"],dt=["switch","smart_plug","lock","gate","sliding_gate"],gt=["static","pulse","none"],ut="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z";let Mt=class extends oi{constructor(){super(...arguments),this.label="",this.value="",this.placeholder="",this.type="text",this.disabled=!1}render(){const i="number"===this.type,e={mode:"box"};for(const i of["min","max","step"])void 0!==this[i]&&(e[i]=Number(this[i]));return E`
      <ha-form .hass=${this.hass}
        .data=${{value:i&&""!==this.value?Number(this.value):this.value}}
        .schema=${[{name:"value",selector:i?{number:e}:{text:{}}}]}
        .disabled=${this.disabled}
        .computeLabel=${()=>this.label}
        .computeHelper=${()=>this.placeholder}
        @value-changed=${i=>{var e,t;i.stopPropagation(),this.disabled||(this.value=String(null!==(t=null===(e=i.detail.value)||void 0===e?void 0:e.value)&&void 0!==t?t:""),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})))}}
      ></ha-form>
    `}};Mt.styles=s`:host { display: block; width: 100%; }`,i([_e({attribute:!1})],Mt.prototype,"hass",void 0),i([_e()],Mt.prototype,"label",void 0),i([_e()],Mt.prototype,"value",void 0),i([_e()],Mt.prototype,"placeholder",void 0),i([_e()],Mt.prototype,"type",void 0),i([_e()],Mt.prototype,"step",void 0),i([_e()],Mt.prototype,"min",void 0),i([_e()],Mt.prototype,"max",void 0),i([_e({type:Boolean,reflect:!0})],Mt.prototype,"disabled",void 0),Mt=i([ke("space-hub-textfield")],Mt);let It=class extends oi{constructor(){super(...arguments),this._pages=[],this._cardGuiMode=!0,this._cardGuiAvailable=!0,this._haElementsRequested=!1}setConfig(i){this._config=tt(i);const e=this._pages.findIndex((i=>"appearance"!==i.kind&&"card-picker"!==i.kind&&void 0===this._getNestedValue(i.path)));-1!==e&&(this._pages=this._pages.slice(0,e))}connectedCallback(){super.connectedCallback(),this._loadHAElements()}async _loadHAElements(){var i,e,t,a,n;if(this._haElementsRequested)return;this._haElementsRequested=!0;const o=i=>Promise.race([customElements.whenDefined(i),new Promise((i=>setTimeout(i,1500)))]);try{const r=await(null===(e=(i=window).loadCardHelpers)||void 0===e?void 0:e.call(i));if(r)for(const i of[{type:"entities",entities:[]},{type:"tile",entity:"sun.sun"},{type:"vertical-stack",cards:[]}]){const e=await(null===(t=r.createCardElement)||void 0===t?void 0:t.call(r,i));e&&(e.hass=this.hass);const s=`hui-${i.type}-card`;await o(s),await(null===(n=null===(a=customElements.get(s))||void 0===a?void 0:a.getConfigElement)||void 0===n?void 0:n.call(a))}}catch(i){}const r=["ha-form","ha-formfield","ha-selector","ha-switch","ha-sortable","hui-action-editor","hui-card-element-editor","hui-card-picker","ha-button","ha-icon-button-prev","ha-expansion-panel","ha-yaml-editor"];try{await Promise.all(r.map(o))}catch(i){}this.requestUpdate()}_fireConfigChanged(){Ke(this,"config-changed",{config:tt(this._config)}),this.requestUpdate()}_valueChanged(i,e){var t,a,n;const o=i.split(".");if(/^headers\.\d+\.weather\.metrics\.\d+(?:\.|$)/.test(i)){const i=null===(a=null===(t=this._config.headers)||void 0===t?void 0:t[Number(o[1])])||void 0===a?void 0:a.weather;i&&!(null===(n=i.metrics)||void 0===n?void 0:n.length)&&(i.metrics=tt(this._defaultWeatherMetrics(i)))}let r=this._config;for(let i=0;i<o.length-1;i++){const e=o[i],t=Number(e);if(Number.isFinite(t)){if(!Array.isArray(r))return;r[t]||(r[t]={}),r=r[t]}else void 0===r[e]&&(r[e]={}),r=r[e]}const s=o[o.length-1];""===e||null==e?delete r[s]:r[s]=e,this._fireConfigChanged()}_getNestedValue(i){var e;const t=i.split(".");let a=this._config;for(let i=0;i<t.length;i++){if(null==a)return;const n=t[i];if(3===i&&"headers"===t[0]&&"weather"===t[2]&&"metrics"===n)a=(null===(e=a.metrics)||void 0===e?void 0:e.length)?a.metrics:this._defaultWeatherMetrics(a);else{const i=Number(n);a=Number.isFinite(i)?a[i]:a[n]}}return a}_checkedFromEvent(i){var e;return!!(null===(e=i.currentTarget)||void 0===e?void 0:e.checked)}_renderEnabledToggle(i,e){return E`
      <ha-formfield label="Show tile">
        <ha-switch
          .checked=${!1!==e}
          @change=${e=>this._valueChanged(`${i}.enabled`,!!this._checkedFromEvent(e)&&void 0)}
        ></ha-switch>
      </ha-formfield>
    `}_reorderArray(i,e,t,a=[]){var n;const o=null!==(n=this._getNestedValue(i))&&void 0!==n?n:a;if(!Array.isArray(o)||!Number.isInteger(e)||!Number.isInteger(t)||e<0||t<0||e>=o.length||t>=o.length||e===t)return!1;const r=[...o],[s]=r.splice(e,1);return r.splice(t,0,s),this._remapPages(i,(i=>i===e?t:e<t&&i>e&&i<=t?i-1:e>t&&i>=t&&i<e?i+1:i)),this._valueChanged(i,r),!0}_renderSortable(i,e,t){return E`
      <ha-sortable data-path=${i} handle-selector=".drag-handle" draggable-selector=".sortable-item"
        @item-moved=${t=>{t.stopPropagation(),this._reorderArray(i,t.detail.oldIndex,t.detail.newIndex,e)}}>
        <div class="sortable-list">
          ${e.map(((a,n)=>E`
            <div class="sortable-item">
              <ha-icon-button class="drag-handle" .label=${"Reorder item "+(n+1)+". Use arrow keys to move."}
                .path=${"M7,19H9V17H7V19M15,17H17V19H15V17M7,13H9V11H7V13M15,11H17V13H15V11M7,7H9V5H7V7M15,5H17V7H15V5Z"}
                @keydown=${t=>{if(!["ArrowUp","ArrowDown"].includes(t.key))return;t.preventDefault(),t.stopPropagation();const a=n+("ArrowUp"===t.key?-1:1);if(this._reorderArray(i,n,a,e)){const i=t.currentTarget.closest("ha-sortable");this.updateComplete.then((()=>{var e;null===(e=null==i?void 0:i.querySelectorAll(":scope > .sortable-list > .sortable-item > .drag-handle")[a])||void 0===e||e.focus()}))}}}>
              </ha-icon-button>
              <div class="sortable-content">${t(a,n)}</div>
            </div>
          `))}
        </div>
      </ha-sortable>
    `}_handleSelectChanged(i,e){this._valueChanged(i,e)}_actionContext(i){const e=i.slice(0,i.lastIndexOf("."));return{parentPath:e,parent:this._getNestedValue(e)||{},switchTap:i.startsWith("switch_rows.")&&i.endsWith(".tap_action")}}_effectiveConfirmation(i){var e;const{parent:t,switchTap:a}=this._actionContext(i),n=st(this._getNestedValue(i));return rt(null!==(e=null==n?void 0:n.confirmation)&&void 0!==e?e:a?t.confirmation:void 0)}_updateAction(i,e){var t;const{parentPath:a,parent:n,switchTap:o}=this._actionContext(i),r=i.slice(i.lastIndexOf(".")+1),s=st(e),c=null!==(t=null==s?void 0:s.confirmation)&&void 0!==t?t:this._effectiveConfirmation(i),l=Object.assign({},n);s?(l[r]=Object.assign(Object.assign({},s),void 0!==c?{confirmation:c}:{}),o&&delete l.confirmation):(delete l[r],o&&void 0!==c&&(l.confirmation=c)),this._valueChanged(a,l)}_setActionConfirmation(i,e){const t=this._effectiveConfirmation(i);this._writeActionConfirmation(i,!!e&&(t||!0))}_writeActionConfirmation(i,e){const{parentPath:t,parent:a,switchTap:n}=this._actionContext(i),o=i.slice(i.lastIndexOf(".")+1),r=st(this._getNestedValue(i));if(!r&&!n)return;const s=Object.assign({},a);r?(s[o]=Object.assign(Object.assign({},r),{confirmation:e}),n&&delete s.confirmation):s.confirmation=e,this._valueChanged(t,s)}_setSwitchInactiveIcon(i,e){const t=this._getNestedValue(i),a=t&&"object"==typeof t?Object.assign({},t):{},n="string"==typeof e?e.trim():"";n?a.icon=n:delete a.icon,delete a.icon_inactive,delete a.icon_off,delete a["icon-inactive"],delete a["icon-off"],this._valueChanged(i,a)}_renderSelectField(i,e,t,a){const n=t||a[0]||"",o=n&&!a.includes(n)?[n,...a]:[...a],r=o.includes(t||"")?t||"":n;return E`
      <ha-form
        .hass=${this.hass}
        .data=${{selection:r}}
        .schema=${[{name:"selection",selector:{select:{mode:"dropdown",options:o.map((i=>({value:i,label:i})))}}}]}
        .computeLabel=${e=>"selection"===e.name?i:void 0}
        @value-changed=${i=>{var t;i.stopPropagation(),this._handleSelectChanged(e,null===(t=i.detail.value)||void 0===t?void 0:t.selection)}}
      ></ha-form>
    `}_renderEntityField(i,e,t,a={}){return E`
      <ha-form
        .hass=${this.hass}
        .data=${{entity:t||""}}
        .schema=${[{name:"entity",selector:{entity:a}}]}
        .computeLabel=${e=>"entity"===e.name?i:void 0}
        @value-changed=${i=>{var t;i.stopPropagation(),this._valueChanged(e,null===(t=i.detail.value)||void 0===t?void 0:t.entity)}}
      ></ha-form>
    `}_friendlyEntityName(i){var e,t,a;return i&&(null===(t=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===t?void 0:t[i])&&(null===(a=this.hass.states[i].attributes)||void 0===a?void 0:a.friendly_name)||""}_entitySummary(i){if(!i)return"No entity selected";const e=this._friendlyEntityName(i);return e&&e!==i?`${e} • ${i}`:i}_openPage(i,e){this._pages=[...this._pages,{kind:i,path:e}],this._cardGuiMode=!0,this._cardGuiAvailable=!0,this.updateComplete.then((()=>{var i,e;return null===(e=null===(i=this.shadowRoot)||void 0===i?void 0:i.querySelector(".detail-title"))||void 0===e?void 0:e.focus()}))}_goBack(){const i=this._pages[this._pages.length-1];this._pages=this._pages.slice(0,-1),this.updateComplete.then((()=>{var e,t;const a=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelectorAll("[data-edit-path]");null===(t=Array.from(a||[]).find((e=>e.dataset.editPath===(null==i?void 0:i.path))))||void 0===t||t.focus()}))}_remapPages(i,e){const t=`${i}.`,a=[];for(const i of this._pages){if(!i.path.startsWith(t)){a.push(i);continue}const[n,...o]=i.path.slice(t.length).split("."),r=e(Number(n));if(r<0)break;a.push(Object.assign(Object.assign({},i),{path:`${t}${[r,...o].join(".")}`}))}this._pages=a}_removeItem(i,e){const t=this._getNestedValue(i);!Array.isArray(t)||e<0||e>=t.length||(this._remapPages(i,(i=>i===e?-1:i>e?i-1:i)),this._valueChanged(i,t.filter(((i,t)=>t!==e))))}_addItem(i,e,t){const a=this._getNestedValue(i)||[];Array.isArray(a)&&(this._valueChanged(i,[...a,e]),this._openPage(t,`${i}.${a.length}`))}_itemTitle(i,e){return(null==i?void 0:i.name)||(null==i?void 0:i.main_name)||(null==i?void 0:i.title)||this._friendlyEntityName(null==i?void 0:i.entity)||(null==i?void 0:i.entity)||("string"==typeof i?i:e)}_pageTitle(i){const e=this._getNestedValue(i.path),t=Number(i.path.split(".").pop())+1;switch(i.kind){case"appearance":return"Card appearance";case"header":return this._itemTitle((null==e?void 0:e.main)||(null==e?void 0:e.weather),`Header ${t}`);case"row":return`Tile row ${t}`;case"card-picker":return"Add card";case"weather":return"Weather tile";case"main":return this._itemTitle(e,"Main tile");case"ac":return"AC tile";case"thermostat":return"Thermostat tile";default:{const a={switch:"Tile",source:"Forecast source",chip:"Chip",metric:"Metric",card:"Card"};return this._itemTitle(e,`${a[i.kind]} ${t}`)}}}_renderListItem(i,e,t,a,n){return E`
      <div class="list-item">
        <div class="item-heading"><span>${i}</span>${e?E`<span class="item-secondary">${e}</span>`:$}</div>
        <ha-icon-button data-edit-path=${a} .path=${"M3,17.25V21H6.75L17.81,9.94L14.06,6.19L3,17.25M20.71,7.04C21.1,6.65 21.1,6.02 20.71,5.63L18.37,3.29C17.98,2.9 17.35,2.9 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04Z"} .label=${`Edit ${i}`}
          @click=${()=>this._openPage(t,a)}></ha-icon-button>
        ${n?E`<ha-icon-button .path=${ut} .label=${`Remove ${i}`} @click=${n}></ha-icon-button>`:$}
      </div>
    `}render(){if(!this.hass||!this._config)return E``;const i=this._pages[this._pages.length-1];return E`
      <div class="editor-container">
        ${i?E`
          <div class="detail-header">
            <ha-icon-button-prev .label=${this.hass.localize("ui.common.back")||"Back"} @click=${this._goBack}></ha-icon-button-prev>
            <h2 class="detail-title" tabindex="-1">${this._pageTitle(i)}</h2>
          </div>
        `:$}
        ${ct(i?`${i.kind}:${i.path}`:"overview",i?this._renderPage(i):E`
          ${this._renderHeadersSection()}
          ${this._renderSwitchRowsSection()}
          ${this._renderCardsSection()}
          ${this._renderListItem("Card appearance","Tile sizes, icons, and shadow","appearance","")}
        `)}
      </div>
    `}_renderPage(i){const e=this._getNestedValue(i.path),t=i.path.split("."),a=Number(t.pop()),n=t.join(".");switch(i.kind){case"appearance":return this._renderAppearanceSection();case"header":return this._renderHeader(e,a);case"row":return this._renderSwitchRow(e,a);case"weather":return this._renderWeatherConfig(e,i.path);case"main":return this._renderMainTileConfig(e,i.path);case"ac":return this._renderACConfig(e,i.path);case"thermostat":return this._renderThermostatConfig(e,i.path);case"switch":return this._renderSwitchItem(e,i.path);case"chip":return this._renderSingleChip(e,i.path);case"metric":return this._renderMetricItem(e,n,this._getNestedValue(n),a);case"source":return this._renderForecastSource(e,i.path);case"card":return this._renderEmbeddedCardItem(e,i.path);case"card-picker":return E`
        <hui-card-picker .hass=${this.hass} .lovelace=${this.lovelace}
          @config-changed=${e=>{e.stopPropagation();const t=this._pages[this._pages.length-1];"card-picker"===(null==t?void 0:t.kind)&&t.path===i.path&&!e.detail.error&&e.detail.config&&"string"==typeof e.detail.config.type&&(this._pages=this._pages.slice(0,-1),this._addItem(i.path,tt(e.detail.config),"card"))}}></hui-card-picker>
      `}}_renderAppearanceSection(){var i,e,t,a,n;return E`
        <div class="section-content">
          <div class="side-by-side">
            <space-hub-textfield .hass=${this.hass}
              label="Tile Height (px)"
              type="number"
              .value=${String(null!==(i=this._config.tile_height)&&void 0!==i?i:"")}
              @input=${i=>{const e=Number(i.target.value);this._valueChanged("tile_height",Number.isFinite(e)&&e>0?e:void 0)}}
            ></space-hub-textfield>
            <space-hub-textfield .hass=${this.hass}
              label="Main Icon Size (px)"
              type="number"
              .value=${String(null!==(e=this._config.main_icon_size)&&void 0!==e?e:"")}
              @input=${i=>{const e=Number(i.target.value);this._valueChanged("main_icon_size",Number.isFinite(e)&&e>0?e:void 0)}}
            ></space-hub-textfield>
          </div>
          <div class="side-by-side">
            <space-hub-textfield .hass=${this.hass}
              label="Chip Icon Size (px)"
              type="number"
              .value=${String(null!==(t=this._config.chip_icon_size)&&void 0!==t?t:"")}
              @input=${i=>{const e=Number(i.target.value);this._valueChanged("chip_icon_size",Number.isFinite(e)&&e>0?e:void 0)}}
            ></space-hub-textfield>
            <space-hub-textfield .hass=${this.hass}
              label="Chip Font Size (px)"
              type="number"
              .value=${String(null!==(a=this._config.chip_font_size)&&void 0!==a?a:"")}
              @input=${i=>{const e=Number(i.target.value);this._valueChanged("chip_font_size",Number.isFinite(e)&&e>0?e:void 0)}}
            ></space-hub-textfield>
          </div>
          <div class="side-by-side">
            <space-hub-textfield .hass=${this.hass}
              label="Shadow Color"
              .value=${this._config.card_shadow_color||""}
              @input=${i=>this._valueChanged("card_shadow_color",i.target.value)}
            ></space-hub-textfield>
            <space-hub-textfield .hass=${this.hass}
              label="Shadow Intensity (0-1)"
              type="number"
              step="0.05"
              min="0"
              max="1"
              .value=${String(null!==(n=this._config.card_shadow_intensity)&&void 0!==n?n:"")}
              @input=${i=>{const e=Number(i.target.value);this._valueChanged("card_shadow_intensity",Number.isFinite(e)?e:void 0)}}
            ></space-hub-textfield>
          </div>
          <space-hub-textfield .hass=${this.hass}
            label="Unavailable Pulse Color"
            .value=${this._config.unavailable_pulse_color||""}
            @input=${i=>this._valueChanged("unavailable_pulse_color",i.target.value)}
          ></space-hub-textfield>
        </div>
    `}_renderHeadersSection(){const i=this._config.headers||[];return E`
      <section aria-label="Headers">
        <h3>Headers (${i.length})</h3>
        ${this._renderSortable("headers",i,((i,e)=>this._renderListItem(this._itemTitle(i.main||i.weather,`Header ${e+1}`),[i.weather&&"Weather",i.main&&"Main",i.ac&&"AC",i.thermostat&&"Thermostat"].filter(Boolean).join(", "),"header",`headers.${e}`,(()=>this._removeItem("headers",e)))))}
        <ha-button appearance="plain" @click=${()=>this._addItem("headers",{main:{main_name:"New Room"}},"header")}>Add header</ha-button>
      </section>
    `}_renderHeader(i,e){const t=["weather","main","ac","thermostat"],a={weather:"Weather tile",main:"Main tile",ac:"AC tile",thermostat:"Thermostat tile"};return E`
      <section aria-label="Header tiles">
        <p class="empty-hint">Header tiles use fixed positions. Drag headers on the overview to change their order.</p>
        ${t.filter((e=>i[e])).map((t=>this._renderListItem(a[t],this._itemTitle(i[t],""),t,`headers.${e}.${t}`,(()=>this._valueChanged(`headers.${e}.${t}`,void 0)))))}
        <div class="action-row">
          ${t.filter((e=>!i[e])).map((i=>E`
            <ha-button appearance="plain" @click=${()=>{const t=`headers.${e}.${i}`;this._valueChanged(t,"main"===i?{main_name:"Room"}:"weather"===i?{name:"Weather"}:{entity:""}),this._openPage(i,t)}}>Add ${a[i].toLowerCase()}</ha-button>
          `))}
        </div>
      </section>
    `}_renderWeatherConfig(i,e){var t,a,n,o,r,s,c,l,d,g,u,M,I,N,h,D,p,y,m,j,z;const w=i||{};return E`
        <div class="section-content">
            ${this._renderEnabledToggle(e,w.enabled)}
            <div class="side-by-side">
              ${this._renderEntityField("Weather Entity",`${e}.entity`,w.entity,{domain:"weather"})}
            </div>
            <div class="side-by-side">
              ${this._renderEntityField("Temperature Sensor",`${e}.temp_sensor`,w.temp_sensor,{domain:"sensor"})}
              ${this._renderEntityField("Humidity Sensor",`${e}.humidity_sensor`,w.humidity_sensor,{domain:"sensor"})}
            </div>
            ${this._renderEntityField("Feels Like Sensor",`${e}.feels_like_sensor`,w.feels_like_sensor,{domain:"sensor"})}
            ${this._renderForecastSourcesConfig(w,e)}
            ${this._renderMetricsConfig(w.metrics&&w.metrics.length?w.metrics:this._defaultWeatherMetrics(w),e)}
            ${this._renderChipsConfig(w.chips||[],e)}
          <ha-expansion-panel outlined .header=${"Appearance"}>
            <div class="section-content">
            <div class="side-by-side">
              ${this._renderSelectField("Weather Icon Set",`${e}.icon_set`,w.icon_set,["meteocons","custom"])}
            </div>
            ${"custom"===String(w.icon_set||"").toLowerCase()?E`
              <div class="side-by-side">
                <space-hub-textfield .hass=${this.hass}
                  label="Custom Icon Base Path"
                  placeholder="/local/weather-icons"
                  .value=${String(null!==(n=null!==(a=null===(t=w.icon_pack)||void 0===t?void 0:t.base_path)&&void 0!==a?a:w.icon_base_path)&&void 0!==n?n:"")}
                  @input=${i=>{this._valueChanged(`${e}.icon_pack.base_path`,i.target.value)}}
                ></space-hub-textfield>
                <space-hub-textfield .hass=${this.hass}
                  label="Custom Icon Extension"
                  placeholder="svg"
                  .value=${String(null!==(s=null!==(r=null===(o=w.icon_pack)||void 0===o?void 0:o.extension)&&void 0!==r?r:w.icon_extension)&&void 0!==s?s:"")}
                  @input=${i=>{this._valueChanged(`${e}.icon_pack.extension`,i.target.value)}}
                ></space-hub-textfield>
              </div>
            `:$}
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Temperature Size (px)"
                type="number"
                min="18"
                max="56"
                .value=${String(null!==(c=w.temp_size)&&void 0!==c?c:"")}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.temp_size`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Icon Size (px)"
                type="number"
                min="28"
                max="160"
                .value=${String(null!==(l=w.icon_size)&&void 0!==l?l:"")}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.icon_size`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Icon Offset X (px)"
                type="number"
                .value=${String(null!==(d=w.icon_offset_x)&&void 0!==d?d:"")}
                @input=${i=>{const t=i.target.value,a=Number(t);this._valueChanged(`${e}.icon_offset_x`,""!==t&&Number.isFinite(a)?a:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Icon Offset Y (px)"
                type="number"
                .value=${String(null!==(g=w.icon_offset_y)&&void 0!==g?g:"")}
                @input=${i=>{const t=i.target.value,a=Number(t);this._valueChanged(`${e}.icon_offset_y`,""!==t&&Number.isFinite(a)?a:void 0)}}
              ></space-hub-textfield>
            </div>
            </div>
          </ha-expansion-panel>
          <ha-expansion-panel outlined .header=${"Forecast graphs"}>
            <div class="section-content">
            <div class="side-by-side">
              <ha-formfield label="Sync forecast graphs">
                <ha-switch
                  .checked=${!1!==w.sync_graphs}
                  @change=${i=>{this._valueChanged(`${e}.sync_graphs`,!!this._checkedFromEvent(i)&&void 0)}}
                ></ha-switch>
              </ha-formfield>
              ${this._renderSelectField("Forecast Graph Mode",`${e}.forecast_graph_mode`,w.forecast_graph_mode||"separate",["separate","combined"])}
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Stale Glow After (min)"
                type="number"
                min="0"
                .value=${String(null!==(u=w.stale_minutes)&&void 0!==u?u:"")}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.stale_minutes`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Graph Icon Size (px)"
                type="number"
                min="8"
                max="48"
                .value=${String(null!==(M=w.conditions_icon_size)&&void 0!==M?M:15)}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.conditions_icon_size`,Number.isFinite(t)&&t>0&&15!==t?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Temperature Icon Count"
                type="number"
                min="0"
                max="72"
                .value=${String(null!==(I=w.temperature_icon_count)&&void 0!==I?I:"")}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.temperature_icon_count`,Number.isFinite(t)&&t>=0?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Graph Icon Scale"
                type="number"
                min="0.5"
                max="2.5"
                step="0.05"
                .value=${String(null!==(N=w.conditions_icon_scale)&&void 0!==N?N:1)}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.conditions_icon_scale`,Number.isFinite(t)&&t>0&&1!==t?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Temperature Readout Icon Size (px)"
                type="number"
                min="8"
                max="48"
                .value=${String(null!==(h=w.temperature_readout_icon_size)&&void 0!==h?h:15)}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.temperature_readout_icon_size`,Number.isFinite(t)&&t>0&&15!==t?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Temperature Readout Icon Scale"
                type="number"
                min="0.5"
                max="2.5"
                step="0.05"
                .value=${String(null!==(D=w.temperature_readout_icon_scale)&&void 0!==D?D:1)}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.temperature_readout_icon_scale`,Number.isFinite(t)&&t>0&&1!==t?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Daily Forecast Icon Size (px)"
                type="number"
                min="8"
                max="48"
                .value=${String(null!==(p=w.daily_icon_size)&&void 0!==p?p:16)}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.daily_icon_size`,Number.isFinite(t)&&t>0&&16!==t?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Sensor Grid Columns"
                type="number"
                min="1"
                max="4"
                .value=${String(null!==(y=w.metric_columns)&&void 0!==y?y:"")}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.metric_columns`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
            </div>
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Forecast Graph Hours"
                type="number"
                min="1"
                max="72"
                .value=${String(null!==(m=w.forecast_slots)&&void 0!==m?m:"")}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.forecast_slots`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Graph Height (px)"
                type="number"
                min="82"
                max="260"
                .value=${String(null!==(j=w.graph_height)&&void 0!==j?j:"")}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.graph_height`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
              <space-hub-textfield .hass=${this.hass}
                label="Horizontal Grid Lines"
                type="number"
                min="2"
                max="9"
                .value=${String(null!==(z=w.graph_horizontal_lines)&&void 0!==z?z:5)}
                @input=${i=>{const t=Number(i.target.value);this._valueChanged(`${e}.graph_horizontal_lines`,Number.isFinite(t)&&t>0?t:void 0)}}
              ></space-hub-textfield>
            </div>
            </div>
          </ha-expansion-panel>
        </div>
    `}_renderForecastSourcesConfig(i,e){const t=`${e}.forecast_sources`,a=Array.isArray(i.forecast_sources)?i.forecast_sources:[];return E`
      <section aria-label="Forecast sources">
        <h3>Additional forecast sources (${a.length})</h3>
        <p class="empty-hint">Primary forecast comes from Weather Entity. Add other locations to switch between them in the tile.</p>
        ${this._renderSortable(t,a,((i,e)=>this._renderListItem(this._itemTitle(i,`Source ${e+1}`),"","source",`${t}.${e}`,(()=>this._removeItem(t,e)))))}
        <ha-button appearance="plain" @click=${()=>this._addItem(t,{entity:"",name:""},"source")}>Add forecast source</ha-button>
      </section>
    `}_renderForecastSource(i,e){const t="string"==typeof i?{entity:i}:i||{};return E`
      <ha-form .hass=${this.hass} .data=${t}
        .schema=${[{name:"entity",selector:{entity:{domain:"weather"}}},{name:"name",selector:{text:{}}}]}
        .computeLabel=${i=>"entity"===i.name?"Weather Entity":"Display name (optional)"}
        @value-changed=${i=>{i.stopPropagation(),this._valueChanged(e,Object.assign(Object.assign({},t),i.detail.value))}}></ha-form>
    `}_renderMainTileConfig(i,e){const t=i||{};return E`
        <div class="section-content">
            ${this._renderEnabledToggle(e,t.enabled)}
            <div class="side-by-side">
              <space-hub-textfield .hass=${this.hass}
                label="Name"
                .value=${t.main_name||""}
                @input=${i=>this._valueChanged(`${e}.main_name`,i.target.value)}
              ></space-hub-textfield>
              <ha-selector .required=${!1} .selector=${{icon:{}}}
                .hass=${this.hass}
                label="Icon"
                .value=${t.main_icon||""}
                @value-changed=${i=>this._valueChanged(`${e}.main_icon`,i.detail.value)}
              ></ha-selector>
            </div>
            ${this._renderEntityField("Light Group Entity (tap toggles)",`${e}.light_group_entity`,t.light_group_entity)}
            <div class="side-by-side">
              ${this._renderEntityField("Tap Entity",`${e}.tap_entity`,t.tap_entity)}
              ${this._renderEntityField("Hold Entity (more-info)",`${e}.hold_entity`,t.hold_entity)}
            </div>
            <div class="side-by-side">
              ${this._renderEntityField("Temperature Sensor",`${e}.temp_sensor`,t.temp_sensor,{domain:"sensor"})}
              ${this._renderEntityField("Humidity Sensor",`${e}.humidity_sensor`,t.humidity_sensor,{domain:"sensor"})}
            </div>
            ${this._renderSelectField("Glow Mode",`${e}.glow_mode`,t.glow_mode,gt)}
            ${this._renderChipsConfig(t.chips||[],e)}
            ${this._renderActionConfig("Tap Action",`${e}.tap_action`,t.tap_action)}
            ${this._renderActionConfig("Hold Action",`${e}.hold_action`,t.hold_action)}
            ${this._renderActionConfig("Double Tap Action",`${e}.double_tap_action`,t.double_tap_action)}
        </div>
    `}_renderChipsConfig(i,e){const t=`${e}.chips`;return E`
      <section aria-label="Chips">
        <h3>Chips (${i.length})</h3>
        ${this._renderSortable(t,i,((i,e)=>this._renderListItem(this._itemTitle(i,`Chip ${e+1}`),i.type||"custom","chip",`${t}.${e}`,(()=>this._removeItem(t,e)))))}
        <ha-button appearance="plain" @click=${()=>this._addItem(t,{type:"custom",entity:""},"chip")}>Add chip</ha-button>
      </section>
    `}_renderSingleChip(i,e){return E`
      <div class="section-content">
        <div class="side-by-side">
          ${this._renderSelectField("Type",`${e}.type`,i.type,lt)}
          ${this._renderEntityField("Entity",`${e}.entity`,i.entity)}
        </div>
          <ha-expansion-panel outlined .header=${"Appearance"}>
            <div class="section-content">
        <div class="side-by-side">
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Icon"
            .value=${i.icon||""}
            @value-changed=${i=>this._valueChanged(`${e}.icon`,i.detail.value)}
          ></ha-selector>
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Icon (Active)"
            .value=${i.icon_active||""}
            @value-changed=${i=>this._valueChanged(`${e}.icon_active`,i.detail.value)}
          ></ha-selector>
        </div>
        <div class="side-by-side">
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Icon (Inactive)"
            .value=${i.icon_inactive||""}
            @value-changed=${i=>this._valueChanged(`${e}.icon_inactive`,i.detail.value)}
          ></ha-selector>
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Icon (Unavailable)"
            .value=${i.icon_unavailable||""}
            @value-changed=${i=>this._valueChanged(`${e}.icon_unavailable`,i.detail.value)}
          ></ha-selector>
        </div>
        <div class="side-by-side">
          <space-hub-textfield .hass=${this.hass}
            label="Background (Active)"
            .value=${i.background_active||""}
            @input=${i=>this._valueChanged(`${e}.background_active`,i.target.value)}
          ></space-hub-textfield>
          <space-hub-textfield .hass=${this.hass}
            label="Background (Unavailable)"
            .value=${i.background_unavailable||""}
            @input=${i=>this._valueChanged(`${e}.background_unavailable`,i.target.value)}
          ></space-hub-textfield>
        </div>
        <space-hub-textfield .hass=${this.hass}
          label="Icon Color (Unavailable)"
          .value=${i.icon_color_unavailable||""}
          @input=${i=>this._valueChanged(`${e}.icon_color_unavailable`,i.target.value)}
        ></space-hub-textfield>
            </div>
          </ha-expansion-panel>
      </div>
    `}_defaultWeatherMetrics(i){const e=[{entity:i.wind_speed_sensor,name:"Wind"},{entity:i.wind_gust_sensor,name:"Gust"},{entity:i.temp_min_24h_sensor,name:"24h Min"},{entity:i.temp_max_24h_sensor,name:"24h Max"},{entity:i.uv_sensor,name:"UV"},{entity:i.solar_lux_sensor,name:"Solar"},{entity:i.pressure_sensor,name:"Pressure"}].filter((i=>i.entity));return(i.rain_state_sensor||i.rain_rate_sensor)&&e.splice(4,0,{type:"rain",name:"Rain",rain_state_sensor:i.rain_state_sensor,rain_rate_sensor:i.rain_rate_sensor,rain_rate_threshold:i.rain_rate_threshold}),e}_renderMetricItem(i,e,t,a){var n;const o=i=>{const n=[...this._getNestedValue(e)||t];n[a]=Object.assign(Object.assign({},n[a]),i),this._valueChanged(e,n)},r="rain"===i.type;return E`
      <div class="section-content">
        ${r?E`
          <div class="empty-hint">Shows "No rain" / "Raining" with intensity. A wet sensor with no rate above the threshold counts as no rain.</div>
          ${this._renderEntityField("Rain State Sensor",`${e}.${a}.rain_state_sensor`,i.rain_state_sensor,{domain:"binary_sensor"})}
          ${this._renderEntityField("Rain Rate Sensor",`${e}.${a}.rain_rate_sensor`,i.rain_rate_sensor,{domain:"sensor"})}
          <div class="side-by-side">
            <space-hub-textfield .hass=${this.hass}
              label="Rain Rate Threshold"
              type="number"
              min="0"
              step="0.1"
              .value=${String(null!==(n=i.rain_rate_threshold)&&void 0!==n?n:0)}
              @input=${i=>{const e=Number(i.target.value);o({rain_rate_threshold:Number.isFinite(e)&&e>=0?e:void 0})}}
            ></space-hub-textfield>
            <space-hub-textfield .hass=${this.hass}
              label="Label (optional)"
              .value=${i.name||""}
              @input=${i=>o({name:i.target.value||void 0})}
            ></space-hub-textfield>
          </div>
          <div class="side-by-side">
            <ha-selector .required=${!1} .selector=${{icon:{}}}
              .hass=${this.hass}
              label="Icon (Raining)"
              .value=${i.icon_active||""}
              @value-changed=${i=>o({icon_active:i.detail.value||void 0})}
            ></ha-selector>
            <ha-selector .required=${!1} .selector=${{icon:{}}}
              .hass=${this.hass}
              label="Icon (No Rain)"
              .value=${i.icon_inactive||""}
              @value-changed=${i=>o({icon_inactive:i.detail.value||void 0})}
            ></ha-selector>
          </div>
        `:E`
          ${this._renderEntityField("Entity",`${e}.${a}.entity`,i.entity,{domain:"sensor"})}
          <div class="side-by-side">
            <space-hub-textfield .hass=${this.hass}
              label="Label (optional)"
              .value=${i.name||""}
              @input=${i=>o({name:i.target.value||void 0})}
            ></space-hub-textfield>
            <ha-selector .required=${!1} .selector=${{icon:{}}}
              .hass=${this.hass}
              label="Icon (optional, native if empty)"
              .value=${i.icon||""}
              @value-changed=${i=>o({icon:i.detail.value||void 0})}
            ></ha-selector>
          </div>
        `}
        ${this._renderActionConfig("Tap Action",`${e}.${a}.tap_action`,i.tap_action)}
        ${this._renderActionConfig("Hold Action",`${e}.${a}.hold_action`,i.hold_action)}
        ${this._renderActionConfig("Double Tap Action",`${e}.${a}.double_tap_action`,i.double_tap_action)}
      </div>
    `}_renderMetricsConfig(i,e){const t=`${e}.metrics`;return E`
      <section aria-label="Grid metrics">
        <h3>Grid metrics (${i.length})</h3>
        ${this._renderSortable(t,i,((i,e)=>this._renderListItem(this._itemTitle(i,`Metric ${e+1}`),this._entitySummary(i.entity||i.rain_state_sensor||i.rain_rate_sensor),"metric",`${t}.${e}`,(()=>this._removeItem(t,e)))))}
        <div class="action-row">
          <ha-button appearance="plain" @click=${()=>this._addItem(t,{entity:""},"metric")}>Add metric</ha-button>
          <ha-button appearance="plain" @click=${()=>this._addItem(t,{type:"rain",name:"Rain",icon_active:"mdi:weather-rainy",icon_inactive:"mdi:water-off-outline"},"metric")}>Add rain</ha-button>
        </div>
      </section>
    `}_renderACConfig(i,e){const t=i||{};return E`
        <div class="section-content">
            ${this._renderEnabledToggle(e,t.enabled)}
            ${this._renderEntityField("Climate Entity",`${e}.entity`,t.entity,{domain:"climate"})}
            ${this._renderSelectField("Glow Mode",`${e}.glow_mode`,t.glow_mode,gt)}
            ${this._renderActionConfig("Tap Action",`${e}.tap_action`,t.tap_action)}
            ${this._renderActionConfig("Hold Action",`${e}.hold_action`,t.hold_action)}
        </div>
    `}_renderThermostatConfig(i,e){const t=i||{};return E`
        <div class="section-content">
            ${this._renderEnabledToggle(e,t.enabled)}
            ${this._renderEntityField("Climate Entity",`${e}.entity`,t.entity,{domain:"climate"})}
            ${this._renderSelectField("Glow Mode",`${e}.glow_mode`,t.glow_mode,gt)}
            ${this._renderActionConfig("Tap Action",`${e}.tap_action`,t.tap_action)}
            ${this._renderActionConfig("Hold Action",`${e}.hold_action`,t.hold_action)}
        </div>
    `}_renderSwitchRowsSection(){const i=this._config.switch_rows||[];return E`
      <section aria-label="Tile rows">
        <h3>Tile rows (${i.length})</h3>
        ${this._renderSortable("switch_rows",i,((i,e)=>this._renderListItem(`Row ${e+1}`,(Array.isArray(i)?i:i.row||[]).map((i=>this._itemTitle(i,"New tile"))).join(", "),"row",`switch_rows.${e}`,(()=>this._removeItem("switch_rows",e)))))}
        <ha-button appearance="plain" @click=${()=>this._addItem("switch_rows",{row:[]},"row")}>Add row</ha-button>
      </section>
    `}_renderSwitchRow(i,e){const t=Array.isArray(i)?i:Array.isArray(null==i?void 0:i.row)?i.row:[],a=Array.isArray(i)?`switch_rows.${e}`:`switch_rows.${e}.row`;return E`
      <section aria-label="Tiles">
        <p class="empty-hint">Drag to change the order within this row.</p>
        ${this._renderSortable(a,t,((i,e)=>this._renderListItem(this._itemTitle(i,`Tile ${e+1}`),this._entitySummary(i.entity),"switch",`${a}.${e}`,(()=>this._removeItem(a,e)))))}
        <ha-button appearance="plain" @click=${()=>this._addItem(a,{entity:"",name:"",icon:"mdi:toggle-switch"},"switch")}>Add tile</ha-button>
      </section>
    `}_renderSwitchItem(i,e){return E`
      <div class="section-content">
        ${this._renderEnabledToggle(e,i.enabled)}
        ${this._renderEntityField("Controlled Entity",`${e}.entity`,i.entity)}
        ${this._renderSelectField("Type",`${e}.type`,i.type,dt)}
        <div class="side-by-side">
          <space-hub-textfield .hass=${this.hass}
            label="Name"
            .value=${i.name||""}
            @input=${i=>this._valueChanged(`${e}.name`,i.target.value)}
          ></space-hub-textfield>
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Inactive State Icon"
            .value=${i.icon_inactive||i.icon_off||i["icon-inactive"]||i["icon-off"]||i.icon||""}
            @value-changed=${i=>this._setSwitchInactiveIcon(e,i.detail.value)}
          ></ha-selector>
        </div>
          <ha-expansion-panel outlined .header=${"Appearance"}>
            <div class="section-content">
        <div class="side-by-side">
          <ha-selector .required=${!1} .selector=${{icon:{}}}
            .hass=${this.hass}
            label="Active State Icon"
            .value=${i.icon_active||""}
            @value-changed=${i=>this._valueChanged(`${e}.icon_active`,i.detail.value)}
          ></ha-selector>
          <space-hub-textfield .hass=${this.hass}
            label="Icon Size"
            .value=${i.icon_size||""}
            @input=${i=>this._valueChanged(`${e}.icon_size`,i.target.value)}
          ></space-hub-textfield>
        </div>
        <div class="side-by-side">
          ${this._renderSelectField("Glow Mode",`${e}.glow_mode`,i.glow_mode,gt)}
        </div>
        <div class="side-by-side">
          <space-hub-textfield .hass=${this.hass}
            label="Font Size"
            .value=${i.font_size||i["font-size"]||""}
            @input=${i=>this._valueChanged(`${e}.font_size`,i.target.value)}
          ></space-hub-textfield>
          <space-hub-textfield .hass=${this.hass}
            label="Font Weight"
            .value=${i.font_weight||i["font-weight"]||""}
            @input=${i=>this._valueChanged(`${e}.font_weight`,i.target.value)}
          ></space-hub-textfield>
        </div>
            </div>
          </ha-expansion-panel>
        ${this._renderEntityField("Hold Entity (more-info on hold)",`${e}.hold_entity`,i.hold_entity)}

        <h3>Actions</h3>
            ${this._renderActionConfig("Tap Action",`${e}.tap_action`,i.tap_action)}
            ${this._renderActionConfig("Hold Action",`${e}.hold_action`,i.hold_action)}
            ${this._renderActionConfig("Double Tap Action",`${e}.double_tap_action`,i.double_tap_action)}

        <ha-expansion-panel outlined .header=${"State styling"}>
          <div class="section-content">
            ${["active_states","pending_states"].map((t=>E`
              <ha-form .hass=${this.hass}
                .data=${{enabled:Array.isArray(i[t]),states:i[t]||[]}}
                .schema=${[{name:"enabled",selector:{boolean:{}}},...Array.isArray(i[t])?[{name:"states",selector:{select:{multiple:!0,custom_value:!0,options:i[t]}}}]:[]]}
                .computeLabel=${i=>"enabled"===i.name?`Customize ${"active_states"===t?"active":"pending"} states`:"States"}
                @value-changed=${i=>{i.stopPropagation(),this._valueChanged(`${e}.${t}`,i.detail.value.enabled?i.detail.value.states||[]:void 0)}}
              ></ha-form>
            `))}
          </div>
        </ha-expansion-panel>
        <ha-expansion-panel outlined .header=${"Info Templates"}>
          <div class="section-content">
            ${this._renderInfoTemplates(i,e)}
          </div>
        </ha-expansion-panel>
      </div>
    `}_renderInfoTemplates(i,e){const t=Array.isArray(i.info_templates)?i.info_templates:i.info_template?[i.info_template]:[];return E`
      ${t.map(((i,a)=>E`
        <div class="side-by-side">
          <space-hub-textfield .hass=${this.hass}
            label="Template ${a+1}"
            .value=${i||""}
            @input=${i=>{const n=[...t];n[a]=i.target.value,this._valueChanged(`${e}.info_templates`,n)}}
          ></space-hub-textfield>
          <ha-icon-button
            .path=${ut}
            .label=${`Remove template ${a+1}`}
            @click=${()=>{const i=[...t];i.splice(a,1),this._valueChanged(`${e}.info_templates`,i.length?i:void 0)}}
          ></ha-icon-button>
        </div>
      `))}
      ${t.length<2?E`
        <ha-button appearance="plain" @click=${()=>{const i=[...t,""];this._valueChanged(`${e}.info_templates`,i)}}>
          <ha-icon icon="mdi:plus"></ha-icon> Add Template
        </ha-button>
      `:$}
    `}_renderCardsSection(){const i=this._config.cards||[];return E`
      <section aria-label="Embedded cards">
        <h3>Embedded cards (${i.length})</h3>
        ${this._renderSortable("cards",i,((i,e)=>this._renderListItem(this._itemTitle(i,`Card ${e+1}`),i.type||"unknown","card",`cards.${e}`,(()=>this._removeItem("cards",e)))))}
        <ha-button appearance="plain" data-edit-path="cards" @click=${()=>this._openPage("card-picker","cards")}>Add card</ha-button>
      </section>
    `}_renderEmbeddedCardItem(i,e){return E`
      <hui-card-element-editor .hass=${this.hass} .lovelace=${this.lovelace} .value=${i}
        @GUImode-changed=${i=>{i.stopPropagation(),this._cardGuiMode=i.detail.guiMode,this._cardGuiAvailable=i.detail.guiModeAvailable}}
        @config-changed=${t=>{t.stopPropagation();const a=this._pages[this._pages.length-1];"card"===(null==a?void 0:a.kind)&&a.path===e&&(void 0!==t.detail.guiModeAvailable&&(this._cardGuiAvailable=t.detail.guiModeAvailable),!t.detail.error&&t.detail.config&&"string"==typeof t.detail.config.type&&JSON.stringify(t.detail.config)!==JSON.stringify(i)&&this._valueChanged(e,tt(t.detail.config)))}}
      ></hui-card-element-editor>
      <ha-button appearance="plain" .disabled=${!this._cardGuiAvailable} @click=${()=>{var i,e,t;null===(t=null===(e=null===(i=this.shadowRoot)||void 0===i?void 0:i.querySelector("hui-card-element-editor"))||void 0===e?void 0:e.toggleMode)||void 0===t||t.call(e)}}>${this._cardGuiMode?"Show code editor":"Show visual editor"}</ha-button>
    `}_renderActionConfig(i,e,t){const a=st(t),n=this._effectiveConfirmation(e),{parent:o,switchTap:r}=this._actionContext(e),s=!!n,c="object"==typeof n?n:{};return E`
      <ha-expansion-panel outlined .header=${i}>
        <div class="section-content">
          ${"fire-dom-event"===(null==a?void 0:a.action)?E`
            <ha-yaml-editor .defaultValue=${a} @value-changed=${i=>{i.stopPropagation(),!1!==i.detail.isValid&&st(i.detail.value)&&this._updateAction(e,i.detail.value)}}></ha-yaml-editor>
          `:E`
            <ha-form
              class="action-form" .hass=${this.hass}
              .data=${{action:a,entity:o.entity||o.tap_entity}}
              .schema=${[{name:"action",selector:{ui_action:{}},context:{entity_id:"entity"}}]}
              .computeLabel=${()=>i}
              @value-changed=${i=>{var t;i.stopPropagation(),this._updateAction(e,null===(t=i.detail.value)||void 0===t?void 0:t.action)}}
            ></ha-form>
          `}
          ${"more-info"===(null==a?void 0:a.action)?this._renderEntityField("More-info entity override",`${e}.entity`,a.entity):$}
          ${"navigate"===(null==a?void 0:a.action)?E`
            <ha-form .hass=${this.hass}
              .data=${{navigation_replace:!!a.navigation_replace}}
              .schema=${[{name:"navigation_replace",selector:{boolean:{}}}]}
              .computeLabel=${()=>"Replace current navigation history entry"}
              @value-changed=${i=>{i.stopPropagation(),this._valueChanged(`${e}.navigation_replace`,!!i.detail.value.navigation_replace)}}
            ></ha-form>
          `:$}
          ${a||r?E`
            <ha-form class="confirmation-form" .hass=${this.hass}
              .data=${Object.assign({enabled:s},c)}
              .schema=${[{name:"enabled",selector:{boolean:{}}},...s?["text","title","confirm_text","dismiss_text"].map((i=>({name:i,selector:{text:{}}}))):[]]}
              .computeLabel=${i=>({enabled:"Require confirmation",text:"Confirmation message",title:"Confirmation title",confirm_text:"Confirm button text",dismiss_text:"Cancel button text"}[i.name])}
              @value-changed=${i=>{var t;i.stopPropagation();const a=i.detail.value;if(!!a.enabled!==s)return void this._setActionConfirmation(e,!!a.enabled);const n=Object.assign({},c);for(const i of["text","title","confirm_text","dismiss_text"])(null===(t=a[i])||void 0===t?void 0:t.trim())?n[i]=a[i]:delete n[i];this._writeActionConfirmation(e,rt(n))}}
            ></ha-form>
          `:$}
        </div>
      </ha-expansion-panel>
    `}};It.styles=s`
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
  `,i([_e({attribute:!1})],It.prototype,"hass",void 0),i([Ce()],It.prototype,"_config",void 0),i([_e({attribute:!1})],It.prototype,"lovelace",void 0),i([Ce()],It.prototype,"_pages",void 0),i([Ce()],It.prototype,"_cardGuiMode",void 0),i([Ce()],It.prototype,"_cardGuiAvailable",void 0),It=i([ke("space-hub-card-editor")],It);const Nt=new WeakMap,ht=i=>{void 0!==i.holdTimer&&(window.clearTimeout(i.holdTimer),i.holdTimer=void 0)},Dt=i=>{void 0!==i.doubleTapTimer&&(window.clearTimeout(i.doubleTapTimer),i.doubleTapTimer=void 0)},pt=(i,e)=>{if(!i.isConnected)return;const t=new Event("hass-action",{bubbles:!0,composed:!0});t.detail={action:e},i.dispatchEvent(t)},yt=i=>{const e=Nt.get(i);e&&(e.pointerActive=!1,e.pointerId=void 0,e.held=!1,ht(e),Dt(e))},mt=gi(class extends yi{update(i,[e]){return this.element=i.element,((i,e={})=>{const t=Nt.get(i);if(t)return void(t.options=e);const a={options:e,held:!1,startX:0,startY:0,pointerActive:!1};Nt.set(i,a),i.addEventListener("contextmenu",(i=>{i.preventDefault(),i.stopPropagation()})),i.addEventListener("pointerdown",(e=>{if(0===e.button)if(!1===e.isPrimary||a.pointerActive&&a.pointerId!==e.pointerId)yt(i);else if(a.pointerActive=!0,a.pointerId=e.pointerId,a.held=!1,a.startX=e.clientX,a.startY=e.clientY,ht(a),a.options.hasHold&&(a.holdTimer=window.setTimeout((()=>{a.holdTimer=void 0,a.held=!0}),500),"function"==typeof i.setPointerCapture))try{i.setPointerCapture(e.pointerId)}catch(i){}}),{passive:!0}),i.addEventListener("pointermove",(e=>{if(!a.pointerActive||a.pointerId!==e.pointerId)return;const t=Math.abs(e.clientX-a.startX),n=Math.abs(e.clientY-a.startY);(t>10||n>10)&&yt(i)}),{passive:!0});const n=()=>{a.pointerActive&&yt(i)};i.addEventListener("pointercancel",n),i.addEventListener("pointerleave",n),i.addEventListener("lostpointercapture",n),i.addEventListener("blur",(()=>yt(i))),i.addEventListener("pointerup",(e=>{if(a.pointerActive&&a.pointerId===e.pointerId){if(a.pointerActive=!1,a.pointerId=void 0,ht(a),"function"==typeof i.releasePointerCapture)try{i.releasePointerCapture(e.pointerId)}catch(i){}if(a.held)return a.held=!1,Dt(a),void pt(i,"hold");if(a.options.hasDoubleClick)return void 0!==a.doubleTapTimer?(Dt(a),void pt(i,"double_tap")):void(a.doubleTapTimer=window.setTimeout((()=>{a.doubleTapTimer=void 0,pt(i,"tap")}),250));pt(i,"tap")}})),i.addEventListener("keyup",(e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),pt(i,"tap"))}))})(this.element,e),G}disconnected(){this.element&&yt(this.element)}render(i){}});function jt(i,e){var t;return"lock"===i||null!==(t=null==e?void 0:e.startsWith("lock."))&&void 0!==t&&t}function zt(i){return["locking","unlocking","opening"].includes((i||"").toLowerCase())}const wt="var(--family-error)",bt="var(--family-active)",xt="var(--status-icon-on-color)";function At(i,e,t){var a,n,o,r;return e?{bg:null!==(n=null!==(a=t?e.background_active:e.background_inactive)&&void 0!==a?a:e.background)&&void 0!==n?n:i.bg,iconColor:null!==(r=null!==(o=t?e.icon_color_active:e.icon_color_inactive)&&void 0!==o?o:e.icon_color)&&void 0!==r?r:i.iconColor}:i}function vt(i,e){var t,a;const n=(null==e?void 0:e.entity)||(null==e?void 0:e.tap_entity),o=String((null==e?void 0:e.type)||"").toLowerCase(),r=n&&(null==i?void 0:i.hass)?i.hass.states[n]:void 0,s=((null==r?void 0:r.state)||"").toLowerCase(),c=!r||"unavailable"===s||"unknown"===s||""===s,l=!c&&function(i,e,t){return!!e&&(jt(t,i)?"locked"===e:"on"===e||"open"===e||"opening"===e)}(n,s,o),d=!c&&jt(o,n)&&(zt(s)||!!(null===(t=i._isSwitchPending)||void 0===t?void 0:t.call(i,n))),g=function(i,e,t,a,n,o){var r,s,c;return o?null!==(c=null!==(s=null!==(r=null==a?void 0:a.icon_unavailable)&&void 0!==r?r:null==a?void 0:a.icon_inactive)&&void 0!==s?s:null==a?void 0:a.icon)&&void 0!==c?c:"mdi:alert-circle-outline":n&&(null==a?void 0:a.icon_active)?a.icon_active:!n&&(null==a?void 0:a.icon_inactive)?a.icon_inactive:(null==a?void 0:a.icon)?a.icon:jt(i,e)?n?"mdi:lock":"mdi:lock-open-variant":"door"===i?n?"mdi:door-open":"mdi:door":"presence"===i?"on"===t?"mdi:human-greeting":"mdi:human-handsdown":"smart_plug"===i?"on"===t?"mdi:power-plug":t&&"off"!==t?"mdi:power-plug-outline":"mdi:power-plug-off":"sliding_gate"===i?n?"mdi:gate-open":"mdi:gate-arrow-left":"gate"===i?n?"mdi:gate-open":"mdi:gate":n?"mdi:check-circle":"mdi:checkbox-blank-circle-outline"}(o,n,s,e,l,c),{bg:u,iconColor:M}=d?{bg:"transparent",iconColor:"var(--lock-spinner-color)"}:function(i,e,t,a,n,o){if(o)return function(i){var e,t,a,n,o,r;return{bg:null!==(a=null!==(t=null!==(e=null==i?void 0:i.background_unavailable)&&void 0!==e?e:null==i?void 0:i.background_inactive)&&void 0!==t?t:null==i?void 0:i.background)&&void 0!==a?a:"var(--chip-unavailable-background, rgba(0,0,0,0.12))",iconColor:null!==(r=null!==(o=null!==(n=null==i?void 0:i.icon_color_unavailable)&&void 0!==n?n:null==i?void 0:i.icon_color_inactive)&&void 0!==o?o:null==i?void 0:i.icon_color)&&void 0!==r?r:"var(--state-unavailable-color, var(--disabled-text-color, var(--secondary-text-color)))"}}(a);if(jt(i,e))return At(n?{bg:"var(--family-success)",iconColor:xt}:["unlocked","open"].includes(t)?{bg:wt,iconColor:xt}:{bg:"var(--chip-background-color)",iconColor:"var(--secondary-text-color)"},a,n);if("door"===i||"sliding_gate"===i||"gate"===i)return At(n?{bg:wt,iconColor:xt}:{bg:"var(--family-success)",iconColor:xt},a,n);if("presence"===i){const i="on"===t;return At(i?{bg:bt,iconColor:xt}:{bg:"var(--chip-background-color)",iconColor:"var(--secondary-text-color)"},a,i)}if("smart_plug"===i)return At(n?{bg:"var(--switch-smart-on-color)",iconColor:xt}:{bg:"var(--chip-background-color)",iconColor:"var(--secondary-text-color)"},a,n);return At(n?{bg:bt,iconColor:xt}:{bg:"var(--chip-background-color)",iconColor:"var(--secondary-text-color)"},a,n)}(o,n,s,e,l,c),I=`chip${c?" chip-unavailable":""}${d?" chip-pending":""}`,N=c?"icon-unavailable":"",h=d&&!zt(s)?"pending":null!==(a=null==r?void 0:r.state)&&void 0!==a?a:"unavailable";return E`
    <div
      class=${I}
      style=${d?`background:${u};color:${M}`:`background:${u}`}
      title=${h}
      data-state=${s||"unavailable"}
      role="img"
      aria-label=${o?`${o} ${h}`:h}
      aria-busy=${d?"true":"false"}
    >
      ${d?Ai():E`<ha-icon .icon=${g} class=${N} style=${`color:${M}`}></ha-icon>`}
    </div>
  `}const Tt=new Set(["entity","entity_id","forecast_entity","selected_forecast_entity","tap_entity","hold_entity","double_tap_entity","light_group_entity","temp_sensor","temp_min_24h_sensor","temp_max_24h_sensor","humidity_sensor","feels_like_sensor","dewpoint_sensor","wind_speed_sensor","wind_gust_sensor","wind_direction_sensor","rain_state_sensor","rain_today_sensor","rain_rate_sensor","uv_sensor","solar_lux_sensor","pressure_sensor","camera_image"]),Ot=new Set(["","unavailable","unknown","offline","none"]);function ft(i,e){var t,a;if(!e||!(null==i?void 0:i.hass))return!1;const n=null===(t=i.hass.states)||void 0===t?void 0:t[e];if(!n)return!0;const o=String(null!==(a=n.state)&&void 0!==a?a:"").toLowerCase(),r=e.split(".")[0];return("unknown"!==o||"button"!==r&&"input_button"!==r)&&Ot.has(o)}function St(i,e){return!!(null==i?void 0:i.hass)&&function(i){const e=new Set,t=new WeakSet,a=i=>{!function(i){return"string"==typeof i&&/^[a-z0-9_]+\.[a-z0-9_]+$/i.test(i.trim())}(i)?Array.isArray(i)&&i.forEach(a):e.add(i.trim())},n=i=>{if(!i||"object"!=typeof i)return;const e=i;t.has(e)||(t.add(e),Array.isArray(i)?i.forEach(n):Object.entries(i).forEach((([i,e])=>{Tt.has(i)?a(e):e&&"object"==typeof e&&n(e)})))};return n(i),[...e]}(e).some((e=>ft(i,e)))}const kt={weak:"rgba(255,193,7,0.16)",strong:"rgba(255,193,7,0.30)"},Lt={weak:"rgba(0,200,83,0.16)",strong:"rgba(0,200,83,0.30)"},_t={weak:"rgba(229,57,53,0.16)",strong:"rgba(229,57,53,0.30)"},Ct={weak:"var(--unavail-weak, rgba(255,59,48,0.18))",strong:"var(--unavail-strong, rgba(255,59,48,0.36))"};const Yt={weak:"rgba(255,112,67,0.12)",strong:"rgba(255,112,67,0.26)"};function Qt(i,e,t,a="static",n=!1){const o=St(i,e),r=o?Si(Ct,"pulse",!0):Si(t,a,n);return Object.assign(Object.assign({},r),{unavailable:o})}const Ut=new Set(["button","input_button","scene","event"]),Et=/^\d{4}-\d{2}-\d{2}T/;function Zt(i,e){var t;const a=(null==e?void 0:e.icon)||"mdi:sofa-outline",n=(null==e?void 0:e.name)||"",o=(e,t,a)=>"function"==typeof(null==i?void 0:i._fmt2)?i._fmt2(e,t,a):`—${a}`,r=!(!(null==e?void 0:e.double_tap_action)&&!(null===(t=null==i?void 0:i._config)||void 0===t?void 0:t.double_tap_action)),s=!!(null==e?void 0:e.light_group_entity),c=(null==e?void 0:e.light_group_entity)||(null==e?void 0:e.tap_entity)||(null==e?void 0:e.entity),l=s&&"function"==typeof(null==i?void 0:i._isOn)&&i._isOn(c),d=c,g=(null==e?void 0:e.glow_mode)||((null==e?void 0:e.room_header)?"none":"static"),u=s&&l&&"none"!==g,{style:M,overlay:I,unavailable:N}=Qt(i,e,kt,g,u),h=!!(null==e?void 0:e.room_header)&&"none"===g&&!N,D=Array.isArray(null==e?void 0:e.chips)?e.chips:[],p=i=>"illuminance"===String((null==i?void 0:i.type)||"").toLowerCase(),y=D.find(p),m=D.filter((i=>!p(i))).map((e=>vt(i,e))),j=!!(null==e?void 0:e.temp_sensor)&&ft(i,e.temp_sensor),z=t=>{const a=(e,a,o)=>t&&e?E`<button type="button" class="reading-button" data-entity=${e} title=${`${a} history`}
          @click=${()=>{var t;return null===(t=null==i?void 0:i._openMoreInfo)||void 0===t?void 0:t.call(i,e)}}>
          <span class="family-visually-hidden">${[n,a.toLowerCase()].filter(Boolean).join(" ")}</span>${o}
        </button>`:o,r=[];return(null==e?void 0:e.temp_sensor)&&r.push(a(e.temp_sensor,"Temperature",E`<span class=${"temperature-value"+(j?" missing":"")}>${j?"Unavailable":o(e.temp_sensor,1,"°")}</span>`)),((null==e?void 0:e.humidity_sensor)||y)&&r.push(E`
        <span class="main-secondary">
          ${y?a(y.entity||y.tap_entity,"Illuminance",function(i,e){const t=(null==e?void 0:e.entity)||(null==e?void 0:e.tap_entity),a="function"==typeof(null==i?void 0:i._fmt2)?i._fmt2(t,0," lx"):"— lx";return E`
    <span class="main-reading">
      <ha-icon .icon=${(null==e?void 0:e.icon)||"mdi:brightness-5"}></ha-icon>
      <span class="illuminance-value">${a}</span>
    </span>
  `}(i,y)):$}
          ${(null==e?void 0:e.humidity_sensor)?a(e.humidity_sensor,"Humidity",E`
            <span class="main-reading">
              <ha-icon icon="mdi:water-percent"></ha-icon>
              <span class="humidity-value">${o(e.humidity_sensor,0,"%")}</span>
            </span>
          `):$}
        </span>
      `),r},w=z(!1);return E`
    <div class=${`tile-wrap main-wrap${h?" flat-wrap":""}${N?" tile-unavailable":""}`}>
      <!-- glow rendered as a sibling so it can appear under/around the tile -->
      <div class="glow-under" style=${M}>${I}</div>
      <ha-control-button
        class=${`main-tile${l?" on":""}${h?" flat":""}`}
        @hass-action=${t=>{"function"==typeof(null==i?void 0:i._onMainAction)&&i._onMainAction(t,e,null==e?void 0:e.tap_entity,null==e?void 0:e.hold_entity,d)}}
        .actionHandler=${mt({hasHold:!0,hasDoubleClick:r})}
        role="button" tabindex="0"
      >
        <div class="main-inner">
          <span class="main-disc"><ha-icon class="main-icon" .icon=${a}></ha-icon></span>
          <span class="main-text">
            ${n?E`<span class="main-name">${n}</span>`:$}
            ${s||m.length?E`
              <span class="main-chips" data-role="chips">
                ${s?function(i,e,t){const a=ft(i,e),n=a?"Lights unavailable":t?"Lights on":"Lights off";return E`
    <div class=${`chip main-light-chip ${t?"on":"off"}${a?" chip-unavailable":""}`} title=${n}>
      <ha-icon .icon=${a?"mdi:lightbulb-alert-outline":"mdi:lightbulb"}></ha-icon>
      <span class="family-visually-hidden">${n}</span>
    </div>
  `}(i,e.light_group_entity,l):$}
                ${m}
              </span>
            `:$}
          </span>
          <!-- keeps the room for the readings, which lie above this button -->
          ${w.length?E`<span class="main-readings">${w}</span>`:$}
        </div>
      </ha-control-button>
      ${w.length?E`<div class="main-readings live">${z(!0)}</div>`:$}
    </div>
  `}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Gt extends ui{constructor(i){if(super(i),this.et=$,i.type!==di)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(i){if(i===$||null==i)return this.ft=void 0,this.et=i;if(i===G)return i;if("string"!=typeof i)throw Error(this.constructor.directiveName+"() called with a non-string value");if(i===this.et)return this.ft;this.et=i;const e=[i];return e.raw=e,this.ft={_$litType$:this.constructor.resultType,strings:e,values:[]}}}Gt.directiveName="unsafeHTML",Gt.resultType=1;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class $t extends Gt{}$t.directiveName="unsafeSVG",$t.resultType=2;const Wt=gi($t),Pt={barometer:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImJhcm9tZXRlciI+CjxnIGlkPSJCYXJvbWV0ZXIiPgo8Y2lyY2xlIGlkPSJIb3VzaW5nIiBjeD0iNjQiIGN5PSI2NCIgcj0iMzkuNSIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NDNfODA5MykiIHN0cm9rZT0iIzFFMjkzQiIvPgo8ZyBpZD0iTGluZXMiPgo8cGF0aCBpZD0iTGluZSAxIiBkPSJNNjQgMzNWNDIiIHN0cm9rZT0iIzY0NzQ4QiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHBhdGggaWQ9IkxpbmUgNyIgZD0iTTQyLjA3OTcgNDIuMDc5N0w0OC40NDM2IDQ4LjQ0MzYiIHN0cm9rZT0iIzY0NzQ4QiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHBhdGggaWQ9IkxpbmUgNSIgZD0iTTg1LjkyMDMgNDIuMDc5N0w3OS41NTY0IDQ4LjQ0MzYiIHN0cm9rZT0iIzY0NzQ4QiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHBhdGggaWQ9IkxpbmUgMyIgZD0iTTk1IDY0TDg2IDY0IiBzdHJva2U9IiM2NDc0OEIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjxwYXRoIGlkPSJMaW5lIDgiIGQ9Ik03OS41NTY0IDc5LjU1NjRMODUuOTIwMyA4NS45MjAzIiBzdHJva2U9IiM2NDc0OEIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjxwYXRoIGlkPSJMaW5lIDYiIGQ9Ik00OC40NDM2IDc5LjU1NjRMNDIuMDc5NyA4NS45MjAzIiBzdHJva2U9IiM2NDc0OEIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjxwYXRoIGlkPSJMaW5lIDQiIGQ9Ik00MiA2NEwzMyA2NCIgc3Ryb2tlPSIjNjQ3NDhCIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L2c+CjwvZz4KPGcgaWQ9IkJhcm9tZXRlcl8yIj4KPGcgaWQ9IlBvaW50ZXIiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODQzXzgwOTMpIj4KPGNpcmNsZSBpZD0iTmVlZGxlIE1vdW50IiBjeD0iNjQiIGN5PSI2NCIgcj0iNSIgdHJhbnNmb3JtPSJyb3RhdGUoNDUgNjQgNjQpIiBmaWxsPSIjRUY0NDQ0Ii8+CjxyZWN0IGlkPSJOZWVkbGUiIHg9Ijc5LjU1NjQiIHk9IjQ1LjYxNTIiIHdpZHRoPSI0IiBoZWlnaHQ9IjMzIiByeD0iMiIgdHJhbnNmb3JtPSJyb3RhdGUoNDUgNzkuNTU2NCA0NS42MTUyKSIgZmlsbD0iI0VGNDQ0NCIvPgo8Y2lyY2xlIGlkPSJIb2xkZXIiIGN4PSI2NCIgY3k9IjY0IiByPSIyLjUiIHRyYW5zZm9ybT0icm90YXRlKDQ1IDY0IDY0KSIgZmlsbD0iIzQ3NTU2OSIgc3Ryb2tlPSIjMjkzNjQ5Ii8+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0icm90YXRlIiB2YWx1ZXM9Ii02IDY0IDY0OzYgNjQgNjQ7LTYgNjQgNjQiIGR1cj0iM3MiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg0M184MDkzIiB4MT0iNjQiIHkxPSIyNCIgeDI9IjY0IiB5Mj0iMTA0IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiMzMzQxNTUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMUUyOTNCIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg0M184MDkzIj4KPHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjQ4IiBmaWxsPSJ3aGl0ZSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNzcuNDM1IDQzLjQ5MzkpIHJvdGF0ZSg0NSkiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4=","clear-day":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImNsZWFyLWRheSI+CjxnIGlkPSJTdW4iPgo8Y2lyY2xlIGlkPSJDb3JlIiBjeD0iNjQiIGN5PSI2My45OTk5IiByPSIxOS41IiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTgwMl81MTg2KSIgc3Ryb2tlPSIjRjhBRjE4Ii8+CjxnIGlkPSJSYXlzIj4KPHBhdGggZD0iTTYxIDE5QzYxIDE3LjM0MzEgNjIuMzQzMSAxNiA2NCAxNkM2NS42NTY4IDE2IDY3IDE3LjM0MzEgNjcgMTlWMzNDNjcgMzQuNjU2OSA2NS42NTY4IDM2IDY0IDM2QzYyLjM0MzEgMzYgNjEgMzQuNjU2OSA2MSAzM1YxOVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTkzLjY5ODUgMzAuMDU4OUM5NC44NyAyOC44ODczIDk2Ljc2OTYgMjguODg3MyA5Ny45NDExIDMwLjA1ODlDOTkuMTEyNyAzMS4yMzA0IDk5LjExMjcgMzMuMTI5OSA5Ny45NDExIDM0LjMwMTVMODguMDQxNiA0NC4yMDFDODYuODcwMSA0NS4zNzI2IDg0Ljk3MDYgNDUuMzcyNiA4My43OTkgNDQuMjAxQzgyLjYyNzQgNDMuMDI5NCA4Mi42Mjc0IDQxLjEyOTkgODMuNzk5IDM5Ljk1ODRMOTMuNjk4NSAzMC4wNTg5WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNMTA5IDYxQzExMC42NTcgNjEgMTEyIDYyLjM0MzIgMTEyIDY0QzExMiA2NS42NTY5IDExMC42NTcgNjcgMTA5IDY3SDk1QzkzLjM0MzEgNjcgOTIgNjUuNjU2OSA5MiA2NEM5MiA2Mi4zNDMyIDkzLjM0MzEgNjEgOTUgNjFIMTA5WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNOTcuOTQxMSA5My42OTg1Qzk5LjExMjcgOTQuODcwMSA5OS4xMTI3IDk2Ljc2OTYgOTcuOTQxMSA5Ny45NDExQzk2Ljc2OTYgOTkuMTEyNyA5NC44NzAxIDk5LjExMjcgOTMuNjk4NSA5Ny45NDExTDgzLjc5OSA4OC4wNDE2QzgyLjYyNzQgODYuODcwMSA4Mi42Mjc0IDg0Ljk3MDYgODMuNzk5IDgzLjc5OUM4NC45NzA2IDgyLjYyNzQgODYuODcwMSA4Mi42Mjc0IDg4LjA0MTYgODMuNzk5TDk3Ljk0MTEgOTMuNjk4NVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTYxIDk1QzYxIDkzLjM0MzEgNjIuMzQzMSA5MiA2NCA5MkM2NS42NTY4IDkyIDY3IDkzLjM0MzEgNjcgOTVWMTA5QzY3IDExMC42NTcgNjUuNjU2OCAxMTIgNjQgMTEyQzYyLjM0MzEgMTEyIDYxIDExMC42NTcgNjEgMTA5Vjk1WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNMzkuOTU4NCA4My43OTlDNDEuMTI5OSA4Mi42Mjc0IDQzLjAyOTQgODIuNjI3NCA0NC4yMDEgODMuNzk5QzQ1LjM3MjYgODQuOTcwNiA0NS4zNzI2IDg2Ljg3MDEgNDQuMjAxIDg4LjA0MTZMMzQuMzAxNSA5Ny45NDExQzMzLjEyOTkgOTkuMTEyNyAzMS4yMzA0IDk5LjExMjcgMzAuMDU4OSA5Ny45NDExQzI4Ljg4NzMgOTYuNzY5NiAyOC44ODczIDk0Ljg3IDMwLjA1ODkgOTMuNjk4NUwzOS45NTg0IDgzLjc5OVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTMzIDYxQzM0LjY1NjkgNjEgMzYgNjIuMzQzMSAzNiA2NEMzNiA2NS42NTY4IDM0LjY1NjkgNjcgMzMgNjdIMTlDMTcuMzQzMSA2NyAxNiA2NS42NTY4IDE2IDY0QzE2IDYyLjM0MzEgMTcuMzQzMSA2MSAxOSA2MUgzM1oiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTQ0LjIwMSAzOS45NTg0QzQ1LjM3MjYgNDEuMTI5OSA0NS4zNzI2IDQzLjAyOTQgNDQuMjAxIDQ0LjIwMUM0My4wMjk0IDQ1LjM3MjYgNDEuMTI5OSA0NS4zNzI2IDM5Ljk1ODQgNDQuMjAxTDMwLjA1ODkgMzQuMzAxNUMyOC44ODczIDMzLjEyOTkgMjguODg3MyAzMS4yMzA1IDMwLjA1ODkgMzAuMDU4OUMzMS4yMzA1IDI4Ljg4NzMgMzMuMTI5OSAyOC44ODczIDM0LjMwMTUgMzAuMDU4OUw0NC4yMDEgMzkuOTU4NFoiIGZpbGw9IiNGOEFGMTgiLz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJyb3RhdGUiIHZhbHVlcz0iMCA2NC4wIDY0LjA7MzYwIDY0LjAgNjQuMCIgZHVyPSI2cyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIvPjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTgwMl81MTg2IiB4MT0iNjQiIHkxPSI0My45OTk5IiB4Mj0iNjQiIHkyPSI4My45OTk5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGQkJGMjQiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRjhBRjE4Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+","clear-night":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImNsZWFyLW5pZ2h0Ij4KPGcgaWQ9Ik1vb24iPgo8cGF0aCBpZD0iTW9vbl8yIiBkPSJNNjAuMzAxOCAzMi41ODJDNTUuMjgxNyA1My42OTk5IDczLjYwMDEgNzQuMzQ3NyA5NS4zMjUyIDcyLjUxNDZDOTEuNTE5MyA4NS43NzAyIDc5LjE5ODYgOTUuNDk5OCA2NC41MzYxIDk1LjVDNDYuODM3NSA5NS41IDMyLjUwMDEgODEuMzQ0NCAzMi41IDYzLjg5ODRDMzIuNSA0Ny44Njg4IDQ0LjYwNjYgMzQuNjI3OCA2MC4zMDE4IDMyLjU4MloiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODM3XzUwODApIiBzdHJva2U9IiM3MkI5RDUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InJvdGF0ZSIgdmFsdWVzPSItNiA2My45IDY0LjA7NiA2My45IDY0LjA7LTYgNjMuOSA2NC4wIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODM3XzUwODAiIHgxPSI2NCIgeTE9IjMyIiB4Mj0iNjQiIHkyPSI5NiIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjODZDM0RCIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzcyQjlENSIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+Cjwvc3ZnPg==",cloudy:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImNsb3VkeSIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4NThfODE0NCkiPgo8ZyBpZD0iU2t5Ij4KPGcgaWQ9IkNsb3VkcyI+CjxnIGlkPSJDbG91ZCI+CjxwYXRoIGlkPSJDbG91ZF8yIiBkPSJNNTUuMjYyMyA0OC40NzQ2QzYwLjEyMjcgNDAuNjExMSA3MC4yOTc1IDM3LjM4IDc4LjgxNTEgNDAuOTQzNEM4Ny4zMjE0IDQ0LjUwMjMgOTIuMTM4IDU0LjAwMjYgODkuOTAzIDYyLjk2NDhMODkuNzQxOCA2My42MTQzTDkwLjQxMDggNjMuNTg1Qzk3LjQyMDMgNjMuMjc5MSAxMDMuNSA2OC45OTE3IDEwMy41IDc2LjAyODNDMTAzLjUgODIuODM5NSA5Ny43NzE3IDg4LjQ5OTcgOTAuOTc3MiA4OC41SDM3Ljk1MzdDMzEuMTI3NSA4OC41MDE4IDI1LjIwMjkgODMuMTcwOSAyNC41NTkyIDc2LjM2MDRDMjMuOTE1OCA2OS41NTE4IDI4LjczNjkgNjMuMjEyNCAzNS40NDMgNjEuOTQ1M0wzNS45MjY0IDYxLjg1MzVMMzUuODQyNCA2MS4zNjkxQzM1LjAyNTYgNTYuNjIzOSAzNy4xMjU4IDUxLjcxNjggNDEuMTA1MSA0OS4wMTI3QzQ1LjA5NTEgNDYuMzAxNCA1MC40NDU5IDQ2LjE1MzcgNTQuNTc5NyA0OC42Mzk2TDU1LjAwMjYgNDguODk0NUw1NS4yNjIzIDQ4LjQ3NDZaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTg1OF84MTQ0KSIgc3Ryb2tlPSIjRTZFRkZDIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtMzswIDAiIGR1cj0iM3MiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg1OF84MTQ0IiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF84MTQ0Ij4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+",drizzle:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImRyaXp6bGUiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4Xzg1MTIpIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJDbG91ZHMiPgo8ZyBpZD0iQ2xvdWQiPgo8cGF0aCBpZD0iQ2xvdWRfMiIgZD0iTTU1LjI2MjMgNDguNDc0NkM2MC4xMjI3IDQwLjYxMTEgNzAuMjk3NSAzNy4zOCA3OC44MTUxIDQwLjk0MzRDODcuMzIxNCA0NC41MDIzIDkyLjEzOCA1NC4wMDI2IDg5LjkwMyA2Mi45NjQ4TDg5Ljc0MTggNjMuNjE0M0w5MC40MTA4IDYzLjU4NUM5Ny40MjAzIDYzLjI3OTEgMTAzLjUgNjguOTkxNyAxMDMuNSA3Ni4wMjgzQzEwMy41IDgyLjgzOTUgOTcuNzcxNyA4OC40OTk3IDkwLjk3NzIgODguNUgzNy45NTM3QzMxLjEyNzUgODguNTAxOCAyNS4yMDI5IDgzLjE3MDkgMjQuNTU5MiA3Ni4zNjA0QzIzLjkxNTggNjkuNTUxOCAyOC43MzY5IDYzLjIxMjQgMzUuNDQzIDYxLjk0NTNMMzUuOTI2NCA2MS44NTM1TDM1Ljg0MjQgNjEuMzY5MUMzNS4wMjU2IDU2LjYyMzkgMzcuMTI1OCA1MS43MTY4IDQxLjEwNTEgNDkuMDEyN0M0NS4wOTUxIDQ2LjMwMTQgNTAuNDQ1OSA0Ni4xNTM3IDU0LjU3OTcgNDguNjM5Nkw1NS4wMDI2IDQ4Ljg5NDVMNTUuMjYyMyA0OC40NzQ2WiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfODUxMikiIHN0cm9rZT0iI0U2RUZGQyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+CjwvZz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTM7MCAwIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L2c+CjwvZz4KPGcgaWQ9IlByZWNpcGl0YXRpb24iPgo8ZyBpZD0iUmFpbmRyb3BzIj4KPHBhdGggaWQ9IlJhaW5kcm9wIDEiIGQ9Ik01MiA4N1Y5MCIgc3Ryb2tlPSIjMEE1QUQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjxwYXRoIGlkPSJSYWluZHJvcCAyIiBkPSJNNjQgODdWOTAiIHN0cm9rZT0iIzBBNUFENCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC40cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuNHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IlJhaW5kcm9wIDMiIGQ9Ik03NiA4N1Y5MCIgc3Ryb2tlPSIjMEE1QUQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwLjhzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMC44cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8L2c+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE4NThfODUxMiIgeDE9IjY0LjAwMDgiIHkxPSIzOSIgeDI9IjY0LjAwMDgiIHkyPSI4OSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRjNGN0ZFIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0U2RUZGQyIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NThfODUxMiI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPg==",fog:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImZvZyIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4NThfOTM3NCkiPgo8ZyBpZD0iU2t5Ij4KPGcgaWQ9IkNsb3VkcyI+CjxnIGlkPSJDbG91ZCI+CjxwYXRoIGlkPSJDbG91ZF8yIiBkPSJNNTUuMjYyMyA0OC40NzQ2QzYwLjEyMjcgNDAuNjExMSA3MC4yOTc1IDM3LjM4IDc4LjgxNTEgNDAuOTQzNEM4Ny4zMjE0IDQ0LjUwMjMgOTIuMTM4IDU0LjAwMjYgODkuOTAzIDYyLjk2NDhMODkuNzQxOCA2My42MTQzTDkwLjQxMDggNjMuNTg1Qzk3LjQyMDMgNjMuMjc5MSAxMDMuNSA2OC45OTE3IDEwMy41IDc2LjAyODNDMTAzLjUgODIuODM5NSA5Ny43NzE3IDg4LjQ5OTcgOTAuOTc3MiA4OC41SDM3Ljk1MzdDMzEuMTI3NSA4OC41MDE4IDI1LjIwMjkgODMuMTcwOSAyNC41NTkyIDc2LjM2MDRDMjMuOTE1OCA2OS41NTE4IDI4LjczNjkgNjMuMjEyNCAzNS40NDMgNjEuOTQ1M0wzNS45MjY0IDYxLjg1MzVMMzUuODQyNCA2MS4zNjkxQzM1LjAyNTYgNTYuNjIzOSAzNy4xMjU4IDUxLjcxNjggNDEuMTA1MSA0OS4wMTI3QzQ1LjA5NTEgNDYuMzAxNCA1MC40NDU5IDQ2LjE1MzcgNTQuNTc5NyA0OC42Mzk2TDU1LjAwMjYgNDguODk0NUw1NS4yNjIzIDQ4LjQ3NDZaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTg1OF85Mzc0KSIgc3Ryb2tlPSIjRTZFRkZDIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtMzswIDAiIGR1cj0iM3MiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvZz4KPC9nPgo8ZyBpZD0iUHJlY2lwaXRhdGlvbiI+CjxwYXRoIGlkPSJMaW5lIDIiIGQ9Ik00MCA5NUg4OCIgc3Ryb2tlPSIjRTJFOEYwIiBzdHJva2Utd2lkdGg9IjMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MyAwOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9wYXRoPgo8cGF0aCBpZD0iTGluZSAxIiBkPSJNNDAgMTAzSDg4IiBzdHJva2U9IiNFMkU4RjAiIHN0cm9rZS13aWR0aD0iMyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDszIDA7MCAwIiBkdXI9IjNzIiBiZWdpbj0iMC4ycyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvcGF0aD4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg1OF85Mzc0IiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF85Mzc0Ij4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+",hail:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9ImhhaWwiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4Xzg3MTgpIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJDbG91ZHMiPgo8ZyBpZD0iQ2xvdWQiPgo8cGF0aCBpZD0iQ2xvdWRfMiIgZD0iTTU1LjI2MjMgNDguNDc0NkM2MC4xMjI3IDQwLjYxMTEgNzAuMjk3NSAzNy4zOCA3OC44MTUxIDQwLjk0MzRDODcuMzIxNCA0NC41MDIzIDkyLjEzOCA1NC4wMDI2IDg5LjkwMyA2Mi45NjQ4TDg5Ljc0MTggNjMuNjE0M0w5MC40MTA4IDYzLjU4NUM5Ny40MjAzIDYzLjI3OTEgMTAzLjUgNjguOTkxNyAxMDMuNSA3Ni4wMjgzQzEwMy41IDgyLjgzOTUgOTcuNzcxNyA4OC40OTk3IDkwLjk3NzIgODguNUgzNy45NTM3QzMxLjEyNzUgODguNTAxOCAyNS4yMDI5IDgzLjE3MDkgMjQuNTU5MiA3Ni4zNjA0QzIzLjkxNTggNjkuNTUxOCAyOC43MzY5IDYzLjIxMjQgMzUuNDQzIDYxLjk0NTNMMzUuOTI2NCA2MS44NTM1TDM1Ljg0MjQgNjEuMzY5MUMzNS4wMjU2IDU2LjYyMzkgMzcuMTI1OCA1MS43MTY4IDQxLjEwNTEgNDkuMDEyN0M0NS4wOTUxIDQ2LjMwMTQgNTAuNDQ1OSA0Ni4xNTM3IDU0LjU3OTcgNDguNjM5Nkw1NS4wMDI2IDQ4Ljg5NDVMNTUuMjYyMyA0OC40NzQ2WiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfODcxOCkiIHN0cm9rZT0iI0U2RUZGQyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+CjwvZz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTM7MCAwIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L2c+CjwvZz4KPGcgaWQ9IlByZWNpcGl0YXRpb24iPgo8ZyBpZD0iSWNlIGJhbGxzIj4KPHBhdGggaWQ9IkljZSBCYWxsIDEiIGQ9Ik01MiA4NkM1MS40MDY3IDg2IDUwLjgyNjYgODYuMTc1OSA1MC4zMzMzIDg2LjUwNTZDNDkuODM5OSA4Ni44MzUyIDQ5LjQ1NTQgODcuMzAzOCA0OS4yMjgzIDg3Ljg1MkM0OS4wMDEzIDg4LjQwMDEgNDguOTQxOSA4OS4wMDMzIDQ5LjA1NzcgODkuNTg1M0M0OS4xNzM0IDkwLjE2NzIgNDkuNDU5MSA5MC43MDE4IDQ5Ljg3ODcgOTEuMTIxM0M1MC4yOTgzIDkxLjU0MDkgNTAuODMyOSA5MS44MjY2IDUxLjQxNDggOTEuOTQyNEM1MS45OTY4IDkyLjA1ODEgNTIuNTk5OCA5MS45OTg3IDUzLjE0OCA5MS43NzE2QzUzLjY5NjEgOTEuNTQ0NiA1NC4xNjQ3IDkxLjE2MDEgNTQuNDk0NCA5MC42NjY3QzU0LjgyNCA5MC4xNzM0IDU1IDg5LjU5MzMgNTUgODlDNTUgODguMjA0NCA1NC42ODM5IDg3LjQ0MTMgNTQuMTIxMyA4Ni44Nzg3QzUzLjU1ODcgODYuMzE2MSA1Mi43OTU3IDg2IDUyIDg2WiIgZmlsbD0iIzg2QzNEQiI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjxwYXRoIGlkPSJJY2UgQmFsbCAyIiBkPSJNNjQgODZDNjMuNDA2NyA4NiA2Mi44MjY2IDg2LjE3NTkgNjIuMzMzMyA4Ni41MDU2QzYxLjgzOTkgODYuODM1MiA2MS40NTU0IDg3LjMwMzggNjEuMjI4MyA4Ny44NTJDNjEuMDAxMyA4OC40MDAxIDYwLjk0MTkgODkuMDAzMyA2MS4wNTc3IDg5LjU4NTNDNjEuMTczNCA5MC4xNjcyIDYxLjQ1OTEgOTAuNzAxOCA2MS44Nzg3IDkxLjEyMTNDNjIuMjk4MyA5MS41NDA5IDYyLjgzMjkgOTEuODI2NiA2My40MTQ4IDkxLjk0MjRDNjMuOTk2OCA5Mi4wNTgxIDY0LjU5OTggOTEuOTk4NyA2NS4xNDggOTEuNzcxNkM2NS42OTYxIDkxLjU0NDYgNjYuMTY0NyA5MS4xNjAxIDY2LjQ5NDQgOTAuNjY2N0M2Ni44MjQgOTAuMTczNCA2NyA4OS41OTMzIDY3IDg5QzY3IDg4LjIwNDQgNjYuNjgzOSA4Ny40NDEzIDY2LjEyMTMgODYuODc4N0M2NS41NTg3IDg2LjMxNjEgNjQuNzk1NyA4NiA2NCA4NloiIGZpbGw9IiM4NkMzREIiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC4zcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuM3MiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IkljZSBCYWxsIDMiIGQ9Ik03NiA4NkM3NS40MDY3IDg2IDc0LjgyNjYgODYuMTc1OSA3NC4zMzMzIDg2LjUwNTZDNzMuODM5OSA4Ni44MzUyIDczLjQ1NTQgODcuMzAzOCA3My4yMjgzIDg3Ljg1MkM3My4wMDEzIDg4LjQwMDEgNzIuOTQxOSA4OS4wMDMzIDczLjA1NzcgODkuNTg1M0M3My4xNzM0IDkwLjE2NzIgNzMuNDU5MSA5MC43MDE4IDczLjg3ODcgOTEuMTIxM0M3NC4yOTgzIDkxLjU0MDkgNzQuODMyOSA5MS44MjY2IDc1LjQxNDggOTEuOTQyNEM3NS45OTY4IDkyLjA1ODEgNzYuNTk5OCA5MS45OTg3IDc3LjE0OCA5MS43NzE2Qzc3LjY5NjEgOTEuNTQ0NiA3OC4xNjQ3IDkxLjE2MDEgNzguNDk0NCA5MC42NjY3Qzc4LjgyNCA5MC4xNzM0IDc5IDg5LjU5MzMgNzkgODlDNzkgODguMjA0NCA3OC42ODM5IDg3LjQ0MTMgNzguMTIxMyA4Ni44Nzg3Qzc3LjU1ODcgODYuMzE2MSA3Ni43OTU3IDg2IDc2IDg2WiIgZmlsbD0iIzg2QzNEQiIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwLjZzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMC42cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8L2c+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE4NThfODcxOCIgeDE9IjY0LjAwMDgiIHkxPSIzOSIgeDI9IjY0LjAwMDgiIHkyPSI4OSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRjNGN0ZFIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0U2RUZGQyIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NThfODcxOCI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPg==","not-available":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Im5vdC1hdmFpbGFibGUiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4Xzc1MzYpIj4KPGcgaWQ9IlRleHQiIGNsaXAtcGF0aD0idXJsKCNjbGlwMV8xODU4Xzc1MzYpIj4KPHBhdGggaWQ9IlRleHRfMiIgZD0iTTQ2Ljg1MzEgNjYuMTY2VjUyLjUwNEg1Mi45MjUyVjc2SDQ2Ljc1NDFMMzguNjAzMSA2Mi40MDRWNzZIMzIuNDk4MVY1Mi41MDRIMzguNjAzMUw0Ni44NTMxIDY2LjE2NlpNNjEuOTM4OCA3Nkg1NS45OTg4TDY1Ljc2NjggNTIuNTA0SDcxLjcwNjhMNjEuOTM4OCA3NlpNOTYuODkwMiA3Nkg5MC4zODkyTDg5LjA2OTIgNzEuOTc0SDgxLjE0OTJMNzkuODI5MiA3Nkg3My4zNjEyTDgxLjk0MTIgNTIuNTA0SDg4LjQ0MjJMOTYuODkwMiA3NlpNODMuNjkwMiA2NC4yNTJMODIuNjM0MiA2Ny40NTNIODcuNjE3Mkw4Ni41NjEyIDY0LjI1Mkw4NS4xMDkyIDU5LjMzNUw4My42OTAyIDY0LjI1MloiIGZpbGw9IiMyMDI5MzkiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NThfNzUzNiI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8Y2xpcFBhdGggaWQ9ImNsaXAxXzE4NThfNzUzNiI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=","partly-cloudy-day":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InBhcnRseS1jbG91ZHktZGF5IiBjbGlwLXBhdGg9InVybCgjY2xpcDBfMTg1OF84MjQxKSI+CjxnIGlkPSJTa3kiPgo8ZyBpZD0iU3VuIj4KPGNpcmNsZSBpZD0iQ29yZSIgY3g9IjM5IiBjeT0iNTEiIHI9IjguNSIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfODI0MSkiIHN0cm9rZT0iI0Y4QUYxOCIvPgo8ZyBpZD0iUmF5cyI+CjxwYXRoIGQ9Ik0zNy42ODc1IDMxLjMxMjVDMzcuNjg3NSAzMC41ODc2IDM4LjI3NTEgMzAgMzkgMzBDMzkuNzI0OSAzMCA0MC4zMTI1IDMwLjU4NzYgNDAuMzEyNSAzMS4zMTI1VjM3LjQzNzVDNDAuMzEyNSAzOC4xNjI0IDM5LjcyNDkgMzguNzUgMzkgMzguNzVDMzguMjc1MSAzOC43NSAzNy42ODc1IDM4LjE2MjQgMzcuNjg3NSAzNy40Mzc1VjMxLjMxMjVaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik01MS45OTMxIDM2LjE1MDhDNTIuNTA1NiAzNS42MzgyIDUzLjMzNjcgMzUuNjM4MiA1My44NDkyIDM2LjE1MDhDNTQuMzYxOCAzNi42NjMzIDU0LjM2MTggMzcuNDk0MyA1My44NDkyIDM4LjAwNjlMNDkuNTE4MiA0Mi4zMzc5QzQ5LjAwNTYgNDIuODUwNSA0OC4xNzQ2IDQyLjg1MDUgNDcuNjYyMSA0Mi4zMzc5QzQ3LjE0OTUgNDEuODI1NCA0Ny4xNDk1IDQwLjk5NDQgNDcuNjYyMSA0MC40ODE4TDUxLjk5MzEgMzYuMTUwOFoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTU4LjY4NzUgNDkuNjg3NUM1OS40MTI0IDQ5LjY4NzUgNjAgNTAuMjc1MSA2MCA1MUM2MCA1MS43MjQ5IDU5LjQxMjQgNTIuMzEyNSA1OC42ODc1IDUyLjMxMjVINTIuNTYyNUM1MS44Mzc2IDUyLjMxMjUgNTEuMjUgNTEuNzI0OSA1MS4yNSA1MUM1MS4yNSA1MC4yNzUxIDUxLjgzNzYgNDkuNjg3NSA1Mi41NjI1IDQ5LjY4NzVINTguNjg3NVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTUzLjg0OTIgNjMuOTkzMUM1NC4zNjE4IDY0LjUwNTcgNTQuMzYxOCA2NS4zMzY3IDUzLjg0OTIgNjUuODQ5MkM1My4zMzY3IDY2LjM2MTggNTIuNTA1NiA2Ni4zNjE4IDUxLjk5MzEgNjUuODQ5Mkw0Ny42NjIxIDYxLjUxODJDNDcuMTQ5NSA2MS4wMDU3IDQ3LjE0OTUgNjAuMTc0NiA0Ny42NjIxIDU5LjY2MjFDNDguMTc0NiA1OS4xNDk1IDQ5LjAwNTcgNTkuMTQ5NSA0OS41MTgyIDU5LjY2MjFMNTMuODQ5MiA2My45OTMxWiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNMzcuNjg3NSA2NC41NjI1QzM3LjY4NzUgNjMuODM3NiAzOC4yNzUxIDYzLjI1IDM5IDYzLjI1QzM5LjcyNDkgNjMuMjUgNDAuMzEyNSA2My44Mzc2IDQwLjMxMjUgNjQuNTYyNVY3MC42ODc1QzQwLjMxMjUgNzEuNDEyNCAzOS43MjQ5IDcyIDM5IDcyQzM4LjI3NTEgNzIgMzcuNjg3NSA3MS40MTI0IDM3LjY4NzUgNzAuNjg3NVY2NC41NjI1WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNMjguNDgxOCA1OS42NjIxQzI4Ljk5NDMgNTkuMTQ5NSAyOS44MjU0IDU5LjE0OTUgMzAuMzM3OSA1OS42NjIxQzMwLjg1MDUgNjAuMTc0NiAzMC44NTA1IDYxLjAwNTYgMzAuMzM3OSA2MS41MTgyTDI2LjAwNjkgNjUuODQ5MkMyNS40OTQzIDY2LjM2MTggMjQuNjYzMyA2Ni4zNjE4IDI0LjE1MDggNjUuODQ5MkMyMy42MzgyIDY1LjMzNjcgMjMuNjM4MiA2NC41MDU2IDI0LjE1MDggNjMuOTkzMUwyOC40ODE4IDU5LjY2MjFaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik0yNS40Mzc1IDQ5LjY4NzVDMjYuMTYyNCA0OS42ODc1IDI2Ljc1IDUwLjI3NTEgMjYuNzUgNTFDMjYuNzUgNTEuNzI0OSAyNi4xNjI0IDUyLjMxMjUgMjUuNDM3NSA1Mi4zMTI1SDE5LjMxMjVDMTguNTg3NiA1Mi4zMTI1IDE4IDUxLjcyNDkgMTggNTFDMTggNTAuMjc1MSAxOC41ODc2IDQ5LjY4NzUgMTkuMzEyNSA0OS42ODc1SDI1LjQzNzVaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik0zMC4zMzc5IDQwLjQ4MThDMzAuODUwNSA0MC45OTQ0IDMwLjg1MDUgNDEuODI1NCAzMC4zMzc5IDQyLjMzNzlDMjkuODI1NCA0Mi44NTA1IDI4Ljk5NDQgNDIuODUwNSAyOC40ODE4IDQyLjMzNzlMMjQuMTUwOCAzOC4wMDY5QzIzLjYzODIgMzcuNDk0NCAyMy42MzgyIDM2LjY2MzMgMjQuMTUwOCAzNi4xNTA4QzI0LjY2MzMgMzUuNjM4MiAyNS40OTQ0IDM1LjYzODIgMjYuMDA2OSAzNi4xNTA4TDMwLjMzNzkgNDAuNDgxOFoiIGZpbGw9IiNGOEFGMTgiLz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJyb3RhdGUiIHZhbHVlcz0iMCAzOS4wIDUxLjA7MzYwIDM5LjAgNTEuMCIgZHVyPSI2cyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIvPjwvZz4KPC9nPgo8ZyBpZD0iQ2xvdWRzIj4KPGcgaWQ9IkNsb3VkIj4KPHBhdGggaWQ9IkNsb3VkXzIiIGQ9Ik01NS4yNjIzIDQ4LjQ3NDZDNjAuMTIyNyA0MC42MTExIDcwLjI5NzUgMzcuMzggNzguODE1MSA0MC45NDM0Qzg3LjMyMTQgNDQuNTAyMyA5Mi4xMzggNTQuMDAyNiA4OS45MDMgNjIuOTY0OEw4OS43NDE4IDYzLjYxNDNMOTAuNDEwOCA2My41ODVDOTcuNDIwMyA2My4yNzkxIDEwMy41IDY4Ljk5MTcgMTAzLjUgNzYuMDI4M0MxMDMuNSA4Mi44Mzk1IDk3Ljc3MTcgODguNDk5NyA5MC45NzcyIDg4LjVIMzcuOTUzN0MzMS4xMjc1IDg4LjUwMTggMjUuMjAyOSA4My4xNzA5IDI0LjU1OTIgNzYuMzYwNEMyMy45MTU4IDY5LjU1MTggMjguNzM2OSA2My4yMTI0IDM1LjQ0MyA2MS45NDUzTDM1LjkyNjQgNjEuODUzNUwzNS44NDI0IDYxLjM2OTFDMzUuMDI1NiA1Ni42MjM5IDM3LjEyNTggNTEuNzE2OCA0MS4xMDUxIDQ5LjAxMjdDNDUuMDk1MSA0Ni4zMDE0IDUwLjQ0NTkgNDYuMTUzNyA1NC41Nzk3IDQ4LjYzOTZMNTUuMDAyNiA0OC44OTQ1TDU1LjI2MjMgNDguNDc0NloiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8xODU4XzgyNDEpIiBzdHJva2U9IiNFNkVGRkMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIvPgo8L2c+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0zOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9nPgo8L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODU4XzgyNDEiIHgxPSIzOSIgeTE9IjQyIiB4Mj0iMzkiIHkyPSI2MCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRkJCRjI0Ii8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0Y4QUYxOCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MV9saW5lYXJfMTg1OF84MjQxIiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF84MjQxIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+","partly-cloudy-night":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InBhcnRseS1jbG91ZHktbmlnaHQiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4XzgyNTIpIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJNb29uIj4KPHBhdGggaWQ9Ik1vb25fMiIgZD0iTTM1LjExNTIgMzQuNTk0N0MzMy4zNzc3IDQzLjE2MjUgNDAuNzUzMiA1MS4yMTQxIDQ5LjMxMzUgNTAuNzgzMkM0Ny42NzMyIDU1LjgzMzggNDIuODg5MSA1OS40OTk5IDM3LjIxNzggNTkuNUMzMC4xODggNTkuNSAyNC41MDAyIDUzLjg3ODYgMjQuNSA0Ni45NTlDMjQuNSA0MC43NDUxIDI5LjA4NzkgMzUuNTgzOCAzNS4xMTUyIDM0LjU5NDdaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTg1OF84MjUyKSIgc3Ryb2tlPSIjNzJCOUQ1IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJyb3RhdGUiIHZhbHVlcz0iLTYgMzYuOSA0Ny4wOzYgMzYuOSA0Ny4wOy02IDM2LjkgNDcuMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9nPgo8ZyBpZD0iQ2xvdWRzIj4KPGcgaWQ9IkNsb3VkIj4KPHBhdGggaWQ9IkNsb3VkXzIiIGQ9Ik01NS4yNjIzIDQ4LjQ3NDZDNjAuMTIyNyA0MC42MTExIDcwLjI5NzUgMzcuMzggNzguODE1MSA0MC45NDM0Qzg3LjMyMTQgNDQuNTAyMyA5Mi4xMzggNTQuMDAyNiA4OS45MDMgNjIuOTY0OEw4OS43NDE4IDYzLjYxNDNMOTAuNDEwOCA2My41ODVDOTcuNDIwMyA2My4yNzkxIDEwMy41IDY4Ljk5MTcgMTAzLjUgNzYuMDI4M0MxMDMuNSA4Mi44Mzk1IDk3Ljc3MTcgODguNDk5NyA5MC45NzcyIDg4LjVIMzcuOTUzN0MzMS4xMjc1IDg4LjUwMTggMjUuMjAyOSA4My4xNzA5IDI0LjU1OTIgNzYuMzYwNEMyMy45MTU4IDY5LjU1MTggMjguNzM2OSA2My4yMTI0IDM1LjQ0MyA2MS45NDUzTDM1LjkyNjQgNjEuODUzNUwzNS44NDI0IDYxLjM2OTFDMzUuMDI1NiA1Ni42MjM5IDM3LjEyNTggNTEuNzE2OCA0MS4xMDUxIDQ5LjAxMjdDNDUuMDk1MSA0Ni4zMDE0IDUwLjQ0NTkgNDYuMTUzNyA1NC41Nzk3IDQ4LjYzOTZMNTUuMDAyNiA0OC44OTQ1TDU1LjI2MjMgNDguNDc0NloiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8xODU4XzgyNTIpIiBzdHJva2U9IiNFNkVGRkMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIvPgo8L2c+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0zOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9nPgo8L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODU4XzgyNTIiIHgxPSIzNyIgeTE9IjM0IiB4Mj0iMzciIHkyPSI2MCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjODZDM0RCIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzcyQjlENSIvPgo8L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MV9saW5lYXJfMTg1OF84MjUyIiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF84MjUyIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+","pressure-high":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InByZXNzdXJlLWhpZ2giPgo8ZyBpZD0iQXJyb3dzIj4KPHBhdGggaWQ9IkFycm93IDMiIGQ9Ik03MC42Njc4IDc2Ljk5NzRDNzAuMzE3NSA3Ni45OTkxIDY5Ljk4IDc2Ljg1OTkgNjkuNzI1MyA3Ni42MDg2TDY0LjAwMTIgNzAuOTE2Mkw1OC4yNzYxIDc2LjYxMTRDNTguMDIwNCA3Ni44NjEyIDU3LjY4MzQgNzcuMDAwMiA1Ny4zMzMzIDc3LjAwMDJDNTYuOTgzMiA3Ny4wMDAyIDU2LjY0NjIgNzYuODYxMiA1Ni4zOTA1IDc2LjYxMTRDNTYuMjY3MyA3Ni40OTE0IDU2LjE2OSA3Ni4zNDYzIDU2LjEwMTkgNzYuMTg0OUM1Ni4wMzQ3IDc2LjAyMzYgNTYgNzUuODQ5NSA1NiA3NS42NzM1QzU2IDc1LjQ5NzYgNTYuMDM0NyA3NS4zMjM1IDU2LjEwMTkgNzUuMTYyMkM1Ni4xNjkgNzUuMDAwOCA1Ni4yNjczIDc0Ljg1NTYgNTYuMzkwNSA3NC43MzU3TDYzLjA1NzEgNjguMTAzMkM2My4zMTI4IDY3Ljg1MzQgNjMuNjQ5OSA2Ny43MTQ0IDY0IDY3LjcxNDRDNjQuMzUwMSA2Ny43MTQ0IDY0LjY4NzEgNjcuODUzNCA2NC45NDI4IDY4LjEwMzJMNzEuNjA5NCA3NC43MzU3QzcxLjczMjcgNzQuODU1NiA3MS44MzA5IDc1LjAwMDggNzEuODk4MSA3NS4xNjIyQzcxLjk2NTMgNzUuMzIzNSA3MS45OTk5IDc1LjQ5NzYgNzEuOTk5OSA3NS42NzM1QzcxLjk5OTkgNzUuODQ5NSA3MS45NjUzIDc2LjAyMzYgNzEuODk4MSA3Ni4xODQ5QzcxLjgzMDkgNzYuMzQ2MyA3MS43MzI3IDc2LjQ5MTQgNzEuNjA5NCA3Ni42MTE0QzcxLjM1NDYgNzYuODYxNSA3MS4wMTc1IDc2Ljk5OTYgNzAuNjY3OCA3Ni45OTc0WiIgZmlsbD0iI0VGNDQ0NCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTQ7MCAwIiBkdXI9IjJzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L3BhdGg+CjxwYXRoIGlkPSJBcnJvdyAyIiBkPSJNNzAuNjY3OCA2OC42NDAyQzcwLjMxNzUgNjguNjQyIDY5Ljk4IDY4LjUwMjcgNjkuNzI1MyA2OC4yNTE0TDY0LjAwMTIgNjIuNTU5TDU4LjI3NjEgNjguMjU0MkM1OC4wMjA0IDY4LjUwNDEgNTcuNjgzNCA2OC42NDMxIDU3LjMzMzMgNjguNjQzMUM1Ni45ODMyIDY4LjY0MzEgNTYuNjQ2MiA2OC41MDQxIDU2LjM5MDUgNjguMjU0MkM1Ni4yNjczIDY4LjEzNDIgNTYuMTY5IDY3Ljk4OTEgNTYuMTAxOSA2Ny44Mjc3QzU2LjAzNDcgNjcuNjY2NCA1NiA2Ny40OTIzIDU2IDY3LjMxNjRDNTYgNjcuMTQwNCA1Ni4wMzQ3IDY2Ljk2NjMgNTYuMTAxOSA2Ni44MDVDNTYuMTY5IDY2LjY0MzcgNTYuMjY3MyA2Ni40OTg1IDU2LjM5MDUgNjYuMzc4NUw2My4wNTcxIDU5Ljc0NkM2My4zMTI4IDU5LjQ5NjIgNjMuNjQ5OSA1OS4zNTcyIDY0IDU5LjM1NzJDNjQuMzUwMSA1OS4zNTcyIDY0LjY4NzEgNTkuNDk2MiA2NC45NDI4IDU5Ljc0Nkw3MS42MDk0IDY2LjM3ODVDNzEuNzMyNyA2Ni40OTg1IDcxLjgzMDkgNjYuNjQzNyA3MS44OTgxIDY2LjgwNUM3MS45NjUzIDY2Ljk2NjMgNzEuOTk5OSA2Ny4xNDA0IDcxLjk5OTkgNjcuMzE2NEM3MS45OTk5IDY3LjQ5MjMgNzEuOTY1MyA2Ny42NjY0IDcxLjg5ODEgNjcuODI3N0M3MS44MzA5IDY3Ljk4OTEgNzEuNzMyNyA2OC4xMzQyIDcxLjYwOTQgNjguMjU0MkM3MS4zNTQ2IDY4LjUwNDMgNzEuMDE3NSA2OC42NDI1IDcwLjY2NzggNjguNjQwMloiIGZpbGw9IiNFRjQ0NDQiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC00OzAgMCIgZHVyPSIycyIgYmVnaW49IjAuM3MiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L3BhdGg+CjxwYXRoIGlkPSJBcnJvdyAxIiBkPSJNNzAuNjY3OCA2MC4yODNDNzAuMzE3NSA2MC4yODQ4IDY5Ljk4IDYwLjE0NTYgNjkuNzI1MyA1OS44OTQzTDY0LjAwMTIgNTQuMjAxOEw1OC4yNzYxIDU5Ljg5N0M1OC4wMjA0IDYwLjE0NjkgNTcuNjgzNCA2MC4yODU5IDU3LjMzMzMgNjAuMjg1OUM1Ni45ODMyIDYwLjI4NTkgNTYuNjQ2MiA2MC4xNDY5IDU2LjM5MDUgNTkuODk3QzU2LjI2NzMgNTkuNzc3MSA1Ni4xNjkgNTkuNjMxOSA1Ni4xMDE5IDU5LjQ3MDZDNTYuMDM0NyA1OS4zMDkyIDU2IDU5LjEzNTEgNTYgNTguOTU5MkM1NiA1OC43ODMyIDU2LjAzNDcgNTguNjA5MiA1Ni4xMDE5IDU4LjQ0NzhDNTYuMTY5IDU4LjI4NjUgNTYuMjY3MyA1OC4xNDEzIDU2LjM5MDUgNTguMDIxM0w2My4wNTcxIDUxLjM4ODlDNjMuMzEyOCA1MS4xMzkgNjMuNjQ5OSA1MSA2NCA1MUM2NC4zNTAxIDUxIDY0LjY4NzEgNTEuMTM5IDY0Ljk0MjggNTEuMzg4OUw3MS42MDk0IDU4LjAyMTNDNzEuNzMyNyA1OC4xNDEzIDcxLjgzMDkgNTguMjg2NSA3MS44OTgxIDU4LjQ0NzhDNzEuOTY1MyA1OC42MDkyIDcxLjk5OTkgNTguNzgzMiA3MS45OTk5IDU4Ljk1OTJDNzEuOTk5OSA1OS4xMzUxIDcxLjk2NTMgNTkuMzA5MiA3MS44OTgxIDU5LjQ3MDZDNzEuODMwOSA1OS42MzE5IDcxLjczMjcgNTkuNzc3MSA3MS42MDk0IDU5Ljg5N0M3MS4zNTQ2IDYwLjE0NzEgNzEuMDE3NSA2MC4yODUzIDcwLjY2NzggNjAuMjgzWiIgZmlsbD0iI0VGNDQ0NCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTQ7MCAwIiBkdXI9IjJzIiBiZWdpbj0iMC42cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvcGF0aD4KPC9nPgo8L2c+Cjwvc3ZnPg==",rain:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InJhaW4iIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4XzgzNzApIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJDbG91ZHMiPgo8ZyBpZD0iQ2xvdWQiPgo8cGF0aCBpZD0iQ2xvdWRfMiIgZD0iTTU1LjI2MjMgNDguNDc0NkM2MC4xMjI3IDQwLjYxMTEgNzAuMjk3NSAzNy4zOCA3OC44MTUxIDQwLjk0MzRDODcuMzIxNCA0NC41MDIzIDkyLjEzOCA1NC4wMDI2IDg5LjkwMyA2Mi45NjQ4TDg5Ljc0MTggNjMuNjE0M0w5MC40MTA4IDYzLjU4NUM5Ny40MjAzIDYzLjI3OTEgMTAzLjUgNjguOTkxNyAxMDMuNSA3Ni4wMjgzQzEwMy41IDgyLjgzOTUgOTcuNzcxNyA4OC40OTk3IDkwLjk3NzIgODguNUgzNy45NTM3QzMxLjEyNzUgODguNTAxOCAyNS4yMDI5IDgzLjE3MDkgMjQuNTU5MiA3Ni4zNjA0QzIzLjkxNTggNjkuNTUxOCAyOC43MzY5IDYzLjIxMjQgMzUuNDQzIDYxLjk0NTNMMzUuOTI2NCA2MS44NTM1TDM1Ljg0MjQgNjEuMzY5MUMzNS4wMjU2IDU2LjYyMzkgMzcuMTI1OCA1MS43MTY4IDQxLjEwNTEgNDkuMDEyN0M0NS4wOTUxIDQ2LjMwMTQgNTAuNDQ1OSA0Ni4xNTM3IDU0LjU3OTcgNDguNjM5Nkw1NS4wMDI2IDQ4Ljg5NDVMNTUuMjYyMyA0OC40NzQ2WiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfODM3MCkiIHN0cm9rZT0iI0U2RUZGQyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+CjwvZz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTM7MCAwIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L2c+CjwvZz4KPGcgaWQ9IlByZWNpcGl0YXRpb24iPgo8ZyBpZD0iUmFpbmRyb3BzIj4KPHBhdGggaWQ9IlJhaW5kcm9wIDEiIGQ9Ik01MiA4M1Y5NSIgc3Ryb2tlPSIjMEE1QUQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjxwYXRoIGlkPSJSYWluZHJvcCAyIiBkPSJNNjQgODNWOTUiIHN0cm9rZT0iIzBBNUFENCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC40cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuNHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IlJhaW5kcm9wIDMiIGQ9Ik03NiA4M1Y5NSIgc3Ryb2tlPSIjMEE1QUQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwLjhzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMC44cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8L2c+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE4NThfODM3MCIgeDE9IjY0LjAwMDgiIHkxPSIzOSIgeDI9IjY0LjAwMDgiIHkyPSI4OSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRjNGN0ZFIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0U2RUZGQyIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NThfODM3MCI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPg==",raindrop:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InJhaW5kcm9wIj4KPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjQuNSw2NC4yKSI+PGcgaWQ9IlJhaW5kcm9wIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNjQuNSwtNjQuMikiPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNNjQuNSAzNC45MDcyQzcwLjI1MTggNDMuNjE0MiA3NC45NjEzIDUwLjcwNDYgNzguMjU4OCA1Ni45NTUxQzgxLjYzMzkgNjMuMzUyNyA4My41IDY4LjgxNzggODMuNSA3NC4xNzQ4QzgzLjUgODQuODU2NSA3NC45ODk4IDkzLjUgNjQuNSA5My41QzU0LjAxMDYgOTMuNSA0NS41IDg0LjgzMiA0NS41IDc0LjE3NDhDNDUuNSA2OC44MzA1IDQ3LjM2NiA2My4zNzE1IDUwLjc0MTIgNTYuOTczNkM1NC4wMzg4IDUwLjcyMyA1OC43NDgxIDQzLjYyNjMgNjQuNSAzNC45MDcyWiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfMjM0KSIgc3Ryb2tlPSIjMUQ0RUQ4IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0ic2NhbGUiIHZhbHVlcz0iMSAxOzEuMSAxLjE7MSAxIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiIGFkZGl0aXZlPSJzdW0iLz48L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODU4XzIzNCIgeDE9IjY0LjUiIHkxPSIzNCIgeDI9IjY0LjUiIHkyPSI5NCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjMjU2M0VCIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFENEVEOCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+Cjwvc3ZnPg==",raindrops:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InJhaW5kcm9wcyI+CjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDU0LjUsNjQuMikiPjxnIGlkPSJSYWluZHJvcCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTU0LjUsLTY0LjIpIj4KPHBhdGggaWQ9IlZlY3RvciIgZD0iTTU0LjUgMzQuOTA3MkM2MC4yNTE4IDQzLjYxNDIgNjQuOTYxMyA1MC43MDQ2IDY4LjI1ODggNTYuOTU1MUM3MS42MzM5IDYzLjM1MjcgNzMuNSA2OC44MTc4IDczLjUgNzQuMTc0OEM3My41IDg0Ljg1NjUgNjQuOTg5OCA5My41IDU0LjUgOTMuNUM0NC4wMTA2IDkzLjUgMzUuNSA4NC44MzIgMzUuNSA3NC4xNzQ4QzM1LjUgNjguODMwNSAzNy4zNjYgNjMuMzcxNSA0MC43NDEyIDU2Ljk3MzZDNDQuMDM4OCA1MC43MjMgNDguNzQ4MSA0My42MjYzIDU0LjUgMzQuOTA3MloiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODU4XzI1NCkiIHN0cm9rZT0iIzFENEVEOCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+CjwvZz48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InNjYWxlIiB2YWx1ZXM9IjEgMTsxLjEgMS4xOzEgMSIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIiBhZGRpdGl2ZT0ic3VtIi8+PC9nPgo8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3NC41LDY0LjIpIj48ZyBpZD0iUmFpbmRyb3BfMiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTc0LjUsLTY0LjIpIj4KPHBhdGggaWQ9IlZlY3Rvcl8yIiBkPSJNNzQuNSAzNC45MDcyQzgwLjI1MTggNDMuNjE0MiA4NC45NjEzIDUwLjcwNDYgODguMjU4OCA1Ni45NTUxQzkxLjYzMzkgNjMuMzUyNyA5My41IDY4LjgxNzggOTMuNSA3NC4xNzQ4QzkzLjUgODQuODU2NSA4NC45ODk4IDkzLjUgNzQuNSA5My41QzY0LjAxMDYgOTMuNSA1NS41IDg0LjgzMiA1NS41IDc0LjE3NDhDNTUuNSA2OC44MzA1IDU3LjM2NiA2My4zNzE1IDYwLjc0MTIgNTYuOTczNkM2NC4wMzg4IDUwLjcyMyA2OC43NDgxIDQzLjYyNjMgNzQuNSAzNC45MDcyWiIgZmlsbD0idXJsKCNwYWludDFfbGluZWFyXzE4NThfMjU0KSIgc3Ryb2tlPSIjMUQ0RUQ4IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0ic2NhbGUiIHZhbHVlcz0iMSAxOzEuMSAxLjE7MSAxIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiIGFkZGl0aXZlPSJzdW0iLz48L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODU4XzI1NCIgeDE9IjU0LjUiIHkxPSIzNCIgeDI9IjU0LjUiIHkyPSI5NCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjMjU2M0VCIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzFENEVEOCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MV9saW5lYXJfMTg1OF8yNTQiIHgxPSI3NC41IiB5MT0iMzQiIHgyPSI3NC41IiB5Mj0iOTQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iIzI1NjNFQiIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxRDRFRDgiLz4KPC9saW5lYXJHcmFkaWVudD4KPC9kZWZzPgo8L3N2Zz4=",sleet:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InNsZWV0IiBjbGlwLXBhdGg9InVybCgjY2xpcDBfMTg1OF85MDkwKSI+CjxnIGlkPSJTa3kiPgo8ZyBpZD0iQ2xvdWRzIj4KPGcgaWQ9IkNsb3VkIj4KPHBhdGggaWQ9IkNsb3VkXzIiIGQ9Ik01NS4yNjIzIDQ4LjQ3NDZDNjAuMTIyNyA0MC42MTExIDcwLjI5NzUgMzcuMzggNzguODE1MSA0MC45NDM0Qzg3LjMyMTQgNDQuNTAyMyA5Mi4xMzggNTQuMDAyNiA4OS45MDMgNjIuOTY0OEw4OS43NDE4IDYzLjYxNDNMOTAuNDEwOCA2My41ODVDOTcuNDIwMyA2My4yNzkxIDEwMy41IDY4Ljk5MTcgMTAzLjUgNzYuMDI4M0MxMDMuNSA4Mi44Mzk1IDk3Ljc3MTcgODguNDk5NyA5MC45NzcyIDg4LjVIMzcuOTUzN0MzMS4xMjc1IDg4LjUwMTggMjUuMjAyOSA4My4xNzA5IDI0LjU1OTIgNzYuMzYwNEMyMy45MTU4IDY5LjU1MTggMjguNzM2OSA2My4yMTI0IDM1LjQ0MyA2MS45NDUzTDM1LjkyNjQgNjEuODUzNUwzNS44NDI0IDYxLjM2OTFDMzUuMDI1NiA1Ni42MjM5IDM3LjEyNTggNTEuNzE2OCA0MS4xMDUxIDQ5LjAxMjdDNDUuMDk1MSA0Ni4zMDE0IDUwLjQ0NTkgNDYuMTUzNyA1NC41Nzk3IDQ4LjYzOTZMNTUuMDAyNiA0OC44OTQ1TDU1LjI2MjMgNDguNDc0NloiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODU4XzkwOTApIiBzdHJva2U9IiNFNkVGRkMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIvPgo8L2c+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0zOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9nPgo8L2c+CjxnIGlkPSJQcmVjaXBpdGF0aW9uIj4KPGcgaWQ9IlNub3dmbGFrZXMiPgo8cGF0aCBpZD0iU25vd2ZsYWtlIDEiIGQ9Ik01Mi41NzgxIDkwLjM2Nkw1MS4zNzM1IDg5LjY3NzVDNTEuNDc5NCA4OS4yMzI2IDUxLjQ3ODYgODguNzY4NyA1MS4zNzA4IDg4LjMyNDFMNTIuNTc4MSA4Ny42MzQ1QzUyLjY3MzggODcuNTgwNSA1Mi43NTc3IDg3LjUwNzkgNTIuODI1MiA4Ny40MjFDNTIuODkyNiA4Ny4zMzQyIDUyLjk0MjMgODcuMjM0NyA1Mi45NzExIDg3LjEyODRDNTIuOTk5OCA4Ny4wMjIxIDUzLjAwNzEgODYuOTExMiA1Mi45OTI2IDg2LjgwMkM1Mi45NzgyIDg2LjY5MjggNTIuOTQyMiA4Ni41ODc2IDUyLjg4NjggODYuNDkyNkM1Mi43NzMyIDg2LjI5OTggNTIuNTg4NiA4Ni4xNTk3IDUyLjM3MjggODYuMTAyNUM1Mi4xNTcgODYuMDQ1MiA1MS45Mjc2IDg2LjA3NTQgNTEuNzMzOSA4Ni4xODY2TDUwLjUyNzggODYuODc2M0M1MC4xOTMxIDg2LjU1ODYgNDkuNzg2OCA4Ni4zMjY0IDQ5LjM0MzcgODYuMTk5NVY4NC44MjAyQzQ5LjMzNjggODQuNjAwMyA0OS4yNDUgODQuMzkxOCA0OS4wODc1IDg0LjIzODdDNDguOTMgODQuMDg1NiA0OC43MTkyIDg0IDQ4LjQ5OTggODRDNDguMjgwNSA4NCA0OC4wNjk5IDg0LjA4NTYgNDcuOTEyNCA4NC4yMzg3QzQ3Ljc1NDggODQuMzkxOCA0Ny42NjI4IDg0LjYwMDMgNDcuNjU2IDg0LjgyMDJWODYuMTk5NUM0Ny4yMTQgODYuMzI4OSA0Ni44MDgxIDg2LjU1OTggNDYuNDcwNiA4Ni44NzRMNDUuMjY2MiA4Ni4xODUzQzQ1LjA3MjQgODYuMDc0MiA0NC44NDI4IDg2LjA0NCA0NC42MjcgODYuMTAxM0M0NC40MTEzIDg2LjE1ODUgNDQuMjI2NyA4Ni4yOTg2IDQ0LjExMyA4Ni40OTEzQzQ0LjA1NzYgODYuNTg2NCA0NC4wMjE3IDg2LjY5MTYgNDQuMDA3MiA4Ni44MDA3QzQzLjk5MjggODYuOTA5OSA0NCA4Ny4wMjA5IDQ0LjAyODggODcuMTI3MUM0NC4wNTc1IDg3LjIzMzQgNDQuMTA3MiA4Ny4zMzI5IDQ0LjE3NDcgODcuNDE5OEM0NC4yNDIxIDg3LjUwNjcgNDQuMzI2IDg3LjU3OTIgNDQuNDIxNyA4Ny42MzMyTDQ1LjYyNjQgODguMzIxNkM0NS41MjA0IDg4Ljc2NjYgNDUuNTIxMyA4OS4yMzA1IDQ1LjYyOSA4OS42NzVMNDQuNDIxNyA5MC4zNjQ3QzQ0LjMyNiA5MC40MTg3IDQ0LjI0MjEgOTAuNDkxMiA0NC4xNzQ3IDkwLjU3ODFDNDQuMTA3MiA5MC42NjUgNDQuMDU3NSA5MC43NjQ1IDQ0LjAyODggOTAuODcwOEM0NCA5MC45NzcxIDQzLjk5MjggOTEuMDg4IDQ0LjAwNzIgOTEuMTk3MkM0NC4wMjE3IDkxLjMwNjMgNDQuMDU3NiA5MS40MTE1IDQ0LjExMyA5MS41MDY2QzQ0LjIyNjcgOTEuNjk5MiA0NC40MTEzIDkxLjgzOTIgNDQuNjI3IDkxLjg5NjVDNDQuODQyOCA5MS45NTM3IDQ1LjA3MjQgOTEuOTIzNiA0NS4yNjYyIDkxLjgxMjZMNDYuNDcyMSA5MS4xMjI5QzQ2LjgwNjMgOTEuNDQwOSA0Ny4yMTI4IDkxLjY3MjYgNDcuNjU2MiA5MS43OTc5VjkzLjE3OThDNDcuNjYzMSA5My4zOTk3IDQ3Ljc1NSA5My42MDgyIDQ3LjkxMjYgOTMuNzYxM0M0OC4wNzAxIDkzLjkxNDQgNDguMjgwNyA5NCA0OC41IDk0QzQ4LjcxOTQgOTQgNDguOTMwMiA5My45MTQ0IDQ5LjA4NzcgOTMuNzYxM0M0OS4yNDUyIDkzLjYwODIgNDkuMzM3IDkzLjM5OTcgNDkuMzQzOSA5My4xNzk4VjkxLjc5NzVDNDkuNzg1MyA5MS42NjgzIDUwLjE5MDcgOTEuNDM3OCA1MC41Mjc4IDkxLjEyNDJMNTEuNzM0MSA5MS44MTM4QzUxLjkyNzggOTEuOTI0OCA1Mi4xNTczIDkxLjk1NSA1Mi4zNzMgOTEuODk3N0M1Mi41ODg4IDkxLjg0MDUgNTIuNzczMyA5MS43MDA1IDUyLjg4NyA5MS41MDc5QzUyLjk0MjQgOTEuNDEyOCA1Mi45Nzg0IDkxLjMwNzYgNTIuOTkyOCA5MS4xOTg0QzUzLjAwNzMgOTEuMDg5MiA1Mi45OTk4IDkwLjk3ODMgNTIuOTcxMSA5MC44NzJDNTIuOTQyMyA5MC43NjU3IDUyLjg5MjkgOTAuNjY2MiA1Mi44MjU0IDkwLjU3OTNDNTIuNzU3OSA5MC40OTI1IDUyLjY3MzggOTAuNDE5OSA1Mi41NzgxIDkwLjM2NlpNNDcuODY2NCA5MC4wODYxQzQ3LjcyMjkgOTAuMDA1IDQ3LjU5NjggODkuODk2MSA0Ny40OTU2IDg5Ljc2NTdDNDcuMzk0NCA4OS42MzUzIDQ3LjMyMDIgODkuNDg2IDQ3LjI3NzEgODkuMzI2NkM0Ny4yMzM5IDg5LjE2NzEgNDcuMjIyOCA4OS4wMDA3IDQ3LjI0NDMgODguODM2OUM0Ny4yNjU4IDg4LjY3MzEgNDcuMzE5NyA4OC41MTUyIDQ3LjQwMjYgODguMzcyNEM0Ny41NzM1IDg4LjA4NCA0Ny44NTAzIDg3Ljg3NDMgNDguMTczNiA4Ny43ODgzQzQ4LjQ5NyA4Ny43MDIzIDQ4Ljg0MTEgODcuNzQ3IDQ5LjEzMjEgODcuOTEyNkM0OS4yNzU2IDg3Ljk5MzggNDkuNDAxNiA4OC4xMDI3IDQ5LjUwMjggODguMjMzMUM0OS42MDQgODguMzYzNSA0OS42NzgyIDg4LjUxMjcgNDkuNzIxNCA4OC42NzIyQzQ5Ljc2NDUgODguODMxNiA0OS43NzU3IDg4Ljk5ODEgNDkuNzU0MSA4OS4xNjE5QzQ5LjczMjYgODkuMzI1NyA0OS42Nzg3IDg5LjQ4MzYgNDkuNTk1OCA4OS42MjYzQzQ5LjQyNSA4OS45MTQ5IDQ5LjE0ODIgOTAuMTI0NyA0OC44MjQ4IDkwLjIxMDhDNDguNTAxNCA5MC4yOTY5IDQ4LjE1NzQgOTAuMjUyMyA0Ny44NjY0IDkwLjA4NjdWOTAuMDg2MVoiIGZpbGw9IiM4NkMzREIiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC4ycyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuMnMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IlNub3dmbGFrZSAyIiBkPSJNNjcuNTc4MSA5MC4zNjZMNjYuMzczNSA4OS42Nzc1QzY2LjQ3OTQgODkuMjMyNiA2Ni40Nzg2IDg4Ljc2ODcgNjYuMzcwOCA4OC4zMjQxTDY3LjU3ODEgODcuNjM0NUM2Ny42NzM4IDg3LjU4MDUgNjcuNzU3NyA4Ny41MDc5IDY3LjgyNTIgODcuNDIxQzY3Ljg5MjYgODcuMzM0MiA2Ny45NDIzIDg3LjIzNDcgNjcuOTcxMSA4Ny4xMjg0QzY3Ljk5OTggODcuMDIyMSA2OC4wMDcxIDg2LjkxMTIgNjcuOTkyNiA4Ni44MDJDNjcuOTc4MiA4Ni42OTI4IDY3Ljk0MjIgODYuNTg3NiA2Ny44ODY4IDg2LjQ5MjZDNjcuNzczMiA4Ni4yOTk4IDY3LjU4ODYgODYuMTU5NyA2Ny4zNzI4IDg2LjEwMjVDNjcuMTU3IDg2LjA0NTIgNjYuOTI3NiA4Ni4wNzU0IDY2LjczMzkgODYuMTg2Nkw2NS41Mjc4IDg2Ljg3NjNDNjUuMTkzMSA4Ni41NTg2IDY0Ljc4NjggODYuMzI2NCA2NC4zNDM3IDg2LjE5OTVWODQuODIwMkM2NC4zMzY4IDg0LjYwMDMgNjQuMjQ1IDg0LjM5MTggNjQuMDg3NSA4NC4yMzg3QzYzLjkzIDg0LjA4NTYgNjMuNzE5MiA4NCA2My40OTk4IDg0QzYzLjI4MDUgODQgNjMuMDY5OSA4NC4wODU2IDYyLjkxMjQgODQuMjM4N0M2Mi43NTQ4IDg0LjM5MTggNjIuNjYyOCA4NC42MDAzIDYyLjY1NiA4NC44MjAyVjg2LjE5OTVDNjIuMjE0IDg2LjMyODkgNjEuODA4MSA4Ni41NTk4IDYxLjQ3MDYgODYuODc0TDYwLjI2NjIgODYuMTg1M0M2MC4wNzI0IDg2LjA3NDIgNTkuODQyOCA4Ni4wNDQgNTkuNjI3IDg2LjEwMTNDNTkuNDExMyA4Ni4xNTg1IDU5LjIyNjcgODYuMjk4NiA1OS4xMTMgODYuNDkxM0M1OS4wNTc2IDg2LjU4NjQgNTkuMDIxNyA4Ni42OTE2IDU5LjAwNzIgODYuODAwN0M1OC45OTI4IDg2LjkwOTkgNTkgODcuMDIwOSA1OS4wMjg4IDg3LjEyNzFDNTkuMDU3NSA4Ny4yMzM0IDU5LjEwNzIgODcuMzMyOSA1OS4xNzQ3IDg3LjQxOThDNTkuMjQyMSA4Ny41MDY3IDU5LjMyNiA4Ny41NzkyIDU5LjQyMTcgODcuNjMzMkw2MC42MjY0IDg4LjMyMTZDNjAuNTIwNCA4OC43NjY2IDYwLjUyMTMgODkuMjMwNSA2MC42MjkgODkuNjc1TDU5LjQyMTcgOTAuMzY0N0M1OS4zMjYgOTAuNDE4NyA1OS4yNDIxIDkwLjQ5MTIgNTkuMTc0NyA5MC41NzgxQzU5LjEwNzIgOTAuNjY1IDU5LjA1NzUgOTAuNzY0NSA1OS4wMjg4IDkwLjg3MDhDNTkgOTAuOTc3MSA1OC45OTI4IDkxLjA4OCA1OS4wMDcyIDkxLjE5NzJDNTkuMDIxNyA5MS4zMDYzIDU5LjA1NzYgOTEuNDExNSA1OS4xMTMgOTEuNTA2NkM1OS4yMjY3IDkxLjY5OTIgNTkuNDExMyA5MS44MzkyIDU5LjYyNyA5MS44OTY1QzU5Ljg0MjggOTEuOTUzNyA2MC4wNzI0IDkxLjkyMzYgNjAuMjY2MiA5MS44MTI2TDYxLjQ3MjEgOTEuMTIyOUM2MS44MDYzIDkxLjQ0MDkgNjIuMjEyOCA5MS42NzI2IDYyLjY1NjIgOTEuNzk3OVY5My4xNzk4QzYyLjY2MzEgOTMuMzk5NyA2Mi43NTUgOTMuNjA4MiA2Mi45MTI2IDkzLjc2MTNDNjMuMDcwMSA5My45MTQ0IDYzLjI4MDcgOTQgNjMuNSA5NEM2My43MTk0IDk0IDYzLjkzMDIgOTMuOTE0NCA2NC4wODc3IDkzLjc2MTNDNjQuMjQ1MiA5My42MDgyIDY0LjMzNyA5My4zOTk3IDY0LjM0MzkgOTMuMTc5OFY5MS43OTc1QzY0Ljc4NTMgOTEuNjY4MyA2NS4xOTA3IDkxLjQzNzggNjUuNTI3OCA5MS4xMjQyTDY2LjczNDEgOTEuODEzOEM2Ni45Mjc4IDkxLjkyNDggNjcuMTU3MyA5MS45NTUgNjcuMzczIDkxLjg5NzdDNjcuNTg4OCA5MS44NDA1IDY3Ljc3MzMgOTEuNzAwNSA2Ny44ODcgOTEuNTA3OUM2Ny45NDI0IDkxLjQxMjggNjcuOTc4NCA5MS4zMDc2IDY3Ljk5MjggOTEuMTk4NEM2OC4wMDczIDkxLjA4OTIgNjcuOTk5OCA5MC45NzgzIDY3Ljk3MTEgOTAuODcyQzY3Ljk0MjMgOTAuNzY1NyA2Ny44OTI5IDkwLjY2NjIgNjcuODI1NCA5MC41NzkzQzY3Ljc1NzkgOTAuNDkyNSA2Ny42NzM4IDkwLjQxOTkgNjcuNTc4MSA5MC4zNjZaTTYyLjg2NjQgOTAuMDg2MUM2Mi43MjI5IDkwLjAwNSA2Mi41OTY4IDg5Ljg5NjEgNjIuNDk1NiA4OS43NjU3QzYyLjM5NDQgODkuNjM1MyA2Mi4zMjAyIDg5LjQ4NiA2Mi4yNzcxIDg5LjMyNjZDNjIuMjMzOSA4OS4xNjcxIDYyLjIyMjggODkuMDAwNyA2Mi4yNDQzIDg4LjgzNjlDNjIuMjY1OCA4OC42NzMxIDYyLjMxOTcgODguNTE1MiA2Mi40MDI2IDg4LjM3MjRDNjIuNTczNSA4OC4wODQgNjIuODUwMyA4Ny44NzQzIDYzLjE3MzYgODcuNzg4M0M2My40OTcgODcuNzAyMyA2My44NDExIDg3Ljc0NyA2NC4xMzIxIDg3LjkxMjZDNjQuMjc1NiA4Ny45OTM4IDY0LjQwMTYgODguMTAyNyA2NC41MDI4IDg4LjIzMzFDNjQuNjA0IDg4LjM2MzUgNjQuNjc4MiA4OC41MTI3IDY0LjcyMTQgODguNjcyMkM2NC43NjQ1IDg4LjgzMTYgNjQuNzc1NyA4OC45OTgxIDY0Ljc1NDEgODkuMTYxOUM2NC43MzI2IDg5LjMyNTcgNjQuNjc4NyA4OS40ODM2IDY0LjU5NTggODkuNjI2M0M2NC40MjUgODkuOTE0OSA2NC4xNDgyIDkwLjEyNDcgNjMuODI0OCA5MC4yMTA4QzYzLjUwMTQgOTAuMjk2OSA2My4xNTc0IDkwLjI1MjMgNjIuODY2NCA5MC4wODY3VjkwLjA4NjFaIiBmaWxsPSIjODZDM0RCIiBvcGFjaXR5PSIwIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAyMCIgZHVyPSIxcyIgYmVnaW49IjAuN3MiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAxIDEiLz48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjA7MTsxOzAiIGR1cj0iMXMiIGJlZ2luPSIwLjdzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjxwYXRoIGlkPSJTbm93Zmxha2UgMyIgZD0iTTgyLjU3ODEgOTAuMzY2TDgxLjM3MzUgODkuNjc3NUM4MS40Nzk0IDg5LjIzMjYgODEuNDc4NiA4OC43Njg3IDgxLjM3MDggODguMzI0MUw4Mi41NzgxIDg3LjYzNDVDODIuNjczOCA4Ny41ODA1IDgyLjc1NzcgODcuNTA3OSA4Mi44MjUyIDg3LjQyMUM4Mi44OTI2IDg3LjMzNDIgODIuOTQyMyA4Ny4yMzQ3IDgyLjk3MTEgODcuMTI4NEM4Mi45OTk4IDg3LjAyMjEgODMuMDA3MSA4Ni45MTEyIDgyLjk5MjYgODYuODAyQzgyLjk3ODIgODYuNjkyOCA4Mi45NDIyIDg2LjU4NzYgODIuODg2OCA4Ni40OTI2QzgyLjc3MzIgODYuMjk5OCA4Mi41ODg2IDg2LjE1OTcgODIuMzcyOCA4Ni4xMDI1QzgyLjE1NyA4Ni4wNDUyIDgxLjkyNzYgODYuMDc1NCA4MS43MzM5IDg2LjE4NjZMODAuNTI3OCA4Ni44NzYzQzgwLjE5MzEgODYuNTU4NiA3OS43ODY4IDg2LjMyNjQgNzkuMzQzNyA4Ni4xOTk1Vjg0LjgyMDJDNzkuMzM2OCA4NC42MDAzIDc5LjI0NSA4NC4zOTE4IDc5LjA4NzUgODQuMjM4N0M3OC45MyA4NC4wODU2IDc4LjcxOTIgODQgNzguNDk5OCA4NEM3OC4yODA1IDg0IDc4LjA2OTkgODQuMDg1NiA3Ny45MTI0IDg0LjIzODdDNzcuNzU0OCA4NC4zOTE4IDc3LjY2MjggODQuNjAwMyA3Ny42NTYgODQuODIwMlY4Ni4xOTk1Qzc3LjIxNCA4Ni4zMjg5IDc2LjgwODEgODYuNTU5OCA3Ni40NzA2IDg2Ljg3NEw3NS4yNjYyIDg2LjE4NTNDNzUuMDcyNCA4Ni4wNzQyIDc0Ljg0MjggODYuMDQ0IDc0LjYyNyA4Ni4xMDEzQzc0LjQxMTMgODYuMTU4NSA3NC4yMjY3IDg2LjI5ODYgNzQuMTEzIDg2LjQ5MTNDNzQuMDU3NiA4Ni41ODY0IDc0LjAyMTcgODYuNjkxNiA3NC4wMDcyIDg2LjgwMDdDNzMuOTkyOCA4Ni45MDk5IDc0IDg3LjAyMDkgNzQuMDI4OCA4Ny4xMjcxQzc0LjA1NzUgODcuMjMzNCA3NC4xMDcyIDg3LjMzMjkgNzQuMTc0NyA4Ny40MTk4Qzc0LjI0MjEgODcuNTA2NyA3NC4zMjYgODcuNTc5MiA3NC40MjE3IDg3LjYzMzJMNzUuNjI2NCA4OC4zMjE2Qzc1LjUyMDQgODguNzY2NiA3NS41MjEzIDg5LjIzMDUgNzUuNjI5IDg5LjY3NUw3NC40MjE3IDkwLjM2NDdDNzQuMzI2IDkwLjQxODcgNzQuMjQyMSA5MC40OTEyIDc0LjE3NDcgOTAuNTc4MUM3NC4xMDcyIDkwLjY2NSA3NC4wNTc1IDkwLjc2NDUgNzQuMDI4OCA5MC44NzA4Qzc0IDkwLjk3NzEgNzMuOTkyOCA5MS4wODggNzQuMDA3MiA5MS4xOTcyQzc0LjAyMTcgOTEuMzA2MyA3NC4wNTc2IDkxLjQxMTUgNzQuMTEzIDkxLjUwNjZDNzQuMjI2NyA5MS42OTkyIDc0LjQxMTMgOTEuODM5MiA3NC42MjcgOTEuODk2NUM3NC44NDI4IDkxLjk1MzcgNzUuMDcyNCA5MS45MjM2IDc1LjI2NjIgOTEuODEyNkw3Ni40NzIxIDkxLjEyMjlDNzYuODA2MyA5MS40NDA5IDc3LjIxMjggOTEuNjcyNiA3Ny42NTYyIDkxLjc5NzlWOTMuMTc5OEM3Ny42NjMxIDkzLjM5OTcgNzcuNzU1IDkzLjYwODIgNzcuOTEyNiA5My43NjEzQzc4LjA3MDEgOTMuOTE0NCA3OC4yODA3IDk0IDc4LjUgOTRDNzguNzE5NCA5NCA3OC45MzAyIDkzLjkxNDQgNzkuMDg3NyA5My43NjEzQzc5LjI0NTIgOTMuNjA4MiA3OS4zMzcgOTMuMzk5NyA3OS4zNDM5IDkzLjE3OThWOTEuNzk3NUM3OS43ODUzIDkxLjY2ODMgODAuMTkwNyA5MS40Mzc4IDgwLjUyNzggOTEuMTI0Mkw4MS43MzQxIDkxLjgxMzhDODEuOTI3OCA5MS45MjQ4IDgyLjE1NzMgOTEuOTU1IDgyLjM3MyA5MS44OTc3QzgyLjU4ODggOTEuODQwNSA4Mi43NzMzIDkxLjcwMDUgODIuODg3IDkxLjUwNzlDODIuOTQyNCA5MS40MTI4IDgyLjk3ODQgOTEuMzA3NiA4Mi45OTI4IDkxLjE5ODRDODMuMDA3MyA5MS4wODkyIDgyLjk5OTggOTAuOTc4MyA4Mi45NzExIDkwLjg3MkM4Mi45NDIzIDkwLjc2NTcgODIuODkyOSA5MC42NjYyIDgyLjgyNTQgOTAuNTc5M0M4Mi43NTc5IDkwLjQ5MjUgODIuNjczOCA5MC40MTk5IDgyLjU3ODEgOTAuMzY2Wk03Ny44NjY0IDkwLjA4NjFDNzcuNzIyOSA5MC4wMDUgNzcuNTk2OCA4OS44OTYxIDc3LjQ5NTYgODkuNzY1N0M3Ny4zOTQ0IDg5LjYzNTMgNzcuMzIwMiA4OS40ODYgNzcuMjc3MSA4OS4zMjY2Qzc3LjIzMzkgODkuMTY3MSA3Ny4yMjI4IDg5LjAwMDcgNzcuMjQ0MyA4OC44MzY5Qzc3LjI2NTggODguNjczMSA3Ny4zMTk3IDg4LjUxNTIgNzcuNDAyNiA4OC4zNzI0Qzc3LjU3MzUgODguMDg0IDc3Ljg1MDMgODcuODc0MyA3OC4xNzM2IDg3Ljc4ODNDNzguNDk3IDg3LjcwMjMgNzguODQxMSA4Ny43NDcgNzkuMTMyMSA4Ny45MTI2Qzc5LjI3NTYgODcuOTkzOCA3OS40MDE2IDg4LjEwMjcgNzkuNTAyOCA4OC4yMzMxQzc5LjYwNCA4OC4zNjM1IDc5LjY3ODIgODguNTEyNyA3OS43MjE0IDg4LjY3MjJDNzkuNzY0NSA4OC44MzE2IDc5Ljc3NTcgODguOTk4MSA3OS43NTQxIDg5LjE2MTlDNzkuNzMyNiA4OS4zMjU3IDc5LjY3ODcgODkuNDgzNiA3OS41OTU4IDg5LjYyNjNDNzkuNDI1IDg5LjkxNDkgNzkuMTQ4MiA5MC4xMjQ3IDc4LjgyNDggOTAuMjEwOEM3OC41MDE0IDkwLjI5NjkgNzguMTU3NCA5MC4yNTIzIDc3Ljg2NjQgOTAuMDg2N1Y5MC4wODYxWiIgZmlsbD0iIzg2QzNEQiIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIxLjJzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMS4ycyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8L2c+CjxnIGlkPSJSYWluZHJvcHMiPgo8cGF0aCBpZD0iUmFpbmRyb3AgMSIgZD0iTTUyIDg4VjkxIiBzdHJva2U9IiMwQTVBRDQiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAyMCIgZHVyPSIxcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IlJhaW5kcm9wIDIiIGQ9Ik02NCA4OFY5MSIgc3Ryb2tlPSIjMEE1QUQ0IiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwLjRzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMC40cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8cGF0aCBpZD0iUmFpbmRyb3AgMyIgZD0iTTc2IDg4VjkxIiBzdHJva2U9IiMwQTVBRDQiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBvcGFjaXR5PSIwIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAyMCIgZHVyPSIxcyIgYmVnaW49IjAuOHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAxIDEiLz48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjA7MTsxOzAiIGR1cj0iMXMiIGJlZ2luPSIwLjhzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg1OF85MDkwIiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF85MDkwIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+",snow:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InNub3ciIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4Xzg4NjApIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJDbG91ZHMiPgo8ZyBpZD0iQ2xvdWQiPgo8cGF0aCBpZD0iQ2xvdWRfMiIgZD0iTTU1LjI2MjMgNDguNDc0NkM2MC4xMjI3IDQwLjYxMTEgNzAuMjk3NSAzNy4zOCA3OC44MTUxIDQwLjk0MzRDODcuMzIxNCA0NC41MDIzIDkyLjEzOCA1NC4wMDI2IDg5LjkwMyA2Mi45NjQ4TDg5Ljc0MTggNjMuNjE0M0w5MC40MTA4IDYzLjU4NUM5Ny40MjAzIDYzLjI3OTEgMTAzLjUgNjguOTkxNyAxMDMuNSA3Ni4wMjgzQzEwMy41IDgyLjgzOTUgOTcuNzcxNyA4OC40OTk3IDkwLjk3NzIgODguNUgzNy45NTM3QzMxLjEyNzUgODguNTAxOCAyNS4yMDI5IDgzLjE3MDkgMjQuNTU5MiA3Ni4zNjA0QzIzLjkxNTggNjkuNTUxOCAyOC43MzY5IDYzLjIxMjQgMzUuNDQzIDYxLjk0NTNMMzUuOTI2NCA2MS44NTM1TDM1Ljg0MjQgNjEuMzY5MUMzNS4wMjU2IDU2LjYyMzkgMzcuMTI1OCA1MS43MTY4IDQxLjEwNTEgNDkuMDEyN0M0NS4wOTUxIDQ2LjMwMTQgNTAuNDQ1OSA0Ni4xNTM3IDU0LjU3OTcgNDguNjM5Nkw1NS4wMDI2IDQ4Ljg5NDVMNTUuMjYyMyA0OC40NzQ2WiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4NThfODg2MCkiIHN0cm9rZT0iI0U2RUZGQyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIi8+CjwvZz4KPGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgLTM7MCAwIiBkdXI9IjNzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L2c+CjwvZz4KPGcgaWQ9IlByZWNpcGl0YXRpb24iPgo8ZyBpZD0iU25vd2ZsYWtlcyI+CjxwYXRoIGlkPSJTbm93Zmxha2UgMSIgZD0iTTUyLjU3ODEgOTAuMzY2TDUxLjM3MzUgODkuNjc3NUM1MS40Nzk0IDg5LjIzMjYgNTEuNDc4NiA4OC43Njg3IDUxLjM3MDggODguMzI0MUw1Mi41NzgxIDg3LjYzNDVDNTIuNjczOCA4Ny41ODA1IDUyLjc1NzcgODcuNTA3OSA1Mi44MjUyIDg3LjQyMUM1Mi44OTI2IDg3LjMzNDIgNTIuOTQyMyA4Ny4yMzQ3IDUyLjk3MTEgODcuMTI4NEM1Mi45OTk4IDg3LjAyMjEgNTMuMDA3MSA4Ni45MTEyIDUyLjk5MjYgODYuODAyQzUyLjk3ODIgODYuNjkyOCA1Mi45NDIyIDg2LjU4NzYgNTIuODg2OCA4Ni40OTI2QzUyLjc3MzIgODYuMjk5OCA1Mi41ODg2IDg2LjE1OTcgNTIuMzcyOCA4Ni4xMDI1QzUyLjE1NyA4Ni4wNDUyIDUxLjkyNzYgODYuMDc1NCA1MS43MzM5IDg2LjE4NjZMNTAuNTI3OCA4Ni44NzYzQzUwLjE5MzEgODYuNTU4NiA0OS43ODY4IDg2LjMyNjQgNDkuMzQzNyA4Ni4xOTk1Vjg0LjgyMDJDNDkuMzM2OCA4NC42MDAzIDQ5LjI0NSA4NC4zOTE4IDQ5LjA4NzUgODQuMjM4N0M0OC45MyA4NC4wODU2IDQ4LjcxOTIgODQgNDguNDk5OCA4NEM0OC4yODA1IDg0IDQ4LjA2OTkgODQuMDg1NiA0Ny45MTI0IDg0LjIzODdDNDcuNzU0OCA4NC4zOTE4IDQ3LjY2MjggODQuNjAwMyA0Ny42NTYgODQuODIwMlY4Ni4xOTk1QzQ3LjIxNCA4Ni4zMjg5IDQ2LjgwODEgODYuNTU5OCA0Ni40NzA2IDg2Ljg3NEw0NS4yNjYyIDg2LjE4NTNDNDUuMDcyNCA4Ni4wNzQyIDQ0Ljg0MjggODYuMDQ0IDQ0LjYyNyA4Ni4xMDEzQzQ0LjQxMTMgODYuMTU4NSA0NC4yMjY3IDg2LjI5ODYgNDQuMTEzIDg2LjQ5MTNDNDQuMDU3NiA4Ni41ODY0IDQ0LjAyMTcgODYuNjkxNiA0NC4wMDcyIDg2LjgwMDdDNDMuOTkyOCA4Ni45MDk5IDQ0IDg3LjAyMDkgNDQuMDI4OCA4Ny4xMjcxQzQ0LjA1NzUgODcuMjMzNCA0NC4xMDcyIDg3LjMzMjkgNDQuMTc0NyA4Ny40MTk4QzQ0LjI0MjEgODcuNTA2NyA0NC4zMjYgODcuNTc5MiA0NC40MjE3IDg3LjYzMzJMNDUuNjI2NCA4OC4zMjE2QzQ1LjUyMDQgODguNzY2NiA0NS41MjEzIDg5LjIzMDUgNDUuNjI5IDg5LjY3NUw0NC40MjE3IDkwLjM2NDdDNDQuMzI2IDkwLjQxODcgNDQuMjQyMSA5MC40OTEyIDQ0LjE3NDcgOTAuNTc4MUM0NC4xMDcyIDkwLjY2NSA0NC4wNTc1IDkwLjc2NDUgNDQuMDI4OCA5MC44NzA4QzQ0IDkwLjk3NzEgNDMuOTkyOCA5MS4wODggNDQuMDA3MiA5MS4xOTcyQzQ0LjAyMTcgOTEuMzA2MyA0NC4wNTc2IDkxLjQxMTUgNDQuMTEzIDkxLjUwNjZDNDQuMjI2NyA5MS42OTkyIDQ0LjQxMTMgOTEuODM5MiA0NC42MjcgOTEuODk2NUM0NC44NDI4IDkxLjk1MzcgNDUuMDcyNCA5MS45MjM2IDQ1LjI2NjIgOTEuODEyNkw0Ni40NzIxIDkxLjEyMjlDNDYuODA2MyA5MS40NDA5IDQ3LjIxMjggOTEuNjcyNiA0Ny42NTYyIDkxLjc5NzlWOTMuMTc5OEM0Ny42NjMxIDkzLjM5OTcgNDcuNzU1IDkzLjYwODIgNDcuOTEyNiA5My43NjEzQzQ4LjA3MDEgOTMuOTE0NCA0OC4yODA3IDk0IDQ4LjUgOTRDNDguNzE5NCA5NCA0OC45MzAyIDkzLjkxNDQgNDkuMDg3NyA5My43NjEzQzQ5LjI0NTIgOTMuNjA4MiA0OS4zMzcgOTMuMzk5NyA0OS4zNDM5IDkzLjE3OThWOTEuNzk3NUM0OS43ODUzIDkxLjY2ODMgNTAuMTkwNyA5MS40Mzc4IDUwLjUyNzggOTEuMTI0Mkw1MS43MzQxIDkxLjgxMzhDNTEuOTI3OCA5MS45MjQ4IDUyLjE1NzMgOTEuOTU1IDUyLjM3MyA5MS44OTc3QzUyLjU4ODggOTEuODQwNSA1Mi43NzMzIDkxLjcwMDUgNTIuODg3IDkxLjUwNzlDNTIuOTQyNCA5MS40MTI4IDUyLjk3ODQgOTEuMzA3NiA1Mi45OTI4IDkxLjE5ODRDNTMuMDA3MyA5MS4wODkyIDUyLjk5OTggOTAuOTc4MyA1Mi45NzExIDkwLjg3MkM1Mi45NDIzIDkwLjc2NTcgNTIuODkyOSA5MC42NjYyIDUyLjgyNTQgOTAuNTc5M0M1Mi43NTc5IDkwLjQ5MjUgNTIuNjczOCA5MC40MTk5IDUyLjU3ODEgOTAuMzY2Wk00Ny44NjY0IDkwLjA4NjFDNDcuNzIyOSA5MC4wMDUgNDcuNTk2OCA4OS44OTYxIDQ3LjQ5NTYgODkuNzY1N0M0Ny4zOTQ0IDg5LjYzNTMgNDcuMzIwMiA4OS40ODYgNDcuMjc3MSA4OS4zMjY2QzQ3LjIzMzkgODkuMTY3MSA0Ny4yMjI4IDg5LjAwMDcgNDcuMjQ0MyA4OC44MzY5QzQ3LjI2NTggODguNjczMSA0Ny4zMTk3IDg4LjUxNTIgNDcuNDAyNiA4OC4zNzI0QzQ3LjU3MzUgODguMDg0IDQ3Ljg1MDMgODcuODc0MyA0OC4xNzM2IDg3Ljc4ODNDNDguNDk3IDg3LjcwMjMgNDguODQxMSA4Ny43NDcgNDkuMTMyMSA4Ny45MTI2QzQ5LjI3NTYgODcuOTkzOCA0OS40MDE2IDg4LjEwMjcgNDkuNTAyOCA4OC4yMzMxQzQ5LjYwNCA4OC4zNjM1IDQ5LjY3ODIgODguNTEyNyA0OS43MjE0IDg4LjY3MjJDNDkuNzY0NSA4OC44MzE2IDQ5Ljc3NTcgODguOTk4MSA0OS43NTQxIDg5LjE2MTlDNDkuNzMyNiA4OS4zMjU3IDQ5LjY3ODcgODkuNDgzNiA0OS41OTU4IDg5LjYyNjNDNDkuNDI1IDg5LjkxNDkgNDkuMTQ4MiA5MC4xMjQ3IDQ4LjgyNDggOTAuMjEwOEM0OC41MDE0IDkwLjI5NjkgNDguMTU3NCA5MC4yNTIzIDQ3Ljg2NjQgOTAuMDg2N1Y5MC4wODYxWiIgZmlsbD0iIzg2QzNEQiIgb3BhY2l0eT0iMCI+PGFuaW1hdGVUcmFuc2Zvcm0gYXR0cmlidXRlTmFtZT0idHJhbnNmb3JtIiB0eXBlPSJ0cmFuc2xhdGUiIHZhbHVlcz0iMCAwOzAgMjAiIGR1cj0iMXMiIGJlZ2luPSIwLjJzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgMSAxIi8+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIwOzE7MTswIiBkdXI9IjFzIiBiZWdpbj0iMC4ycyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8cGF0aCBpZD0iU25vd2ZsYWtlIDIiIGQ9Ik02Ny41NzgxIDkwLjM2Nkw2Ni4zNzM1IDg5LjY3NzVDNjYuNDc5NCA4OS4yMzI2IDY2LjQ3ODYgODguNzY4NyA2Ni4zNzA4IDg4LjMyNDFMNjcuNTc4MSA4Ny42MzQ1QzY3LjY3MzggODcuNTgwNSA2Ny43NTc3IDg3LjUwNzkgNjcuODI1MiA4Ny40MjFDNjcuODkyNiA4Ny4zMzQyIDY3Ljk0MjMgODcuMjM0NyA2Ny45NzExIDg3LjEyODRDNjcuOTk5OCA4Ny4wMjIxIDY4LjAwNzEgODYuOTExMiA2Ny45OTI2IDg2LjgwMkM2Ny45NzgyIDg2LjY5MjggNjcuOTQyMiA4Ni41ODc2IDY3Ljg4NjggODYuNDkyNkM2Ny43NzMyIDg2LjI5OTggNjcuNTg4NiA4Ni4xNTk3IDY3LjM3MjggODYuMTAyNUM2Ny4xNTcgODYuMDQ1MiA2Ni45Mjc2IDg2LjA3NTQgNjYuNzMzOSA4Ni4xODY2TDY1LjUyNzggODYuODc2M0M2NS4xOTMxIDg2LjU1ODYgNjQuNzg2OCA4Ni4zMjY0IDY0LjM0MzcgODYuMTk5NVY4NC44MjAyQzY0LjMzNjggODQuNjAwMyA2NC4yNDUgODQuMzkxOCA2NC4wODc1IDg0LjIzODdDNjMuOTMgODQuMDg1NiA2My43MTkyIDg0IDYzLjQ5OTggODRDNjMuMjgwNSA4NCA2My4wNjk5IDg0LjA4NTYgNjIuOTEyNCA4NC4yMzg3QzYyLjc1NDggODQuMzkxOCA2Mi42NjI4IDg0LjYwMDMgNjIuNjU2IDg0LjgyMDJWODYuMTk5NUM2Mi4yMTQgODYuMzI4OSA2MS44MDgxIDg2LjU1OTggNjEuNDcwNiA4Ni44NzRMNjAuMjY2MiA4Ni4xODUzQzYwLjA3MjQgODYuMDc0MiA1OS44NDI4IDg2LjA0NCA1OS42MjcgODYuMTAxM0M1OS40MTEzIDg2LjE1ODUgNTkuMjI2NyA4Ni4yOTg2IDU5LjExMyA4Ni40OTEzQzU5LjA1NzYgODYuNTg2NCA1OS4wMjE3IDg2LjY5MTYgNTkuMDA3MiA4Ni44MDA3QzU4Ljk5MjggODYuOTA5OSA1OSA4Ny4wMjA5IDU5LjAyODggODcuMTI3MUM1OS4wNTc1IDg3LjIzMzQgNTkuMTA3MiA4Ny4zMzI5IDU5LjE3NDcgODcuNDE5OEM1OS4yNDIxIDg3LjUwNjcgNTkuMzI2IDg3LjU3OTIgNTkuNDIxNyA4Ny42MzMyTDYwLjYyNjQgODguMzIxNkM2MC41MjA0IDg4Ljc2NjYgNjAuNTIxMyA4OS4yMzA1IDYwLjYyOSA4OS42NzVMNTkuNDIxNyA5MC4zNjQ3QzU5LjMyNiA5MC40MTg3IDU5LjI0MjEgOTAuNDkxMiA1OS4xNzQ3IDkwLjU3ODFDNTkuMTA3MiA5MC42NjUgNTkuMDU3NSA5MC43NjQ1IDU5LjAyODggOTAuODcwOEM1OSA5MC45NzcxIDU4Ljk5MjggOTEuMDg4IDU5LjAwNzIgOTEuMTk3MkM1OS4wMjE3IDkxLjMwNjMgNTkuMDU3NiA5MS40MTE1IDU5LjExMyA5MS41MDY2QzU5LjIyNjcgOTEuNjk5MiA1OS40MTEzIDkxLjgzOTIgNTkuNjI3IDkxLjg5NjVDNTkuODQyOCA5MS45NTM3IDYwLjA3MjQgOTEuOTIzNiA2MC4yNjYyIDkxLjgxMjZMNjEuNDcyMSA5MS4xMjI5QzYxLjgwNjMgOTEuNDQwOSA2Mi4yMTI4IDkxLjY3MjYgNjIuNjU2MiA5MS43OTc5VjkzLjE3OThDNjIuNjYzMSA5My4zOTk3IDYyLjc1NSA5My42MDgyIDYyLjkxMjYgOTMuNzYxM0M2My4wNzAxIDkzLjkxNDQgNjMuMjgwNyA5NCA2My41IDk0QzYzLjcxOTQgOTQgNjMuOTMwMiA5My45MTQ0IDY0LjA4NzcgOTMuNzYxM0M2NC4yNDUyIDkzLjYwODIgNjQuMzM3IDkzLjM5OTcgNjQuMzQzOSA5My4xNzk4VjkxLjc5NzVDNjQuNzg1MyA5MS42NjgzIDY1LjE5MDcgOTEuNDM3OCA2NS41Mjc4IDkxLjEyNDJMNjYuNzM0MSA5MS44MTM4QzY2LjkyNzggOTEuOTI0OCA2Ny4xNTczIDkxLjk1NSA2Ny4zNzMgOTEuODk3N0M2Ny41ODg4IDkxLjg0MDUgNjcuNzczMyA5MS43MDA1IDY3Ljg4NyA5MS41MDc5QzY3Ljk0MjQgOTEuNDEyOCA2Ny45Nzg0IDkxLjMwNzYgNjcuOTkyOCA5MS4xOTg0QzY4LjAwNzMgOTEuMDg5MiA2Ny45OTk4IDkwLjk3ODMgNjcuOTcxMSA5MC44NzJDNjcuOTQyMyA5MC43NjU3IDY3Ljg5MjkgOTAuNjY2MiA2Ny44MjU0IDkwLjU3OTNDNjcuNzU3OSA5MC40OTI1IDY3LjY3MzggOTAuNDE5OSA2Ny41NzgxIDkwLjM2NlpNNjIuODY2NCA5MC4wODYxQzYyLjcyMjkgOTAuMDA1IDYyLjU5NjggODkuODk2MSA2Mi40OTU2IDg5Ljc2NTdDNjIuMzk0NCA4OS42MzUzIDYyLjMyMDIgODkuNDg2IDYyLjI3NzEgODkuMzI2NkM2Mi4yMzM5IDg5LjE2NzEgNjIuMjIyOCA4OS4wMDA3IDYyLjI0NDMgODguODM2OUM2Mi4yNjU4IDg4LjY3MzEgNjIuMzE5NyA4OC41MTUyIDYyLjQwMjYgODguMzcyNEM2Mi41NzM1IDg4LjA4NCA2Mi44NTAzIDg3Ljg3NDMgNjMuMTczNiA4Ny43ODgzQzYzLjQ5NyA4Ny43MDIzIDYzLjg0MTEgODcuNzQ3IDY0LjEzMjEgODcuOTEyNkM2NC4yNzU2IDg3Ljk5MzggNjQuNDAxNiA4OC4xMDI3IDY0LjUwMjggODguMjMzMUM2NC42MDQgODguMzYzNSA2NC42NzgyIDg4LjUxMjcgNjQuNzIxNCA4OC42NzIyQzY0Ljc2NDUgODguODMxNiA2NC43NzU3IDg4Ljk5ODEgNjQuNzU0MSA4OS4xNjE5QzY0LjczMjYgODkuMzI1NyA2NC42Nzg3IDg5LjQ4MzYgNjQuNTk1OCA4OS42MjYzQzY0LjQyNSA4OS45MTQ5IDY0LjE0ODIgOTAuMTI0NyA2My44MjQ4IDkwLjIxMDhDNjMuNTAxNCA5MC4yOTY5IDYzLjE1NzQgOTAuMjUyMyA2Mi44NjY0IDkwLjA4NjdWOTAuMDg2MVoiIGZpbGw9IiM4NkMzREIiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC43cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuN3MiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPHBhdGggaWQ9IlNub3dmbGFrZSAzIiBkPSJNODIuNTc4MSA5MC4zNjZMODEuMzczNSA4OS42Nzc1QzgxLjQ3OTQgODkuMjMyNiA4MS40Nzg2IDg4Ljc2ODcgODEuMzcwOCA4OC4zMjQxTDgyLjU3ODEgODcuNjM0NUM4Mi42NzM4IDg3LjU4MDUgODIuNzU3NyA4Ny41MDc5IDgyLjgyNTIgODcuNDIxQzgyLjg5MjYgODcuMzM0MiA4Mi45NDIzIDg3LjIzNDcgODIuOTcxMSA4Ny4xMjg0QzgyLjk5OTggODcuMDIyMSA4My4wMDcxIDg2LjkxMTIgODIuOTkyNiA4Ni44MDJDODIuOTc4MiA4Ni42OTI4IDgyLjk0MjIgODYuNTg3NiA4Mi44ODY4IDg2LjQ5MjZDODIuNzczMiA4Ni4yOTk4IDgyLjU4ODYgODYuMTU5NyA4Mi4zNzI4IDg2LjEwMjVDODIuMTU3IDg2LjA0NTIgODEuOTI3NiA4Ni4wNzU0IDgxLjczMzkgODYuMTg2Nkw4MC41Mjc4IDg2Ljg3NjNDODAuMTkzMSA4Ni41NTg2IDc5Ljc4NjggODYuMzI2NCA3OS4zNDM3IDg2LjE5OTVWODQuODIwMkM3OS4zMzY4IDg0LjYwMDMgNzkuMjQ1IDg0LjM5MTggNzkuMDg3NSA4NC4yMzg3Qzc4LjkzIDg0LjA4NTYgNzguNzE5MiA4NCA3OC40OTk4IDg0Qzc4LjI4MDUgODQgNzguMDY5OSA4NC4wODU2IDc3LjkxMjQgODQuMjM4N0M3Ny43NTQ4IDg0LjM5MTggNzcuNjYyOCA4NC42MDAzIDc3LjY1NiA4NC44MjAyVjg2LjE5OTVDNzcuMjE0IDg2LjMyODkgNzYuODA4MSA4Ni41NTk4IDc2LjQ3MDYgODYuODc0TDc1LjI2NjIgODYuMTg1M0M3NS4wNzI0IDg2LjA3NDIgNzQuODQyOCA4Ni4wNDQgNzQuNjI3IDg2LjEwMTNDNzQuNDExMyA4Ni4xNTg1IDc0LjIyNjcgODYuMjk4NiA3NC4xMTMgODYuNDkxM0M3NC4wNTc2IDg2LjU4NjQgNzQuMDIxNyA4Ni42OTE2IDc0LjAwNzIgODYuODAwN0M3My45OTI4IDg2LjkwOTkgNzQgODcuMDIwOSA3NC4wMjg4IDg3LjEyNzFDNzQuMDU3NSA4Ny4yMzM0IDc0LjEwNzIgODcuMzMyOSA3NC4xNzQ3IDg3LjQxOThDNzQuMjQyMSA4Ny41MDY3IDc0LjMyNiA4Ny41NzkyIDc0LjQyMTcgODcuNjMzMkw3NS42MjY0IDg4LjMyMTZDNzUuNTIwNCA4OC43NjY2IDc1LjUyMTMgODkuMjMwNSA3NS42MjkgODkuNjc1TDc0LjQyMTcgOTAuMzY0N0M3NC4zMjYgOTAuNDE4NyA3NC4yNDIxIDkwLjQ5MTIgNzQuMTc0NyA5MC41NzgxQzc0LjEwNzIgOTAuNjY1IDc0LjA1NzUgOTAuNzY0NSA3NC4wMjg4IDkwLjg3MDhDNzQgOTAuOTc3MSA3My45OTI4IDkxLjA4OCA3NC4wMDcyIDkxLjE5NzJDNzQuMDIxNyA5MS4zMDYzIDc0LjA1NzYgOTEuNDExNSA3NC4xMTMgOTEuNTA2NkM3NC4yMjY3IDkxLjY5OTIgNzQuNDExMyA5MS44MzkyIDc0LjYyNyA5MS44OTY1Qzc0Ljg0MjggOTEuOTUzNyA3NS4wNzI0IDkxLjkyMzYgNzUuMjY2MiA5MS44MTI2TDc2LjQ3MjEgOTEuMTIyOUM3Ni44MDYzIDkxLjQ0MDkgNzcuMjEyOCA5MS42NzI2IDc3LjY1NjIgOTEuNzk3OVY5My4xNzk4Qzc3LjY2MzEgOTMuMzk5NyA3Ny43NTUgOTMuNjA4MiA3Ny45MTI2IDkzLjc2MTNDNzguMDcwMSA5My45MTQ0IDc4LjI4MDcgOTQgNzguNSA5NEM3OC43MTk0IDk0IDc4LjkzMDIgOTMuOTE0NCA3OS4wODc3IDkzLjc2MTNDNzkuMjQ1MiA5My42MDgyIDc5LjMzNyA5My4zOTk3IDc5LjM0MzkgOTMuMTc5OFY5MS43OTc1Qzc5Ljc4NTMgOTEuNjY4MyA4MC4xOTA3IDkxLjQzNzggODAuNTI3OCA5MS4xMjQyTDgxLjczNDEgOTEuODEzOEM4MS45Mjc4IDkxLjkyNDggODIuMTU3MyA5MS45NTUgODIuMzczIDkxLjg5NzdDODIuNTg4OCA5MS44NDA1IDgyLjc3MzMgOTEuNzAwNSA4Mi44ODcgOTEuNTA3OUM4Mi45NDI0IDkxLjQxMjggODIuOTc4NCA5MS4zMDc2IDgyLjk5MjggOTEuMTk4NEM4My4wMDczIDkxLjA4OTIgODIuOTk5OCA5MC45NzgzIDgyLjk3MTEgOTAuODcyQzgyLjk0MjMgOTAuNzY1NyA4Mi44OTI5IDkwLjY2NjIgODIuODI1NCA5MC41NzkzQzgyLjc1NzkgOTAuNDkyNSA4Mi42NzM4IDkwLjQxOTkgODIuNTc4MSA5MC4zNjZaTTc3Ljg2NjQgOTAuMDg2MUM3Ny43MjI5IDkwLjAwNSA3Ny41OTY4IDg5Ljg5NjEgNzcuNDk1NiA4OS43NjU3Qzc3LjM5NDQgODkuNjM1MyA3Ny4zMjAyIDg5LjQ4NiA3Ny4yNzcxIDg5LjMyNjZDNzcuMjMzOSA4OS4xNjcxIDc3LjIyMjggODkuMDAwNyA3Ny4yNDQzIDg4LjgzNjlDNzcuMjY1OCA4OC42NzMxIDc3LjMxOTcgODguNTE1MiA3Ny40MDI2IDg4LjM3MjRDNzcuNTczNSA4OC4wODQgNzcuODUwMyA4Ny44NzQzIDc4LjE3MzYgODcuNzg4M0M3OC40OTcgODcuNzAyMyA3OC44NDExIDg3Ljc0NyA3OS4xMzIxIDg3LjkxMjZDNzkuMjc1NiA4Ny45OTM4IDc5LjQwMTYgODguMTAyNyA3OS41MDI4IDg4LjIzMzFDNzkuNjA0IDg4LjM2MzUgNzkuNjc4MiA4OC41MTI3IDc5LjcyMTQgODguNjcyMkM3OS43NjQ1IDg4LjgzMTYgNzkuNzc1NyA4OC45OTgxIDc5Ljc1NDEgODkuMTYxOUM3OS43MzI2IDg5LjMyNTcgNzkuNjc4NyA4OS40ODM2IDc5LjU5NTggODkuNjI2M0M3OS40MjUgODkuOTE0OSA3OS4xNDgyIDkwLjEyNDcgNzguODI0OCA5MC4yMTA4Qzc4LjUwMTQgOTAuMjk2OSA3OC4xNTc0IDkwLjI1MjMgNzcuODY2NCA5MC4wODY3VjkwLjA4NjFaIiBmaWxsPSIjODZDM0RCIiBvcGFjaXR5PSIwIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAyMCIgZHVyPSIxcyIgYmVnaW49IjEuMnMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAxIDEiLz48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjA7MTsxOzAiIGR1cj0iMXMiIGJlZ2luPSIxLjJzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg1OF84ODYwIiB4MT0iNjQuMDAwOCIgeTE9IjM5IiB4Mj0iNjQuMDAwOCIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF84ODYwIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+","sun-hot":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InN1bi1ob3QiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODc4XzQ2NzMpIj4KPGcgaWQ9Ik1hc2sgZ3JvdXAiPgo8bWFzayBpZD0ibWFzazBfMTg3OF80NjczIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+CjxwYXRoIGlkPSJNYXNrIiBkPSJNMCAwSDEyOEwwIDEyOFYwWiIgZmlsbD0iYmxhY2siLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzE4NzhfNDY3MykiPgo8ZyBpZD0iU3VuIj4KPGNpcmNsZSBpZD0iQ29yZSIgY3g9IjY0IiBjeT0iNjQiIHI9IjE5LjUiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODc4XzQ2NzMpIiBzdHJva2U9IiNGOEFGMTgiLz4KPGcgaWQ9IlJheXMiPgo8cGF0aCBkPSJNNjEgMTlDNjEgMTcuMzQzMSA2Mi4zNDMxIDE2IDY0IDE2QzY1LjY1NjggMTYgNjcgMTcuMzQzMSA2NyAxOVYzM0M2NyAzNC42NTY5IDY1LjY1NjggMzYgNjQgMzZDNjIuMzQzMSAzNiA2MSAzNC42NTY5IDYxIDMzVjE5WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNOTMuNjk4NSAzMC4wNTg5Qzk0Ljg3IDI4Ljg4NzMgOTYuNzY5NiAyOC44ODczIDk3Ljk0MTEgMzAuMDU4OUM5OS4xMTI3IDMxLjIzMDQgOTkuMTEyNyAzMy4xMjk5IDk3Ljk0MTEgMzQuMzAxNUw4OC4wNDE2IDQ0LjIwMUM4Ni44NzAxIDQ1LjM3MjYgODQuOTcwNiA0NS4zNzI2IDgzLjc5OSA0NC4yMDFDODIuNjI3NCA0My4wMjk0IDgyLjYyNzQgNDEuMTI5OSA4My43OTkgMzkuOTU4NEw5My42OTg1IDMwLjA1ODlaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik0xMDkgNjFDMTEwLjY1NyA2MSAxMTIgNjIuMzQzMiAxMTIgNjRDMTEyIDY1LjY1NjkgMTEwLjY1NyA2NyAxMDkgNjdIOTVDOTMuMzQzMSA2NyA5MiA2NS42NTY5IDkyIDY0QzkyIDYyLjM0MzIgOTMuMzQzMSA2MSA5NSA2MUgxMDlaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik05Ny45NDExIDkzLjY5ODVDOTkuMTEyNyA5NC44NzAxIDk5LjExMjcgOTYuNzY5NiA5Ny45NDExIDk3Ljk0MTFDOTYuNzY5NiA5OS4xMTI3IDk0Ljg3MDEgOTkuMTEyNyA5My42OTg1IDk3Ljk0MTFMODMuNzk5IDg4LjA0MTZDODIuNjI3NCA4Ni44NzAxIDgyLjYyNzQgODQuOTcwNiA4My43OTkgODMuNzk5Qzg0Ljk3MDYgODIuNjI3NCA4Ni44NzAxIDgyLjYyNzQgODguMDQxNiA4My43OTlMOTcuOTQxMSA5My42OTg1WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNNjEgOTVDNjEgOTMuMzQzMSA2Mi4zNDMxIDkyIDY0IDkyQzY1LjY1NjggOTIgNjcgOTMuMzQzMSA2NyA5NVYxMDlDNjcgMTEwLjY1NyA2NS42NTY4IDExMiA2NCAxMTJDNjIuMzQzMSAxMTIgNjEgMTEwLjY1NyA2MSAxMDlWOTVaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik0zOS45NTg0IDgzLjc5OUM0MS4xMjk5IDgyLjYyNzQgNDMuMDI5NCA4Mi42Mjc0IDQ0LjIwMSA4My43OTlDNDUuMzcyNiA4NC45NzA2IDQ1LjM3MjYgODYuODcwMSA0NC4yMDEgODguMDQxNkwzNC4zMDE1IDk3Ljk0MTFDMzMuMTI5OSA5OS4xMTI3IDMxLjIzMDQgOTkuMTEyNyAzMC4wNTg5IDk3Ljk0MTFDMjguODg3MyA5Ni43Njk2IDI4Ljg4NzMgOTQuODcgMzAuMDU4OSA5My42OTg1TDM5Ljk1ODQgODMuNzk5WiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNMzMgNjFDMzQuNjU2OSA2MSAzNiA2Mi4zNDMxIDM2IDY0QzM2IDY1LjY1NjggMzQuNjU2OSA2NyAzMyA2N0gxOUMxNy4zNDMxIDY3IDE2IDY1LjY1NjggMTYgNjRDMTYgNjIuMzQzMSAxNy4zNDMxIDYxIDE5IDYxSDMzWiIgZmlsbD0iI0Y4QUYxOCIvPgo8cGF0aCBkPSJNNDQuMjAxIDM5Ljk1ODRDNDUuMzcyNiA0MS4xMjk5IDQ1LjM3MjYgNDMuMDI5NCA0NC4yMDEgNDQuMjAxQzQzLjAyOTQgNDUuMzcyNiA0MS4xMjk5IDQ1LjM3MjYgMzkuOTU4NCA0NC4yMDFMMzAuMDU4OSAzNC4zMDE1QzI4Ljg4NzMgMzMuMTI5OSAyOC44ODczIDMxLjIzMDUgMzAuMDU4OSAzMC4wNTg5QzMxLjIzMDUgMjguODg3MyAzMy4xMjk5IDI4Ljg4NzMgMzQuMzAxNSAzMC4wNTg5TDQ0LjIwMSAzOS45NTg0WiIgZmlsbD0iI0Y4QUYxOCIvPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InJvdGF0ZSIgdmFsdWVzPSIwIDY0LjAgNjQuMDszNjAgNjQuMCA2NC4wIiBkdXI9IjZzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIi8+PC9nPgo8L2c+CjwvZz4KPC9nPgo8cGF0aCBpZD0icGF0aCIgZD0iTTQ3LjEwNDggOTYuMzk1MkM0NS42MzE3IDkyLjIxMTUgNDYuOTg3IDkwLjg1NjIgNTEuMTcwNyA5Mi4zMjk0QzU1LjM1NDQgOTMuODAyNSA1Ni43MDk3IDkyLjQ0NzIgNTUuMjM2NSA4OC4yNjM1QzUzLjc2MzQgODQuMDc5OCA1NS4xMTg3IDgyLjcyNDUgNTkuMzAyNCA4NC4xOTc3QzYzLjQ4NjEgODUuNjcwOCA2NC44NDE0IDg0LjMxNTUgNjMuMzY4MyA4MC4xMzE4QzYxLjg5NTEgNzUuOTQ4MSA2My4yNTA0IDc0LjU5MjggNjcuNDM0MSA3Ni4wNjU5QzcxLjYxNzkgNzcuNTM5MSA3Mi45NzMxIDc2LjE4MzggNzEuNSA3Mi4wMDAxQzcwLjAyNjkgNjcuODE2MyA3MS4zODIyIDY2LjQ2MTEgNzUuNTY1OSA2Ny45MzQyQzc5Ljc0OTYgNjkuNDA3MyA4MS4xMDQ5IDY4LjA1MiA3OS42MzE3IDYzLjg2ODNDNzguMTU4NiA1OS42ODQ2IDc5LjUxMzkgNTguMzI5MyA4My42OTc2IDU5LjgwMjVDODcuODgxMyA2MS4yNzU2IDg5LjIzNjYgNTkuOTIwMyA4Ny43NjM1IDU1LjczNjZDODYuMjkwMyA1MS41NTI5IDg3LjY0NTYgNTAuMTk3NiA5MS44MjkzIDUxLjY3MDdDOTYuMDEzIDUzLjE0MzkgOTcuMzY4MyA1MS43ODg2IDk1Ljg5NTIgNDcuNjA0OSIgc3Ryb2tlPSIjRTJFOEYwIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8cGF0aCBpZD0icGF0aF8yIiBkPSJNNjIuMTA0OCA5Ni4zOTUyQzYwLjYzMTcgOTIuMjExNSA2MS45ODcgOTAuODU2MiA2Ni4xNzA3IDkyLjMyOTRDNzAuMzU0NCA5My44MDI1IDcxLjcwOTcgOTIuNDQ3MiA3MC4yMzY1IDg4LjI2MzVDNjguNzYzNCA4NC4wNzk4IDcwLjExODcgODIuNzI0NSA3NC4zMDI0IDg0LjE5NzdDNzguNDg2MSA4NS42NzA4IDc5Ljg0MTQgODQuMzE1NSA3OC4zNjgzIDgwLjEzMThDNzYuODk1MSA3NS45NDgxIDc4LjI1MDQgNzQuNTkyOCA4Mi40MzQxIDc2LjA2NTlDODYuNjE3OSA3Ny41MzkxIDg3Ljk3MzEgNzYuMTgzOCA4Ni41IDcyLjAwMDFDODUuMDI2OSA2Ny44MTYzIDg2LjM4MjIgNjYuNDYxMSA5MC41NjU5IDY3LjkzNDJDOTQuNzQ5NiA2OS40MDczIDk2LjEwNDkgNjguMDUyIDk0LjYzMTcgNjMuODY4M0M5My4xNTg2IDU5LjY4NDYgOTQuNTEzOSA1OC4zMjkzIDk4LjY5NzYgNTkuODAyNUMxMDIuODgxIDYxLjI3NTYgMTA0LjIzNyA1OS45MjAzIDEwMi43NjMgNTUuNzM2NkMxMDEuMjkgNTEuNTUyOSAxMDIuNjQ2IDUwLjE5NzYgMTA2LjgyOSA1MS42NzA3QzExMS4wMTMgNTMuMTQzOSAxMTIuMzY4IDUxLjc4ODYgMTEwLjg5NSA0Ny42MDQ5IiBzdHJva2U9IiNFMkU4RjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODc4XzQ2NzMiIHgxPSI2NCIgeTE9IjQ0IiB4Mj0iNjQiIHkyPSI4NCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRkJCRjI0Ii8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0Y4QUYxOCIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NzhfNDY3MyI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPg==","thermometer-colder":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InRoZXJtb21ldGVyLWNvbGRlciIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4NDRfMTU2NzMpIj4KPGcgaWQ9IlRoZXJtb21ldGVyIE1lcmN1cnkiPgo8Y2lyY2xlIGlkPSJSZXNlcnZvaXIiIGN4PSI2NCIgY3k9IjgzIiByPSI5IiBmaWxsPSIjMjU2M0VCIi8+CjxyZWN0IGlkPSJWYWx1ZSIgeD0iNjEiIHk9IjUwIiB3aWR0aD0iNiIgaGVpZ2h0PSIyOSIgcng9IjMiIGZpbGw9IiMyNTYzRUIiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0yOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9yZWN0Pgo8L2c+CjxnIGlkPSJUaGVybW9tZXRlciBHbGFzcyI+CjxwYXRoIGlkPSJHbGFzcyIgZD0iTTUwLjUgODMuMTkxNEM1MC40OTUyIDgxLjA1NjYgNTEuMDE3NSA3OC45NTEgNTIuMDIzNCA3Ny4wNTE4QzUzLjAyOTQgNzUuMTUyNSA1NC40OTAxIDczLjUxNCA1Ni4yODQxIDcyLjI3NTRDNTYuNDE5MiA3Mi4xODIxIDU2LjQ5OTkgNzIuMDI4NCA1Ni41IDcxLjg2NDNWMzguNzc5M0M1Ni41IDM2Ljg1MzQgNTcuMjg2NCAzNS4wMDI5IDU4LjY5MTQgMzMuNjM2N0M2MC4wOTY5IDMyLjI3IDYyLjAwNjQgMzEuNSA2NCAzMS41QzY1Ljk5MzUgMzEuNSA2Ny45MDMgMzIuMjcgNjkuMzA4NiAzMy42MzY3QzcwLjcxMzYgMzUuMDAyOSA3MS41IDM2Ljg1MzQgNzEuNSAzOC43NzkzVjQyLjA0NjlINjVDNjQuNzIzOSA0Mi4wNDY5IDY0LjUgNDIuMjcwOCA2NC41IDQyLjU0NjlDNjQuNSA0Mi44MjMgNjQuNzIzOCA0My4wNDY5IDY1IDQzLjA0NjlINzEuNVY0OS44MjYySDY1QzY0LjcyMzggNDkuODI2MiA2NC41IDUwLjA1IDY0LjUgNTAuMzI2MkM2NC41MDAxIDUwLjYwMjIgNjQuNzIzOSA1MC44MjYyIDY1IDUwLjgyNjJINzEuNVY1Ny42MDQ1SDY1QzY0LjcyNCA1Ny42MDQ1IDY0LjUwMDIgNTcuODI4NiA2NC41IDU4LjEwNDVDNjQuNSA1OC4zODA2IDY0LjcyMzggNTguNjA0NSA2NSA1OC42MDQ1SDcxLjVWNzEuODM5OEM3MS41IDcyLjAwNCA3MS41ODA3IDcyLjE1NzYgNzEuNzE1OCA3Mi4yNTFDNzMuNTEzMiA3My40OTE5IDc0Ljk3NjMgNzUuMTM0NCA3NS45ODI0IDc3LjAzODFDNzYuOTg4NCA3OC45NDE2IDc3LjUwODYgODEuMDUxOCA3Ny41IDgzLjE5MDRWODMuMTkyNEM3Ny40OTk5IDkwLjU0MzEgNzEuNDgwMSA5Ni41IDY0IDk2LjVDNTYuNTE5OSA5Ni41IDUwLjUgOTAuNTQzMSA1MC41IDgzLjE5MjRWODMuMTkxNFoiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODQ0XzE1NjczKSIgc3Ryb2tlPSIjQkZEQkZFIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPGcgaWQ9IkFycm93cyI+CjxwYXRoIGlkPSJBcnJvdyAzIiBkPSJNOTIuNjY3OCA0NS4wMDI5QzkyLjMxNzUgNDUuMDAxMSA5MS45OCA0NS4xNDAzIDkxLjcyNTMgNDUuMzkxNkw4Ni4wMDEyIDUxLjA4NDFMODAuMjc2MSA0NS4zODg5QzgwLjAyMDQgNDUuMTM5IDc5LjY4MzQgNDUgNzkuMzMzMyA0NUM3OC45ODMyIDQ1IDc4LjY0NjIgNDUuMTM5IDc4LjM5MDUgNDUuMzg4OUM3OC4yNjczIDQ1LjUwODggNzguMTY5IDQ1LjY1NCA3OC4xMDE5IDQ1LjgxNTNDNzguMDM0NyA0NS45NzY3IDc4IDQ2LjE1MDcgNzggNDYuMzI2N0M3OCA0Ni41MDI2IDc4LjAzNDcgNDYuNjc2NyA3OC4xMDE5IDQ2LjgzODFDNzguMTY5IDQ2Ljk5OTQgNzguMjY3MyA0Ny4xNDQ2IDc4LjM5MDUgNDcuMjY0Nkw4NS4wNTcxIDUzLjg5N0M4NS4zMTI4IDU0LjE0NjkgODUuNjQ5OSA1NC4yODU5IDg2IDU0LjI4NTlDODYuMzUwMSA1NC4yODU5IDg2LjY4NzEgNTQuMTQ2OSA4Ni45NDI4IDUzLjg5N0w5My42MDk0IDQ3LjI2NDZDOTMuNzMyNyA0Ny4xNDQ2IDkzLjgzMDkgNDYuOTk5NCA5My44OTgxIDQ2LjgzODFDOTMuOTY1MyA0Ni42NzY3IDkzLjk5OTkgNDYuNTAyNiA5My45OTk5IDQ2LjMyNjdDOTMuOTk5OSA0Ni4xNTA3IDkzLjk2NTMgNDUuOTc2NyA5My44OTgxIDQ1LjgxNTNDOTMuODMwOSA0NS42NTQgOTMuNzMyNyA0NS41MDg4IDkzLjYwOTQgNDUuMzg4OUM5My4zNTQ2IDQ1LjEzODggOTMuMDE3NSA0NS4wMDA2IDkyLjY2NzggNDUuMDAyOVoiIGZpbGw9IiMyNTYzRUIiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC00OzAgMCIgZHVyPSIycyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9wYXRoPgo8cGF0aCBpZD0iQXJyb3cgMiIgZD0iTTkyLjY2NzggNTMuMzZDOTIuMzE3NSA1My4zNTgzIDkxLjk4IDUzLjQ5NzUgOTEuNzI1MyA1My43NDg4TDg2LjAwMTIgNTkuNDQxM0w4MC4yNzYxIDUzLjc0NkM4MC4wMjA0IDUzLjQ5NjIgNzkuNjgzNCA1My4zNTcyIDc5LjMzMzMgNTMuMzU3MkM3OC45ODMyIDUzLjM1NzIgNzguNjQ2MiA1My40OTYyIDc4LjM5MDUgNTMuNzQ2Qzc4LjI2NzMgNTMuODY2IDc4LjE2OSA1NC4wMTEyIDc4LjEwMTkgNTQuMTcyNUM3OC4wMzQ3IDU0LjMzMzkgNzggNTQuNTA3OSA3OCA1NC42ODM5Qzc4IDU0Ljg1OTggNzguMDM0NyA1NS4wMzM5IDc4LjEwMTkgNTUuMTk1MkM3OC4xNjkgNTUuMzU2NiA3OC4yNjczIDU1LjUwMTggNzguMzkwNSA1NS42MjE3TDg1LjA1NzEgNjIuMjU0MkM4NS4zMTI4IDYyLjUwNDEgODUuNjQ5OSA2Mi42NDMxIDg2IDYyLjY0MzFDODYuMzUwMSA2Mi42NDMxIDg2LjY4NzEgNjIuNTA0MSA4Ni45NDI4IDYyLjI1NDJMOTMuNjA5NCA1NS42MjE3QzkzLjczMjcgNTUuNTAxOCA5My44MzA5IDU1LjM1NjYgOTMuODk4MSA1NS4xOTUyQzkzLjk2NTMgNTUuMDMzOSA5My45OTk5IDU0Ljg1OTggOTMuOTk5OSA1NC42ODM5QzkzLjk5OTkgNTQuNTA3OSA5My45NjUzIDU0LjMzMzkgOTMuODk4MSA1NC4xNzI1QzkzLjgzMDkgNTQuMDExMiA5My43MzI3IDUzLjg2NiA5My42MDk0IDUzLjc0NkM5My4zNTQ2IDUzLjQ5NiA5My4wMTc1IDUzLjM1NzggOTIuNjY3OCA1My4zNloiIGZpbGw9IiMyNTYzRUIiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC00OzAgMCIgZHVyPSIycyIgYmVnaW49IjAuM3MiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L3BhdGg+CjxwYXRoIGlkPSJBcnJvdyAxIiBkPSJNOTIuNjY3OCA2MS43MTcyQzkyLjMxNzUgNjEuNzE1NSA5MS45OCA2MS44NTQ3IDkxLjcyNTMgNjIuMTA2TDg2LjAwMTIgNjcuNzk4NEw4MC4yNzYxIDYyLjEwMzJDODAuMDIwNCA2MS44NTM0IDc5LjY4MzQgNjEuNzE0NCA3OS4zMzMzIDYxLjcxNDRDNzguOTgzMiA2MS43MTQ0IDc4LjY0NjIgNjEuODUzNCA3OC4zOTA1IDYyLjEwMzJDNzguMjY3MyA2Mi4yMjMyIDc4LjE2OSA2Mi4zNjgzIDc4LjEwMTkgNjIuNTI5N0M3OC4wMzQ3IDYyLjY5MSA3OCA2Mi44NjUxIDc4IDYzLjA0MTFDNzggNjMuMjE3IDc4LjAzNDcgNjMuMzkxMSA3OC4xMDE5IDYzLjU1MjRDNzguMTY5IDYzLjcxMzggNzguMjY3MyA2My44NTkgNzguMzkwNSA2My45Nzg5TDg1LjA1NzEgNzAuNjExNEM4NS4zMTI4IDcwLjg2MTIgODUuNjQ5OSA3MS4wMDAyIDg2IDcxLjAwMDJDODYuMzUwMSA3MS4wMDAyIDg2LjY4NzEgNzAuODYxMiA4Ni45NDI4IDcwLjYxMTRMOTMuNjA5NCA2My45Nzg5QzkzLjczMjcgNjMuODU5IDkzLjgzMDkgNjMuNzEzOCA5My44OTgxIDYzLjU1MjRDOTMuOTY1MyA2My4zOTExIDkzLjk5OTkgNjMuMjE3IDkzLjk5OTkgNjMuMDQxMUM5My45OTk5IDYyLjg2NTEgOTMuOTY1MyA2Mi42OTEgOTMuODk4MSA2Mi41Mjk3QzkzLjgzMDkgNjIuMzY4MyA5My43MzI3IDYyLjIyMzIgOTMuNjA5NCA2Mi4xMDMyQzkzLjM1NDYgNjEuODUzMSA5My4wMTc1IDYxLjcxNSA5Mi42Njc4IDYxLjcxNzJaIiBmaWxsPSIjMjU2M0VCIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtNDswIDAiIGR1cj0iMnMiIGJlZ2luPSIwLjZzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9wYXRoPgo8L2c+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE4NDRfMTU2NzMiIHgxPSI2NCIgeTE9IjMxIiB4Mj0iNjQiIHkyPSI5Ny4xMjE1IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNEQkVBRkUiIHN0b3Atb3BhY2l0eT0iMC4yNSIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNCRkRCRkUiIHN0b3Atb3BhY2l0eT0iMC4yNSIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4NDRfMTU2NzMiPgo8cmVjdCB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4=","thermometer-warmer":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InRoZXJtb21ldGVyLXdhcm1lciIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4NDRfMTU2ODYpIj4KPGcgaWQ9IlRoZXJtb21ldGVyIE1lcmN1cnkiPgo8Y2lyY2xlIGlkPSJSZXNlcnZvaXIiIGN4PSI2NCIgY3k9IjgzIiByPSI5IiBmaWxsPSIjREMyNjI2Ii8+CjxyZWN0IGlkPSJWYWx1ZSIgeD0iNjEiIHk9IjUwIiB3aWR0aD0iNiIgaGVpZ2h0PSIyOSIgcng9IjMiIGZpbGw9IiNEQzI2MjYiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0yOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9yZWN0Pgo8L2c+CjxnIGlkPSJUaGVybW9tZXRlciBHbGFzcyI+CjxwYXRoIGlkPSJHbGFzcyIgZD0iTTUwLjUgODMuMTkxNEM1MC40OTUyIDgxLjA1NjYgNTEuMDE3NSA3OC45NTEgNTIuMDIzNCA3Ny4wNTE4QzUzLjAyOTQgNzUuMTUyNSA1NC40OTAxIDczLjUxNCA1Ni4yODQxIDcyLjI3NTRDNTYuNDE5MiA3Mi4xODIxIDU2LjQ5OTkgNzIuMDI4NCA1Ni41IDcxLjg2NDNWMzguNzc5M0M1Ni41IDM2Ljg1MzQgNTcuMjg2NCAzNS4wMDI5IDU4LjY5MTQgMzMuNjM2N0M2MC4wOTY5IDMyLjI3IDYyLjAwNjQgMzEuNSA2NCAzMS41QzY1Ljk5MzUgMzEuNSA2Ny45MDMgMzIuMjcgNjkuMzA4NiAzMy42MzY3QzcwLjcxMzYgMzUuMDAyOSA3MS41IDM2Ljg1MzQgNzEuNSAzOC43NzkzVjQyLjA0NjlINjVDNjQuNzIzOSA0Mi4wNDY5IDY0LjUgNDIuMjcwOCA2NC41IDQyLjU0NjlDNjQuNSA0Mi44MjMgNjQuNzIzOCA0My4wNDY5IDY1IDQzLjA0NjlINzEuNVY0OS44MjYySDY1QzY0LjcyMzggNDkuODI2MiA2NC41IDUwLjA1IDY0LjUgNTAuMzI2MkM2NC41MDAxIDUwLjYwMjIgNjQuNzIzOSA1MC44MjYyIDY1IDUwLjgyNjJINzEuNVY1Ny42MDQ1SDY1QzY0LjcyNCA1Ny42MDQ1IDY0LjUwMDIgNTcuODI4NiA2NC41IDU4LjEwNDVDNjQuNSA1OC4zODA2IDY0LjcyMzggNTguNjA0NSA2NSA1OC42MDQ1SDcxLjVWNzEuODM5OEM3MS41IDcyLjAwNCA3MS41ODA3IDcyLjE1NzYgNzEuNzE1OCA3Mi4yNTFDNzMuNTEzMiA3My40OTE5IDc0Ljk3NjMgNzUuMTM0NCA3NS45ODI0IDc3LjAzODFDNzYuOTg4NCA3OC45NDE2IDc3LjUwODYgODEuMDUxOCA3Ny41IDgzLjE5MDRWODMuMTkyNEM3Ny40OTk5IDkwLjU0MzEgNzEuNDgwMSA5Ni41IDY0IDk2LjVDNTYuNTE5OSA5Ni41IDUwLjUgOTAuNTQzMSA1MC41IDgzLjE5MjRWODMuMTkxNFoiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODQ0XzE1Njg2KSIgc3Ryb2tlPSIjQkZEQkZFIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPGcgaWQ9IkFycm93cyI+CjxwYXRoIGlkPSJBcnJvdyAzIiBkPSJNOTIuNjY3OCA3MC45OTc0QzkyLjMxNzUgNzAuOTk5MSA5MS45OCA3MC44NTk5IDkxLjcyNTMgNzAuNjA4Nkw4Ni4wMDEyIDY0LjkxNjJMODAuMjc2MSA3MC42MTE0QzgwLjAyMDQgNzAuODYxMiA3OS42ODM0IDcxLjAwMDIgNzkuMzMzMyA3MS4wMDAyQzc4Ljk4MzIgNzEuMDAwMiA3OC42NDYyIDcwLjg2MTIgNzguMzkwNSA3MC42MTE0Qzc4LjI2NzMgNzAuNDkxNCA3OC4xNjkgNzAuMzQ2MyA3OC4xMDE5IDcwLjE4NDlDNzguMDM0NyA3MC4wMjM2IDc4IDY5Ljg0OTUgNzggNjkuNjczNUM3OCA2OS40OTc2IDc4LjAzNDcgNjkuMzIzNSA3OC4xMDE5IDY5LjE2MjJDNzguMTY5IDY5LjAwMDggNzguMjY3MyA2OC44NTU2IDc4LjM5MDUgNjguNzM1N0w4NS4wNTcxIDYyLjEwMzJDODUuMzEyOCA2MS44NTM0IDg1LjY0OTkgNjEuNzE0NCA4NiA2MS43MTQ0Qzg2LjM1MDEgNjEuNzE0NCA4Ni42ODcxIDYxLjg1MzQgODYuOTQyOCA2Mi4xMDMyTDkzLjYwOTQgNjguNzM1N0M5My43MzI3IDY4Ljg1NTYgOTMuODMwOSA2OS4wMDA4IDkzLjg5ODEgNjkuMTYyMkM5My45NjUzIDY5LjMyMzUgOTMuOTk5OSA2OS40OTc2IDkzLjk5OTkgNjkuNjczNUM5My45OTk5IDY5Ljg0OTUgOTMuOTY1MyA3MC4wMjM2IDkzLjg5ODEgNzAuMTg0OUM5My44MzA5IDcwLjM0NjMgOTMuNzMyNyA3MC40OTE0IDkzLjYwOTQgNzAuNjExNEM5My4zNTQ2IDcwLjg2MTUgOTMuMDE3NSA3MC45OTk2IDkyLjY2NzggNzAuOTk3NFoiIGZpbGw9IiNFRjQ0NDQiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC00OzAgMCIgZHVyPSIycyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9wYXRoPgo8cGF0aCBpZD0iQXJyb3cgMiIgZD0iTTkyLjY2NzggNjIuNjQwMkM5Mi4zMTc1IDYyLjY0MiA5MS45OCA2Mi41MDI3IDkxLjcyNTMgNjIuMjUxNEw4Ni4wMDEyIDU2LjU1OUw4MC4yNzYxIDYyLjI1NDJDODAuMDIwNCA2Mi41MDQxIDc5LjY4MzQgNjIuNjQzMSA3OS4zMzMzIDYyLjY0MzFDNzguOTgzMiA2Mi42NDMxIDc4LjY0NjIgNjIuNTA0MSA3OC4zOTA1IDYyLjI1NDJDNzguMjY3MyA2Mi4xMzQyIDc4LjE2OSA2MS45ODkxIDc4LjEwMTkgNjEuODI3N0M3OC4wMzQ3IDYxLjY2NjQgNzggNjEuNDkyMyA3OCA2MS4zMTY0Qzc4IDYxLjE0MDQgNzguMDM0NyA2MC45NjYzIDc4LjEwMTkgNjAuODA1Qzc4LjE2OSA2MC42NDM3IDc4LjI2NzMgNjAuNDk4NSA3OC4zOTA1IDYwLjM3ODVMODUuMDU3MSA1My43NDZDODUuMzEyOCA1My40OTYyIDg1LjY0OTkgNTMuMzU3MiA4NiA1My4zNTcyQzg2LjM1MDEgNTMuMzU3MiA4Ni42ODcxIDUzLjQ5NjIgODYuOTQyOCA1My43NDZMOTMuNjA5NCA2MC4zNzg1QzkzLjczMjcgNjAuNDk4NSA5My44MzA5IDYwLjY0MzcgOTMuODk4MSA2MC44MDVDOTMuOTY1MyA2MC45NjYzIDkzLjk5OTkgNjEuMTQwNCA5My45OTk5IDYxLjMxNjRDOTMuOTk5OSA2MS40OTIzIDkzLjk2NTMgNjEuNjY2NCA5My44OTgxIDYxLjgyNzdDOTMuODMwOSA2MS45ODkxIDkzLjczMjcgNjIuMTM0MiA5My42MDk0IDYyLjI1NDJDOTMuMzU0NiA2Mi41MDQzIDkzLjAxNzUgNjIuNjQyNSA5Mi42Njc4IDYyLjY0MDJaIiBmaWxsPSIjRUY0NDQ0Ij48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtNDswIDAiIGR1cj0iMnMiIGJlZ2luPSIwLjNzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9wYXRoPgo8cGF0aCBpZD0iQXJyb3cgMSIgZD0iTTkyLjY2NzggNTQuMjgzQzkyLjMxNzUgNTQuMjg0OCA5MS45OCA1NC4xNDU2IDkxLjcyNTMgNTMuODk0M0w4Ni4wMDEyIDQ4LjIwMThMODAuMjc2MSA1My44OTdDODAuMDIwNCA1NC4xNDY5IDc5LjY4MzQgNTQuMjg1OSA3OS4zMzMzIDU0LjI4NTlDNzguOTgzMiA1NC4yODU5IDc4LjY0NjIgNTQuMTQ2OSA3OC4zOTA1IDUzLjg5N0M3OC4yNjczIDUzLjc3NzEgNzguMTY5IDUzLjYzMTkgNzguMTAxOSA1My40NzA2Qzc4LjAzNDcgNTMuMzA5MiA3OCA1My4xMzUxIDc4IDUyLjk1OTJDNzggNTIuNzgzMiA3OC4wMzQ3IDUyLjYwOTIgNzguMTAxOSA1Mi40NDc4Qzc4LjE2OSA1Mi4yODY1IDc4LjI2NzMgNTIuMTQxMyA3OC4zOTA1IDUyLjAyMTNMODUuMDU3MSA0NS4zODg5Qzg1LjMxMjggNDUuMTM5IDg1LjY0OTkgNDUgODYgNDVDODYuMzUwMSA0NSA4Ni42ODcxIDQ1LjEzOSA4Ni45NDI4IDQ1LjM4ODlMOTMuNjA5NCA1Mi4wMjEzQzkzLjczMjcgNTIuMTQxMyA5My44MzA5IDUyLjI4NjUgOTMuODk4MSA1Mi40NDc4QzkzLjk2NTMgNTIuNjA5MiA5My45OTk5IDUyLjc4MzIgOTMuOTk5OSA1Mi45NTkyQzkzLjk5OTkgNTMuMTM1MSA5My45NjUzIDUzLjMwOTIgOTMuODk4MSA1My40NzA2QzkzLjgzMDkgNTMuNjMxOSA5My43MzI3IDUzLjc3NzEgOTMuNjA5NCA1My44OTdDOTMuMzU0NiA1NC4xNDcxIDkzLjAxNzUgNTQuMjg1MyA5Mi42Njc4IDU0LjI4M1oiIGZpbGw9IiNFRjQ0NDQiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC00OzAgMCIgZHVyPSIycyIgYmVnaW49IjAuNnMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAuNTggMTsgLjQyIDAgLjU4IDEiLz48L3BhdGg+CjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg0NF8xNTY4NiIgeDE9IjY0IiB5MT0iMzEiIHgyPSI2NCIgeTI9Ijk3LjEyMTUiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iI0RCRUFGRSIgc3RvcC1vcGFjaXR5PSIwLjI1Ii8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0JGREJGRSIgc3RvcC1vcGFjaXR5PSIwLjI1Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg0NF8xNTY4NiI+CjxyZWN0IHdpZHRoPSIxMjgiIGhlaWdodD0iMTI4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPg==",thunderstorms:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InRodW5kZXJzdG9ybXMiIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xODU4Xzk5MTEpIj4KPGcgaWQ9IlNreSI+CjxnIGlkPSJDbG91ZHMiPgo8ZyBpZD0iQ2xvdWQiPgo8cGF0aCBpZD0iQ2xvdWRfMiIgZD0iTTU1LjI2MjUgNDguNDc0NkM2MC4xMjI4IDQwLjYxMTEgNzAuMjk3NiAzNy4zOCA3OC44MTUyIDQwLjk0MzRDODcuMzIxNSA0NC41MDIzIDkyLjEzODEgNTQuMDAyNiA4OS45MDMxIDYyLjk2NDhMODkuNzQxOSA2My42MTQzTDkwLjQxMDkgNjMuNTg1Qzk3LjQyMDUgNjMuMjc5MSAxMDMuNSA2OC45OTE3IDEwMy41IDc2LjAyODNDMTAzLjUgODIuODM5NSA5Ny43NzE5IDg4LjQ5OTcgOTAuOTc3MyA4OC41SDM3Ljk1MzlDMzEuMTI3NiA4OC41MDE4IDI1LjIwMyA4My4xNzA5IDI0LjU1OTMgNzYuMzYwNEMyMy45MTU5IDY5LjU1MTggMjguNzM3MSA2My4yMTI0IDM1LjQ0MzEgNjEuOTQ1M0wzNS45MjY1IDYxLjg1MzVMMzUuODQyNSA2MS4zNjkxQzM1LjAyNTggNTYuNjIzOSAzNy4xMjU5IDUxLjcxNjggNDEuMTA1MiA0OS4wMTI3QzQ1LjA5NTIgNDYuMzAxNCA1MC40NDYxIDQ2LjE1MzcgNTQuNTc5OCA0OC42Mzk2TDU1LjAwMjcgNDguODk0NUw1NS4yNjI1IDQ4LjQ3NDZaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTg1OF85OTExKSIgc3Ryb2tlPSIjRTZFRkZDIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtMzswIDAiIGR1cj0iM3MiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvZz4KPC9nPgo8ZyBpZD0iTGlnaHRuaW5nIj4KPHBhdGggaWQ9IkxpZ2h0bmluZyBCb2x0IiBkPSJNNzEuMTcyOSA2OC41TDYzLjU1NjYgODMuMDQxTDYzLjE3MjkgODMuNzcyNUg3NS4wMDJMNTYuOTUyMSAxMDcuODkyTDYwLjQ4OTMgOTEuMDExN0w2MC42MTYyIDkwLjQwOTJINTIuNzA0MUw2MC4zNTU1IDY4LjVINzEuMTcyOVoiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8xODU4Xzk5MTEpIiBzdHJva2U9IiNGNkE4MjMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCI+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ib3BhY2l0eSIgdmFsdWVzPSIxOzE7MDsxOzA7MTswOzE7MSIgZHVyPSIycyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4yNTswLjMzOzAuNDI7MC41OzAuNTc7MC42MzswLjY3OzEiLz48L3BhdGg+CjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE4NThfOTkxMSIgeDE9IjY0LjAwMDkiIHkxPSIzOSIgeDI9IjY0LjAwMDkiIHkyPSI4OSIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjRjNGN0ZFIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0U2RUZGQyIvPgo8L2xpbmVhckdyYWRpZW50Pgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MV9saW5lYXJfMTg1OF85OTExIiB4MT0iNjQuNTI4IiB5MT0iNjYuMDM3NyIgeDI9Ijg0LjQxNDQiIHkyPSI3Ny40NTcyIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGN0IyM0IiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRjZBODIzIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTg1OF85OTExIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+","thunderstorms-rain":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InRodW5kZXJzdG9ybXMtcmFpbiIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4NThfOTkzMykiPgo8ZyBpZD0iU2t5Ij4KPGcgaWQ9IkNsb3VkcyI+CjxnIGlkPSJDbG91ZCI+CjxwYXRoIGlkPSJDbG91ZF8yIiBkPSJNNTUuMjYyNSA0OC40NzQ2QzYwLjEyMjggNDAuNjExMSA3MC4yOTc2IDM3LjM4IDc4LjgxNTIgNDAuOTQzNEM4Ny4zMjE1IDQ0LjUwMjMgOTIuMTM4MSA1NC4wMDI2IDg5LjkwMzEgNjIuOTY0OEw4OS43NDE5IDYzLjYxNDNMOTAuNDEwOSA2My41ODVDOTcuNDIwNSA2My4yNzkxIDEwMy41IDY4Ljk5MTcgMTAzLjUgNzYuMDI4M0MxMDMuNSA4Mi44Mzk1IDk3Ljc3MTkgODguNDk5NyA5MC45NzczIDg4LjVIMzcuOTUzOUMzMS4xMjc2IDg4LjUwMTggMjUuMjAzIDgzLjE3MDkgMjQuNTU5MyA3Ni4zNjA0QzIzLjkxNTkgNjkuNTUxOCAyOC43MzcxIDYzLjIxMjQgMzUuNDQzMSA2MS45NDUzTDM1LjkyNjUgNjEuODUzNUwzNS44NDI1IDYxLjM2OTFDMzUuMDI1OCA1Ni42MjM5IDM3LjEyNTkgNTEuNzE2OCA0MS4xMDUyIDQ5LjAxMjdDNDUuMDk1MiA0Ni4zMDE0IDUwLjQ0NjEgNDYuMTUzNyA1NC41Nzk4IDQ4LjYzOTZMNTUuMDAyNyA0OC44OTQ1TDU1LjI2MjUgNDguNDc0NloiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xODU4Xzk5MzMpIiBzdHJva2U9IiNFNkVGRkMiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIvPgo8L2c+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIC0zOzAgMCIgZHVyPSIzcyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgY2FsY01vZGU9InNwbGluZSIga2V5U3BsaW5lcz0iLjQyIDAgLjU4IDE7IC40MiAwIC41OCAxIi8+PC9nPgo8L2c+CjxnIGlkPSJQcmVjaXBpdGF0aW9uIj4KPGcgaWQ9IlJhaW5kcm9wcyI+CjxwYXRoIGlkPSJSYWluZHJvcCAxIiBkPSJNNTIgODNWOTUiIHN0cm9rZT0iIzBBNUFENCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAxIDEiLz48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjA7MTsxOzAiIGR1cj0iMXMiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGtleVRpbWVzPSIwOzAuMTU7MC44NTsxIi8+PC9wYXRoPgo8cGF0aCBpZD0iUmFpbmRyb3AgMiIgZD0iTTY0IDgzVjk1IiBzdHJva2U9IiMwQTVBRDQiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBvcGFjaXR5PSIwIj48YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAyMCIgZHVyPSIxcyIgYmVnaW49IjAuNHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBjYWxjTW9kZT0ic3BsaW5lIiBrZXlTcGxpbmVzPSIuNDIgMCAxIDEiLz48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjA7MTsxOzAiIGR1cj0iMXMiIGJlZ2luPSIwLjRzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIga2V5VGltZXM9IjA7MC4xNTswLjg1OzEiLz48L3BhdGg+CjxwYXRoIGlkPSJSYWluZHJvcCAzIiBkPSJNNzYgODNWOTUiIHN0cm9rZT0iIzBBNUFENCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiIG9wYWNpdHk9IjAiPjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0idHJhbnNsYXRlIiB2YWx1ZXM9IjAgMDswIDIwIiBkdXI9IjFzIiBiZWdpbj0iMC44cyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIDEgMSIvPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMDsxOzE7MCIgZHVyPSIxcyIgYmVnaW49IjAuOHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjE1OzAuODU7MSIvPjwvcGF0aD4KPC9nPgo8L2c+CjxnIGlkPSJMaWdodG5pbmciPgo8cGF0aCBpZD0iTGlnaHRuaW5nIEJvbHQiIGQ9Ik03MS4xNzI5IDY4LjVMNjMuNTU2NiA4My4wNDFMNjMuMTcyOSA4My43NzI1SDc1LjAwMkw1Ni45NTIxIDEwNy44OTJMNjAuNDg5MyA5MS4wMTE3TDYwLjYxNjIgOTAuNDA5Mkg1Mi43MDQxTDYwLjM1NTUgNjguNUg3MS4xNzI5WiIgZmlsbD0idXJsKCNwYWludDFfbGluZWFyXzE4NThfOTkzMykiIHN0cm9rZT0iI0Y2QTgyMyIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIj48YW5pbWF0ZSBhdHRyaWJ1dGVOYW1lPSJvcGFjaXR5IiB2YWx1ZXM9IjE7MTswOzE7MDsxOzA7MTsxIiBkdXI9IjJzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjI1OzAuMzM7MC40MjswLjU7MC41NzswLjYzOzAuNjc7MSIvPjwvcGF0aD4KPC9nPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTg1OF85OTMzIiB4MT0iNjQuMDAwOSIgeTE9IjM5IiB4Mj0iNjQuMDAwOSIgeTI9Ijg5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGM0Y3RkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRTZFRkZDIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQxX2xpbmVhcl8xODU4Xzk5MzMiIHgxPSI2NC41MjgiIHkxPSI2Ni4wMzc3IiB4Mj0iODQuNDE0NCIgeTI9Ijc3LjQ1NzIiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iI0Y3QjIzQiIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNGNkE4MjMiLz4KPC9saW5lYXJHcmFkaWVudD4KPGNsaXBQYXRoIGlkPSJjbGlwMF8xODU4Xzk5MzMiPgo8cmVjdCB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4=","uv-index":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9InV2LWluZGV4IiBjbGlwLXBhdGg9InVybCgjY2xpcDBfMTgzN180OTMwKSI+CjxnIGlkPSJVViBTdW4iPgo8bWFzayBpZD0ibWFzazBfMTgzN180OTMwIiBzdHlsZT0ibWFzay10eXBlOmFscGhhIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCI+CjxwYXRoIGlkPSJDdXRvdXQiIGQ9Ik0xMjggMEgwVjEyOEg2NFY4NUM2NCA3My40MDIgNzMuNDAyIDY0IDg1IDY0SDEyOFYwWiIgZmlsbD0iYmxhY2siLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzE4MzdfNDkzMCkiPgo8ZyBpZD0iU3VuIj4KPGNpcmNsZSBpZD0iQ29yZSIgY3g9IjY0IiBjeT0iNjMuOTk5OSIgcj0iMTkuNSIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzE4MzdfNDkzMCkiIHN0cm9rZT0iI0Y4QUYxOCIvPgo8ZyBpZD0iUmF5cyI+CjxwYXRoIGQ9Ik02MSAxOUM2MSAxNy4zNDMxIDYyLjM0MzEgMTYgNjQgMTZDNjUuNjU2OCAxNiA2NyAxNy4zNDMxIDY3IDE5VjMzQzY3IDM0LjY1NjkgNjUuNjU2OCAzNiA2NCAzNkM2Mi4zNDMxIDM2IDYxIDM0LjY1NjkgNjEgMzNWMTlaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik05My42OTg1IDMwLjA1ODlDOTQuODcgMjguODg3MyA5Ni43Njk2IDI4Ljg4NzMgOTcuOTQxMSAzMC4wNTg5Qzk5LjExMjcgMzEuMjMwNCA5OS4xMTI3IDMzLjEyOTkgOTcuOTQxMSAzNC4zMDE1TDg4LjA0MTYgNDQuMjAxQzg2Ljg3MDEgNDUuMzcyNiA4NC45NzA2IDQ1LjM3MjYgODMuNzk5IDQ0LjIwMUM4Mi42Mjc0IDQzLjAyOTQgODIuNjI3NCA0MS4xMjk5IDgzLjc5OSAzOS45NTg0TDkzLjY5ODUgMzAuMDU4OVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTEwOSA2MUMxMTAuNjU3IDYxIDExMiA2Mi4zNDMyIDExMiA2NEMxMTIgNjUuNjU2OSAxMTAuNjU3IDY3IDEwOSA2N0g5NUM5My4zNDMxIDY3IDkyIDY1LjY1NjkgOTIgNjRDOTIgNjIuMzQzMiA5My4zNDMxIDYxIDk1IDYxSDEwOVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTk3Ljk0MTEgOTMuNjk4NUM5OS4xMTI3IDk0Ljg3MDEgOTkuMTEyNyA5Ni43Njk2IDk3Ljk0MTEgOTcuOTQxMUM5Ni43Njk2IDk5LjExMjcgOTQuODcwMSA5OS4xMTI3IDkzLjY5ODUgOTcuOTQxMUw4My43OTkgODguMDQxNkM4Mi42Mjc0IDg2Ljg3MDEgODIuNjI3NCA4NC45NzA2IDgzLjc5OSA4My43OTlDODQuOTcwNiA4Mi42Mjc0IDg2Ljg3MDEgODIuNjI3NCA4OC4wNDE2IDgzLjc5OUw5Ny45NDExIDkzLjY5ODVaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik02MSA5NUM2MSA5My4zNDMxIDYyLjM0MzEgOTIgNjQgOTJDNjUuNjU2OCA5MiA2NyA5My4zNDMxIDY3IDk1VjEwOUM2NyAxMTAuNjU3IDY1LjY1NjggMTEyIDY0IDExMkM2Mi4zNDMxIDExMiA2MSAxMTAuNjU3IDYxIDEwOVY5NVoiIGZpbGw9IiNGOEFGMTgiLz4KPHBhdGggZD0iTTM5Ljk1ODQgODMuNzk5QzQxLjEyOTkgODIuNjI3NCA0My4wMjk0IDgyLjYyNzQgNDQuMjAxIDgzLjc5OUM0NS4zNzI2IDg0Ljk3MDYgNDUuMzcyNiA4Ni44NzAxIDQ0LjIwMSA4OC4wNDE2TDM0LjMwMTUgOTcuOTQxMUMzMy4xMjk5IDk5LjExMjcgMzEuMjMwNCA5OS4xMTI3IDMwLjA1ODkgOTcuOTQxMUMyOC44ODczIDk2Ljc2OTYgMjguODg3MyA5NC44NyAzMC4wNTg5IDkzLjY5ODVMMzkuOTU4NCA4My43OTlaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik0zMyA2MUMzNC42NTY5IDYxIDM2IDYyLjM0MzEgMzYgNjRDMzYgNjUuNjU2OCAzNC42NTY5IDY3IDMzIDY3SDE5QzE3LjM0MzEgNjcgMTYgNjUuNjU2OCAxNiA2NEMxNiA2Mi4zNDMxIDE3LjM0MzEgNjEgMTkgNjFIMzNaIiBmaWxsPSIjRjhBRjE4Ii8+CjxwYXRoIGQ9Ik00NC4yMDEgMzkuOTU4NEM0NS4zNzI2IDQxLjEyOTkgNDUuMzcyNiA0My4wMjk0IDQ0LjIwMSA0NC4yMDFDNDMuMDI5NCA0NS4zNzI2IDQxLjEyOTkgNDUuMzcyNiAzOS45NTg0IDQ0LjIwMUwzMC4wNTg5IDM0LjMwMTVDMjguODg3MyAzMy4xMjk5IDI4Ljg4NzMgMzEuMjMwNSAzMC4wNTg5IDMwLjA1ODlDMzEuMjMwNSAyOC44ODczIDMzLjEyOTkgMjguODg3MyAzNC4zMDE1IDMwLjA1ODlMNDQuMjAxIDM5Ljk1ODRaIiBmaWxsPSIjRjhBRjE4Ii8+CjxhbmltYXRlVHJhbnNmb3JtIGF0dHJpYnV0ZU5hbWU9InRyYW5zZm9ybSIgdHlwZT0icm90YXRlIiB2YWx1ZXM9IjAgNjQuMCA2NC4wOzM2MCA2NC4wIDY0LjAiIGR1cj0iNnMiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiLz48L2c+CjwvZz4KPHBhdGggaWQ9IkZpeCIgZD0iTTYzLjUgODMuNUM2NC4wMzU5IDcyLjAzMDUgNzEuNzU2NCA2My44MzEyIDgzLjUgNjMuNTAwMSIgc3Ryb2tlPSIjRjhBRjE4Ii8+CjwvZz4KPC9nPgo8cGF0aCBpZD0iVVYiIGQ9Ik04Ny42MDYgOTcuNDE0Qzg1Ljg0MiA5Ny40MTQgODQuNDg2IDk3IDgzLjUzOCA5Ni4xNzJDODIuNTkgOTUuMzQ0IDgyLjExNiA5NC4xNTYgODIuMTE2IDkyLjYwOFY4NC4xODRIODUuNDgyVjkyLjYyNkM4NS40ODIgOTMuOTgyIDg2LjE5NiA5NC42NiA4Ny42MjQgOTQuNjZDODkuMDQgOTQuNjYgODkuNzQ4IDkzLjk4MiA4OS43NDggOTIuNjI2Vjg0LjE4NEg5My4xMTRWOTIuNjA4QzkzLjExNCA5NC4xNjggOTIuNjQgOTUuMzYyIDkxLjY5MiA5Ni4xOUM5MC43NDQgOTcuMDA2IDg5LjM4MiA5Ny40MTQgODcuNjA2IDk3LjQxNFpNMTAxLjUyNiA4OS40MjJMMTAzLjAyIDg0LjE4NEgxMDYuNDRMMTAyLjMgOTdIOTguNzM2M0w5NC41OTYzIDg0LjE4NEg5OC4wNTIzTDk5LjU2NDMgODkuNDA0TDEwMC41NTQgOTMuNDM2TDEwMS41MjYgODkuNDIyWiIgZmlsbD0iIzIwMjkzOSIvPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTgzN180OTMwIiB4MT0iNjQiIHkxPSI0My45OTk5IiB4Mj0iNjQiIHkyPSI4My45OTk5IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiNGQkJGMjQiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjRjhBRjE4Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTgzN180OTMwIj4KPHJlY3Qgd2lkdGg9IjEyOCIgaGVpZ2h0PSIxMjgiIGZpbGw9IndoaXRlIi8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+","weather-alarm":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9IndlYXRoZXItYWxhcm0iIGNsaXAtcGF0aD0idXJsKCNjbGlwMF8xOTA1XzE5MDcwKSI+CjxnIGlkPSJTa3kiPgo8ZyBpZD0iQ2xvdWRzIj4KPGcgaWQ9IkNsb3VkIj4KPHBhdGggaWQ9IkNsb3VkXzIiIGQ9Ik01NS4yNjIzIDQ4LjQ3NDZDNjAuMTIyNyA0MC42MTExIDcwLjI5NzUgMzcuMzggNzguODE1MSA0MC45NDM0Qzg3LjMyMTQgNDQuNTAyMyA5Mi4xMzggNTQuMDAyNiA4OS45MDMgNjIuOTY0OEw4OS43NDE4IDYzLjYxNDNMOTAuNDEwOCA2My41ODVDOTcuNDIwMyA2My4yNzkxIDEwMy41IDY4Ljk5MTcgMTAzLjUgNzYuMDI4M0MxMDMuNSA4Mi44Mzk1IDk3Ljc3MTcgODguNDk5NyA5MC45NzcyIDg4LjVIMzcuOTUzN0MzMS4xMjc1IDg4LjUwMTggMjUuMjAyOSA4My4xNzA5IDI0LjU1OTIgNzYuMzYwNEMyMy45MTU4IDY5LjU1MTggMjguNzM2OSA2My4yMTI0IDM1LjQ0MyA2MS45NDUzTDM1LjkyNjQgNjEuODUzNUwzNS44NDI0IDYxLjM2OTFDMzUuMDI1NiA1Ni42MjM5IDM3LjEyNTggNTEuNzE2OCA0MS4xMDUxIDQ5LjAxMjdDNDUuMDk1MSA0Ni4zMDE0IDUwLjQ0NTkgNDYuMTUzNyA1NC41Nzk3IDQ4LjYzOTZMNTUuMDAyNiA0OC44OTQ1TDU1LjI2MjMgNDguNDc0NloiIGZpbGw9InVybCgjcGFpbnQwX2xpbmVhcl8xOTA1XzE5MDcwKSIgc3Ryb2tlPSIjRTZFRkZDIiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiLz4KPC9nPgo8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InRyYW5zbGF0ZSIgdmFsdWVzPSIwIDA7MCAtMzswIDAiIGR1cj0iM3MiIGJlZ2luPSIwcyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiIGNhbGNNb2RlPSJzcGxpbmUiIGtleVNwbGluZXM9Ii40MiAwIC41OCAxOyAuNDIgMCAuNTggMSIvPjwvZz4KPC9nPgo8ZyBpZD0iQWxlcnQiPgo8cGF0aCBpZD0iRXhjbGFtYXRpb24iIGQ9Ik04OS44MzUgNjguNzVDOTAuNzk3MiA2Ny4wODMzIDkzLjIwMjggNjcuMDgzMyA5NC4xNjUgNjguNzVMMTA2LjI4OSA4OS43NUMxMDcuMjUxIDkxLjQxNjcgMTA2LjA0OSA5My41IDEwNC4xMjQgOTMuNUg3OS44NzZDNzguMDExNSA5My41IDc2LjgyNDMgOTEuNTQ0NyA3Ny42MjcgODkuOTA3Mkw3Ny43MTA5IDg5Ljc1TDg5LjgzNSA2OC43NVoiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8xOTA1XzE5MDcwKSIgc3Ryb2tlPSIjMjAyOTM5Ii8+CjxwYXRoIGlkPSJFeGNsYW1hdGlvbk1hcmsiIGQ9Ik05Mi43NTgyIDg0LjU5SDkxLjI2NDJMOTAuNDE4MiA3OS41NjhWNzYuMTg0SDkzLjU4NjJWNzkuNTY4TDkyLjc1ODIgODQuNTlaTTkzLjYwNDIgODlIOTAuNDAwMlY4NS45OTRIOTMuNjA0MlY4OVoiIGZpbGw9IndoaXRlIi8+CjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMTsxOzA7MDsxIiBkdXI9IjFzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjI5NDswLjU7MC43OTQ7MSIvPjwvZz4KPC9nPgo8ZGVmcz4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDBfbGluZWFyXzE5MDVfMTkwNzAiIHgxPSI2NC4wMDA4IiB5MT0iMzkiIHgyPSI2NC4wMDA4IiB5Mj0iODkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iI0YzRjdGRSIvPgo8c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNFNkVGRkMiLz4KPC9saW5lYXJHcmFkaWVudD4KPGxpbmVhckdyYWRpZW50IGlkPSJwYWludDFfbGluZWFyXzE5MDVfMTkwNzAiIHgxPSI5MiIgeTE9IjY3IiB4Mj0iOTIiIHkyPSI5NCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcCBzdG9wLWNvbG9yPSIjMzY0RDZFIi8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzIwMjkzOSIvPgo8L2xpbmVhckdyYWRpZW50Pgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE5MDVfMTkwNzAiPgo8cmVjdCB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4=",wind:"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9IndpbmQiPgo8ZyBpZD0iV2luZCI+CjxwYXRoIGlkPSJXaW5kIExpbmUgMSIgZD0iTTg3Ljc5IDQwLjEzNTJDOTMuOTc1NiAzMy4zNDcgMTA1IDM4LjQwNDkgMTA1IDQ3LjQ0NjNDMTA1IDUzLjI3NDYgMTAwLjUyMiA1OCA5NSA1OEgyNCIgc3Ryb2tlPSIjRTJFOEYwIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtZGFzaGFycmF5PSI1MCI+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ic3Ryb2tlLWRhc2hvZmZzZXQiIHZhbHVlcz0iMDsxMDAwIiBkdXI9IjZzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIi8+PC9wYXRoPgo8cGF0aCBpZD0iV2luZCBMaW5lIDFfMiIgZD0iTTYwLjEyODEgODcuODY4QzY2LjQyMDIgOTQuNTE4NiA3OCA4OS44NzE3IDc4IDgwLjU1NTZDNzggNzQuNzI2MyA3My4zNTAzIDcwIDY3LjYxNTQgNzBDNjEuODgwNSA3MCAyNCA3MCAyNCA3MCIgc3Ryb2tlPSIjRTJFOEYwIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtZGFzaGFycmF5PSI1MCI+PGFuaW1hdGUgYXR0cmlidXRlTmFtZT0ic3Ryb2tlLWRhc2hvZmZzZXQiIHZhbHVlcz0iMDsxMDAwIiBkdXI9IjZzIiBiZWdpbj0iMC4ycyIgcmVwZWF0Q291bnQ9ImluZGVmaW5pdGUiLz48L3BhdGg+CjwvZz4KPC9nPgo8L3N2Zz4=","wind-alert":"data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9IndpbmQtYWxlcnQiPgo8ZyBpZD0iQWxlcnQiPgo8cGF0aCBpZD0iRXhjbGFtYXRpb24iIGQ9Ik05OC44MzUgNzAuNzVDOTkuNzk3MiA2OS4wODMzIDEwMi4yMDMgNjkuMDgzMyAxMDMuMTY1IDcwLjc1TDExNS4yODkgOTEuNzVDMTE2LjI1MSA5My40MTY3IDExNS4wNDkgOTUuNSAxMTMuMTI0IDk1LjVIODguODc2Qzg3LjAxMTUgOTUuNSA4NS44MjQzIDkzLjU0NDcgODYuNjI3IDkxLjkwNzJMODYuNzEwOSA5MS43NUw5OC44MzUgNzAuNzVaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMTg2OF80Mzc0KSIgc3Ryb2tlPSIjMjAyOTM5Ii8+CjxwYXRoIGlkPSJFeGNsYW1hdGlvbk1hcmsiIGQ9Ik0xMDEuNzU4IDg2LjU5SDEwMC4yNjRMOTkuNDE4MiA4MS41NjhWNzguMTg0SDEwMi41ODZWODEuNTY4TDEwMS43NTggODYuNTlaTTEwMi42MDQgOTFIOTkuNDAwMlY4Ny45OTRIMTAyLjYwNFY5MVoiIGZpbGw9IndoaXRlIi8+CjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9Im9wYWNpdHkiIHZhbHVlcz0iMTsxOzA7MDsxIiBkdXI9IjFzIiBiZWdpbj0iMHMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIiBrZXlUaW1lcz0iMDswLjI5NDswLjU7MC43OTQ7MSIvPjwvZz4KPGcgaWQ9IldpbmQiPgo8cGF0aCBpZD0iV2luZCBMaW5lIDEiIGQ9Ik04Ny43OSA0MC4xMzUyQzkzLjk3NTYgMzMuMzQ3IDEwNSAzOC40MDQ5IDEwNSA0Ny40NDYzQzEwNSA1My4yNzQ2IDEwMC41MjIgNTggOTUgNThIMjQiIHN0cm9rZT0iI0UyRThGMCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWRhc2hhcnJheT0iNTAiPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9InN0cm9rZS1kYXNob2Zmc2V0IiB2YWx1ZXM9IjA7MTAwMCIgZHVyPSI2cyIgYmVnaW49IjBzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIvPjwvcGF0aD4KPHBhdGggaWQ9IldpbmQgTGluZSAxXzIiIGQ9Ik02MC4xMjgxIDg3Ljg2OEM2Ni40MjAyIDk0LjUxODYgNzggODkuODcxNyA3OCA4MC41NTU2Qzc4IDc0LjcyNjMgNzMuMzUwMyA3MCA2Ny42MTU0IDcwQzYxLjg4MDUgNzAgMjQgNzAgMjQgNzAiIHN0cm9rZT0iI0UyRThGMCIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbWl0ZXJsaW1pdD0iMTAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWRhc2hhcnJheT0iNTAiPjxhbmltYXRlIGF0dHJpYnV0ZU5hbWU9InN0cm9rZS1kYXNob2Zmc2V0IiB2YWx1ZXM9IjA7MTAwMCIgZHVyPSI2cyIgYmVnaW49IjAuMnMiIHJlcGVhdENvdW50PSJpbmRlZmluaXRlIi8+PC9wYXRoPgo8L2c+CjwvZz4KPGRlZnM+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl8xODY4XzQzNzQiIHgxPSIxMDEiIHkxPSI2OSIgeDI9IjEwMSIgeTI9Ijk2IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiMzNjRENkUiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMjAyOTM5Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+"},Rt=new Set(["","unknown","unavailable"]),Vt=["temperature","precipitation_probability"],Ft=new Set(["meteocons","custom"]),Bt={temp:"temperature",temperature:"temperature",rain_chance:"precipitation_probability",precipitation_probability:"precipitation_probability",precip_probability:"precipitation_probability",probability:"precipitation_probability",pop:"precipitation_probability",rain:"precipitation",precipitation:"precipitation",humidity:"humidity",hum:"humidity",wind:"wind_speed",wind_speed:"wind_speed",gust:"wind_gust_speed",wind_gust:"wind_gust_speed",wind_gust_speed:"wind_gust_speed",uv:"uv_index",uv_index:"uv_index",cloud:"cloud_coverage",clouds:"cloud_coverage",cloud_coverage:"cloud_coverage"},Ht={"clear-night":"clear-night",cloudy:"cloudy",exceptional:"weather-alarm",fog:"fog",hail:"hail",lightning:"thunderstorms","lightning-rainy":"thunderstorms-rain",partlycloudy:"partly-cloudy-day",pouring:"rain",rainy:"rain",snowy:"snow","snowy-rainy":"sleet",sunny:"clear-day",windy:"wind","windy-variant":"wind-alert"},Jt=new Map;function Xt(i){return i<=0?"#3aa7ff":i<=8?"#50c5d8":i<=15?"#9bd57b":i<=22?"#ffd34a":i<=28?"#ff9d24":"#ff5d38"}function Kt(i,e){var t;if(e&&(null==i?void 0:i.hass))return null===(t=i.hass.states)||void 0===t?void 0:t[e]}function qt(i,e){var t,a;const n=Kt(i,e),o=null===(t=null==n?void 0:n.attributes)||void 0===t?void 0:t.friendly_name;return"string"==typeof o&&o.trim()?o.trim():(null===(a=String(e||"").split(".").pop())||void 0===a?void 0:a.replace(/_/g," ").replace(/\b\w/g,(i=>i.toUpperCase())))||"Forecast"}function ia(i){const e=void 0===(null==i?void 0:i.state)||null===(null==i?void 0:i.state)?"":String(i.state);return Rt.has(e.toLowerCase())?"":e}function ea(i,e){const t=ia(Kt(i,e));if(!t)return;const a=Number(t);return Number.isFinite(a)?a:void 0}function ta(i,e,t,a=!1){if(null==e||""===e)return"—";const n=Number(e);return Number.isFinite(n)?a&&Math.abs(n)>=1e3?`${Zi(null==i?void 0:i.hass,n/1e3,{digits:1})}k`:Zi(null==i?void 0:i.hass,n,{digits:t}):String(e)}function aa(i,e){var t;const a=Kt(i,e),n=ia(a);if(!n)return"—";const o=(null===(t=null==a?void 0:a.attributes)||void 0===t?void 0:t.unit_of_measurement)||"",r=Number(n);if(!Number.isFinite(r))return o?`${n} ${o}`:n;const s=ta(i,r,Number.isInteger(r)?0:1);return o?`${s} ${o}`:s}function na(i,e){const t=ea(i,e);return void 0===t?"—°":`${ta(i,t,1)}°`}function oa(i,e,t){const a=Number(i);if(Number.isFinite(a)&&!(a<=0))return Math.max(e,Math.min(t,a))}function ra(i){if(!i)return"Weather";const e={"clear-night":"Clear night",partlycloudy:"Partly cloudy","lightning-rainy":"Storm rain","snowy-rainy":"Sleet","windy-variant":"Windy"};return e[i]?e[i]:i.replace(/[-_]/g," ").replace(/\b\w/g,(i=>i.toUpperCase()))}function sa(i){return(i||"unknown").replace(/[^a-z0-9_-]/gi,"-").toLowerCase()}function ca(i){return Ht[i]||"partly-cloudy-day"}function la(i){return Pt[i]}function da(i,e){const t=i.replace(/\/+$/,""),a=e.replace(/^\/+/,"");return t?`${t}/${a}`:a}function ga(i,e,t,a,n="img"){const o="string"==typeof i?void 0:i,r=o?function(i){const e=String(i.icon_set||"").trim().toLowerCase();return Ft.has(e)?e:"meteocons"}(o):i,s=o&&"custom"===r?function(i,e){const t=i.icon_pack||{},a=(t.icons||i.icon_map||{})[e],n=String(t.base_path||i.icon_base_path||"").trim();if(a){const i=String(a).trim();return i?function(i){return/^(data:|https?:\/\/|\/\/|\/)/i.test(i)}(i)||!n?i:da(n,i):""}return n?da(n,`${e}.${String(t.extension||i.icon_extension||"svg").trim().replace(/^\./,"")||"svg"}`):""}(o,e):"";if(s)return E`
      <img
        class=${t}
        src=${s}
        alt=${a}
        draggable="false"
      />
    `;const c=la(e);if("inline"===n){const i=function(i){const e=Jt.get(i);if(void 0!==e)return e;const[,t]=String(la(i)||"").split("base64,");let a="";if(t&&"function"==typeof atob)try{a=atob(t)}catch(i){a=""}return Jt.set(i,a),a}(e);return i?E`
        <span class=${t} role="img" aria-label=${a}>
          ${Wt(i)}
        </span>
      `:E`
      <img
        class=${t}
        src=${c}
        alt=${a}
        draggable="false"
      />
    `}return E`
    <img
      class=${t}
      src=${c}
      alt=${a}
      draggable="false"
    />
  `}function ua(i,e){return i&&i.includes(":")?i:e}function Ma(i,e){const t=function(i,e){const t=Number.isFinite(Number(e.rain_rate_threshold))?Number(e.rain_rate_threshold):0,a=ea(i,e.rain_rate_sensor);return void 0!==a?a>t:"on"===ia(Kt(i,e.rain_state_sensor)).toLowerCase()}(i,e),a=e.name||"Rain",n=e.rain_rate_sensor||e.rain_state_sensor,o=e.rain_state_sensor||e.rain_rate_sensor,r=t?ua(e.icon_active||e.icon,"mdi:weather-rainy"):ua(e.icon_inactive||e.icon,"mdi:water-off-outline");let s;if(t){const t=function(i,e,t,a=!1){var n;const o=Kt(i,e),r=ia(o);if(!r)return"—";const s=(null===(n=null==o?void 0:o.attributes)||void 0===n?void 0:n.unit_of_measurement)||"",c=ta(i,r,t,a);return s?`${c} ${s}`:c}(i,e.rain_rate_sensor,1);s="—"===t?"Raining":t}else s="No rain";return{label:a,value:s,entity:n,stateEntity:o,active:t,mdi:r,tap_action:e.tap_action,hold_action:e.hold_action,double_tap_action:e.double_tap_action}}function Ia(i,e){const t=Array.isArray(e.metrics)&&e.metrics.length?e.metrics:function(i){const e=[{entity:i.wind_speed_sensor,name:"Wind"},{entity:i.wind_gust_sensor,name:"Gust"},{entity:i.temp_min_24h_sensor,name:"24h Min"},{entity:i.temp_max_24h_sensor,name:"24h Max"},{type:"uv",entity:i.uv_sensor,name:"UV"},{entity:i.solar_lux_sensor,name:"Solar"},{entity:i.pressure_sensor,name:"Pressure"}].filter((i=>i.entity));(i.rain_state_sensor||i.rain_rate_sensor)&&e.splice(4,0,{type:"rain",name:"Rain",rain_state_sensor:i.rain_state_sensor,rain_rate_sensor:i.rain_rate_sensor,rain_rate_threshold:i.rain_rate_threshold});return e}(e);return t.filter((i=>i&&("rain"===i.type?i.rain_state_sensor||i.rain_rate_sensor:i.entity))).map((t=>{var a,n;if("rain"===t.type)return Ma(i,t);const o=Kt(i,t.entity),r=t.name||(null===(a=null==o?void 0:o.attributes)||void 0===a?void 0:a.friendly_name)||t.entity||"",s=function(i,e,t){var a,n;const o=String(e.type||"").toLowerCase(),r=String((null===(a=null==t?void 0:t.attributes)||void 0===a?void 0:a.unit_of_measurement)||"").toLowerCase(),s=String((null===(n=null==t?void 0:t.attributes)||void 0===n?void 0:n.device_class)||"").toLowerCase();return"uv"===o||e.entity===i.uv_sensor||r.includes("uv index")||"ultraviolet_index"===s}(e,t,o)?function(i,e){const t=ea(i,e);if(void 0===t)return{value:"—"};const a=function(i){return i<3?{label:"Low",color:"#4caf50"}:i<6?{label:"Moderate",color:"#fbc02d"}:i<8?{label:"High",color:"#fb8c00"}:i<11?{label:"Very High",color:"#e53935"}:{label:"Extreme",color:"#ab47bc"}}(t);return{value:`${ta(i,t,Number.isInteger(t)?0:1)} · ${a.label}`,color:a.color}}(i,t.entity):void 0;return{label:r,value:null!==(n=null==s?void 0:s.value)&&void 0!==n?n:aa(i,t.entity),valueColor:null==s?void 0:s.color,entity:t.entity,mdi:t.icon||void 0,stateEntity:t.entity,tap_action:t.tap_action,hold_action:t.hold_action,double_tap_action:t.double_tap_action}}))}function Na(i){return Array.isArray(i)?i.filter((i=>!!i&&"object"==typeof i)).map((i=>({condition:"string"==typeof i.condition?i.condition:void 0,datetime:"string"==typeof i.datetime?i.datetime:void 0,temperature:i.temperature,precipitation_probability:i.precipitation_probability,precipitation:i.precipitation,humidity:i.humidity,wind_speed:i.wind_speed,wind_gust_speed:i.wind_gust_speed,uv_index:i.uv_index,cloud_coverage:i.cloud_coverage,templow:i.templow}))):[]}function ha(i,e){return void 0===ya(e)?"":$i(null==i?void 0:i.hass,e.datetime)}function Da(i){if(null==i||"string"==typeof i&&!i.trim())return;const e=Number(i);return Number.isFinite(e)?e:void 0}function pa(i,e){return Da(i[e])}function ya(i){if(!i.datetime)return;const e=new Date(i.datetime).getTime();return Number.isFinite(e)?e:void 0}function ma(i,e){return i.reduce(((i,t)=>{var a;const n=ya(t);return void 0!==n&&i.push({t:n,v:null!==(a=pa(t,e))&&void 0!==a?a:null,data:t}),i}),[]).sort(((i,e)=>i.t-e.t))}function ja(i){return i.filter((i=>null!==i.v))}function za(i){return ja(i).length>=2}function wa(i){const e=i.slice(1).map(((e,t)=>e.t-i[t].t));return e.map(((i,t)=>{const a=[e[t-1],e[t+1]].filter((i=>void 0!==i&&i>0));return 2===a.length&&a.every((e=>i>1.5*e))}))}function ba(i){const e=wa(i);return i.flatMap(((t,a)=>e[a]?[t,{t:(t.t+i[a+1].t)/2,v:null}]:[t]))}function xa(i){const e=wa(i),t=i.slice(1).map(((e,t)=>e.t-i[t].t)).filter(((i,t)=>i>0&&!e[t]));return 1.5*(t.length?Math.max(...t):36e5)}function Aa(i,e){if(!e)return"";const t=new Date(e);if(Number.isNaN(t.getTime()))return"";const a=new Intl.DateTimeFormat("en-US",{timeZone:_i(null==i?void 0:i.hass),year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(t),n=i=>{var e;return(null===(e=a.find((e=>e.type===i)))||void 0===e?void 0:e.value)||""};return`${n("year")}-${n("month")}-${n("day")}`}function va(i,e){return Da(i[e])}function Ta(i,e,t){return Math.max(0,Math.min(100,(i-e)/(t-e)*100))}function Oa(i){return oa(i.graph_height,82,260)||118}function fa(i){return oa(i.graph_horizontal_lines,2,9)||5}function Sa(i,e,t,a){const n=t.slice(0,7);if(!n.length)return $;const o=function(i,e){const t=new Map;return e.forEach((e=>{const a=Aa(i,e.datetime),n=pa(e,"temperature");if(!a||void 0===n)return;const o={item:e,value:n},r=t.get(a)||{};(!r.low||n<r.low.value)&&(r.low=o),(!r.high||n>r.high.value)&&(r.high=o),t.set(a,r)})),t}(i,a),{min:r,max:s}=function(i,e){const t=[];if(i.forEach((i=>{const e=va(i,"templow"),a=va(i,"temperature");void 0!==e&&t.push(e),void 0!==a&&t.push(a)})),e.forEach((i=>{const e=pa(i,"temperature");void 0!==e&&t.push(e)})),!t.length)return{min:0,max:1};const a=5*Math.floor((Math.min(...t)-2)/5);let n=5*Math.ceil((Math.max(...t)+2)/5);return n<=a&&(n=a+1),{min:a,max:n}}(n,a),c=Aa(i,(new Date).toISOString()),l=function(i,e){return ea(i,e.temp_sensor)}(i,e);return E`
    <section class="weather-daily-forecast">
      <div class="weather-daily-forecast-heading">
        <span>Daily Forecast</span>
      </div>
      ${n.map((t=>{var a,n,d,g;const u=Aa(i,t.datetime),M=o.get(u),I=null!==(a=va(t,"templow"))&&void 0!==a?a:null===(n=null==M?void 0:M.low)||void 0===n?void 0:n.value,N=null!==(d=va(t,"temperature"))&&void 0!==d?d:null===(g=null==M?void 0:M.high)||void 0===g?void 0:g.value;if(void 0===I||void 0===N)return $;const h=Ta(I,r,s),D=Ta(N,r,s),p=Math.max(4,D-h),y=String(t.condition||""),m=Da(t.precipitation_probability),j=void 0!==m?`Rain ${Math.round(m)}%`:"",z=u===c&&void 0!==l?Ta(l,r,s):void 0;return E`
          <div class="weather-daily-row">
            <div class="weather-daily-day">
              <span class="weather-daily-day-name">${function(i,e){var t,a;if(!e)return"";const n=new Date(e);return Number.isNaN(n.getTime())?"":new Intl.DateTimeFormat(null===(a=null===(t=null==i?void 0:i.hass)||void 0===t?void 0:t.locale)||void 0===a?void 0:a.language,{weekday:"long",timeZone:_i(null==i?void 0:i.hass)}).format(n)}(i,t.datetime)}</span>
              <span class="weather-daily-date">${function(i,e){var t,a;if(!e)return"";const n=new Date(e);return Number.isNaN(n.getTime())?"":new Intl.DateTimeFormat(null===(a=null===(t=null==i?void 0:i.hass)||void 0===t?void 0:t.locale)||void 0===a?void 0:a.language,{day:"numeric",month:"long",timeZone:_i(null==i?void 0:i.hass)}).format(n)}(i,t.datetime)}</span>
            </div>
            <div class="weather-daily-condition">
              ${ga(e,ca(y),`weather-daily-icon weather-condition-${sa(y)}`,ra(y))}
              ${j?E`<span title="Chance of precipitation">${j}</span>`:$}
            </div>
            <div class="weather-daily-low">
              <span>${I.toFixed(0)}°</span>
              ${(null==M?void 0:M.low)?E`<small>${ha(i,M.low.item)}</small>`:$}
            </div>
            <div class="weather-daily-range">
              <div class="weather-daily-track"></div>
              <div
                class="weather-daily-segment"
                style=${`left:${h.toFixed(1)}%;width:${p.toFixed(1)}%;background:linear-gradient(90deg, ${Xt(I)}, ${Xt(N)});`}
              ></div>
              ${void 0!==z?E`
                <span class="weather-daily-current-dot" style=${`left:${z.toFixed(1)}%;`}></span>
              `:$}
            </div>
            <div class="weather-daily-high">
              <span>${N.toFixed(0)}°</span>
              ${(null==M?void 0:M.high)?E`<small>${ha(i,M.high.item)}</small>`:$}
            </div>
          </div>
        `}))}
    </section>
  `}function ka(i){i.stopPropagation()}function La(i,e,t){e.preventDefault(),e.stopPropagation(),t&&"function"==typeof(null==i?void 0:i._openMoreInfo)&&i._openMoreInfo(t)}function _a(i,e,t){"Enter"!==e.key&&" "!==e.key||La(i,e,t)}function Ca(i,e){const t=void 0===e||""===e?void 0:new Date(e);if(!t||Number.isNaN(t.getTime()))return"";const a=Wi(null==i?void 0:i.hass,t)===Wi(null==i?void 0:i.hass,new Date)?$i(null==i?void 0:i.hass,t):Pi(null==i?void 0:i.hass,t,{year:!1});return a?`since ${a}`:""}function Ya(i,e){var t;return Ca(i,null===(t=Kt(i,e))||void 0===t?void 0:t.last_changed)}function Qa(i,e,t,a){e.preventDefault(),e.stopPropagation(),t&&a&&"function"==typeof(null==i?void 0:i._setWeatherForecastSourceSelection)&&i._setWeatherForecastSourceSelection(t,a)}function Ua(i,e){return`${Zi(null==i?void 0:i.hass,Math.round(e)||0,{digits:0})}°`}function Ea(i,e){return`${Zi(null==i?void 0:i.hass,Math.round(e)||0,{digits:0})}%`}function Za(i,e,t){return{id:"temperature",label:"Temperature",points:e,curve:"smooth",maxGapMs:t,colorAt:i=>Xt(i.v),colorBlend:"smooth",extremes:!0,format:e=>Ua(i,e)}}function Ga(i,e,t,a="primary"){return{id:"precipitation",label:"Chance of precipitation",points:e,curve:"smooth",maxGapMs:t,axis:a,color:"var(--space-hub-rain-color, #38c7f3)",format:e=>Ea(i,e)}}function $a(i){return{pad:0,minSpan:1,integer:!0,format:e=>Ua(i,e)}}function Wa(i){return{min:0,max:100,format:e=>Ea(i,e)}}function Pa(i,e,t){return Object.assign(Object.assign({},t),{hass:null==i?void 0:i.hass,height:Oa(e),lines:fa(e)})}function Ra(i,e,t,a){var n,o,r;const s=null===(r=null===(o=null===(n=t.selection)||void 0===n?void 0:n.values.find((i=>i.point)))||void 0===o?void 0:o.point)||void 0===r?void 0:r.data,c=String((null==s?void 0:s.condition)||""),l=a&&s?ga(e,ca(c),`weather-conditions-selected-icon weather-condition-${sa(c)}`,ra(c),"inline"):$;return be(t,{hass:null==i?void 0:i.hass,extra:l})}function Va(i,e,t){const a=function(i,e){if(e<=0||!i.length)return[];const t=(i,e=i.t)=>({item:i.data,t:e});if(i.length<=e)return i.map((i=>t(i)));const a=i[0].t,n=i[i.length-1].t-a;if(!Number.isFinite(n)||n<=0)return[];const o=e=>i.reduce(((i,t)=>Math.abs(t.t-e)<Math.abs(i.t-e)?t:i),i[0]);if(1===e){const i=a+n/2;return[t(o(i),i)]}return Array.from({length:e},((i,r)=>{const s=a+r/(e-1)*n;return t(o(s),s)}))}(ja(t),function(i){const e=Number(i.temperature_icon_count);return Number.isFinite(e)?Math.max(0,Math.min(72,Math.floor(e))):8}(i));return a.length?E`
    <div class="weather-conditions-icons">
      ${a.map((t=>{const a=String(t.item.condition||"");return E`
          <span class="weather-conditions-icon-slot" style=${`left:${e.xPercent(t.t).toFixed(2)}%;`}>
            ${ga(i,ca(a),`weather-conditions-icon weather-condition-${sa(a)}`,ra(a))}
          </span>
        `}))}
    </div>
  `:$}function Fa(i,e,t,a,n,o){if(t.length<2)return $;if("combined"===function(i){return"combined"===String(i.forecast_graph_mode||"").toLowerCase()?"combined":"separate"}(e)&&(a.includes("temperature")||a.includes("precipitation_probability"))){const a=function(i,e,t,a){const n=null==i?void 0:i._charts,o=ma(t,"temperature"),r=ma(t,"precipitation_probability"),s=za(o),c=za(r);if(!n||!s&&!c)return $;const l=xa(s?o:r),d=[];s&&d.push(Za(i,ba(o),l)),c&&d.push(Ga(i,ba(r),l,"secondary"));const g=n.render(Pa(i,e,{id:a,label:"Temperature and precipitation forecast graph",series:d,axes:{primary:$a(i),secondary:Wa(i)}}));return we({className:"weather-conditions-graph weather-conditions-combined",title:"Temperature & Precipitation",readout:Ra(i,e,g.model,!0),legend:d.length>1?xe(d):$,above:s?Va(e,g.model,o):$,body:g.svg})}(i,e,t,`${n}-combined`);return a===$?$:E`
      <div class="weather-conditions-panel">
        ${a}
      </div>
    `}const r=`${n}-temperature`,s=`${n}-precipitation`,c=`${n}-sync`,l=a.includes("temperature")?function(i,e,t,a,n){const o=null==i?void 0:i._charts,r=ma(t,"temperature");if(!o||!za(r))return $;const s=o.render(Pa(i,e,{id:a,label:"Temperature forecast graph",selectionGroup:n,series:[Za(i,ba(r),xa(r))],axes:{primary:$a(i)}}));return we({className:"weather-conditions-graph weather-conditions-temp",title:"Temperature",readout:Ra(i,e,s.model,!0),above:Va(e,s.model,r),body:s.svg})}(i,e,t,r,o?c:r):$,d=a.includes("precipitation_probability")?function(i,e,t,a,n){const o=null==i?void 0:i._charts,r=ma(t,"precipitation_probability");if(!o||!za(r))return $;const s=o.render(Pa(i,e,{id:a,label:"Chance of precipitation forecast graph",selectionGroup:n,series:[Ga(i,ba(r),xa(r))],axes:{primary:Wa(i)}}));return we({className:"weather-conditions-graph weather-conditions-rain",title:"Chance of Precipitation",readout:Ra(i,e,s.model,!1),body:s.svg})}(i,e,t,s,o?c:s):$;return l===$&&d===$?$:E`
    <div class="weather-conditions-panel">
      ${l}
      ${d}
    </div>
  `}function Ba(i,e){var t,a,n;const o=Array.isArray(e.forecast_sources)?e.forecast_sources.filter((i=>null==i?void 0:i.entity)):[],r=e.selected_forecast_entity||e.forecast_entity||e.entity,s=ia(Kt(i,r)).toLowerCase(),c=e.name||"Weather",l=na(i,e.temp_sensor),d=function(i,e){const t=ea(i,e);return void 0===t?"—%":`${ta(i,t,0)}%`}(i,e.humidity_sensor),g=na(i,e.feels_like_sensor),u=Ia(i,e),M=!1===e.show_forecast?[]:Na(e.forecast),I=!1===e.show_forecast?[]:Na(e.daily_forecast),N=!1!==e.show_forecast&&o.length>1,h=Number(e.forecast_slots),D=Number.isFinite(h)&&h>0?Math.min(Math.floor(h),72):8,p=function(i){const e=Array.isArray(i)?i:"string"==typeof i?i.split(","):Vt,t=[];return e.forEach((i=>{const e=Bt[String(i||"").trim().toLowerCase().replace(/[-\s]/g,"_")];e&&!t.includes(e)&&t.push(e)})),t.length?t:Vt}(e.forecast_fields),y=M.slice(0,D),m=String((null===(t=M[0])||void 0===t?void 0:t.condition)||s||"").toLowerCase()||s,j=`weather-icon weather-condition-${sa(m)}`,z=e.forecast_graph_key||`weather-${e.entity||c}`,w=!1!==e.sync_graphs,b=Fa(i,e,y,p,z,w),x=Sa(i,e,I,M),A=Array.isArray(e.chips)?e.chips:[],v=oa(null!==(a=e.temp_size)&&void 0!==a?a:e.temperature_size,18,56),T=oa(e.icon_size,28,160),O=Number(e.icon_offset_x),f=Number(e.icon_offset_y),S=oa(e.conditions_icon_size,8,48),k=oa(e.conditions_icon_scale,.5,2.5),L=oa(e.temperature_readout_icon_size,8,48),_=oa(e.temperature_readout_icon_scale,.5,2.5),C=oa(e.daily_icon_size,8,48),Y=Number(e.metric_columns),Q=Number.isFinite(Y)&&Y>0?Math.max(1,Math.min(4,Math.round(Y))):3,U=function(i,e){const t=[e.temp_sensor,e.humidity_sensor,e.feels_like_sensor].filter(Boolean),a=t.length?t:[e.entity].filter(Boolean);let n=0;return a.forEach((e=>{const t=Kt(i,e),a=Date.parse((null==t?void 0:t.last_reported)||(null==t?void 0:t.last_updated)||"");Number.isFinite(a)&&(n=Math.max(n,a))})),n}(i,e),Z=function(i,e){const t=Number(i.stale_minutes);return!(!Number.isFinite(t)||t<=0||!e)&&Date.now()-e>6e4*t}(e,U),G=Z?Ca(i,U):"",W=!1!==e.show_forecast&&ft(i,r),P=(null===(n=o.find((i=>i.entity===r)))||void 0===n?void 0:n.name)||qt(i,r),R=W?Ya(i,r):"",V=[v?`--weather-temp-size:${v}px;`:"",T?`--weather-icon-size:${T}px;--weather-icon-bg-size:${T+16}px;`:"",Number.isFinite(O)?`--weather-icon-x:${O}px;`:"",Number.isFinite(f)?`--weather-icon-y:${f}px;`:"",S?`--weather-conditions-icon-size:${S}px;`:"",k?`--weather-conditions-icon-scale:${k};`:"",L?`--weather-conditions-selected-icon-size:${L}px;`:"",_?`--weather-conditions-selected-icon-scale:${_};`:"",C?`--weather-daily-icon-size:${C}px;`:"",`--weather-metric-columns:${Q};`].filter(Boolean).join(""),F=N?E`
    <div class="weather-source-picker weather-forecast-source-picker" role="tablist" aria-label="Weather forecast source">
      ${o.map((t=>{const a=t.entity===r,n=t.name||qt(i,t.entity),o=ft(i,t.entity),s=o?Ya(i,t.entity):"";return E`
          <button
            class=${`weather-source-option${a?" active":""}${o?" weather-source-down":""}`}
            type="button"
            role="tab"
            aria-selected=${a?"true":"false"}
            aria-label=${o?`${n}, not updating`:n}
            title=${o?`Use ${n} forecast (not updating${s?` ${s}`:""})`:`Use ${n} forecast`}
            @pointerdown=${ka}
            @click=${a=>Qa(i,a,e.forecast_source_key,t.entity)}
            @keyup=${a=>function(i,e,t,a){"Enter"!==e.key&&" "!==e.key||Qa(i,e,t,a)}(i,a,e.forecast_source_key,t.entity)}
          ><span class="weather-source-label">${n}</span>${o?E`<span class="weather-source-dot" aria-hidden="true"></span>`:$}</button>
        `}))}
    </div>
  `:$;return E`
    <div class="tile-wrap weather-tile-container">
      <div class=${"weather-tile-wrap"+(Z?" weather-tile-stale":"")} style=${V}>
        <div class="weather-tile">
          <div class=${"weather-content"+(A.length?" weather-content-chips":"")}>
          <div class="weather-top">
            <div class="weather-heading">
              <div class="weather-primary">
                <span
                  class="weather-temp weather-clickable"
                  role="button"
                  tabindex="0"
                  aria-label="Open outdoor temperature details"
                  @pointerdown=${ka}
                  @pointerup=${ka}
                  @click=${t=>La(i,t,e.temp_sensor)}
                  @keyup=${t=>_a(i,t,e.temp_sensor)}
                >${l}</span>
                <span
                  class="weather-humidity weather-clickable"
                  role="button"
                  tabindex="0"
                  aria-label="Open outdoor humidity details"
                  @pointerdown=${ka}
                  @pointerup=${ka}
                  @click=${t=>La(i,t,e.humidity_sensor)}
                  @keyup=${t=>_a(i,t,e.humidity_sensor)}
                >${d}</span>
              </div>
              <div
                class="weather-feels weather-clickable"
                role="button"
                tabindex="0"
                aria-label="Open feels like temperature details"
                @pointerdown=${ka}
                @pointerup=${ka}
                @click=${t=>La(i,t,e.feels_like_sensor)}
                @keyup=${t=>_a(i,t,e.feels_like_sensor)}
              >Feels like ${g}</div>
              ${Z?function(i){const e=i.ariaLabel?[i.ariaLabel,i.secondary].filter(Boolean).join(", "):void 0,t=E`${xi(i.icon)}<span
      class="family-chip-text"
      aria-hidden=${zi(e?"true":void 0)}
      ><span>${i.label}</span>${i.secondary?E`<span class="family-chip-secondary">${i.secondary}</span>`:$}</span
    >${e&&!i.onClick?E`<span class="family-visually-hidden">${e}</span>`:$}`,a=`family-chip ${i.className||""}`;return i.onClick?E`<button
        type="button"
        class=${a}
        data-tone=${i.tone||"neutral"}
        title=${i.title||i.label}
        aria-label=${zi(e)}
        aria-haspopup=${zi(i.hasPopup)}
        @click=${i.onClick}
      >
        ${t}
      </button>`:E`<span
        class=${a}
        data-tone=${i.tone||"neutral"}
        title=${i.title||i.label}
        >${t}</span
      >`}({label:"Data stale",icon:"mdi:clock-alert-outline",tone:"warning",secondary:G||void 0,ariaLabel:"Station data stale",className:"weather-stale"}):$}
            </div>
            <div class="weather-icon-wrap" aria-hidden="true">
              ${e.icon?E`<ha-icon class=${j} .icon=${e.icon}></ha-icon>`:ga(e,ca(m),j,ra(m),"inline")}
            </div>
          </div>

          <div class="weather-grid">
            ${u.map((e=>E`
              <div
                class=${"weather-metric weather-clickable"+(e.active?" active":"")}
                title=${e.entity||e.label}
                role="button"
                tabindex="0"
                aria-label=${`Open ${e.label} details`}
                @hass-action=${t=>{"function"==typeof(null==i?void 0:i._onWeatherMetricAction)&&i._onWeatherMetricAction(t,e)}}
                .actionHandler=${mt({hasHold:!0,hasDoubleClick:!!e.double_tap_action})}
              >
                ${e.mdi?E`<ha-icon class="weather-metric-icon" .icon=${e.mdi}></ha-icon>`:e.icon?ga("meteocons",e.icon,"weather-metric-icon",e.label):function(i,e){const t=Kt(i,e.stateEntity);return(null==i?void 0:i.hass)&&t?E`<ha-state-icon class="weather-metric-icon" .hass=${i.hass} .stateObj=${t}></ha-state-icon>`:E`<ha-icon class="weather-metric-icon" icon="mdi:gauge"></ha-icon>`}(i,e)}
                <span class="weather-metric-label">${e.label}</span>
                <span class="weather-metric-value" style=${e.valueColor?`color:${e.valueColor}`:$}>${e.value}</span>
              </div>
            `))}
          </div>

          ${F}
          ${W?Ti({tone:"warning",icon:"mdi:cloud-alert-outline",message:`${P} has not updated${R?` ${R}`:""}. Showing the last forecast received.`,role:"status",className:"weather-forecast-outage"}):$}
          ${b}
          ${x}
          </div>

          ${A.length?E`<div class="weather-chips-bottom-right">
                ${A.map((e=>E`
                  <div
                    class="weather-chip-hit weather-clickable"
                    role="button"
                    tabindex="0"
                    aria-label=${`Open ${(null==e?void 0:e.entity)||"chip"} details`}
                    @pointerdown=${ka}
                    @pointerup=${ka}
                    @click=${t=>La(i,t,(null==e?void 0:e.entity)||(null==e?void 0:e.tap_entity))}
                    @keyup=${t=>_a(i,t,(null==e?void 0:e.entity)||(null==e?void 0:e.tap_entity))}
                  >
                    ${vt(i,e)}
                  </div>
                `))}
              </div>`:$}
        </div>
      </div>
    </div>
  `}const Ha={off:"Off",cool:"Cool",heat:"Heat",dry:"Dry",fan:"Fan",auto:"Auto",default:"On"};const Ja={heating:"Heating",idle:"Idle",off:"Off",unavailable:"Unavailable"};const Xa=(...i)=>i.filter(Boolean).join(" ");function Ka(i,e){return e&&e.length?E`${e.map(((e,t)=>function(i,e,t){const a=e,n=(Array.isArray(e)?e:Array.isArray(null==a?void 0:a.row)?a.row:[]).filter((i=>!1!==(null==i?void 0:i.enabled)));let o=Array.isArray(null==a?void 0:a.cards)?a.cards:Array.isArray(null==a?void 0:a.extra_cards)?a.extra_cards:[];if(!Array.isArray(o)||!o.length){const i=(null==a?void 0:a.card)||(null==a?void 0:a.extra_card);i&&"object"==typeof i&&(o=[i])}const r=Math.max(1,n.length||1),s=Array.isArray(o)&&o.length&&"function"==typeof(null==i?void 0:i._renderEmbeddedRowCard)?E`<div class="switch-row-cards">
        ${o.map(((e,a)=>i._renderEmbeddedRowCard(e,`switch-row-${t}-card-${a}`)))}
      </div>`:$;return n.length||s!==$?E`
    <div class="switch-row-wrap">
      <div class="switch-row" style=${`--cols:${r}`}>${n.map((e=>function(i,e){var t,a,n,o,r,s,c,l,d,g;const u="string"==typeof(null==e?void 0:e.entity)?e.entity:"",M=(null==e?void 0:e.icon)||"",I=(null==e?void 0:e.name)||"",N=(null===(o=null===(n=null===(a=null===(t=null==i?void 0:i.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[u])||void 0===n?void 0:n.attributes)||void 0===o?void 0:o.friendly_name)||"",h=I||N||u,D=String((null==e?void 0:e.type)||"switch").toLowerCase(),p="smart_plug"===D,y="lock"===D||u.startsWith("lock."),m="gate"===D||"sliding_gate"===D,j=y||m,z=String((null===(c=null===(s=null===(r=null==i?void 0:i.hass)||void 0===r?void 0:r.states)||void 0===s?void 0:s[u])||void 0===c?void 0:c.state)||"").toLowerCase(),w=i=>Array.isArray(i)&&!["","unknown","unavailable"].includes(z)&&i.some((i=>"string"==typeof i&&i.toLowerCase()===z)),b=Array.isArray(null==e?void 0:e.active_states)?w(e.active_states):m?["on","open","opening","closing"].includes(z):"function"==typeof(null==i?void 0:i._isSwitchActive)?i._isSwitchActive(u,D):y?"unlocked"===((null===(g=null===(d=null===(l=null==i?void 0:i.hass)||void 0===l?void 0:l.states)||void 0===d?void 0:d[u])||void 0===g?void 0:g.state)||"").toLowerCase():"function"==typeof(null==i?void 0:i._isOn)&&i._isOn(u),x=(null==e?void 0:e.icon_size)||(null==e?void 0:e["icon-size"]),A=(null==e?void 0:e.font_weight)||(null==e?void 0:e["font-weight"]),v=(null==e?void 0:e.font_size)||(null==e?void 0:e["font-size"]),T=(null==e?void 0:e.icon_active)||(null==e?void 0:e.icon_on)||(null==e?void 0:e["icon-active"])||(null==e?void 0:e["icon-on"]),O=(null==e?void 0:e.icon_inactive)||(null==e?void 0:e.icon_off)||(null==e?void 0:e["icon-inactive"])||(null==e?void 0:e["icon-off"]),f=b?T||M||O:O||M,S=i=>{if(null==i||""===i)return"";const e=String(i).trim();return e?/^-?\d+(\.\d+)?$/.test(e)?`${e}px`:e:""},k=S(x),L=S(v),_=k?`--switch-icon-size:${k};`:"",C=`${A?`font-weight:${A};`:""}${L?`font-size:${L};`:""}`,Y="undefined"!=typeof customElements&&!!customElements.get("ha-control-button"),Q=p?"smart":j?"lock":"",U=b?"on":"off",Z=Xa("switch-icon",Q,U),G=Xa("name","switch-name",Q,U),W="function"==typeof(null==i?void 0:i._resolveSwitchTemplates)?i._resolveSwitchTemplates(e):[],P=(ci=Array.isArray(W)?W.map((i=>i&&"object"==typeof i?i.value:i)):[],ci.map((i=>null==i?"":String(i).trim())).filter(Boolean).slice(0,2)),R=ft(i,u),V=R?void 0:P.find((i=>!/\d/.test(i))),F=!R&&function(i,e){var t,a,n;const o=e?null===(a=null===(t=null==i?void 0:i.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[e]:void 0;return!(!o||!["on","off"].includes(String(o.state).toLowerCase())||e.startsWith("binary_sensor.")&&(null===(n=o.attributes)||void 0===n?void 0:n.device_class))}(i,u),B=null!=V?V:F?"":function(i,e){var t;if(!e||!(null==i?void 0:i.hass))return"";if(ft(i,e))return"Unavailable";if(Ut.has(e.split(".")[0]))return"";const a=i.hass.states[e],n=String(null!==(t=null==a?void 0:a.state)&&void 0!==t?t:"");if(Et.test(n))return"";if("function"==typeof i.hass.formatEntityState){const e=i.hass.formatEntityState(a);if(e)return String(e)}return(i=>{const e=i.replace(/_/g," ").trim();return e?e.charAt(0).toUpperCase()+e.slice(1):""})(n)}(i,u),H=F?String("on"===z):$,J=P.filter((i=>i!==V)),X=w(null==e?void 0:e.pending_states)||"function"==typeof(null==i?void 0:i._isSwitchPending)&&i._isSwitchPending(u),K=Xa("switch-tile",Q,U,X&&"pending"),q=t=>{"function"==typeof(null==i?void 0:i._onSwitchAction)&&i._onSwitchAction(t,e)},ii=(null==e?void 0:e.glow_mode)||"static",ei=j?_t:p?Lt:kt,{style:ti,overlay:ai,unavailable:ni}=Qt(i,e,ei,ii,b&&"none"!==ii),oi=ni&&!R,ri=R?"mdi:alert-circle-outline":f,si=E`
    <div class="tile-inner">
      ${ri||X?E`
        <span class=${Xa(Z,R&&"unavailable")} style=${_||$}>
          ${X?E`<span class=${Xa("switch-pending-spinner",Q,U)} aria-hidden="true">${Ai()}</span>`:E`<ha-icon .icon=${ri}></ha-icon>`}
        </span>
      `:$}
      <span class="switch-text">
        ${h?E`<span class=${G} style=${C||$}>${h}</span>`:$}
        ${B||oi?E`
          <span class="switch-state">
            ${oi?E`<ha-icon icon="mdi:alert-circle-outline" title="Control unavailable"></ha-icon>`:$}
            <span>${B||"Control unavailable"}</span>
          </span>
        `:$}
      </span>
      ${J.length?E`
        <span class=${Xa("switch-info",Q,U)}>${J.map((i=>E`<span>${i}</span>`))}</span>
      `:$}
    </div>
  `;var ci;if(Y)return E`
      <div class=${"tile-wrap"+(ni?" tile-unavailable":"")}>
        <div class="glow-under" style=${ti}>${ai}</div>
        <ha-control-button
          class=${Xa("switch-tile-btn",Q,U,X&&"pending")}
          @hass-action=${q}
          .actionHandler=${mt({hasHold:!0,hasDoubleClick:!!(null==e?void 0:e.double_tap_action)})}
          role="button" tabindex="0" aria-pressed=${H} aria-busy=${X?"true":"false"}
        >${si}</ha-control-button>
      </div>
    `;return E`
    <div class=${`tile-wrap ${K}${ni?" tile-unavailable":""}`}
         @hass-action=${q}
         .actionHandler=${mt({hasHold:!0,hasDoubleClick:!!(null==e?void 0:e.double_tap_action)})}
         role="button" tabindex="0" aria-pressed=${H} aria-busy=${X?"true":"false"}>
      <div class="glow-under" style=${ti}>${ai}</div>
      <div class="switch-face">${si}</div>
    </div>
  `}(i,e)))}</div>
      ${s}
    </div>
  `:E``}(i,e,t)))}`:$}const qa=[ki,s`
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
    /* Tiles are rounder than a chip and tighter than the card around them. */
    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));
    --switch-icon-size: 20px;
    /* Opaque tile faces, so a glow can only show around a tile and never through it. */
    --tile-face: color-mix(in srgb, var(--family-surface) 91%, var(--primary-text-color) 9%);
    --tile-face-active: color-mix(in srgb, var(--family-surface) 86%, var(--primary-text-color) 14%);
    --disc-rest: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    /* Icons on the amber, green and blue fills: dark in every theme, white is unreadable there. */
    --icon-on-fill: rgba(0, 0, 0, 0.82);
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
`],en=s`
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
`,tn=s`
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
`,an=s`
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
`,nn=s`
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

`,on=s`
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
`,rn=s`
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
`,sn=s`
  .switch-row-wrap { display:flex; flex-direction:column; gap: var(--large-gap); width:100%; }
  .switch-row { display:grid; grid-template-columns: repeat(var(--cols,3), minmax(0, 1fr)); gap: var(--large-gap); }
  .switch-row-cards { display:flex; flex-direction:column; gap: var(--large-gap); width:100%; }
  .switch-row-cards .embedded-card { width:100%; }
  .switch-row-cards .embedded-card > * { width:100%; }
  /* On the face, never on .tile-wrap: a container is a stacking context in Safari, and a
   * wrapper with its own would lift its glow above the neighbouring tile. */
  .switch-tile-btn, .switch-face { container: space-hub-tile / inline-size; }
  .switch-face { display: grid; }
  .switch-tile.pending > .switch-face,
  .switch-tile-btn.pending { filter: saturate(0.94); }

  .tile-inner {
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

  .switch-icon {
    --disc: min(max(36px, calc(var(--switch-icon-size) * 1.5)), calc(var(--tile-h) - 16px));
    width: var(--disc);
    height: var(--disc);
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .switch-icon ha-icon {
    --glyph: min(var(--switch-icon-size), calc(var(--disc) - 8px));
    display: flex;
    width: var(--glyph);
    height: var(--glyph);
    --mdc-icon-size: var(--glyph);
    color: inherit;
  }
  .switch-icon.on { background: var(--switch-on-color); color: var(--icon-on-fill); }
  .switch-icon.smart.on { background: var(--switch-smart-on-color); }
  .switch-icon.lock.on { background: var(--switch-lock-unlocked-color); color: var(--status-icon-on-color); }
  .switch-icon.unavailable {
    background: color-mix(in srgb, var(--family-error) 22%, transparent);
    color: var(--family-error);
  }

  .switch-text { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .switch-name {
    font-size: 14px;
    line-height: 1.25;
    font-weight: 600;
    color: var(--primary-text-color);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: break-word;
  }
  .switch-state {
    display: flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .switch-state ha-icon { flex: none; display: flex; width: 14px; height: 14px; --mdc-icon-size: 14px; color: var(--family-error); }

  .switch-info {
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
  .switch-info span:first-child { font-size: 13px; font-weight: 600; color: var(--primary-text-color); }

  /* Shared pendingIndicator() in place of the icon while the device is moving. */
  .switch-pending-spinner { display: flex; color: inherit; }
  .switch-pending-spinner .family-pending-indicator { width: 18px; height: 18px; flex-basis: 18px; }

  /* Half a phone: readings go under the state. */
  @container space-hub-tile (max-width: 210px) {
    .tile-inner { grid-template-columns: auto minmax(0, 1fr); padding: 6px 10px; }
    .switch-icon { grid-row: 1 / span 2; }
    .switch-text:last-child { grid-row: 1 / span 2; }
    /* The icon is taller than both lines: keep them together instead of spreading them. */
    .switch-text:not(:last-child) { align-self: end; }
    .switch-info { grid-column: 2; align-self: start; flex-flow: row wrap; gap: 0 6px; align-items: baseline; text-align: start; }
    .switch-info span:first-child { font-size: 12px; }
  }
  /* A third of a phone: the icon stays on the left, smaller, so the name keeps its room.
   * The text is centred in the space beside it, so the weight is not all on the left. */
  @container space-hub-tile (max-width: 135px) {
    /* As far from the edge as in wider tiles, less where a long word needs the room. */
    .tile-inner { column-gap: 5px; padding: 6px 4px 6px clamp(4px, calc(100cqi - 100px), 10px); }
    .switch-icon { --disc: 28px; }
    .switch-name { font-size: 12px; }
    .switch-text { align-items: center; text-align: center; }
    .switch-info { justify-content: center; text-align: center; }
  }
  @container space-hub-tile (max-width: 104px) {
    .tile-inner { column-gap: 4px; padding: 6px 3px 6px clamp(3px, calc(100cqi - 94px), 8px); }
    .switch-icon { --disc: 24px; }
    .switch-name { -webkit-line-clamp: 3; -webkit-hyphens: auto; hyphens: auto; }
  }
`;var cn;let ln=cn=class extends oi{constructor(){super(...arguments),this._visiblePendingSwitches=new Set,this._weatherForecastSourceSelections=new Map,this._charts=new ze(this),this._rowCardElements=new Map,this._rowCardConfigs=new Map,this._rowCardPromises=new Map,this._switchTemplateValues=new Map,this._weatherForecastValues=new Map,this._pendingSwitches=new Map,this._switchPendingDelayMs=300,this._switchPendingTimeoutMs=1e4}static getConfigElement(){return document.createElement("space-hub-card-editor")}static getStubConfig(){return{chip_icon_size:14,chip_font_size:12,card_shadow_color:"#000000",card_shadow_intensity:.5,unavailable_pulse_color:"#ff3b30",switch_rows:[],cards:[]}}setConfig(i){if(!i)throw new Error("Configuration is required");this._validateConfig(i,{allowIncomplete:!0});const e=tt(i||{});Array.isArray(e.headers)||(e.headers=[]),Array.isArray(e.switch_rows)||(e.switch_rows=[]),Array.isArray(e.cards)||(e.cards=[]),this._clearRowCardCache(),this._config=e,this._syncTemplateEntries(e.switch_rows),this._syncWeatherForecastEntries(e.headers)}_isValidEntityId(i){return"string"==typeof i&&i.includes(".")&&!i.includes(" ")}_validateConfig(i,e={}){const t=!!e.allowIncomplete,a=[];i.headers&&Array.isArray(i.headers)&&i.headers.forEach(((i,e)=>{if(i){if(i.ac&&(i.ac.entity?this._isValidEntityId(i.ac.entity)||a.push(`Header ${e+1}: AC entity '${i.ac.entity}' must be a valid entity ID (e.g., 'climate.living_room')`):t||a.push(`Header ${e+1}: AC tile requires an 'entity' field`)),i.thermostat&&(i.thermostat.entity?this._isValidEntityId(i.thermostat.entity)||a.push(`Header ${e+1}: Thermostat entity '${i.thermostat.entity}' must be a valid entity ID (e.g., 'climate.bedroom')`):t||a.push(`Header ${e+1}: Thermostat tile requires an 'entity' field`)),i.main){const n=i.main;!!(n.main_name||n.main_icon||n.tap_entity||n.light_group_entity||n.temp_sensor||n.humidity_sensor||Array.isArray(n.chips)&&n.chips.length>0)||t||a.push(`Header ${e+1}: Main tile must have at least one of: main_name, main_icon, tap_entity, light_group_entity, temp_sensor, humidity_sensor, or chips`);["tap_entity","hold_entity","light_group_entity","temp_sensor","humidity_sensor"].forEach((i=>{const t=n[i];t&&!this._isValidEntityId(t)&&a.push(`Header ${e+1}: Main tile ${i} '${t}' must be a valid entity ID`)}))}if(i.weather){const n=i.weather;!!(n.name||n.icon||n.entity||void 0!==n.animated_icons||void 0!==n.show_forecast||n.icon_set||n.icon_pack||n.icon_base_path||n.icon_map||n.forecast_slots||n.forecast_fields||n.forecast_graph_mode||n.graph_horizontal_lines||Array.isArray(n.forecast_sources)&&n.forecast_sources.length>0||n.height||n.temp_size||n.temperature_size||n.icon_size||n.graph_height||n.conditions_icon_scale||n.temperature_readout_icon_size||n.temperature_readout_icon_scale||n.temperature_icon_count||n.metric_columns||n.temp_sensor||n.temp_min_24h_sensor||n.temp_max_24h_sensor||n.humidity_sensor||n.feels_like_sensor||n.dewpoint_sensor||n.wind_speed_sensor||n.wind_gust_sensor||n.wind_direction_sensor||n.rain_state_sensor||n.rain_today_sensor||n.rain_rate_sensor||n.uv_sensor||n.solar_lux_sensor||n.pressure_sensor||Array.isArray(n.chips)&&n.chips.length>0)||t||a.push(`Header ${e+1}: Weather tile must have at least one weather entity, sensor, name, icon, or chip`);["entity","temp_sensor","temp_min_24h_sensor","temp_max_24h_sensor","humidity_sensor","feels_like_sensor","dewpoint_sensor","wind_speed_sensor","wind_gust_sensor","wind_direction_sensor","rain_state_sensor","rain_today_sensor","rain_rate_sensor","uv_sensor","solar_lux_sensor","pressure_sensor"].forEach((i=>{const t=n[i];t&&!this._isValidEntityId(t)&&a.push(`Header ${e+1}: Weather tile ${i} '${t}' must be a valid entity ID`)})),Array.isArray(n.forecast_sources)&&n.forecast_sources.forEach(((i,t)=>{const n="string"==typeof i?i:null==i?void 0:i.entity;n&&!this._isValidEntityId(n)&&a.push(`Header ${e+1}: Weather tile forecast_sources ${t+1} '${n}' must be a valid weather entity ID`)}));if(["height","temp_size","temperature_size","icon_size","graph_height","conditions_icon_scale","temperature_readout_icon_size","temperature_readout_icon_scale"].forEach((i=>{const t=n[i];if(null!=t){const n=Number(t);(!Number.isFinite(n)||n<=0)&&a.push(`Header ${e+1}: Weather tile ${i} must be a positive number, got: ${t}`)}})),void 0!==n.temperature_icon_count&&null!==n.temperature_icon_count){const i=Number(n.temperature_icon_count);(!Number.isFinite(i)||i<0)&&a.push(`Header ${e+1}: Weather tile temperature_icon_count must be zero or a positive number, got: ${n.temperature_icon_count}`)}if(void 0!==n.graph_horizontal_lines&&null!==n.graph_horizontal_lines){const i=Number(n.graph_horizontal_lines);(!Number.isFinite(i)||i<2)&&a.push(`Header ${e+1}: Weather tile graph_horizontal_lines must be 2 or greater, got: ${n.graph_horizontal_lines}`)}if(void 0!==n.metric_columns&&null!==n.metric_columns){const i=Number(n.metric_columns);(!Number.isFinite(i)||i<1)&&a.push(`Header ${e+1}: Weather tile metric_columns must be a positive number, got: ${n.metric_columns}`)}if(void 0!==n.icon_set&&null!==n.icon_set){const i=String(n.icon_set).trim().toLowerCase();i&&"meteocons"!==i&&"custom"!==i&&a.push(`Header ${e+1}: Weather tile icon_set must be 'meteocons' or 'custom', got: ${n.icon_set}`)}if(void 0!==n.forecast_slots&&null!==n.forecast_slots){const i=Number(n.forecast_slots);(!Number.isFinite(i)||i<=0)&&a.push(`Header ${e+1}: Weather tile forecast graph hours must be a positive number, got: ${n.forecast_slots}`)}if(void 0!==n.forecast_graph_mode&&null!==n.forecast_graph_mode){const i=String(n.forecast_graph_mode).trim().toLowerCase();i&&"separate"!==i&&"combined"!==i&&a.push(`Header ${e+1}: Weather tile forecast_graph_mode must be 'separate' or 'combined', got: ${n.forecast_graph_mode}`)}if(void 0!==n.forecast_fields&&null!==n.forecast_fields){const i=Array.isArray(n.forecast_fields)?n.forecast_fields:String(n.forecast_fields).split(","),t=new Set(["temp","temperature","rain_chance","precipitation_probability","precip_probability","probability","pop","rain","precipitation","hum","humidity","wind","wind_speed","gust","wind_gust","wind_gust_speed","uv","uv_index","cloud","clouds","cloud_coverage"]);i.forEach((i=>{const n=String(i||"").trim().toLowerCase().replace(/[-\s]/g,"_");n&&!t.has(n)&&a.push(`Header ${e+1}: Weather tile forecast field '${i}' is not supported`)}))}}!i.ac&&!i.thermostat||i.main||t||a.push(`Header ${e+1}: AC and Thermostat tiles require a 'main' configuration block`)}else a.push(`Header ${e+1}: Header configuration cannot be empty`)})),i.switch_rows&&Array.isArray(i.switch_rows)&&i.switch_rows.forEach(((i,e)=>{if(!i)return void a.push(`Switch row ${e+1}: Switch row configuration cannot be empty`);const n=Array.isArray(i)?i:Array.isArray(i.row)?i.row:[];Array.isArray(n)&&0!==n.length||t?n.forEach(((i,n)=>{i&&i.entity?this._isValidEntityId(i.entity)||a.push(`Switch row ${e+1}, item ${n+1}: Switch entity '${i.entity}' must be a valid entity ID`):t||a.push(`Switch row ${e+1}, item ${n+1}: Switch item requires an 'entity' field`),(null==i?void 0:i.hold_entity)&&!this._isValidEntityId(i.hold_entity)&&a.push(`Switch row ${e+1}, item ${n+1}: hold_entity '${i.hold_entity}' must be a valid entity ID`)})):a.push(`Switch row ${e+1}: Switch row must contain at least one switch item`)}));if(Object.entries({tile_height:"Tile height",chip_icon_size:"Chip icon size",main_icon_size:"Main icon size",chip_font_size:"Chip font size",card_shadow_intensity:"Card shadow intensity"}).forEach((([e,t])=>{const n=i[e];if(null!=n){const i=Number(n);(!Number.isFinite(i)||i<0)&&a.push(`${t} must be a positive number, got: ${n}`)}})),void 0!==i.card_shadow_intensity&&null!==i.card_shadow_intensity){const e=Number(i.card_shadow_intensity);Number.isFinite(e)&&(e<0||e>1)&&a.push(`Card shadow intensity must be between 0 and 1, got: ${e}`)}if(["card_shadow_color","unavailable_pulse_color"].forEach((e=>{const t=i[e];if(t&&"string"==typeof t){/^(#[0-9a-fA-F]{3,8}|rgb\(|rgba\(|hsl\(|hsla\(|[a-zA-Z]+).*$/.test(t)||a.push(`${e.replace(/_/g," ")} '${t}' is not a valid color format`)}})),a.length>0)throw new Error(`Invalid space-hub-card configuration:\n${a.map((i=>`• ${i}`)).join("\n")}`)}getCardSize(){const i=this._config||{},{header:e,tile:t}=this._rowSizes(i);let a=24;(Array.isArray(i.headers)?i.headers:[]).forEach((t=>{t&&"object"==typeof t&&(this._hasWeatherForCardSize(t.weather)&&(a+=this._weatherHeightForCardSize(t.weather||{},this._positiveNumber(i.tile_height)||80)+8),this._hasMainForCardSize(t)&&(a+=e+8))}));const n=Array.isArray(i.switch_rows)?i.switch_rows.filter((i=>{const e=Array.isArray(i)?i:Array.isArray(null==i?void 0:i.row)?i.row:[],t=Array.isArray(null==i?void 0:i.cards)?i.cards:Array.isArray(null==i?void 0:i.extra_cards)?i.extra_cards:[];return e.some((i=>!1!==(null==i?void 0:i.enabled)))||t.length>0||!!(null==i?void 0:i.card)||!!(null==i?void 0:i.extra_card)})).length:0;a+=n*(t+8);const o=Array.isArray(i.cards)?i.cards.length:0;return a+=120*o,Math.max(6,Math.ceil(a/50))}_positiveNumber(i){const e=Number(i);return Number.isFinite(e)&&e>0?e:void 0}_isRoomCard(i){const e=(Array.isArray(i.headers)?i.headers:[]).filter((i=>i&&"object"==typeof i&&this._hasMainForCardSize(i))),t=[i.switch_rows,i.cards].some((i=>Array.isArray(i)&&i.length>0));return 1===e.length&&t}_rowSizes(i){const e=this._positiveNumber(i.tile_height),t=this._isRoomCard(i);return{header:e||(t?68:60),tile:e||60,icon:t?30:26}}_hasMainForCardSize(i){const e=i.main||{};return!1!==e.enabled&&!(!e||!(e.main_name||e.name||e.light_group_entity||e.entity||e.main_icon||e.icon||e.temp_sensor||e.humidity_sensor||Array.isArray(e.chips)&&e.chips.length))}_hasWeatherForCardSize(i){return!1!==(null==i?void 0:i.enabled)&&!(!i||!(i.name||i.main_name||i.icon||i.main_icon||void 0!==i.animated_icons||void 0!==i.show_forecast||i.icon_set||i.icon_pack||i.icon_base_path||i.icon_map||i.forecast_slots||i.forecast_fields||i.forecast_graph_mode||i.graph_horizontal_lines||Array.isArray(i.forecast_sources)&&i.forecast_sources.length>0||i.height||i.temp_size||i.temperature_size||i.icon_size||i.graph_height||i.conditions_icon_scale||i.temperature_readout_icon_size||i.temperature_readout_icon_scale||i.temperature_icon_count||i.metric_columns||i.entity||i.temp_sensor||i.temp_min_24h_sensor||i.temp_max_24h_sensor||i.humidity_sensor||i.feels_like_sensor||i.dewpoint_sensor||i.wind_speed_sensor||i.wind_gust_sensor||i.wind_direction_sensor||i.rain_state_sensor||i.rain_today_sensor||i.rain_rate_sensor||i.uv_sensor||i.solar_lux_sensor||i.pressure_sensor||Array.isArray(i.chips)&&i.chips.length))}_weatherHeightForCardSize(i,e){const t=Math.max(82,Math.min(260,this._positiveNumber(i.graph_height)||118)),a=Math.max(1,Math.min(4,Math.round(this._positiveNumber(i.metric_columns)||3))),n=this._weatherMetricCountForCardSize(i),o=n>0?Math.ceil(n/a):0,r=this._weatherForecastFieldsForCardSize(i),s="combined"===String(i.forecast_graph_mode||"").toLowerCase(),c=!1!==i.show_forecast&&i.entity?s?Math.min(1,r.size):r.size:0,l=Number(i.temperature_icon_count),d=Number.isFinite(l)?Math.floor(l):8,g=c>0&&(s||r.has("temperature"))&&d>0?Math.max(8,Math.min(48,this._positiveNumber(i.conditions_icon_size)||15))+5:0,u=c>0&&s&&r.size>1?21:0,M=96+40*o+(o>1?5*(o-1):0)+(c>0?c*(t+36)+g+u+8*(c-1):0)+(c>0?250:0)+32;return Math.max(M,e)}_weatherMetricCountForCardSize(i){if(Array.isArray(i.metrics)&&i.metrics.length)return i.metrics.filter((i=>!!i&&("rain"===i.type?!(!i.rain_state_sensor&&!i.rain_rate_sensor):!!i.entity))).length;let e=[i.wind_speed_sensor,i.wind_gust_sensor,i.temp_min_24h_sensor,i.temp_max_24h_sensor,i.uv_sensor,i.solar_lux_sensor,i.pressure_sensor].filter(Boolean).length;return(i.rain_state_sensor||i.rain_rate_sensor)&&(e+=1),e}_weatherForecastFieldsForCardSize(i){const e={temp:"temperature",temperature:"temperature",rain_chance:"precipitation_probability",precipitation_probability:"precipitation_probability",precip_probability:"precipitation_probability",probability:"precipitation_probability",pop:"precipitation_probability"},t=Array.isArray(i.forecast_fields)?i.forecast_fields:"string"==typeof i.forecast_fields?i.forecast_fields.split(","):["temperature","precipitation_probability"],a=new Set;return t.forEach((i=>{const t=e[String(i||"").trim().toLowerCase().replace(/[-\s]/g,"_")];t&&a.add(t)})),a.size?a:new Set(["temperature","precipitation_probability"])}render(){var i,e,t,a,n,o,r;if(!this._config)return $;const s=cn.getStubConfig(),c=this._config||{},l={chip_icon_size:null!==(i=c.chip_icon_size)&&void 0!==i?i:s.chip_icon_size,chip_font_size:null!==(e=c.chip_font_size)&&void 0!==e?e:s.chip_font_size,card_shadow_color:null!==(t=c.card_shadow_color)&&void 0!==t?t:s.card_shadow_color,card_shadow_intensity:null!==(a=c.card_shadow_intensity)&&void 0!==a?a:s.card_shadow_intensity,unavailable_pulse_color:null!==(n=c.unavailable_pulse_color)&&void 0!==n?n:s.unavailable_pulse_color,headers:Array.isArray(c.headers)&&c.headers.length?c.headers:[],switch_rows:Array.isArray(c.switch_rows)?c.switch_rows:[],cards:Array.isArray(c.cards)?c.cards:[],tap_action:c.tap_action,hold_action:c.hold_action,double_tap_action:c.double_tap_action},d=Array.isArray(l.headers)&&l.headers.length?l.headers:[],g=this._isRoomCard(c),{header:u,tile:M,icon:I}=this._rowSizes(c),N=Number(l.chip_icon_size)||Number(s.chip_icon_size)||14,h=Number(l.chip_font_size)||Number(s.chip_font_size)||12,D=d[0]||{},p=Number(null!==(o=null==D?void 0:D.main_icon_size)&&void 0!==o?o:null==D?void 0:D.maicon_size),y=Number.isFinite(p)&&p>0?p:this._positiveNumber(c.main_icon_size)||I,m=this._rgbaFromColor(l.card_shadow_color||s.card_shadow_color,null!==(r=l.card_shadow_intensity)&&void 0!==r?r:s.card_shadow_intensity),j=l.unavailable_pulse_color||s.unavailable_pulse_color||"#ff3b30",z=this._rgbaFromColor(j,.18),w=this._rgbaFromColor(j,.36);return E`
      <ha-card style=${`--panel-shadow-color:${m}; --unavail-weak:${z}; --unavail-strong:${w}`}>
        <div class="metrics" style=${`--tile-h:${M}px; --header-h:${u}px; --chip-icon-size:${N}px; --main-icon-size:${y}px; --chip-font-size:${h}px;`}>
          <div class=${g?"root room-card":"root"}>
            ${d.map(((i,e)=>this._renderHeaderRow(i,e,g)))}
            ${Ka(this,l.switch_rows)}
            ${Array.isArray(l.cards)&&l.cards.length?E`
                  <div class="extra-cards">
                    ${l.cards.map(((i,e)=>this._renderEmbeddedRowCard(i,`standalone-card-${e}`)))}
                  </div>
                `:$}
          </div>
        </div>
      </ha-card>
    `}updated(i){super.updated(i),i.has("hass")&&(this._rowCardElements.forEach((i=>{i&&(i.hass=this.hass)})),this._resumeTemplateSubscriptions(),this._resumeWeatherForecastSubscriptions(),this._syncPendingSwitches())}connectedCallback(){super.connectedCallback(),this._resumeTemplateSubscriptions(),this._resumeWeatherForecastSubscriptions()}disconnectedCallback(){super.disconnectedCallback(),this._switchTemplateValues.forEach((i=>this._disposeTemplateEntry(i))),this._weatherForecastValues.forEach((i=>this._disposeWeatherForecastEntry(i))),this._clearAllPendingSwitches()}_renderHeaderRow(i,e,t){const a=i.main||{},n=i.weather||{},o={entity:a.entity,tap_entity:a.tap_entity,hold_entity:a.hold_entity||a.tap_entity,glow_mode:a.glow_mode,light_group_entity:a.light_group_entity,name:a.main_name||a.name,icon:a.main_icon||a.icon,temp_sensor:a.temp_sensor,humidity_sensor:a.humidity_sensor,chips:Array.isArray(a.chips)?a.chips:[],tap_action:a.tap_action,hold_action:a.hold_action,double_tap_action:a.double_tap_action,room_header:t},r=this._weatherForecastSources(n),s=`weather-${e}-forecast-source`,c=this._getWeatherForecastSourceSelection(s,r)||n.entity,l={entity:n.entity,forecast_entity:c,selected_forecast_entity:c,forecast_sources:r,forecast_source_key:s,name:n.name||n.main_name,icon:n.icon||n.main_icon,height:n.height,temp_size:n.temp_size,temperature_size:n.temperature_size,icon_size:n.icon_size,icon_offset_x:n.icon_offset_x,icon_offset_y:n.icon_offset_y,conditions_icon_size:n.conditions_icon_size,conditions_icon_scale:n.conditions_icon_scale,temperature_icon_count:n.temperature_icon_count,temperature_readout_icon_size:n.temperature_readout_icon_size,temperature_readout_icon_scale:n.temperature_readout_icon_scale,daily_icon_size:n.daily_icon_size,graph_height:n.graph_height,graph_horizontal_lines:n.graph_horizontal_lines,metric_columns:n.metric_columns,icon_set:n.icon_set,icon_pack:n.icon_pack,icon_base_path:n.icon_base_path,icon_extension:n.icon_extension,icon_map:n.icon_map,animated_icons:n.animated_icons,show_forecast:n.show_forecast,sync_graphs:n.sync_graphs,stale_minutes:n.stale_minutes,rain_rate_threshold:n.rain_rate_threshold,forecast_slots:n.forecast_slots,forecast_fields:n.forecast_fields,forecast_graph_mode:n.forecast_graph_mode,forecast_graph_key:`weather-${e}-${c||"default"}`,temp_sensor:n.temp_sensor,temp_min_24h_sensor:n.temp_min_24h_sensor,temp_max_24h_sensor:n.temp_max_24h_sensor,humidity_sensor:n.humidity_sensor,feels_like_sensor:n.feels_like_sensor,dewpoint_sensor:n.dewpoint_sensor,wind_speed_sensor:n.wind_speed_sensor,wind_gust_sensor:n.wind_gust_sensor,wind_direction_sensor:n.wind_direction_sensor,rain_state_sensor:n.rain_state_sensor,rain_today_sensor:n.rain_today_sensor,rain_rate_sensor:n.rain_rate_sensor,uv_sensor:n.uv_sensor,solar_lux_sensor:n.solar_lux_sensor,pressure_sensor:n.pressure_sensor,metrics:Array.isArray(n.metrics)?n.metrics:void 0,chips:Array.isArray(n.chips)?n.chips:[],tap_action:n.tap_action,hold_action:n.hold_action,double_tap_action:n.double_tap_action,forecast:!1===n.show_forecast?[]:this._getWeatherForecast(c,"hourly"),daily_forecast:!1===n.show_forecast?[]:this._getWeatherForecast(c,"daily")},d=i.ac||{},g=i.thermostat||{},u=!1!==(null==d?void 0:d.enabled)&&!!(null==d?void 0:d.entity),M=!1!==(null==g?void 0:g.enabled)&&!!(null==g?void 0:g.entity),I=!1!==a.enabled&&!(!a||!(a.main_name||a.name||a.light_group_entity||a.entity||a.main_icon||a.icon||a.temp_sensor||a.humidity_sensor||Array.isArray(a.chips)&&a.chips.length)),N=!1!==n.enabled&&!(!n||!(n.name||n.main_name||n.icon||n.main_icon||void 0!==n.animated_icons||void 0!==n.show_forecast||n.icon_set||n.icon_pack||n.icon_base_path||n.icon_map||n.forecast_slots||n.forecast_fields||n.forecast_graph_mode||n.graph_horizontal_lines||Array.isArray(n.forecast_sources)&&n.forecast_sources.length>0||n.height||n.temp_size||n.temperature_size||n.icon_size||n.graph_height||n.conditions_icon_scale||n.temperature_readout_icon_size||n.temperature_readout_icon_scale||n.temperature_icon_count||n.metric_columns||n.entity||n.temp_sensor||n.temp_min_24h_sensor||n.temp_max_24h_sensor||n.humidity_sensor||n.feels_like_sensor||n.dewpoint_sensor||n.wind_speed_sensor||n.wind_gust_sensor||n.wind_direction_sensor||n.rain_state_sensor||n.rain_today_sensor||n.rain_rate_sensor||n.uv_sensor||n.solar_lux_sensor||n.pressure_sensor||Array.isArray(n.chips)&&n.chips.length)),h=I&&u,D=I&&M;I||!u&&!M||console.warn("space-hub-card: header contains `ac`/`thermostat` outside of `main` — ignoring per configured rules.");const p=`header-row${[""," main-plus-one"," main-plus-two"][Number(h)+Number(D)]}${t?" room-header":""}`;return E`
      ${N?E`
        <div class="header-row weather-row">
          ${Ba(this,l)}
        </div>
      `:$}
      ${I?E`<div class=${p}>
        ${I?Zt(this,o):$}
        ${h?function(i,e){var t,a,n,o;const r=(null==e?void 0:e.entity)||"",s=((null===(n=null===(a=null===(t=null==i?void 0:i.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[r])||void 0===n?void 0:n.state)||"").toLowerCase(),c=ft(i,r),l=!c&&!!s&&"off"!==s,d="function"==typeof(null==i?void 0:i._acChip)?i._acChip(s):{icon:"mdi:air-conditioner"},g=c?"mdi:alert-circle-outline":(null==d?void 0:d.icon)||"mdi:air-conditioner",u=function(i){const e=(i||"").toLowerCase();return e&&"off"!==e?e.includes("cool")?"cool":e.includes("heat")?"heat":e.includes("dry")?"dry":e.includes("fan")?"fan":e.includes("auto")?"auto":"default":"off"}(s),M=c?"Unavailable":"heat_cool"===s?"Heat/Cool":Ha[u],{style:I,overlay:N,unavailable:h}=Qt(i,e,function(i){const e=(i||"").toLowerCase();return e&&"off"!==e?e.includes("cool")?{weak:"rgba(0,170,255,0.12)",strong:"rgba(0,170,255,0.26)"}:e.includes("heat")?{weak:"rgba(255,112,67,0.12)",strong:"rgba(255,112,67,0.26)"}:e.includes("dry")?{weak:"rgba(255,202,40,0.12)",strong:"rgba(255,202,40,0.26)"}:e.includes("fan")?{weak:"rgba(102,187,106,0.12)",strong:"rgba(102,187,106,0.26)"}:e.includes("auto")?{weak:"rgba(38,198,218,0.12)",strong:"rgba(38,198,218,0.26)"}:{weak:"rgba(0,0,0,0.06)",strong:"rgba(0,0,0,0.12)"}:{weak:"rgba(0,0,0,0.00)",strong:"rgba(0,0,0,0.00)"}}(s),null!==(o=null==e?void 0:e.glow_mode)&&void 0!==o?o:"static",l),D=c?"unavailable":`ac-mode-${u}`;return E`
    <div class=${"tile-wrap climate-wrap"+(h?" tile-unavailable":"")}>
      <div class="glow-under" style=${I}>${N}</div>
      <ha-control-button
        class=${`climate-tile ac-tile${l?" on":""}${c?" ac-unavailable":""}`}
        @hass-action=${t=>{"function"==typeof(null==i?void 0:i._onACAction)&&i._onACAction(t,e)}}
        .actionHandler=${mt({hasHold:!0,hasDoubleClick:!1})}
        role="button" tabindex="0"
      >
        <div class=${`climate-inner ac-inner ${D}`}>
          <span class="climate-disc">
            <ha-icon class=${"ac-fan"+(l?" spinning":"")} icon="mdi:fan"></ha-icon>
          </span>
          <span class="climate-name">AC</span>
          <span class="climate-state">
            <ha-icon class="ac-mode-icon" .icon=${g}></ha-icon>
            <span class="ac-mode-text">${M}</span>
          </span>
        </div>
      </ha-control-button>
    </div>
  `}(this,d):$}
        ${D?function(i,e){var t,a,n,o,r,s,c,l,d;const g=(null==e?void 0:e.entity)||"",u=null===(a=null===(t=null==i?void 0:i.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[g],M=ft(i,g),I="function"==typeof(null==i?void 0:i._fmtNumber)?i._fmtNumber.bind(i):i=>null==i?"—":String(i),N=null!==(s=null!==(o=null===(n=null==u?void 0:u.attributes)||void 0===n?void 0:n.temperature)&&void 0!==o?o:null===(r=null==u?void 0:u.attributes)||void 0===r?void 0:r.target_temp)&&void 0!==s?s:null===(c=null==u?void 0:u.attributes)||void 0===c?void 0:c.target_temperature,h=((null===(l=null==u?void 0:u.attributes)||void 0===l?void 0:l.hvac_action)||"").toLowerCase(),D=((null==u?void 0:u.state)||"").toLowerCase(),p=!M&&"heating"===h,y=M?"unavailable":"off"===D?"off":p?"heating":"idle",{style:m,overlay:j,unavailable:z}=Qt(i,e,Yt,null!==(d=null==e?void 0:e.glow_mode)&&void 0!==d?d:"static",p);return E`
    <div class=${"tile-wrap climate-wrap"+(z?" tile-unavailable":"")}>
      <div class="glow-under" style=${m}>${j}</div>
      <ha-control-button
        class=${`climate-tile thermostat-tile ${y}${p?" on":""}`}
        @hass-action=${t=>{"function"==typeof(null==i?void 0:i._onThermostatAction)&&i._onThermostatAction(t,e)}}
        .actionHandler=${mt({hasHold:!0,hasDoubleClick:!1})}
        role="button" tabindex="0"
      >
        <div class=${`climate-inner ${y}`}>
          <span class="climate-disc">
            <ha-icon class=${`thermostat-icon ${y}`} .icon=${M?"mdi:alert-circle-outline":"mdi:thermostat"}></ha-icon>
          </span>
          <span class="climate-state">${Ja[y]}</span>
          ${M?$:E`<span class="climate-value thermostat-target">${I(N,1)}°</span>`}
        </div>
      </ha-control-button>
    </div>
  `}(this,g):$}
      </div>`:$}
    `}_renderEmbeddedRowCard(i,e){if(!i||"object"!=typeof i)return $;this._rowCardConfigs.get(e)!==i&&(this._rowCardElements.delete(e),this._rowCardPromises.delete(e)),this._rowCardConfigs.set(e,i);const t=this._rowCardElements.get(e);if(t)return t.hass=this.hass,E`<div class="embedded-card">${t}</div>`;const a=this._createRowCardElement(e,i).then((i=>(i.hass=this.hass,E`${i}`))).catch((e=>{const t=e instanceof Error?e.message:String(e),a=this._createErrorCard(t,i);return a.hass=this.hass,E`${a}`}));return E`<div class="embedded-card">${Se(a,$)}</div>`}async _createRowCardElement(i,e){const t=this._rowCardPromises.get(i);if(t)return t;const a=(async()=>{const t=await this._getCardHelpers();let a;try{a=(null==t?void 0:t.createCardElement)?await t.createCardElement(e):et(e)}catch(i){const t=i instanceof Error?i.message:String(i);a=this._createErrorCard(t,e)}return a.addEventListener("ll-rebuild",(t=>{if(t.stopPropagation(),this._rowCardElements.get(i)!==a)return;this._rowCardElements.delete(i),this._rowCardPromises.delete(i);const n=this._rowCardConfigs.get(i)||e;this._createRowCardElement(i,n).then((()=>this.requestUpdate()))})),a})().then((t=>(this._rowCardPromises.get(i)===a&&this._rowCardConfigs.get(i)===e&&(this._rowCardElements.set(i,t),this._rowCardPromises.delete(i)),t)));return this._rowCardPromises.set(i,a),a}_createErrorCard(i,e){try{const t=document.createElement("hui-error-card");return t.setConfig({type:"error",error:i,origConfig:e}),t}catch(t){return et({type:"hui-error-card",error:i,origConfig:e})}}async _getCardHelpers(){if(!this._helpersPromise){const i=window.loadCardHelpers;this._helpersPromise="function"==typeof i?i():Promise.resolve(void 0)}return this._helpersPromise}_clearRowCardCache(){this._rowCardElements.clear(),this._rowCardConfigs.clear(),this._rowCardPromises.clear()}_dispatchNativeAction(i,e){const t=new Event("hass-action",{bubbles:!0,composed:!0});t.detail={action:i,config:e},this.dispatchEvent(t)}_withActionOverrides(i,e){const t=Object.assign({},i);"string"==typeof(null==e?void 0:e.entity)&&e.entity&&(t.entity=e.entity);const a=st(null==e?void 0:e.tap_action);a&&(t.tap_action=a);const n=st(null==e?void 0:e.hold_action);n&&(t.hold_action=n);const o=st(null==e?void 0:e.double_tap_action);return o&&(t.double_tap_action=o),t}_dispatchActionEnvelope(i,e){("double_tap"===i?e.double_tap_action:"hold"===i?e.hold_action:e.tap_action)&&this._dispatchNativeAction(i,e)}_selectedAction(i,e){return"double_tap"===i?e.double_tap_action:"hold"===i?e.hold_action:e.tap_action}_isLockSwitch(i,e){return"lock"===String(i||"").toLowerCase()||!!(null==e?void 0:e.startsWith("lock."))}_buildDefaultSwitchTapAction(i,e,t){var a,n,o;if(i){if(this._isLockSwitch(e,i)){return{action:"perform-action",perform_action:"unlocked"===((null===(o=null===(n=null===(a=this.hass)||void 0===a?void 0:a.states)||void 0===n?void 0:n[i])||void 0===o?void 0:o.state)||"").toLowerCase()?"lock.lock":"lock.unlock",target:{entity_id:i},confirmation:t}}return{action:"toggle",confirmation:t}}}_applySwitchTapConfirmation(i,e){if(void 0===e||!i.tap_action)return i;return void 0!==rt(i.tap_action.confirmation)?i:Object.assign(Object.assign({},i),{tap_action:Object.assign(Object.assign({},i.tap_action),{confirmation:e})})}_entityState(i){var e,t,a;const n=null===(a=null===(t=null===(e=this.hass)||void 0===e?void 0:e.states)||void 0===t?void 0:t[i])||void 0===a?void 0:a.state;return null==n?"":String(n)}_targetContainsEntity(i,e){if(!i||"object"!=typeof i)return!1;const t=i.entity_id;return Array.isArray(t)?t.includes(e):t===e}_actionCanChangeSwitchEntity(i,e,t){if(!e||"hold"===i)return!1;const a=this._selectedAction(i,t);return!!a&&("toggle"===a.action?t.entity===e:"perform-action"===a.action&&(this._targetContainsEntity(a.target,e)||this._targetContainsEntity(a.data,e)))}_setPendingSwitchVisible(i,e){if(this._visiblePendingSwitches.has(i)===e)return;const t=new Set(this._visiblePendingSwitches);e?t.add(i):t.delete(i),this._visiblePendingSwitches=t}_clearPendingSwitch(i){const e=this._pendingSwitches.get(i);e?(void 0!==e.showTimer&&window.clearTimeout(e.showTimer),void 0!==e.timeoutTimer&&window.clearTimeout(e.timeoutTimer),this._pendingSwitches.delete(i),this._setPendingSwitchVisible(i,!1)):this._setPendingSwitchVisible(i,!1)}_clearAllPendingSwitches(){[...this._pendingSwitches.keys()].forEach((i=>this._clearPendingSwitch(i)))}_trackPendingSwitch(i,e,t){if(!i||!this.hass||!this._actionCanChangeSwitchEntity(e,i,t))return;this._clearPendingSwitch(i);const a=this._entityState(i),n={initialState:a};n.showTimer=window.setTimeout((()=>{this._entityState(i)===a?this._setPendingSwitchVisible(i,!0):this._clearPendingSwitch(i)}),this._switchPendingDelayMs),n.timeoutTimer=window.setTimeout((()=>{this._clearPendingSwitch(i)}),this._switchPendingTimeoutMs),this._pendingSwitches.set(i,n)}_syncPendingSwitches(){this._pendingSwitches.forEach(((i,e)=>{this._entityState(e)!==i.initialState&&this._clearPendingSwitch(e)}))}_onMainAction(i,e,t,a,n){i.stopPropagation();const o=i.detail&&i.detail.action||"tap",r=n||t,s=a||t||n,c={entity:r,tap_action:r?{action:"toggle"}:void 0,hold_action:s?{action:"more-info",entity:s}:void 0},l=ot(e)?e:ot(this._config)?this._config:void 0;this._dispatchActionEnvelope(o,this._withActionOverrides(c,l))}_onWeatherAction(i,e){i.stopPropagation();const t=i.detail&&i.detail.action||"tap",a=(null==e?void 0:e.entity)||(null==e?void 0:e.temp_sensor)||(null==e?void 0:e.humidity_sensor),n={entity:a,tap_action:a?{action:"more-info",entity:a}:void 0,hold_action:a?{action:"more-info",entity:a}:void 0};this._dispatchActionEnvelope(t,this._withActionOverrides(n,e))}_onWeatherMetricAction(i,e){i.stopPropagation();const t=i.detail&&i.detail.action||"tap",a=(null==e?void 0:e.entity)||(null==e?void 0:e.stateEntity),n={entity:a,tap_action:a?{action:"more-info",entity:a}:void 0,hold_action:a?{action:"more-info",entity:a}:void 0};this._dispatchActionEnvelope(t,this._withActionOverrides(n,e))}_onACAction(i,e){var t,a,n;i.stopPropagation();const o=i.detail&&i.detail.action||"tap",r=null==e?void 0:e.entity;if(!r)return;const s=((null===(n=null===(a=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[r])||void 0===n?void 0:n.state)||"").toLowerCase(),c={entity:r,tap_action:{action:"perform-action",perform_action:!!s&&"off"!==s?"climate.turn_off":"climate.turn_on",target:{entity_id:r}},hold_action:{action:"more-info",entity:r}};this._dispatchActionEnvelope(o,this._withActionOverrides(c,e))}_onThermostatAction(i,e){var t,a,n;i.stopPropagation();const o=i.detail&&i.detail.action||"tap",r=null==e?void 0:e.entity;if(!r)return;const s={entity:r,tap_action:{action:"perform-action",perform_action:"climate.set_hvac_mode",target:{entity_id:r},data:{hvac_mode:"off"===((null===(n=null===(a=null===(t=this.hass)||void 0===t?void 0:t.states)||void 0===a?void 0:a[r])||void 0===n?void 0:n.state)||"").toLowerCase()?"heat":"off"}},hold_action:{action:"more-info",entity:r}};this._dispatchActionEnvelope(o,this._withActionOverrides(s,e))}_onSwitchAction(i,e){var t;i.stopPropagation();const a=i.detail&&i.detail.action||"tap",n="string"==typeof(null==e?void 0:e.entity)?e.entity:void 0,o="string"==typeof(null==e?void 0:e.hold_entity)?e.hold_entity:n,r=rt(null==e?void 0:e.confirmation),s={entity:n,tap_action:this._buildDefaultSwitchTapAction(n,null==e?void 0:e.type,r),hold_action:o?{action:"more-info",entity:o}:void 0,double_tap_action:n?{action:"toggle"}:void 0},c=this._withActionOverrides(s,e),l=this._applySwitchTapConfirmation(c,r),d=this._selectedAction(a,l);if(!d||"none"===d.action)return;const g=rt(d.confirmation),u="object"==typeof g&&(null===(t=g.exemptions)||void 0===t?void 0:t.some((i=>{var e,t;return i.user===(null===(t=null===(e=this.hass)||void 0===e?void 0:e.user)||void 0===t?void 0:t.id)})));g&&!u||this._trackPendingSwitch(n,a,l),this._dispatchActionEnvelope(a,l)}_resolveSwitchTemplates(i){const e=this._extractTemplatesFromSwitch(i);return e.length?e.map((i=>({template:i,value:this._getTemplateDisplayValue(i)}))):[]}_extractTemplatesFromSwitch(i){if(!i||"object"!=typeof i)return[];const e=i,t=((...i)=>{for(const t of i)if(t in e)return e[t]})("info_templates","infoTemplates","info-templates","info_template","infoTemplate","info-template","top_right_templates","topRightTemplates","top-right-templates","top_right_template","topRightTemplate","top-right-template");if(null==t)return[];const a=Array.isArray(t)?t:[t],n=[];return a.some((i=>{let e;"string"==typeof i?e=i:i&&"object"==typeof i&&(e=i.template||i.value||i.value_template||i.text);const t="string"==typeof e?e.trim():"";return t&&n.push(t),n.length>=2})),n.slice(0,2)}_syncTemplateEntries(i){const e=this._collectTemplatesFromRows(i);if(!e.size&&!this._switchTemplateValues.size)return;const t=[];this._switchTemplateValues.forEach(((i,a)=>{e.has(a)||t.push(a)})),t.forEach((i=>{const e=this._switchTemplateValues.get(i);e&&this._disposeTemplateEntry(e),this._switchTemplateValues.delete(i)})),e.forEach((i=>this._ensureTemplateEntry(i)))}_collectTemplatesFromRows(i){const e=new Set;return Array.isArray(i)?(i.forEach((i=>{const t=Array.isArray(i)?i:Array.isArray(null==i?void 0:i.row)?i.row:[];Array.isArray(t)&&t.forEach((i=>{this._extractTemplatesFromSwitch(i).forEach((i=>e.add(i)))}))})),e):e}_ensureTemplateEntry(i){const e=(i||"").trim();if(!e)return;let t=this._switchTemplateValues.get(e);return t||(t={value:"",ready:!1},this._switchTemplateValues.set(e,t)),this._startTemplateSubscription(e,t),t}_getTemplateDisplayValue(i){var e;const t=this._ensureTemplateEntry(i);return t?t.error?"!":t.ready?null!==(e=t.value)&&void 0!==e?e:"":"…":""}_startTemplateSubscription(i,e){var t;!(null===(t=this.hass)||void 0===t?void 0:t.connection)||e.unsub||e.pending||(e.pending=!0,this.hass.connection.subscribeMessage((i=>{e.ready=!0,e.error=void 0;const t=i&&"object"==typeof i&&"result"in i?i.result:i;e.value=null!=t?String(t):"",this.requestUpdate()}),{type:"render_template",template:i},{resubscribe:!0}).then((i=>{e.unsub=i})).catch((t=>{e.ready=!0,e.error=(null==t?void 0:t.message)||"error",e.unsub=void 0,console.warn(`[space-hub-card] Template subscription failed for "${i}":`,t),this.requestUpdate()})).finally((()=>{e.pending=!1})))}_disposeTemplateEntry(i){if(i.unsub){try{i.unsub()}catch(i){}i.unsub=void 0}i.pending=!1}_resumeTemplateSubscriptions(){this.hass&&this._switchTemplateValues.forEach(((i,e)=>this._startTemplateSubscription(e,i)))}_normalizeForecastType(i){return"daily"===String(i||"hourly")?"daily":"hourly"}_weatherForecastSources(i){const e=[],t=(i,t)=>{let a="",n="";if("string"==typeof i)a=i.trim();else if(i&&"object"==typeof i){const e=i;a="string"==typeof e.entity?e.entity.trim():"",n="string"==typeof e.name?e.name.trim():""}if(!a||e.some((i=>i.entity===a)))return;const o="string"==typeof t?t.trim():"";e.push({entity:a,name:n||o||void 0})};return t(null==i?void 0:i.entity,(null==i?void 0:i.name)||(null==i?void 0:i.main_name)),Array.isArray(null==i?void 0:i.forecast_sources)&&i.forecast_sources.forEach((i=>t(i))),e}_getWeatherForecastSourceSelection(i,e){if(!e.length)return;const t=i?this._weatherForecastSourceSelections.get(i):void 0;return t&&e.some((i=>i.entity===t))?t:e[0].entity}_setWeatherForecastSourceSelection(i,e){if(!i||!e)return;if(this._weatherForecastSourceSelections.get(i)===e)return;const t=new Map(this._weatherForecastSourceSelections);t.set(i,e),this._weatherForecastSourceSelections=t}_weatherForecastKey(i,e){const t="string"==typeof i?i.trim():"";return t?`${t}|${this._normalizeForecastType(e)}`:""}_collectWeatherForecastKeys(i){const e=new Set;return Array.isArray(i)?(i.forEach((i=>{const t=null==i?void 0:i.weather;t&&!1!==t.show_forecast&&this._weatherForecastSources(t).forEach((i=>{const t=this._weatherForecastKey(i.entity,"hourly");t&&e.add(t);const a=this._weatherForecastKey(i.entity,"daily");a&&e.add(a)}))})),e):e}_syncWeatherForecastEntries(i){const e=this._collectWeatherForecastKeys(i),t=[];this._weatherForecastValues.forEach(((i,a)=>{e.has(a)||t.push(a)})),t.forEach((i=>{const e=this._weatherForecastValues.get(i);e&&this._disposeWeatherForecastEntry(e),this._weatherForecastValues.delete(i)})),e.forEach((i=>this._ensureWeatherForecastEntry(i)))}_ensureWeatherForecastEntry(i){const e=(i||"").trim();if(!e)return;let t=this._weatherForecastValues.get(e);return t||(t={forecast:[],ready:!1},this._weatherForecastValues.set(e,t)),this._startWeatherForecastSubscription(e,t),t}_getWeatherForecast(i,e){const t=this._weatherForecastKey(i,e);if(!t)return[];const a=this._ensureWeatherForecastEntry(t);return a&&Array.isArray(a.forecast)?a.forecast:[]}_extractForecast(i){var e,t;if(!i||"object"!=typeof i)return[];const a=i;return Array.isArray(a.forecast)?a.forecast:Array.isArray(null===(e=a.event)||void 0===e?void 0:e.forecast)?a.event.forecast:Array.isArray(null===(t=a.result)||void 0===t?void 0:t.forecast)?a.result.forecast:[]}_startWeatherForecastSubscription(i,e){var t;if(!(null===(t=this.hass)||void 0===t?void 0:t.connection)||e.unsub||e.pending)return;const[a,n]=i.split("|"),o=this._normalizeForecastType(n);a&&(e.pending=!0,this.hass.connection.subscribeMessage((i=>{e.ready=!0,e.error=void 0,e.forecast=this._extractForecast(i),this.requestUpdate()}),{type:"weather/subscribe_forecast",entity_id:a,forecast_type:o},{resubscribe:!0}).then((i=>{e.unsub=i})).catch((t=>{e.ready=!0,e.error=(null==t?void 0:t.message)||"error",e.unsub=void 0,console.warn(`[space-hub-card] Weather forecast subscription failed for "${i}":`,t),this.requestUpdate()})).finally((()=>{e.pending=!1})))}_disposeWeatherForecastEntry(i){if(i.unsub)try{i.unsub()}catch(i){}i.unsub=void 0,i.pending=!1}_resumeWeatherForecastSubscriptions(){this.hass&&this._weatherForecastValues.forEach(((i,e)=>this._startWeatherForecastSubscription(e,i)))}_fmt2(i,e,t){if(!i||!this.hass)return"—"+(t||"");const a=this.hass.states[i];if(!a||""===a.state||"unknown"===a.state||"unavailable"===a.state)return"—"+(t||"");return(Ei(a.state)?Zi(this.hass,a.state,{digits:e}):String(a.state))+(t||"")}_fmtNumber(i,e){return null==i||""===i||"unknown"===i||"unavailable"===i?"—":Ei(i)?Zi(this.hass,i,{digits:e}):String(i)}_acChip(i){return i&&"off"!==i?i.includes("cool")?{icon:"mdi:snowflake"}:i.includes("heat")?{icon:"mdi:fire"}:i.includes("dry")?{icon:"mdi:water-percent"}:i.includes("fan")?{icon:"mdi:fan"}:i.includes("auto")?{icon:"mdi:autorenew"}:{icon:"mdi:air-conditioner"}:{icon:"mdi:power"}}_openMoreInfo(i){i&&function(i,e){i.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}(this,i)}_acToggle(i){if(!i||!this.hass)return;const e=this.hass.states[i],t=((null==e?void 0:e.state)||"").toLowerCase(),a=!!t&&"off"!==t;this.hass.callService("climate",a?"turn_off":"turn_on",{entity_id:i})}_thermostatToggle(i){if(!i||!this.hass)return;const e=this.hass.states[i],t="off"===((null==e?void 0:e.state)||"").toLowerCase()?"heat":"off";this.hass.callService("climate","set_hvac_mode",{entity_id:i,hvac_mode:t})}_toggleGeneric(i){if(!i||!this.hass)return;const e=i.split(".")[0],t="switch"===e||"light"===e?`${e}.toggle`:"homeassistant.toggle",[a,n]=t.split(".");this.hass.callService(a,n,{entity_id:i})}_isOn(i){if(!i||!this.hass)return!1;const e=this.hass.states[i];return"on"===((null==e?void 0:e.state)||"").toLowerCase()}_isSwitchActive(i,e){if(!i||!this.hass)return!1;const t=this.hass.states[i];return this._isLockSwitch(e,i)?"unlocked"===((null==t?void 0:t.state)||"").toLowerCase():"on"===((null==t?void 0:t.state)||"").toLowerCase()}_isSwitchPending(i){return!!i&&(this._visiblePendingSwitches.has(i)||i.startsWith("lock.")&&zt(this._entityState(i)))}_rgbaFromColor(i,e=.5){const t=Math.max(0,Math.min(1,Number(e)||0));if(!i||"string"!=typeof i)return`rgba(0,0,0,${t})`;const a=i.trim();if(a.startsWith("rgba(")||a.startsWith("rgb(")||a.startsWith("hsl(")||a.startsWith("var("))return a;const n=a.replace("#",""),o=i=>parseInt(i,16);if(3===n.length){return`rgba(${o(n[0]+n[0])},${o(n[1]+n[1])},${o(n[2]+n[2])},${t})`}if(n.length>=6){return`rgba(${o(n.slice(0,2))},${o(n.slice(2,4))},${o(n.slice(4,6))},${t})`}return`rgba(0,0,0,${t})`}};ln.styles=[si,ci,fi,Ae,qa,en,tn,an,nn,rn,on,sn],i([_e({attribute:!1})],ln.prototype,"hass",void 0),i([Ce()],ln.prototype,"_config",void 0),i([Ce()],ln.prototype,"_visiblePendingSwitches",void 0),i([Ce()],ln.prototype,"_weatherForecastSourceSelections",void 0),ln=cn=i([ke("space-hub-card")],ln),window.customCards=window.customCards||[],window.customCards.push({type:"space-hub-card",name:"Space Hub Card",description:"Space control hub card",preview:!1,version:"2.5.1"});try{const i=window;if(!i.__SPACE_HUB_CARD_LOGGED__){const e="background:#3f51b5;color:#fff;padding:2px 6px;border-radius:4px 0 0 4px;font-weight:700",t="background:#e0e0e0;color:#111;padding:2px 6px;border-radius:0 4px 4px 0;";console.info("%c🚀 Space hub card%c v2.5.1",e,t),i.__SPACE_HUB_CARD_LOGGED__=!0}}catch(Gt){}var dn=ln;export{ln as SpaceHubCard,dn as default};
