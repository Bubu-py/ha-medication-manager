var U=globalThis,ee=U.ShadowRoot&&(U.ShadyCSS===void 0||U.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,te=Symbol(),le=new WeakMap,$e=class{constructor(n,s,e){if(this._$cssResult$=!0,e!==te)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=s}get styleSheet(){let n=this.o,s=this.t;if(ee&&n===void 0){let e=s!==void 0&&s.length===1;e&&(n=le.get(s)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),e&&le.set(s,n))}return n}toString(){return this.cssText}},Le=n=>new $e(typeof n=="string"?n:n+"",void 0,te),ve=(n,...s)=>{let e=n.length===1?n[0]:s.reduce((t,i,a)=>t+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[a+1],n[0]);return new $e(e,n,te)},Oe=(n,s)=>{if(ee)n.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of s){let t=document.createElement("style"),i=U.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,n.appendChild(t)}},de=ee?n=>n:n=>n instanceof CSSStyleSheet?(s=>{let e="";for(let t of s.cssRules)e+=t.cssText;return Le(e)})(n):n,{is:Ie,defineProperty:Ue,getOwnPropertyDescriptor:qe,getOwnPropertyNames:je,getOwnPropertySymbols:Fe,getPrototypeOf:Ve}=Object,j=globalThis,pe=j.trustedTypes,We=pe?pe.emptyScript:"",Ze=j.reactiveElementPolyfillSupport,N=(n,s)=>n,X={toAttribute(n,s){switch(s){case Boolean:n=n?We:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,s){let e=n;switch(s){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},ye=(n,s)=>!Ie(n,s),ce={attribute:!0,type:String,converter:X,reflect:!1,useDefault:!1,hasChanged:ye};Symbol.metadata??=Symbol("metadata"),j.litPropertyMetadata??=new WeakMap;var D=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,s=ce){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(n,s),!s.noAccessor){let e=Symbol(),t=this.getPropertyDescriptor(n,e,s);t!==void 0&&Ue(this.prototype,n,t)}}static getPropertyDescriptor(n,s,e){let{get:t,set:i}=qe(this.prototype,n)??{get(){return this[s]},set(a){this[s]=a}};return{get:t,set(a){let r=t?.call(this);i?.call(this,a),this.requestUpdate(n,r,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??ce}static _$Ei(){if(this.hasOwnProperty(N("elementProperties")))return;let n=Ve(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(N("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(N("properties"))){let s=this.properties,e=[...je(s),...Fe(s)];for(let t of e)this.createProperty(t,s[t])}let n=this[Symbol.metadata];if(n!==null){let s=litPropertyMetadata.get(n);if(s!==void 0)for(let[e,t]of s)this.elementProperties.set(e,t)}this._$Eh=new Map;for(let[s,e]of this.elementProperties){let t=this._$Eu(s,e);t!==void 0&&this._$Eh.set(t,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let s=[];if(Array.isArray(n)){let e=new Set(n.flat(1/0).reverse());for(let t of e)s.unshift(de(t))}else n!==void 0&&s.push(de(n));return s}static _$Eu(n,s){let e=s.attribute;return e===!1?void 0:typeof e=="string"?e:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,s=this.constructor.elementProperties;for(let e of s.keys())this.hasOwnProperty(e)&&(n.set(e,this[e]),delete this[e]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Oe(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,s,e){this._$AK(n,e)}_$ET(n,s){let e=this.constructor.elementProperties.get(n),t=this.constructor._$Eu(n,e);if(t!==void 0&&e.reflect===!0){let i=(e.converter?.toAttribute!==void 0?e.converter:X).toAttribute(s,e.type);this._$Em=n,i==null?this.removeAttribute(t):this.setAttribute(t,i),this._$Em=null}}_$AK(n,s){let e=this.constructor,t=e._$Eh.get(n);if(t!==void 0&&this._$Em!==t){let i=e.getPropertyOptions(t),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:X;this._$Em=t;let r=a.fromAttribute(s,i.type);this[t]=r??this._$Ej?.get(t)??r,this._$Em=null}}requestUpdate(n,s,e,t=!1,i){if(n!==void 0){let a=this.constructor;if(t===!1&&(i=this[n]),e??=a.getPropertyOptions(n),!((e.hasChanged??ye)(i,s)||e.useDefault&&e.reflect&&i===this._$Ej?.get(n)&&!this.hasAttribute(a._$Eu(n,e))))return;this.C(n,s,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,s,{useDefault:e,reflect:t,wrapped:i},a){e&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,a??s??this[n]),i!==!0||a!==void 0)||(this._$AL.has(n)||(this.hasUpdated||e||(s=void 0),this._$AL.set(n,s)),t===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[t,i]of this._$Ep)this[t]=i;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,i]of e){let{wrapped:a}=i,r=this[t];a!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,i,r)}}let n=!1,s=this._$AL;try{n=this.shouldUpdate(s),n?(this.willUpdate(s),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(s)):this._$EM()}catch(e){throw n=!1,this._$EM(),e}n&&this._$AE(s)}willUpdate(n){}_$AE(n){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(n){}firstUpdated(n){}};D.elementStyles=[],D.shadowRootOptions={mode:"open"},D[N("elementProperties")]=new Map,D[N("finalized")]=new Map,Ze?.({ReactiveElement:D}),(j.reactiveElementVersions??=[]).push("2.1.2");var ie=globalThis,he=n=>n,q=ie.trustedTypes,ue=q?q.createPolicy("lit-html",{createHTML:n=>n}):void 0,ne="$lit$",y=`lit$${Math.random().toFixed(9).slice(2)}$`,se="?"+y,Ke=`<${se}>`,S=document,R=()=>S.createComment(""),H=n=>n===null||typeof n!="object"&&typeof n!="function",ae=Array.isArray,we=n=>ae(n)||typeof n?.[Symbol.iterator]=="function",Q=`[ 	
\f\r]`,T=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,me=/-->/g,ge=/>/g,A=RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),fe=/'/g,be=/"/g,ke=/^(?:script|style|textarea|title)$/i,re=n=>(s,...e)=>({_$litType$:n,strings:s,values:e}),l=re(1),at=re(2),rt=re(3),C=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),xe=new WeakMap,P=S.createTreeWalker(S,129);function _e(n,s){if(!ae(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ue!==void 0?ue.createHTML(s):s}var Ae=(n,s)=>{let e=n.length-1,t=[],i,a=s===2?"<svg>":s===3?"<math>":"",r=T;for(let o=0;o<e;o++){let c=n[o],u,d,h=-1,m=0;for(;m<c.length&&(r.lastIndex=m,d=r.exec(c),d!==null);)m=r.lastIndex,r===T?d[1]==="!--"?r=me:d[1]!==void 0?r=ge:d[2]!==void 0?(ke.test(d[2])&&(i=RegExp("</"+d[2],"g")),r=A):d[3]!==void 0&&(r=A):r===A?d[0]===">"?(r=i??T,h=-1):d[1]===void 0?h=-2:(h=r.lastIndex-d[2].length,u=d[1],r=d[3]===void 0?A:d[3]==='"'?be:fe):r===be||r===fe?r=A:r===me||r===ge?r=T:(r=A,i=void 0);let g=r===A&&n[o+1].startsWith("/>")?" ":"";a+=r===T?c+Ke:h>=0?(t.push(u),c.slice(0,h)+ne+c.slice(h)+y+g):c+y+(h===-2?o:g)}return[_e(n,a+(n[e]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),t]},Y=class Pe{constructor({strings:s,_$litType$:e},t){let i;this.parts=[];let a=0,r=0,o=s.length-1,c=this.parts,[u,d]=Ae(s,e);if(this.el=Pe.createElement(u,t),P.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=P.nextNode())!==null&&c.length<o;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(ne)){let m=d[r++],g=i.getAttribute(h).split(y),f=/([.?@])?(.*)/.exec(m);c.push({type:1,index:a,name:f[2],strings:g,ctor:f[1]==="."?Be:f[1]==="?"?ze:f[1]==="@"?De:L}),i.removeAttribute(h)}else h.startsWith(y)&&(c.push({type:6,index:a}),i.removeAttribute(h));if(ke.test(i.tagName)){let h=i.textContent.split(y),m=h.length-1;if(m>0){i.textContent=q?q.emptyScript:"";for(let g=0;g<m;g++)i.append(h[g],R()),P.nextNode(),c.push({type:2,index:++a});i.append(h[m],R())}}}else if(i.nodeType===8)if(i.data===se)c.push({type:2,index:a});else{let h=-1;for(;(h=i.data.indexOf(y,h+1))!==-1;)c.push({type:7,index:a}),h+=y.length-1}a++}}static createElement(s,e){let t=S.createElement("template");return t.innerHTML=s,t}};function B(n,s,e=n,t){if(s===C)return s;let i=t!==void 0?e._$Co?.[t]:e._$Cl,a=H(s)?void 0:s._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(n),i._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(s=B(n,i._$AS(n,s.values),i,t)),s}var Ee=class{constructor(n,s){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:s},parts:e}=this._$AD,t=(n?.creationScope??S).importNode(s,!0);P.currentNode=t;let i=P.nextNode(),a=0,r=0,o=e[0];for(;o!==void 0;){if(a===o.index){let c;o.type===2?c=new F(i,i.nextSibling,this,n):o.type===1?c=new o.ctor(i,o.name,o.strings,this,n):o.type===6&&(c=new Ce(i,this,n)),this._$AV.push(c),o=e[++r]}a!==o?.index&&(i=P.nextNode(),a++)}return P.currentNode=S,t}p(n){let s=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(n,e,s),s+=e.strings.length-2):e._$AI(n[s])),s++}},F=class Se{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,e,t,i){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=s,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,e=this._$AM;return e!==void 0&&s?.nodeType===11&&(s=e.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,e=this){s=B(this,s,e),H(s)?s===p||s==null||s===""?(this._$AH!==p&&this._$AR(),this._$AH=p):s!==this._$AH&&s!==C&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):we(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==p&&H(this._$AH)?this._$AA.nextSibling.data=s:this.T(S.createTextNode(s)),this._$AH=s}$(s){let{values:e,_$litType$:t}=s,i=typeof t=="number"?this._$AC(s):(t.el===void 0&&(t.el=Y.createElement(_e(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let a=new Ee(i,this),r=a.u(this.options);a.p(e),this.T(r),this._$AH=a}}_$AC(s){let e=xe.get(s.strings);return e===void 0&&xe.set(s.strings,e=new Y(s)),e}k(s){ae(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let a of s)i===e.length?e.push(t=new Se(this.O(R()),this.O(R()),this,this.options)):t=e[i],t._$AI(a),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(s=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);s!==this._$AB;){let t=he(s).nextSibling;he(s).remove(),s=t}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},L=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,s,e,t,i){this.type=1,this._$AH=p,this._$AN=void 0,this.element=n,this.name=s,this._$AM=t,this.options=i,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=p}_$AI(n,s=this,e,t){let i=this.strings,a=!1;if(i===void 0)n=B(this,n,s,0),a=!H(n)||n!==this._$AH&&n!==C,a&&(this._$AH=n);else{let r=n,o,c;for(n=i[0],o=0;o<i.length-1;o++)c=B(this,r[e+o],s,o),c===C&&(c=this._$AH[o]),a||=!H(c)||c!==this._$AH[o],c===p?n=p:n!==p&&(n+=(c??"")+i[o+1]),this._$AH[o]=c}a&&!t&&this.j(n)}j(n){n===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},Be=class extends L{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===p?void 0:n}},ze=class extends L{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==p)}},De=class extends L{constructor(n,s,e,t,i){super(n,s,e,t,i),this.type=5}_$AI(n,s=this){if((n=B(this,n,s,0)??p)===C)return;let e=this._$AH,t=n===p&&e!==p||n.capture!==e.capture||n.once!==e.once||n.passive!==e.passive,i=n!==p&&(e===p||t);t&&this.element.removeEventListener(this.name,this,e),i&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Ce=class{constructor(n,s,e){this.element=n,this.type=6,this._$AN=void 0,this._$AM=s,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(n){B(this,n)}},Ge={M:ne,P:y,A:se,C:1,L:Ae,R:Ee,D:we,V:B,I:F,H:L,N:ze,U:De,B:Be,F:Ce},Je=ie.litHtmlPolyfillSupport;Je?.(Y,F),(ie.litHtmlVersions??=[]).push("3.3.3");var Qe=(n,s,e)=>{let t=e?.renderBefore??s,i=t._$litPart$;if(i===void 0){let a=e?.renderBefore??null;t._$litPart$=i=new F(s.insertBefore(R(),a),a,void 0,e??{})}return i._$AI(n),i},oe=globalThis,E=class extends D{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Qe(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return C}};E._$litElement$=!0,E.finalized=!0,oe.litElementHydrateSupport?.({LitElement:E});var Xe=oe.litElementPolyfillSupport;Xe?.({LitElement:E});(oe.litElementVersions??=[]).push("4.2.2");var Ye=n=>(...s)=>({_$litDirective$:n,values:s}),et=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,s,e){this._$Ct=n,this._$AM=s,this._$Ci=e}_$AS(n,s){return this.update(n,s)}update(n,s){return this.render(...s)}},{I:ot}=Ge,tt={},it=(n,s=tt)=>n._$AH=s,V=Ye(class extends et{constructor(){super(...arguments),this.key=p}render(n,s){return this.key=n,s}update(n,[s,e]){return s!==this.key&&(it(n),this.key=s),e}});var Me=ve`
  :host {
    --blue: #59caff;
    --green: #6fe4b0;
    --muted: #abc0d3;
    --amber: #ffc369;
    --line: #2b3c4d;
    --card: #142231;
    display: block;
    height: 100vh;
    height: 100dvh;
    overflow: auto;
    color: #f3f8ff;
    background: #0b141f;
    color-scheme: dark;
    font:
      16px/1.4 -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      Roboto,
      sans-serif;
    font-variant-numeric: tabular-nums;
  }
  * {
    box-sizing: border-box;
  }
  header,
  .row,
  .title,
  .between,
  button,
  .status,
  .date,
  .med,
  .toolbar {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .between,
  .row {
    justify-content: space-between;
  }
  header {
    border-bottom: 1px solid var(--line);
    background: #101e2b;
  }
  .toolbar {
    width: 100%;
    margin: auto;
    max-width: 1072px;
    padding: 12px 20px;
    gap: 12px;
  }
  h1,
  h2,
  h3,
  p {
    margin: 0;
  }
  h1 {
    font-size: clamp(17px, 4.8vw, 22px);
    letter-spacing: -0.4px;
  }
  h2 {
    font-size: 19px;
    letter-spacing: -0.35px;
  }
  h3 {
    font-size: 19px;
  }
  .tag {
    margin-left: auto;
    color: var(--blue);
    font-size: 12px;
    font-weight: 650;
    background: #153346;
    border-radius: 20px;
    padding: 4px 11px;
  }
  main {
    max-width: 1072px;
    margin: auto;
    padding: 24px 20px max(36px, env(safe-area-inset-bottom));
  }
  .date {
    margin: 0 0 20px;
    color: #c4d4e5;
    font-weight: 500;
    font-size: 16px;
  }
  svg {
    width: 21px;
    height: 21px;
    flex-shrink: 0;
    vertical-align: middle;
  }
  .layout {
    display: grid;
    grid-template-columns: 1fr 1.05fr;
    gap: 26px;
    align-items: start;
  }
  .boxes {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  section,
  article {
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 17px;
  }
  article {
    padding: 16px;
    background: linear-gradient(145deg, #19312f, #12212d);
    border-color: #295046;
  }
  article.next {
    background: linear-gradient(145deg, #17344d, #122334);
    border-color: #29587a;
  }
  article .between {
    font-weight: 550;
    font-size: 13px;
    color: var(--muted);
  }
  .case {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    margin: 16px 0 12px;
    gap: 2px;
    color: var(--green);
    border: 1px solid #59978b;
    padding: 3px;
    border-radius: 8px;
    box-shadow: 0 3px #294b48;
  }
  .next .case {
    color: var(--blue);
    border-color: #4c819e;
    box-shadow: 0 3px #1c455d;
  }
  .case span {
    display: grid;
    justify-items: center;
    gap: 6px;
    border-radius: 3px;
    background: #ffffff0b;
    padding: 4px 0 6px;
    font-size: 11px;
    font-weight: 600;
  }
  .case span:after {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    border: 1px solid;
  }
  article.prior {
    background: var(--card);
    border-color: var(--line);
  }
  .prior .case,
  .prior .status {
    color: var(--muted);
    border-color: var(--line);
    box-shadow: none;
  }
  .prior .case span:after,
  .next .case span:after {
    background: transparent;
  }
  .period {
    font-size: 16px;
    font-weight: 500;
    margin-top: 3px;
  }
  .status {
    font-size: 14px;
    font-weight: 650;
    color: var(--green);
    gap: 5px;
  }
  .status svg {
    width: 17px;
    height: 17px;
  }
  .next .status,
  .blue {
    color: var(--blue);
  }
  button,
  select,
  input {
    font: inherit;
    border: 0;
    border-radius: 12px;
    min-height: 46px;
    color: inherit;
  }
  button {
    width: 100%;
    padding: 11px;
    justify-content: center;
    cursor: pointer;
    font-weight: 650;
    background: #223446;
    transition:
      filter 0.15s,
      transform 0.15s;
  }
  button:hover {
    filter: brightness(1.09);
  }
  button:active {
    transform: scale(0.985);
  }
  button:disabled {
    opacity: 0.55;
    cursor: default;
  }
  button:focus-visible,
  select:focus-visible,
  input:focus-visible {
    outline: 3px solid #86ddff;
  }
  .primary {
    background: #58c7ff;
    color: #042135;
    margin: 15px 0 20px;
    min-height: 49px;
  }
  .outline {
    color: var(--blue);
    background: #102637;
    border: 1px solid #347ba0;
    margin-top: 14px;
  }
  .flat {
    background: transparent;
    color: var(--muted);
    font-size: 14px;
    font-weight: 500;
  }
  .flat svg {
    width: 17px;
  }
  .menu {
    width: 36px;
    min-height: 36px;
    padding: 0;
    margin-left: -7px;
  }
  .warn {
    background: #2b241c;
    border-color: #694b28;
    padding: 14px 17px;
  }
  .warn h2,
  .amber {
    color: var(--amber);
  }
  .warn p {
    color: #d8bf9c;
    font-size: 13px;
    margin: 4px 0 12px;
  }
  .warn .row {
    border-color: #513e28;
    padding: 9px 0;
  }
  .warn .row:last-child {
    padding-bottom: 0;
  }
  .stock {
    padding: 0 16px;
  }
  .stock h2 {
    padding: 15px 0;
  }
  .row {
    border-top: 1px solid var(--line);
    padding: 11px 0;
    font-size: 15px;
  }
  .row small,
  .sub {
    display: block;
    color: var(--muted);
    font-size: 13px;
    font-weight: 400;
  }
  .med {
    gap: 12px;
  }
  .med i {
    display: grid;
    place-items: center;
    width: 35px;
    height: 35px;
    border-radius: 11px;
    background: #20354a;
    color: #82ceff;
  }
  .med i svg {
    width: 19px;
  }
  .amount {
    font-size: 14px;
    font-weight: 650;
    color: var(--green);
    text-align: right;
  }
  .amount.low,
  .error {
    color: #ff997f;
  }
  .amount.mid {
    color: var(--amber);
  }
  .amount.variable {
    color: var(--muted);
  }
  .notice,
  .error {
    padding: 12px 14px;
    border-radius: 12px;
    background: #382329;
    margin: 10px 0;
    font-size: 14px;
  }
  .notice {
    background: #15302d;
    color: var(--green);
  }
  dialog {
    width: min(450px, 96%);
    padding: 20px;
    max-height: 90dvh;
    color: inherit;
    background: #142231;
    border-radius: 20px;
    border: 1px solid #455569;
    overscroll-behavior: contain;
  }
  dialog::backdrop {
    background: #020a13c9;
    backdrop-filter: blur(4px);
  }
  dialog p {
    font-size: 15px;
    color: #c2d4e5;
    margin: 10px 0;
  }
  dialog .primary {
    margin-bottom: 3px;
  }
  label {
    display: block;
    font-size: 14px;
    color: #c2d4e5;
    margin: 16px 0 8px;
  }
  input,
  select {
    display: block;
    width: 100%;
    color: #fff;
    font-size: 16px;
    margin-top: 6px;
    background: #0b1723;
    padding: 10px;
    border: 1px solid #43586b;
  }
  .check {
    display: grid;
    grid-template-columns: 2.4fr repeat(7, 1fr) 1.35fr;
    padding: 10px 0;
    font-size: 14px;
    border-bottom: 1px solid var(--line);
    text-align: center;
    align-items: center;
  }
  .check span:first-child {
    text-align: left;
  }
  .check b {
    text-align: right;
    color: var(--blue);
  }
  .check.head {
    font-size: 12px;
    color: var(--muted);
  }
  @media (max-width: 820px) {
    .layout {
      grid-template-columns: 1fr;
      gap: 18px;
    }
    main,
    .toolbar {
      max-width: 550px;
      padding-left: 14px;
      padding-right: 14px;
    }
    main {
      padding-top: 17px;
    }
    .date {
      margin-bottom: 15px;
      font-size: 15px;
    }
    .boxes {
      gap: 10px;
    }
    article {
      padding: 13px;
    }
    .case {
      margin-top: 13px;
    }
    .primary {
      margin: 13px 0 16px;
    }
    dialog .primary {
      margin-bottom: 3px;
    }
  }
  @media (max-width: 370px) {
    .boxes {
      gap: 6px;
    }
    article {
      padding: 10px;
    }
    .tag {
      padding: 3px 7px;
    }
    .toolbar {
      gap: 5px;
    }
    .period,
    .status {
      font-size: 13px;
    }
    .case span {
      font-size: 10px;
    }
    .amount {
      font-size: 12px;
    }
    .med {
      gap: 7px;
    }
    .stock,
    dialog {
      padding-left: 12px;
      padding-right: 12px;
    }
    .check {
      font-size: 12px;
    }
  }
  .topline,
  .fields,
  .switches,
  .actions,
  .balance {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .topline {
    margin-bottom: 16px;
    justify-content: space-between;
  }
  .date {
    margin: 0;
  }
  .chip {
    width: auto;
    min-height: 38px;
    flex-shrink: 0;
    color: var(--blue);
    background: #193247;
    padding: 8px 12px;
    font-size: 14px;
    gap: 5px;
    border-radius: 10px;
  }
  .chip svg {
    width: 17px;
    height: 17px;
  }
  .item {
    background: transparent;
    border-radius: 0;
    text-align: left;
    font-weight: 400;
    overflow-wrap: anywhere;
  }
  .item:hover {
    background: #ffffff08;
  }
  .item > svg {
    width: 16px;
    color: #8aa2b8;
  }
  .item .med {
    flex: 1;
    min-width: 0;
  }
  .med i {
    flex-shrink: 0;
  }
  .item .amount,
  .item .amber {
    flex-shrink: 0;
  }
  .recent {
    text-align: left;
    background: var(--card);
    border: 1px solid var(--line);
    margin-top: 16px;
    justify-content: start;
    padding: 14px 16px;
    font-size: 15px;
    overflow-wrap: anywhere;
  }
  .recent svg {
    color: var(--muted);
  }
  .recent .blue {
    margin-left: auto;
    font-size: 14px;
  }
  .recent small,
  .balance small,
  .entry small,
  .check small {
    display: block;
    color: var(--muted);
    font-weight: 400;
  }
  .entry {
    padding: 14px 0;
    border-top: 1px solid var(--line);
    overflow-wrap: anywhere;
  }
  .entry p {
    margin: 4px 0;
    font-size: 14px;
  }
  .entry button {
    margin-top: 12px;
  }
  .empty {
    padding: 0 0 16px;
    color: var(--muted);
  }
  dialog {
    width: min(560px, 96%);
    padding-bottom: 0;
    overflow-wrap: anywhere;
  }
  .actions {
    position: sticky;
    bottom: 0;
    background: var(--card);
    border-top: 1px solid var(--line);
    padding: 11px 0;
    margin-top: 12px;
  }
  .actions button {
    margin: 0;
    font-size: 15px;
    flex: 1;
  }
  .actions button.primary {
    flex: 2;
  }
  .red {
    background: #ffab97;
    color: #360e05;
  }
  .danger {
    color: #ffac98;
  }
  .balance {
    background: #0d1b28;
    padding: 10px 12px;
    margin: 12px 0 0;
    border-radius: 12px;
  }
  .fields {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 12px;
  }
  .fields label {
    margin: 12px 0 0;
  }
  .fields input,
  .fields select {
    min-width: 0;
    padding: 9px;
  }
  .switches {
    gap: 3px;
    padding: 4px;
    background: #0b1723;
    border-radius: 12px;
    margin: 16px 0;
  }
  .switches button {
    background: transparent;
    min-height: 38px;
    font-size: 14px;
    padding: 6px;
    color: var(--muted);
    border-radius: 8px;
  }
  .switches button[aria-pressed="true"] {
    color: var(--blue);
    background: #1b3b52;
  }
  .periods button {
    padding: 2px;
    font-size: 13px;
  }
  .dose {
    display: grid;
    grid-template-columns: 26px repeat(4, minmax(0, 1fr));
    align-items: center;
    gap: 6px;
    text-align: center;
  }
  .dose span {
    font-size: 13px;
    color: var(--muted);
  }
  .dose b {
    font-size: 14px;
    text-align: left;
  }
  .dose input {
    scroll-margin-bottom: 90px;
    padding: 5px 0;
    min-height: 39px;
    text-align: center;
    margin: 0;
    border-radius: 8px;
    min-width: 0;
  }
  .check {
    grid-template-columns: minmax(0, 2.7fr) repeat(7, minmax(0, 1fr)) minmax(
        0,
        1.5fr
      );
  }
  .check small {
    font-size: 11px;
  }
  .note {
    display: block;
    border-left: 2px solid #ffc369;
    padding-left: 9px;
    font-size: 13px;
    color: #f6cb90;
    margin: 10px 0;
  }
  .optional {
    margin-top: 14px;
    font-size: 14px;
    color: var(--muted);
  }
  .optional summary {
    cursor: pointer;
    color: var(--blue);
    padding: 5px 0;
  }
  .inline {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .inline input {
    width: 19px;
    min-height: 19px;
    height: 19px;
    margin: 0;
    accent-color: var(--blue);
  }
  @media (max-width: 500px) {
    .date {
      font-size: 14px;
      gap: 6px;
    }
    .stock h2 {
      font-size: 17px;
    }
    .stock .chip {
      font-size: 13px;
    }
    .chip {
      padding: 8px;
    }
    .med {
      gap: 7px;
    }
    .med i {
      width: 29px;
      height: 31px;
    }
    .item {
      gap: 7px;
    }
    .periods button {
      font-size: 11px;
      min-width: 0;
    }
    .check {
      font-size: 12px;
    }
    dialog {
      padding: 16px 12px 0;
    }
    .actions button {
      font-size: 14px;
      padding: 9px 5px;
    }
    .fields {
      gap: 0 8px;
    }
    .fields label {
      font-size: 13px;
    }
    .dose {
      gap: 4px;
    }
    .dose span {
      font-size: 12px;
    }
    .dose input {
      min-height: 41px;
    }
  }
  @media (max-width: 365px) {
    .date svg,
    .med i {
      display: none;
    }
    .topline {
      gap: 4px;
    }
    .date {
      font-size: 13px;
    }
    .fields label,
    .periods button {
      font-size: 11px;
    }
    .periods {
      gap: 0;
    }
    .periods button {
      font-size: 10px;
    }
    .dose span {
      font-size: 11px;
    }
    .actions button {
      font-size: 13px;
    }
  }
  .profiles {
    margin: 0 0 16px;
    max-width: 330px;
    background: #132230;
  }
  .profiles button[aria-pressed="true"] {
    background: #21435c;
  }
  .review,
  .import {
    background: #142637;
    padding: 14px 16px;
    border: 1px solid #274661;
    border-radius: 14px;
    margin-bottom: 16px;
  }
  .review strong {
    color: #ffd08c;
  }
  .review p,
  .import p {
    font-size: 14px;
    color: #c2d4e5;
    margin-top: 5px;
  }
  .import {
    max-width: 580px;
  }
  .import input {
    font-size: 14px;
  }
  .inline input {
    flex-shrink: 0;
  }
  .dose input:focus {
    border-color: var(--blue);
  }
  @media (max-width: 500px) {
    .profiles {
      max-width: none;
    }
  }
  .planlink {
    margin: 0 0 14px;
    background: #102637;
    border: 1px solid #2e5670;
    color: var(--blue);
  }
  .remind {
    margin: 14px 0;
  }
  .remind .item span {
    color: var(--amber);
    text-align: right;
    font-size: 13px;
  }
  .overview {
    display: grid;
    grid-template-columns: minmax(0, 2fr) repeat(4, minmax(0, 1fr));
    align-items: center;
    padding: 11px 0;
    gap: 4px;
    text-align: center;
    border-bottom: 1px solid var(--line);
    font-size: 14px;
  }
  .overview span:first-child {
    text-align: left;
  }
  .overview small {
    display: block;
  }
  .overview .wide {
    grid-column: 2/-1;
    color: var(--amber);
  }
  .overview .annot {
    grid-column: 1/-1;
    color: var(--muted);
    font-size: 13px;
    text-align: left;
  }
  .overview.head {
    position: sticky;
    top: -20px;
    background: var(--card);
    font-size: 12px;
    color: var(--muted);
  }
  .dates button {
    padding: 4px;
  }
  textarea {
    display: block;
    width: 100%;
    margin-top: 5px;
    border: 1px solid #43586b;
    background: #0b1723;
    color: white;
    line-height: 1.35;
    font-family: inherit;
    font-size: 16px;
    padding: 8px;
    resize: vertical;
    border-radius: 10px;
  }
  h2[tabindex] {
    outline: 0;
  }
  input[type="date"] {
    appearance: none;
    height: 46px;
  }
  @media (max-width: 500px) {
    .overview {
      font-size: 12px;
      gap: 1px;
    }
    .overview.head {
      font-size: 10px;
      top: -16px;
    }
    .dates button {
      min-width: 0;
    }
    .dose {
      grid-template-columns: 22px repeat(4, minmax(0, 1fr));
    }
  }
  .navigation,
  .navbuttons,
  .datebutton {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .navigation {
    justify-content: space-between;
    margin-bottom: 20px;
    align-items: end;
  }
  .navigation .picker {
    flex: 1;
    max-width: 380px;
    color: var(--muted);
    font-size: 13px;
    margin: 0;
  }
  .picker select {
    border-color: #355469;
    background: var(--card);
    font-weight: 650;
  }
  .navbuttons button {
    min-height: 44px;
  }
  .toolbar .notify {
    margin-left: auto;
  }
  .importcheck,
  .datebutton {
    justify-content: space-between;
    text-align: left;
    width: auto;
  }
  .datebutton {
    padding: 0;
    background: transparent;
    font-size: 16px;
  }
  .datebutton svg:first-child {
    color: var(--blue);
  }
  .datebutton svg:last-child {
    width: 15px;
    color: var(--muted);
  }
  .datebutton small,
  .importcheck small {
    display: block;
    color: var(--muted);
    font-size: 13px;
    font-weight: 400;
  }
  .importcheck {
    width: 100%;
    margin-bottom: 20px;
    font-size: 15px;
    background: #28241e;
    border-color: #664d2c;
    color: var(--amber);
  }
  .importcheck small {
    color: #edd4ae;
    margin-top: 3px;
  }
  .stock input[type="search"] {
    margin: 0 0 12px;
    font-size: 14px;
    min-height: 40px;
  }
  .stockhint {
    margin: 8px 2px 0;
  }
  .start {
    margin: 48px auto;
    text-align: center;
    padding: 36px 22px;
    max-width: 450px;
  }
  .start svg {
    color: var(--blue);
    width: 38px;
    height: 38px;
    margin-bottom: 12px;
  }
  .start p {
    color: var(--muted);
    margin: 10px 0 20px;
  }
  .start .primary {
    margin: 0;
  }
  dialog h3 {
    margin-top: 24px;
    font-size: 17px;
  }
  dialog input[type="time"] {
    appearance: none;
    height: 46px;
  }
  dialog .actions {
    z-index: 2;
  }
  .item .med > span {
    min-width: 0;
    text-align: left;
  }
  .stock .item .amount {
    max-width: 40%;
    flex-shrink: 1;
  }
  .actions button {
    min-width: 0;
  }
  @media (max-width: 820px) {
    .navigation {
      align-items: stretch;
      flex-direction: column;
      gap: 8px;
    }
    .navigation .picker {
      max-width: none;
    }
    .navbuttons {
      gap: 6px;
    }
    .navbuttons button {
      flex: 1;
      min-width: 0;
      padding: 6px;
      font-size: 13px;
    }
    .navbuttons button:last-child {
      flex: 1.2;
    }
    .datebutton {
      font-size: 14px;
    }
    .datebutton svg:last-child {
      display: none;
    }
    .datebutton small {
      font-size: 12px;
    }
    .importcheck {
      padding: 12px;
    }
    .stock input[type="search"] {
      font-size: 16px;
    }
  }
  @media (max-width: 390px) {
    .navbuttons svg,
    .datebutton svg {
      display: none;
    }
    .navbuttons button {
      font-size: 12px;
    }
    .datebutton {
      font-size: 13px;
    }
    .topline .chip {
      font-size: 13px;
    }
  }
  h1 {
    display: flex;
    gap: 10px;
    align-items: center;
  }
  h1 svg {
    color: var(--blue);
  }
  .person,
  .person i,
  nav,
  .stats {
    display: flex;
    align-items: center;
  }
  .person {
    min-width: 0;
    gap: 13px;
    width: min(410px, 70%);
  }
  .person img,
  .person i {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    flex: none;
  }
  .person i {
    background: #20495c;
    color: #8fddff;
    font-size: 23px;
    font-weight: 700;
    font-style: normal;
    justify-content: center;
  }
  .navigation {
    align-items: center;
  }
  .navigation .picker {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .picker select {
    margin: 0;
    padding: 0 25px 0 0;
    border: none;
    background: transparent;
    font-size: 21px;
    min-height: 33px;
  }
  option {
    background: #102131;
  }
  nav {
    margin: 0 0 22px;
    gap: 6px;
    border-bottom: 1px solid var(--line);
  }
  nav button {
    color: var(--muted);
    gap: 8px;
    min-width: 0;
    font-size: 14px;
    background: none;
    border-radius: 0;
    padding: 15px 3px;
    border-bottom: 3px solid transparent;
  }
  nav [aria-current="page"] {
    color: var(--blue);
    border-color: var(--blue);
  }
  .stats {
    margin: 0 0 24px;
    gap: 12px;
  }
  .stat {
    flex-direction: column;
    align-items: start;
    gap: 5px;
    background: #132331;
    font-size: 14px;
    font-weight: 500;
    min-width: 0;
    color: var(--muted);
    padding: 14px 18px;
    border: 1px solid var(--line);
  }
  .stat b {
    font-size: 25px;
    line-height: 1.15;
    color: var(--blue);
  }
  .stat:nth-child(2) b,
  .stat:nth-child(4) b {
    color: var(--amber);
  }
  .stat:nth-child(3) b {
    color: var(--green);
  }
  .boxes article:only-child {
    grid-column: 1/-1;
  }
  .row,
  .entry,
  .layout > * {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .row > span:last-child {
    text-align: right;
  }
  .stock + .stock,
  .warn + .stock,
  .warn + .warn,
  .stock + .warn {
    margin-top: 16px;
  }
  .stock .row.item {
    justify-content: space-between;
  }
  .stock .row.item > span:first-child {
    text-align: left;
  }
  .entry p {
    color: var(--muted);
  }
  .dates {
    flex-wrap: wrap;
  }
  .dates button {
    flex: 1 0 11%;
    font-size: 12px;
  }
  .inline {
    display: flex;
    align-items: center;
    gap: 9px;
  }
  .inline input {
    width: 21px;
    height: 21px;
    min-height: auto;
    margin: 0;
    accent-color: var(--blue);
  }
  .dose {
    margin-top: 16px;
  }
  .dose input:disabled {
    opacity: 0.5;
  }
  details {
    margin: 15px 0;
  }
  .overview small {
    color: var(--muted);
  }
  label,
  button {
    overflow-wrap: anywhere;
  }
  .layout {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  }
  @media (max-width: 820px) {
    .layout {
      grid-template-columns: minmax(0, 1fr);
    }
    .navigation {
      flex-direction: row;
      align-items: center;
    }
    .person {
      flex: 1;
      gap: 8px;
    }
    .person i,
    .person img {
      width: 42px;
      height: 42px;
      font-size: 19px;
    }
    .picker select {
      font-size: 17px;
    }
    nav {
      gap: 0;
      margin: 0 -6px 16px;
    }
    nav button {
      flex-direction: column;
      font-size: 11px;
      gap: 6px;
      padding: 8px 0 10px;
    }
    .stats {
      gap: 5px;
      margin-bottom: 20px;
    }
    .stat {
      padding: 10px 3px;
      align-items: center;
      font-size: 11px;
      letter-spacing: -0.25px;
    }
    .stat b {
      font-size: 21px;
    }
    .stock .item .med {
      gap: 7px;
    }
    .stock .item .amount {
      font-size: 13px;
    }
  }
  @media (max-width: 450px) {
    nav button {
      font-size: clamp(9px, 2.4vw, 11px);
      letter-spacing: -0.18px;
    }
    .stat {
      font-size: clamp(9px, 2.65vw, 11px);
    }
    .dates button {
      flex-basis: 20%;
    }
    .dose span {
      font-size: 11px;
    }
  }
  .boxTile {
    display: block;
    color: inherit;
    text-align: left;
    background: #142331;
    border: 1px solid var(--line);
    border-radius: 16px;
    padding: 14px;
    min-width: 0;
  }
  .boxTile.next {
    background: linear-gradient(145deg, #17344d, #122334);
    border-color: #29587a;
  }
  .boxTile.done {
    background: #152e2b;
  }
  .currentPeriod {
    margin: -6px 0 12px;
  }
  #rotationPreview {
    white-space: pre-line;
  }
  .prepared {
    color: var(--blue);
  }
  main .primary + .prepared {
    margin: -15px 0 12px;
  }
  .boxTile.partial {
    background: #2b241c;
    border-color: #95632d;
  }
  .partial .status,
  .partial .case {
    color: var(--amber);
    border-color: #946a37;
    box-shadow: none;
  }
  .partial .case span:after {
    background: transparent;
  }
  .partial .case span.miss {
    background: #79472f;
    color: #ffcf80;
  }
  .partial .case span.miss:after {
    background: #ffbb65;
  }
  .boxTile h3 svg {
    color: var(--muted);
    width: 16px;
  }
  .boxes {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
  .boxTile:only-child {
    grid-column: 1/-1;
  }
  .boxTile .case {
    gap: 1px;
  }
  .issue {
    margin-top: 16px;
  }
  .issue .item span {
    text-align: left;
  }
  @media (max-width: 480px) {
    .boxTile {
      padding: 10px;
    }
    .case span {
      font-size: 10px;
    }
    .boxTile .period,
    .boxTile .status {
      font-size: 13px;
    }
  }
  .languagePicker {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 14px;
    text-align: left;
  }
  .languagePicker select {
    margin: 0;
    width: auto;
    max-width: 100%;
  }
  .planRow {
    flex-wrap: wrap;
  }
  .planRow > span {
    flex: 1 1 110px;
    text-align: left;
  }
  .gapCalendar {
    position: sticky;
    top: -1px;
    z-index: 1;
    background: var(--card);
    padding: 1px 0;
  }
  .gapDays,
  .gapWeeks {
    display: grid;
    gap: 4px;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    margin: 12px 0;
  }
  .gapWeeks {
    grid-template-columns: repeat(auto-fit, minmax(60px, 1fr));
  }
  .gapWeeks button,
  .gapDays button {
    min-width: 0;
    padding: 6px 0;
    font-size: 13px;
    border-radius: 9px;
  }
  .gapDays button {
    flex-direction: column;
    gap: 2px;
    position: relative;
    min-height: 55px;
  }
  .gapDays small {
    font-size: 11px;
    font-weight: normal;
    white-space: nowrap;
  }
  .gapDays b {
    position: absolute;
    top: -7px;
    right: -2px;
    padding: 0 4px;
    border-radius: 10px;
    background: var(--amber);
    color: #382008;
    font-size: 11px;
  }
  .gapDays [aria-pressed="true"],
  .gapWeeks [aria-pressed="true"] {
    background: var(--blue);
    color: #042135;
  }
  dialog .gapTime {
    margin: 16px 0 6px;
    font-size: 14px;
    color: var(--blue);
  }
  .gapDose {
    margin-bottom: 5px;
    overflow: hidden;
    background: #10202f;
    border-radius: 12px;
  }
  .gapPick {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto 34px;
    text-align: left;
    padding: 7px 8px 7px 12px;
    font-size: 14px;
    background: transparent;
  }
  .gapPick:focus-visible {
    outline-offset: -3px;
  }
  .gapPick small,
  .gapPick span:nth-child(2) {
    display: block;
    font-size: 13px;
    font-weight: 400;
    color: var(--muted);
  }
  .gapPick small {
    color: var(--amber);
  }
  .gapPick b {
    text-align: center;
    font-size: 22px;
    border-radius: 9px;
    background: #254056;
    color: var(--blue);
    line-height: 34px;
  }
  .gapPick[aria-pressed="true"],
  .gapAmount {
    background: #372b20;
    color: var(--amber);
    border-radius: 0;
  }
  .gapPick[aria-pressed="true"] b {
    background: var(--amber);
    color: #342414;
  }
  .gapAmount {
    display: flex;
    align-items: center;
    gap: 12px;
    justify-content: space-between;
    padding: 0 8px 9px 12px;
    margin: 0;
    font-size: 13px;
  }
  .gapAmount input {
    width: 88px;
    min-height: 38px;
    padding: 6px 10px;
    margin: 0;
    text-align: right;
    font-size: 16px;
  }
`;var Te=n=>"medication_manager.language."+(n?.user?.id??""),W=new Map,Ne=n=>{let s=Te(n);if(!W.has(s)){let e=null;try{e=window.localStorage.getItem(s)}catch{}W.set(s,e==="de"||e==="en"?e:"auto")}return W.get(s)},I=n=>{let s=Ne(n);return s!=="auto"?s:/^de(?:[-_]|$)/i.test(n?.language??"")?"de":"en"},w=(n,s)=>new Date(Date.parse(n)+s*864e5).toISOString().slice(0,10),Z=(n,s="read",e="",t={})=>n.callWS({type:"medication_manager/plans",action:s,plan:e,data:{...t,ui_language:I(n)}}),nt=async n=>{if(n.size>5e6)throw Error("Max. 5 MB");let s=await createImageBitmap(n),e=document.createElement("canvas");e.width=e.height=144;let t=Math.min(s.width,s.height);return e.getContext("2d").drawImage(s,(s.width-t)/2,(s.height-t)/2,t,t,0,0,144,144),s.close(),e.toDataURL("image/jpeg",.78)},st={gear:"M3 6h7m4 0h7M3 18h3m4 0h11M3 12h12m4 0h2M14 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM19 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM10 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",bell:"M4 17h16l-2-3V9a6 6 0 0 0-12 0v5ZM10 20q2 3 4 0",calendar:"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-14 5h3m4 0h3",tick:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7.5 12l3 3 6-6",plus:"M12 4v16M4 12h16",menu:"M3 6h18M3 12h18M3 18h18",pill:"M20 4a5.6 5.6 0 0 0-8 0l-8 8a5.66 5.66 0 0 0 8 8l8-8a5.6 5.6 0 0 0 0-8ZM8 8l8 8",cart:"M3 9h18l-2 10q-.2 1-2 1H7q-2 0-2-1L3 9ZM2 9h20M6 9l4-6m8 6-4-6m-5 10v3m6-3v3",list:"M4 3h16q1 0 1 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 1-2ZM6 8l1.5 1.5L10 7m3 1h5M6 15l1.5 1.5L10 14m3 1h5",history:"M3 11a9 9 0 1 1 2 7M3 4v7h6m3-4v5l4 2",edit:"M4 16 16 4q2-2 4 0t0 4L8 20l-5 1ZM14 6l4 4",reset:"M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6"},x=n=>l`<svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    stroke="currentColor"
    fill="none"
    stroke-width="1.9"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d=${st[n]} />
  </svg>`,O=class extends E{constructor(){super(...arguments);this.narrow=!1;this.page=0;this.op="";this.busy=!1;this.err="";this.notice="";this.feedback="";this.filter="";this.mode="";this.period=0;this.fillCount=1;this.fillIndex=0;this.draft=[];this.addNote=!1;this.prn=!1;this.index=0;this.timer=0}get t(){return(e,t)=>I(this.hass)==="en"?t:e}languagePicker(){let e=this.t,t=Ne(this.hass);return l`<label class="languagePicker">
      ${e("Anzeigesprache","Display language")}
      <select @change=${i=>{let a=i.target.value,r=Te(this.hass);W.set(r,a);try{a==="auto"?window.localStorage.removeItem(r):window.localStorage.setItem(r,a)}catch{}this.err=this.notice=this.feedback="",this.requestUpdate(),window.dispatchEvent(new Event("medication-manager-language"))}}>
        <option value="auto" .selected=${t==="auto"}>${e("Wie Home Assistant","Match Home Assistant")}</option>
        <option value="de" .selected=${t==="de"}>Deutsch</option>
        <option value="en" .selected=${t==="en"}>English</option>
      </select>
    </label>`}get days(){return this.t("Mo Di Mi Do Fr Sa So","Mon Tue Wed Thu Fri Sat Sun").split(" ")}get times(){return this.t("Morgens Mittags Abends Nachts","Morning Noon Evening Night").split(" ")}get admin(){return this.s?.role==="admin"}get write(){return this.admin||this.s?.role==="edit"}get dlg(){return this.renderRoot.querySelector("dialog")}date(e,t=!1){return e?new Date(e+"T12:00:00").toLocaleDateString(this.t("de-DE","en-GB"),t?{weekday:"short",day:"numeric",month:"long",year:"numeric"}:{day:"2-digit",month:"2-digit"}):"\u2013"}num(e){return e.toLocaleString(this.t("de-DE","en-GB"))}updated(e){e.has("err")&&this.err&&this.op&&this.dlg.querySelector('[role="alert"]')?.scrollIntoView({block:"center"}),e.has("hass")&&this.hass&&!this.s&&!this.busy&&!this.err&&this.load()}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{!document.hidden&&!this.op&&!this.busy&&this.hass&&this.s&&this.load(this.s.id,!0)},45e3)}disconnectedCallback(){clearInterval(this.timer),super.disconnectedCallback()}async load(e="",t=!1){if(!(this.busy||!this.hass)){this.busy=!0,t||(this.err=this.notice=this.filter="");try{let i=await Z(this.hass,"read",e);(!this.op||this.s?.role!==i.role||e!==i.id)&&(this.op&&this.close(),this.s=i),t||this.nav(0)}catch{this.err=this.t("Laden fehlgeschlagen.","Could not load plans."),this.s=void 0}finally{this.busy=!1}}}nav(e){this.page=e,this.filter=this.notice="",this.scrollTop=0}close(){this.dlg.close(),this.op=this.err=this.feedback=""}async open(e,t,i=0){this.busy||(this.err=this.feedback=this.notice="",this.row=t??(e==="deliver_demo"?this.s?.rows[0]:void 0),this.op=e,this.period=0,this.fillCount=1,this.fillIndex=0,this.draft=[],this.addNote=!1,this.index=i,this.mode="blank",this.prn=t?.slots===null,await this.updateComplete,this.dlg.open||this.dlg.showModal(),this.dlg.scrollTop=0,this.rotationInfo())}historyTitle(e){if(this.t("de","en")==="de")return e;let t={Ge\u00E4ndert:"Updated",Angelegt:"Created",Gel\u00F6scht:"Deleted",Lieferung:"Delivery",Geliefert:"Delivered",Bestellt:"Ordered",Teillieferung:"Partial delivery",Entnahme:"Withdrawal",Korrektur:"Adjustment","Hinweis erledigt":"Issue closed",Unvollst\u00E4ndig:"Incomplete",Nachgelegt:"Replenished","Packung entfernt":"Lot removed",Pause:"Paused","Pause beendet":"Pause removed","Import \xFCbernommen":"Import accepted","Bestellung storniert":"Order cancelled","Bef\xFClltermin ge\xE4ndert":"Fill date updated"};if(/^Box [0-9]+ · übernommen$/.test(e))return e.replace("\xFCbernommen","imported");let[i,...a]=e.split(" \xB7 ");return[(Object.hasOwn(t,i)?t[i]:void 0)??i.replace("\xFCbernommen","recorded without deduction").replace("teilweise gebucht","partially booked").replace("bef\xFCllt","filled"),...a].join(" \xB7 ")}historyNote(e){return this.t(e.note,e.note_en??e.note)}get tabs(){let e=this.t;return[e("\xDCbersicht","Overview"),e("Medikamente","Medication"),e("Vorrat","Stock"),e("Verlauf","History"),e("Einstellungen","Settings")]}units(e,t=!1){return this.num(e)+" "+this.t(t?"Stk.":"St\xFCck",e===1?"unit":"units")}stock(e){let t=this.t;return e.unset?(e.qty?"+"+this.num(e.qty)+" \xB7 ":"")+t("Bestand offen","Stock unknown"):this.units(e.qty)}status(e){let t=this.t;return e.review?t("Entwurf","Draft"):e.paused?t("Pausiert","Paused"):e.order?e.late?t("\xDCberf\xE4llig","Overdue"):t("Bestellt","Ordered"):e.unset?t("Offen","Unknown"):e.count===null?t("Bei Bedarf","As needed"):e.count+" "+(e.count===1?t("Bef\xFCllung","fill"):t("Bef\xFCllungen","fills"))}item(e,t=!1){return l`<button
      class="row item"
      @click=${()=>this.open(t&&this.write?"save_demo":"details",e)}
    >
      <span class="med"
        ><i>${x("pill")}</i
        ><span
          ><strong>${e.name}</strong
          ><small
            >${[e.strength,t?e.ingredient:this.stock(e)].filter(Boolean).join(" \xB7 ")}</small
          ></span
        ></span
      >
      <span
        class=${"amount "+(e.late||e.count===0?"low":e.review||e.deadline||e.expiry.length?"mid":e.count===null?"variable":"")}
        >${this.status(e)}</span
      >
      ${t&&this.write?x("edit"):p}
    </button>`}boxTile(e,t,i){let a=this.t,r=t.start===e.start,o=e.gaps.filter(u=>u.start===t.start&&u.box===t.box),c=Array.from({length:e.duration},(u,d)=>w(t.start,d));return l`<button
      class=${"boxTile "+(o.length?"partial":r?"next":t.booked?"done":"prior")}
      aria-label=${"Box "+t.box+" "+a("bearbeiten","details")}
      @click=${()=>this.open("gap",void 0,i)}
    >
      <h3 class="between">
        Box ${t.box} ${x(this.write?"edit":"list")}
      </h3>
      <div class="period">${this.date(t.start)} – ${this.date(t.end)}</div>
      <div class="case">
        ${c.map((u,d)=>l`<span class=${o.some(h=>h.date===u)?"miss":""}>${d<7?this.days[(new Date(u).getUTCDay()+6)%7]:+u.slice(8)}</span>`)}
      </div>
      <div class="status">
        ${o.length?a("Unvollst\xE4ndig","Incomplete"):t.start<=e.today&&e.today<=t.end&&!r?a("Aktueller Zeitraum","Current period"):t.booked?a("Vorbereitet","Prepared"):r?a("Zu bef\xFCllen","To fill"):a("Status offen","Unconfirmed")}
      </div>
    </button>`}issue(e){return[e.date?this.date(e.date,!0):this.t("Gesamter Zeitraum","Entire period"),e.name,this.times[e.slot],e.q?this.units(e.q/4):"",e.note].filter(Boolean).join(" \xB7 ")}gapList(e,t){return e.gaps.map((i,a)=>t&&(t.start!==i.start||t.box!==i.box)?p:l`<button
            class="row item"
            type="button"
            ?disabled=${!!t&&(this.draft.length>0||this.addNote)}
            @click=${()=>this.open("resolve",void 0,a)}
          >
            <span
              ><strong
                >Box ${i.box} · ${this.date(i.start)} –
                ${this.date(i.end,!0)}</strong
              ><small>${this.issue(i)}</small></span
            >›
          </button>`)}gapForm(e){let t=this.t,i=e.periods[this.index],a=Array.from({length:e.duration},(m,g)=>w(i.start,g)),r=Math.floor(this.period/7),o=a[this.period],c=m=>(new Date(m).getUTCDay()+6)%7,u=m=>{this.period=m,this.dlg.scrollTop=0},d=e.gaps.filter(m=>m.start===i.start&&m.box===i.box),h=this.times.map((m,g)=>{let f=e.rows.flatMap(b=>{if(b.review||!b.slots||b.pause&&b.pause[0]<=o&&o<=b.pause[1])return[];let $=b.name,_=b.slots[c(o)][g];if(!_)return[];let z=v=>v.date===o&&v.name===$&&v.slot===g,G=d.filter(z).reduce((v,He)=>v+He.q,0),M=_-G,k=this.draft.find(z),J=[$,b.strength].filter(Boolean).join(" "),Re=()=>{this.err="",this.draft=k?this.draft.filter(v=>v!==k):[...this.draft,{date:o,name:$,slot:g,amount:this.num(M/4),max:M}]};return[l`<div class="gapDose">
              <button
                type="button"
                class="gapPick"
                ?disabled=${M<=0||this.busy}
                aria-pressed=${!!k}
                aria-label=${[m,J,k?t("Auswahl aufheben","Undo selection"):t("Fehlt","Missing")].join(" \xB7 ")}
                @click=${Re}
              >
                <span
                  ><strong>${J}</strong>
                  ${G?l`<small
                        >${this.num(G/4)}
                        ${t("bereits als fehlend markiert","already marked missing")}</small
                      >`:p}
                </span>
                <span>${this.units(_/4,!0)}</span>
                <b aria-hidden="true"
                  >${k?"+":M<=0?"!":"\u2212"}</b
                >
              </button>
              ${k?l`<label class="gapAmount"
                    >${t("Fehlt","Missing")} · ${t("max.","max.")}
                    ${this.num(M/4)}
                    <input
                      inputmode="decimal"
                      aria-label=${t("Fehlmenge","Missing units")+" \xB7 "+J+" \xB7 "+m}
                      .value=${k.amount}
                      @input=${v=>{k.amount=v.target.value,this.err=""}}
                    />
                  </label>`:p}
            </div>`]});return{time:m,rows:f}}).filter(m=>m.rows.length);return l`<p>
        Box ${i.box} · ${this.date(i.start,!0)} – ${this.date(i.end,!0)}
      </p>
      ${this.write?l`
            ${!i.booked&&i.start<e.start&&!this.draft.length&&!this.addNote?this.preparedButton(e,this.index):p}
            <div class="gapCalendar">
              ${a.length>7?l`<div class="gapWeeks">
                    ${Array.from({length:a.length/7},(m,g)=>l` <button
                          type="button"
                          aria-pressed=${g===r}
                          @click=${()=>u(7*g)}
                        >
                          ${t("Woche","Week")} ${g+1}
                          ${[...d,...this.draft].some(f=>Math.floor(a.indexOf(f.date)/7)===g)?" \u2022":""}
                        </button>`)}
                  </div>`:p}
              <div class="gapDays">
                ${a.slice(r*7,r*7+7).map((m,g)=>{let f=this.draft.filter(b=>b.date===m).length+d.filter(b=>b.date===m).length;return l`<button
                    type="button"
                    aria-pressed=${m===o}
                    aria-label=${this.date(m,!0)+(f?" \xB7 "+f+(f===1?t(" Hinweis"," issue"):t(" Hinweise"," issues")):"")}
                    @click=${()=>u(r*7+g)}
                  >
                    ${this.days[c(m)]}<small>${this.date(m)}</small>
                    ${f?l`<b>${f}</b>`:p}
                  </button>`})}
              </div>
            </div>
            <p class="sub">
              ${t("Mit \u2212 die geplante Menge als fehlend markieren. Teilmengen kannst du direkt \xE4ndern. Mit + nimmst du die Auswahl zur\xFCck.","Tap \u2212 to mark the scheduled quantity missing. Edit partial amounts directly. Tap + to undo.")}
            </p>
            ${V(o,l`${h.map(({time:m,rows:g})=>l`<h3 class="gapTime">${m}</h3>
                    ${g}`)}`)}
            ${h.length?p:l`<p>
                  ${t("F\xFCr diesen Tag sind keine festen Mengen eingeplant.","No fixed quantities scheduled for this day.")}
                </p>`}
            <p class="sub">
              ${i.start===e.start?t("Die markierten Mengen werden beim Bef\xFCllen ausgelassen. Der Wochenplan bleibt gleich.","Marked amounts are skipped at fill time. The weekly schedule stays the same."):t("Die Auswahl folgt dem aktuellen Plan. Fr\xFChere Buchungen bleiben unver\xE4ndert.","Based on the current schedule. Previous bookings stay unchanged.")}
            </p>
            <label class="inline"
              ><input
                type="checkbox"
                .checked=${this.addNote}
                @change=${m=>this.addNote=m.target.checked}
              />
              ${t("Hinweis ohne Fehlmenge hinzuf\xFCgen","Add a note without a quantity")}
            </label>
            ${this.addNote?l`
                  ${this.select(t("Zeitraum","Period"),"date",[["",t("Gesamte Box","Entire box")],...a.map(m=>[m,this.date(m,!0)])],"")}
                  <div class="fields">
                    ${this.select(t("Pr\xE4parat","Item"),"name",[["",t("Allgemein","General")],...e.rows.map(m=>[m.name,m.name])],"")}
                    ${this.select(t("Tageszeit","Time"),"slot",[[-1,"\u2013"],...this.times.map((m,g)=>[g,m])],-1)}
                  </div>
                  ${this.field(t("Notiz (optional)","Note (optional)"),"note","","text",!1,200)}
                `:p}
          `:p}
      ${d.length?l`<h3>${t("Offene Hinweise","Open issues")}</h3>
            ${this.gapList(e,i)}`:p}
      ${!this.write&&!d.length?l`<p>${t("Keine offenen Hinweise.","No open issues.")}</p>`:p}`}overview(e){let t=this.t,i=e.rows.filter(d=>d.deadline&&!d.order),a=e.rows.filter(d=>d.order),r=e.rows.filter(d=>d.months),o=e.rows.filter(d=>d.expiry.length),c=(d,h,m)=>l`<button class="stat" @click=${()=>this.nav(m)}>
        <b>${d}</b>${h}
      </button>`,u=(d,h,m,g=!0)=>h.length?l`<section class=${g?"warn":"stock"}>
            <h2>${d}</h2>
            ${h.map(f=>l`<button class="row item" @click=${()=>this.open("details",f)}><strong>${f.name}</strong><span class=${f.late?"danger":"amber"}>${m(f)}</span></button>`)}
          </section>`:p;return l`<div class="stats">
        ${c(e.rows.length,t("Pr\xE4parate","Items"),1)}${c(i.length,t("Nachbestellen","Reorder"),2)}${c(a.length,t("Bestellt","Ordered"),2)}${c(e.missing.length,t("Zu pr\xFCfen","Check"),2)}
      </div>
      <div class="layout">
        <div>
          <div class="topline">
            <button
              class="datebutton"
              @click=${()=>this.write&&this.open("rotation")}
            >
              ${x("calendar")}<span
                ><small>${e.sunday<e.today?t("Offene Bef\xFCllung","Pending fill"):t("N\xE4chste Bef\xFCllung","Next fill")}</small
                >${this.date(e.sunday,!0)}</span
              >${this.write?x("edit"):p}
            </button>
          </div>
          ${e.rotation_conflict?l`<p class="error" role="alert">${t("Dieser Zeitraum oder eine sp\xE4tere Box ist schon vorbereitet. W\xE4hle unter \u201EBoxen und Bef\xFClltag\u201C den ersten noch offenen Zeitraum.","This period or a later box is already prepared. Select the first open period under \u201CBoxes and fill day\u201D.")}</p>`:p}
          ${e.in_use?l`<p class="sub currentPeriod">${t("Aktueller Zeitraum","Current period")} · Box ${e.in_use.box} ${t("bis","through")} ${this.date(e.in_use.end)}</p>`:p}
          <div class="boxes">
            ${e.periods.map((d,h)=>this.boxTile(e,d,h))}
          </div>
          ${e.gaps.length?l`<section class="warn issue">
                  <h2>${t("Unvollst\xE4ndige Boxen","Incomplete boxes")}</h2>
                  ${this.gapList(e)}
                </section>`:p}
          <button
            class="primary"
            ?disabled=${e.rotation_conflict||!e.rows.some(d=>d.slots)}
            @click=${()=>this.open("fill_demo")}
          >
            ${x("list")} ${t("Boxen vorbereiten","Prepare boxes")}
          </button>
          ${this.write&&e.rows.some(d=>d.slots)&&e.sunday<=e.today?this.preparedButton(e):p}
          ${u(t("Nachbestellen","Reorder"),i,d=>t("Bef\xFCllung ","Fill on ")+this.date(d.deadline))}
          ${u(t("Offene Bestellungen","Pending orders"),a,d=>this.num(d.order.q/4)+" \xB7 "+(d.late?t("F\xE4llig ","Due "):"")+this.date(d.order.due),!1)}
          ${u(t("Verfallsdatum pr\xFCfen","Check expiry"),o,d=>this.date(d.expiry.map(h=>h.end).sort()[0],!0))}
          ${u(t("\xDCberpr\xFCfung","Review"),r,d=>d.due?this.date(d.due,!0):t("Start offen","Start missing"),!1)}
        </div>
        <div>
          <section class="stock">
            <div class="between">
              <h2>${t("Vorrat au\xDFerhalb der Boxen","Stock outside boxes")}</h2>
              <button class="chip" @click=${()=>this.nav(2)}>
                ${t("Alle","All")} ›
              </button>
            </div>
            ${e.rows.slice(0,6).map(d=>this.item(d))}
            ${e.rows.length?p:l`<p class="empty">${t("Noch keine Pr\xE4parate.","No items yet.")}</p>`}
          </section>
          ${this.write?l`<button class="outline" @click=${()=>this.open(e.rows.length?"deliver_demo":"save_demo")}>${x("plus")} ${e.rows.length?t("Lieferung eintragen","Record delivery"):t("Pr\xE4parat hinzuf\xFCgen","Add item")}</button>`:p}
          <button class="outline" @click=${()=>this.open("overview")}>
            ${t("Medikamentenplan ansehen","View schedule")}
          </button>
          ${e.entries.length?l`<button class="recent" @click=${()=>this.nav(3)}>
                  ${x("history")}<span
                    ><small>${t("Letzte \xC4nderung","Last change")}</small
                    >${this.historyTitle(e.entries[0].title)}</span
                  >
                </button>`:p}
        </div>
      </div>`}preparedButton(e,t=e.periods.length-1){if(e.rotation_conflict||e.periods[t].booked)return p;let i=e.periods[t].box;return l`<button type="button" class="flat prepared" @click=${()=>this.open("prepared",void 0,t)}>
      ${this.t(`Box ${i} schon abgezogen? Ohne Abzug \xFCbernehmen`,`Box ${i} already deducted? Record without deduction`)}
    </button>`}list(e,t){let i=this.t,a=e.rows.filter(r=>(r.name+" "+r.ingredient).toLowerCase().includes(this.filter.toLowerCase()));return(t||e.options.sort==="name")&&a.sort((r,o)=>r.name.localeCompare(o.name,I(this.hass))),l`<section class="stock">
      <div class="between">
        <h2>${this.tabs[this.page]}</h2>
        ${this.write?l`<button class="chip" ?disabled=${!t&&!e.rows.length} @click=${()=>this.open(t?"save_demo":"deliver_demo")}>${x("plus")} ${t?i("Neu","Add"):i("Lieferung","Delivery")}</button>`:p}
      </div>
      <input
        type="search"
        placeholder=${i("Name oder Wirkstoff suchen","Search name or ingredient")}
        .value=${this.filter}
        @input=${r=>this.filter=r.target.value}
      />
      ${a.map(r=>this.item(r,t))}
      ${a.length?p:l`<p class="empty">${i("Keine Eintr\xE4ge","No items")}</p>`}
    </section>`}settings(e){let t=this.t,i=e.options,a=(r,o,c)=>l`<button
        class=${r==="delete_plan"?"row item danger":"row item"}
        @click=${()=>this.open(r,void 0,r==="delete_plan"?e.plans.findIndex(u=>u.id===e.id):0)}
      >
        <span><strong>${o}</strong><small>${c}</small></span
        >›
      </button>`;return l`<section class="stock">
        <h2>${t("Plan verwalten","Manage plan")}</h2>
        ${this.languagePicker()}
        ${this.admin?a("settings",t("Person und Plan","Person and plan"),i.person||i.name):p}
        ${this.write?a("rotation",t("Boxen und Bef\xFClltag","Boxes and fill day"),e.boxes+" \xD7 "+e.duration+t(" Tage"," days")+" \xB7 "+this.date(e.sunday,!0)):p}
        ${this.admin?l`${a("notify",t("Benachrichtigungen","Notifications"),i.target==="off"?t("Aus","Off"):i.time+" \xB7 "+(1+i.others.length)+t(" Ziele"," targets"))}
              ${a("access",t("Zugriff und Sensoren","Access and sensors"),t("Freigaben f\xFCr Home Assistant","Home Assistant permissions"))}
              ${a("export",t("Backup exportieren","Export backup"),t("Plan, Bestand und Verlauf als JSON","Schedule, inventory and history as JSON"))}
              ${a("create",t("Neuer Plan oder Wiederherstellung","New plan or restore"),t("Leer, Beispieldaten, Import oder Backup","Empty, examples, import or backup"))}
              ${a("archive",t("Plan archivieren","Archive plan"),t("Freigaben und Erinnerungen deaktivieren","Disable sharing and reminders"))}
              ${a("delete_plan",t("Plan l\xF6schen","Delete plan"),t("Plan, Bestand und Verlauf endg\xFCltig entfernen","Permanently remove plan, stock and history"))}`:p}
      </section>
      ${this.admin?l`<section class="stock">
              <h2>${t("Alle Pl\xE4ne","All plans")}</h2>
              ${this.directory(e)}
            </section>`:p}`}directory(e){let t=this.t;return e.plans.map((i,a)=>l`<div class="row planRow">
          <span
            >${i.name}<small
              >${i.count} ${t("Pr\xE4parate","items")}
              ${i.archived?t("\xB7 Archiv","\xB7 Archived"):i.id===e.default?t("\xB7 Startplan","\xB7 Default"):""}</small
            ></span
          >
          <button
            class="chip"
            ?disabled=${this.busy||i.id===e.id}
            @click=${()=>i.archived?this.run("restore",{},i.id):this.load(i.id)}
          >
            ${i.archived?t("Wiederherstellen","Restore"):t("\xD6ffnen","Open")}
          </button>
          ${i.archived?l`<button class="chip danger" ?disabled=${this.busy}
            @click=${()=>this.open("delete_plan",void 0,a)}>${t("L\xF6schen","Delete")}</button>`:p}
        </div>`)}field(e,t,i="",a="text",r=!1,o=60){return l`<label
      >${e}<input
        name=${t}
        .value=${String(i??"")}
        type=${a}
        ?required=${r}
        maxlength=${o}
    /></label>`}check(e,t,i=!1){return l`<label class="inline"
      ><input name=${t} type="checkbox" .checked=${i} />${e}</label
    >`}select(e,t,i,a){return l`<label
      >${e}<select name=${t}>
        ${i.map(([r,o])=>l`<option value=${r} .selected=${r===a}>${o}</option>`)}
      </select></label
    >`}adminForm(e){let t=this.t,i=e.options,a=this.field,r=this.check;switch(this.op){case"create":return l`${a(t("Planname","Plan name"),"name","","text",!0,50)}
          <label
            >${t("Vorlage","Source")}<select
              name="mode"
              @change=${o=>this.mode=o.target.value}
            >
              <option value="blank">${t("Leerer Plan","Empty plan")}</option>
              <option value="example">
                ${t("Beispieldaten","Example data")}
              </option>
              <option value="import">
                ${t("JSON-Import","Import schedule")}
              </option>
              <option value="backup">
                ${t("Backup wiederherstellen","Restore backup")}
              </option>
            </select></label
          >
          ${["import","backup"].includes(this.mode)?l`<input type="file" name="file" accept=".json" required />
                  <p>
                    ${t("Erstellt einen neuen Plan. Zugriffe, Sensoren und Benachrichtigungen bleiben aus.","Creates a separate plan. Sharing, sensors and notifications stay off.")}
                  </p>`:p}`;case"settings":return l`${a(t("Planname","Plan name"),"name",i.name,"text",!0,50)}
          ${a(t("Person","Person"),"person",i.person)}
          <label
            >${t("Profilbild","Photo")}<input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              name="image"
          /></label>
          ${i.photo?r(t("Profilbild entfernen","Remove photo"),"remove"):p}
          ${r(t("Beim Start \xF6ffnen","Open by default"),"default",e.id===e.default)}
          ${this.select(t("Sortierung","Sort"),"sort",[["stock",t("Reichweite","Coverage")],["name","Name"]],i.sort)}
          ${a(t("Bestellvorlauf f\xFCr neue Pr\xE4parate in Tagen","Default reorder lead in days"),"lead",i.lead,"number",!0)}`;case"rotation":return l`<div class="fields">
            ${this.select(t("Anzahl Boxen","Boxes"),"boxes",Array.from({length:6},(o,c)=>[c+1,c+1]),e.boxes)}
            ${this.select(t("Wochen je Box","Weeks per box"),"weeks",[1,2,3,4].map(o=>[o,o]),e.duration/7)}
          </div>
          ${a(t("Welche Box bef\xFCllst du als N\xE4chstes?","Which box will you fill next?"),"box",e.box,"number",!0)}
          ${a(t("N\xE4chster Bef\xFClltag","Next fill day"),"date",e.sunday,"date",!0)}
          <p>
            ${t("W\xE4hle die Box, die du am Bef\xFClltag neu best\xFCckst. Das Speichern der Termine \xE4ndert keinen Bestand und best\xE4tigt keine Bef\xFCllung.","Choose the box you will refill on the preparation date. Saving these dates does not change stock or confirm a fill.")}
          </p>
          <p class="blue" id="rotationPreview"></p>`;case"access":return l`<p>
            ${t("Administratoren sehen alle Pl\xE4ne. Bearbeiter k\xF6nnen auch Pr\xE4parate l\xF6schen und Buchungen zur\xFCcknehmen.","Admins see all plans. Editors can also delete items and undo bookings.")}
          </p>
          ${e.users.map(o=>this.select(o.name,"role"+o.id,[["",t("Kein Zugriff","No access")],["read",t("Lesen","View")],["edit",t("Bearbeiten","Edit")]],i.access[o.id]||""))}
          ${r(t("HA-Sensoren und Ereignisse aktivieren","Enable HA sensors and events"),"sensors",i.sensors)}
          <p class="sub">
            ${t("HA kann Werte au\xDFerhalb dieser Freigaben anzeigen und im Verlauf speichern. Keine Namen oder Dosierungen. Beim Abschalten bleibt der bisherige HA-Verlauf erhalten.","HA can expose these values outside plan permissions and keep history after disabling. Names and doses are omitted.")}
          </p>
          <p>${t("Plan-ID","Plan ID")} · ${e.id}</p>
          ${i.sensors?e.rows.map(o=>l`<small class="row">${o.name} · ${o.uid.slice(0,8)}</small>`):p}`;case"notify":return l`<p>
            ${t("Eine Sammelmeldung pro Tag und Ziel, sobald eine Aufgabe offen ist. Kein Ziel bedeutet aus.","One summary per day and destination if tasks are due. Leave all unchecked to disable.")}
          </p>
          ${[...new Set([...e.targets,...[i.target,...i.others].filter(o=>o!=="off")])].map(o=>l`<div class="between">
                ${r(o==="ha"?t("Home Assistant \xB7 Glocke","Home Assistant \xB7 bell"):o.replace("mobile_app_","").replaceAll("_"," "),"channel_"+o,[i.target,...i.others].includes(o))}
                <button
                  type="button"
                  class="chip"
                  ?disabled=${this.busy||!e.targets.includes(o)}
                  @click=${()=>this.test(o)}
                >
                  Test
                </button>
              </div>`)}
          <small class="sub"
            >${t("Die Glocke kann f\xFCr andere HA-Benutzer sichtbar sein.","The bell may be visible to other HA users.")}</small
          >
          ${this.feedback?l`<p class="notice">${this.feedback}</p>`:p}
          <div class="fields">
            ${a(t("T\xE4glich ab","Daily from"),"time",i.time,"time",!0)}
            ${this.select(t("Meldungssprache","Notification language"),"language",[["de","Deutsch"],["en","English"]],i.language)}
          </div>
          ${r(t("Nachbestellen, Liefertermine und Verfall","Reorders, deliveries and expiry"),"refill",i.refill)}
          ${r(t("Pr\xFCftermine","Reviews"),"appointments",i.appointments)}
          ${r(t("F\xE4llige und unvollst\xE4ndige Boxen","Due and incomplete boxes"),"boxes",i.boxes)}`;case"export":return l`<p>
          ${t("Diese JSON-Datei enth\xE4lt private Daten einschlie\xDFlich Profilbild und Verlauf im Klartext. Bitte gesch\xFCtzt ablegen.","This JSON file contains private data including photo and history in plain text. Keep it private.")}
        </p>`;case"delete_plan":{let o=e.plans[this.index];return l`<p><strong>${o.name}</strong> · ${o.count} ${t("Pr\xE4parate","items")}</p>
          <p>${t("Der Plan wird mit Bestand, Verlauf, Freigaben und Erinnerungen dauerhaft gel\xF6scht. Das l\xE4sst sich nicht r\xFCckg\xE4ngig machen. Exporte, Backups und HA-Verlaufsdaten bleiben erhalten.","Permanently deletes this plan, inventory, history, sharing and reminders. This cannot be undone. Exports, backups and HA history are retained.")}</p>
          ${a(t("Zur Best\xE4tigung den Plannamen eingeben","Type the plan name to confirm"),"confirm","","text",!0,50)}`}case"archive":return l`<p>
          ${i.name} ·
          ${t("Best\xE4nde und Verlauf bleiben gespeichert. Freigaben, Sensoren und Erinnerungen werden deaktiviert.","Stock and history are retained. Sharing, sensors and reminders are disabled.")}
        </p>`}return p}editorKeydown(e){if(this.op!=="save_demo"||e.key!=="Tab"||e.ctrlKey||e.altKey||e.metaKey||e.defaultPrevented)return;e.stopPropagation();let t=e.target,i=t.closest(".dose");if(!i)return;let a=Array.from(i.querySelectorAll("input")),r=a[a.indexOf(t)+(e.shiftKey?-1:1)];r&&(e.preventDefault(),r.focus())}beforeDoseInput(e){let t=e.currentTarget;this.zeroAfterCaret=t.value==="0"&&t.selectionEnd===0&&e.inputType.startsWith("insert")?t:void 0}normalizeDose(e){let t=e.currentTarget,i=this.zeroAfterCaret===t;if(this.zeroAfterCaret=void 0,e.isComposing)return;let a=i&&t.value.length>1&&t.value.endsWith("0")?t.value.slice(0,-1):t.value,r=a.replace(/^0+(?=\d)/,"").replace(/^[.,]/,"0$&");if(r===t.value)return;let o=Math.max(0,(t.selectionStart??a.length)+r.length-a.length);t.value=r,t.setSelectionRange(o,o)}editor(e,t){let i=this.t,a=this.field,r=this.check;return l`<div class="fields">
        ${a("Name","name",t?.name,"text",!0)}
        ${a(i("Wirkstoff","Ingredient"),"ingredient",t?.ingredient,"text",!1,80)}
        ${a(i("St\xE4rke","Strength"),"strength",t?.strength,"text",!1,30)}
        ${a(i("Form","Form"),"form",t?.form??i("Tablette","Tablet"),"text",!0,30)}
        ${a(i("St\xFCck je Packung","Pack size"),"pack",t?.pack,"number")}
        ${a(i("Vorlauf in Tagen","Lead days"),"lead",t?.lead??e.options.lead,"number",!0)}
      </div>
      ${!t||t.unset?l`${a(i("Gesamtbestand inkl. Lieferungen (optional)","Total stock including deliveries (optional)"),"amount")}${t?.qty?l`<p>${this.stock(t)}</p>`:p}`:l`<p>${this.stock(t)}</p>`}
      <label class="inline"
        ><input
          type="checkbox"
          .checked=${this.prn}
          @change=${o=>this.prn=o.target.checked}
        />${i("Nur bei Bedarf","As needed only")}</label
      >
      <div ?hidden=${this.prn}>
        <div class="dose">
          <span></span>${this.times.map(o=>l`<span>${o}</span>`)}
          ${this.days.map((o,c)=>l`<b>${o}</b>${this.times.map((u,d)=>l`
            <input
              inputmode="decimal"
              aria-label=${o+" "+u}
              name=${"d"+c+d}
              .value=${this.num((t?.slots?.[c][d]??0)/4)}
              @focus=${h=>h.currentTarget.select()}
              @beforeinput=${this.beforeDoseInput}
              @input=${this.normalizeDose}
            />`)}`)}
        </div>
        <button
          type="button"
          class="outline"
          @click=${()=>{let o=this.dlg.querySelectorAll(".dose input");o.forEach((c,u)=>c.value=o[u%4].value)}}
        >
          ${i("Montag auf alle Tage \xFCbertragen","Copy Monday to all days")}
        </button>
        ${r(i("Zus\xE4tzlich bei Bedarf","Also as needed"),"extra",!!t?.extra)}
      </div>
      <details>
        <summary>${i("Hinweise und Pr\xFCftermin","Notes and review")}</summary>
        ${a(i("Hinweise","Notes"),"note",t?.note,"text",!1,400)}
        <div class="fields">
          ${a(i("Startdatum","Start date"),"since",t?.since,"date")}${a(i("Pr\xFCfung nach Monaten","Review after months"),"months",t?.months,"number")}
        </div>
      </details>
      ${t?l`<button class="flat danger" type="button" @click=${()=>this.open("delete_demo",t)}>${i("Pr\xE4parat l\xF6schen","Delete item")}</button>`:p}`}details(e){let t=this.t,i=(a,r)=>this.write?l`<button
            class="outline"
            type="button"
            @click=${()=>this.open(a,e)}
          >
            ${r}
          </button>`:p;return l`<p>
        ${[e.ingredient,e.strength,e.form].filter(Boolean).join(" \xB7 ")}
      </p>
      <div class="balance between">
        <b>${this.stock(e)}</b><span>${this.status(e)}</span>
      </div>
      <p>${e.note}</p>
      ${e.short_fill?l`<p class="sub">
        ${t("Erste Bef\xFCllung mit zu wenig Vorrat","First fill short of stock")} · ${this.date(e.short_fill,!0)}<br />
        ${t("F\xFCr die Box ab","For the box starting")} ${this.date(e.short_start,!0)}<br />
        ${e.order?p:t("Bestellerinnerung ab ","Reorder reminder from ")+this.date(e.reorder_on)+" \xB7 "+e.lead+t(" Tage Vorlauf"," days\u2019 notice")}
      </p>`:p}
      ${e.pause?l`<p>${t("Pause","Paused")} · ${e.pause.map(a=>this.date(a,!0)).join(" \u2013 ")}</p>`:p}
      ${e.order?l`<p class="amber">${t("Bestellt","Ordered")} · ${this.num(e.order.q/4)} · ${this.date(e.order.due,!0)}</p>`:p}
      ${(e.lots||[]).map((a,r)=>l`<div class="row"><span>${this.num(a.q/4)} · ${t("Verfall","Expiry")} ${this.date(a.end,!0)}</span>${this.write?l`<button type="button" class="chip" @click=${()=>this.open("discard",e,r)}>${t("Entfernen","Remove")}</button>`:p}</div>`)}
      ${i("deliver_demo",t("Lieferung eintragen","Record delivery"))}
      ${e.order?i("cancel_order",t("Bestellung stornieren","Cancel order")):i("order",t("Als bestellt markieren","Mark as ordered"))}
      ${(!e.slots||e.extra)&&!e.unset&&!e.paused?i("withdraw",t("Bedarf entnehmen","Withdraw as needed")):p}
      ${i("correct_demo",t("Bestand korrigieren","Correct stock"))}
      ${i("save_demo",t("Pr\xE4parat bearbeiten","Edit item"))}
      ${i("pause",e.pause?t("Pause \xE4ndern","Edit pause"):t("Pause eintragen","Schedule pause"))}
      ${e.pause?i("resume",t("Pause aufheben","Remove pause")):p}`}table(e){let t=this.op==="fill_demo",i=this.t,a=t?e.fill_options:[],r=a[this.fillIndex],o=a[this.fillCount-1],c=t?e.duration:7,u=Array.from({length:c},(d,h)=>t?this.date(w(r.start,h)):this.days[h]);return l`${t?l`${a.length>1?l`<label>
                ${i("Wie viele Boxen bereitest du vor?","How many boxes are you preparing?")}
                <select name="fillCount" @change=${d=>{this.fillCount=Number(d.target.value),this.fillIndex=this.fillCount-1,this.period=0}}>
                  ${a.map((d,h)=>l`<option value=${h+1} .selected=${h+1===this.fillCount}>
                    ${h+1} ${h?i("Boxen","boxes"):i("Box","box")} · ${this.date(e.start)} – ${this.date(d.end)}
                  </option>`)}
                </select>
              </label>`:p}
              ${this.fillCount>1?l`<div class="switches dates">
                ${a.slice(0,this.fillCount).map((d,h)=>l`<button type="button"
                  aria-pressed=${this.fillIndex===h} @click=${()=>{this.fillIndex=h,this.period=0}}>
                  Box ${d.box} · ${this.date(d.start)}
                </button>`)}
              </div>`:p}
              <p>Box ${r.box} · ${this.date(r.start,!0)} – ${this.date(r.end,!0)}</p>
              <p class="sub">
                ${i("Beim Buchen wird der Gesamtbedarf aller ausgew\xE4hlten Boxen sofort vom Vorrat abgezogen. Pausen sind eingerechnet.","Booking immediately deducts the total for all selected boxes from stock. Pauses are included.")}
              </p>
              ${this.write&&this.fillCount===1?this.preparedButton(e):p}`:l`<p>
              ${i("Wochenplan vor Abzug von Pausen. Importierte Angaben mit der Vorlage vergleichen.","Weekly schedule before pauses. Compare imported entries with the original.")}
            </p>`}
      <div class="switches dates">
        ${u.map((d,h)=>l`<button type="button" aria-pressed=${this.period===h} @click=${()=>this.period=h}>${d}</button>`)}
      </div>
      <div class="overview head">
        <span>${i("Pr\xE4parat","Item")}</span
        >${this.times.map(d=>l`<span>${d}</span>`)}
      </div>
      ${e.rows.map(d=>{let h=r?.amounts[d.name],m=t?h?.slots??d.upcoming:d.slots;return l`<div class="overview">
          <span
            ><strong>${d.name}</strong
            ><small>${d.strength}</small>
            ${d.review?l`<small class="amber">${i("Entwurf","Draft")}</small>`:p}</span
          >
          ${m?m[this.period].map(g=>l`<b>${g?this.num(g/4):"\xB7"}</b>`):l`<span class="wide">${i("Bei Bedarf","As needed")}</span>`}
          <span class="annot"
            >${t&&m?(this.fillCount>1?"Box "+r.box+" \xB7 "+this.num(h.cost)+" / ":"")+i("Abzug gesamt ","Total deduction ")+this.num(o.amounts[d.name].total)+i(" \xB7 Vorrat "," \xB7 Stock ")+this.stock(d):""}
            ${d.pause?" \xB7 "+i("Pause ","Paused ")+d.pause.join(" \u2013 "):""}
            ${d.extra?i("Zus\xE4tzlich bei Bedarf","Also as needed"):""}
            ${d.note}</span
          >
        </div>`})}
      ${t&&e.gaps.some(d=>d.pending)?l`<section class="warn">
              <h2>${i("Unvollst\xE4ndig","Incomplete")}</h2>
              ${e.gaps.filter(d=>d.pending).map(d=>l`<p>${this.issue(d)}</p>`)}
              <p>
                ${i("Eingetragene Fehlmengen sind bereits abgezogen. Reine Notizen \xE4ndern die Buchung nicht.","Missing units are already excluded. Notes alone do not change the deduction.")}
              </p>
            </section>`:p}
      ${t&&o.missing.length?l`<p class="error">Box ${o.box} · ${i("Plan oder g\xFCltigen Vorrat pr\xFCfen","Check schedule or valid stock")} · ${o.missing.join(", ")}</p>`:p}`}form(e){let t=this.t,i=this.row,a=this.field;switch(this.op){case"gap":return this.gapForm(e);case"resolve":{let r=e.gaps[this.index];return l`<p>Box ${r.box} · ${this.issue(r)}</p>
          ${r.pending?l`<p>${t("Beim Entfernen einer Fehlmenge wird wieder die volle Planmenge f\xFCr die Buchung vorgesehen.","Removing a shortage restores the full scheduled quantity for booking.")}</p>`:r.q&&this.write?this.check(t("Jetzt vom Vorrat abziehen","Deduct from stock now")+" \xB7 "+this.num(r.q/4),"deduct"):p}
          <p class="sub">
            ${t("Ohne Abbuchung wird nur der Hinweis geschlossen.","Without a deduction only the note is closed.")}
          </p>`}case"details":return this.details(i);case"prepared":{let r=e.periods[this.index],o=r.start===e.start?e.duration:0,c=e.rows.filter(u=>u.slots&&u.lead===21);return l`<p><strong>Box ${r.box} · ${this.date(r.start)} – ${this.date(r.end,!0)}</strong></p>
          <p>${t("Nur \xFCbernehmen, wenn diese Box bereits vorbereitet ist und der eingetragene Vorrat nur die St\xFCcke au\xDFerhalb der Boxen enth\xE4lt.","Only continue if this box is already prepared and your recorded stock includes only units outside the boxes.")}</p>
          <p>${t("Der Vorrat bleibt unver\xE4ndert. Offene Hinweise bleiben erhalten.","Stock stays unchanged. Open issues are kept.")}</p>
          <p class="blue">${t("N\xE4chste Bef\xFCllung","Next fill")} · ${this.date(w(e.sunday,o),!0)} · Box ${o?e.box%e.boxes+1:e.box}<br />
          ${t("F\xFCr den Zeitraum","For the period")} ${this.date(w(e.start,o))} – ${this.date(w(e.end,o),!0)}</p>
          ${c.length?l`${this.select(t("Bestellerinnerung f\xFCr Pr\xE4parate mit 21 Tagen Vorlauf","Reorder reminders for items with a 21-day lead"),"reset_lead",[["",t("21 Tage beibehalten","Keep 21 days")],["14",t("Auf 14 Tage \xE4ndern","Change to 14 days")]],"")}<p class="sub">${c.map(u=>u.name).join(", ")}</p>`:p}`}case"save_demo":return this.editor(e,this.row);case"accept_import":case"overview":case"fill_demo":return this.table(e);case"deliver_demo":return l`<label
            >${t("Pr\xE4parat","Item")}<select
              name="name"
              @change=${r=>{this.row=e.rows.find(o=>o.name===r.target.value)}}
            >
              ${[...e.rows].sort((r,o)=>r.name.localeCompare(o.name,I(this.hass))).map(r=>l`<option value=${r.name} .selected=${r===i}>${r.name} · ${r.strength} · ${this.stock(r)}</option>`)}
            </select></label
          >
          ${V(i.name,l`${a(t("Liefermenge in St\xFCck","Delivered units"),"amount",i.order?i.order.q/4:"","text",!0)}
            ${i.pack?l`<button type="button" class="chip" @click=${()=>this.dlg.querySelector("[name=amount]").value=String(i.pack)}>+ ${t("Eine Packung einsetzen","Use one pack")} · ${i.pack}</button>`:p}
            ${i.unset?l`${a(t("Bestand vor der ersten Lieferung","Stock before the first delivery"),"prior")}
                    <p class="sub">
                      ${t("Leer lassen, wenn unbekannt. Fr\xFChere Lieferungen z\xE4hlen mit.","Leave blank if unknown. Earlier deliveries are included.")}
                    </p>`:p}
            ${a(t("Verfallsdatum (optional)","Expiry (optional)"),"expiry","","date")}
            ${i.order?this.check(t("Offene Bestellung verrechnen","Apply to pending order"),"against",!0):p}`)}`;case"order":return l`${a(t("Bestellte St\xFCckzahl","Ordered units"),"amount",i.pack,"text",!0)}
        ${a(t("Lieferung pr\xFCfen ab","Follow up from"),"due",w(e.today,3),"date",!0)}`;case"correct_demo":return l`${a(t("Gez\xE4hlter Gesamtbestand","Counted total"),"amount",i.unset?"":i.qty,"text",!0)}${a(t("Grund","Reason"),"reason")}
          <p>
            ${t("Datierte Packungen bleiben enthalten. Entferne verbrauchte Packungen zuvor einzeln.","Dated lots are included. Remove depleted lots first.")}
          </p>`;case"withdraw":return l`${a(t("Entnommene St\xFCckzahl","Units taken"),"amount","","text",!0)}`;case"pause":return l`${a(t("Von","From"),"start",i.pause?.[0]||e.today,"date",!0)}
          ${a(t("Bis einschlie\xDFlich","Through"),"end",i.pause?.[1]||e.today,"date",!0)}
          <p>
            ${t("Gilt f\xFCr k\xFCnftige Buchungen. Bereits vorbereitete Boxen separat pr\xFCfen.","For future bookings. Check prepared boxes separately.")}
          </p>`;case"discard":return l`<p>
          ${this.num(i.lots[this.index].q/4)} · ${this.date(i.lots[this.index].end,!0)}
        </p>`;case"undo_demo":return l`<p>${this.historyTitle(e.entries[0].title)}</p>
          <p>${this.historyNote(e.entries[0])}</p>`;case"delete_demo":case"cancel_order":case"resume":return l`<p>${i.name} · ${this.stock(i)}</p>`;default:return this.adminForm(e)}}async test(e){this.busy=!0,this.err=this.feedback="";try{await Z(this.hass,"test",this.s.id,{target:e}),this.feedback=this.t("Testnachricht \xFCbergeben.","Test sent.")}catch{this.err=this.t("Test fehlgeschlagen.","Test failed.")}finally{this.busy=!1}}async run(e,t={},i=this.s.id){let a=this.s,r=this.t;this.busy=!0;try{let o=await Z(this.hass,e,i,{...t,revision:a.revision,version:a.version});if(e==="export"){let c=document.createElement("a");c.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),c.download="medication-plan-"+a.today+".json",c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),1e4)}else this.s=o;this.close(),["create","archive","restore","delete_plan"].includes(e)&&this.nav(0),this.notice=e==="export"?r("Backup erstellt.","Backup created."):e==="delete_plan"?r("Plan gel\xF6scht.","Plan deleted."):r("Gespeichert.","Saved."),this.scrollTop=0}catch(o){o.code==="conflict"||o.code==="unauthorized"||o.message?.includes("anderen Fenster")?(this.close(),this.busy=!1,await this.load(i),this.err=r("\xC4nderung verworfen. Aktuelle Daten geladen.","Change rejected. Latest data loaded.")):this.err=o.code==="invalid_input"&&o.message?o.message:r("Speichern fehlgeschlagen.","Could not save changes.")}finally{this.busy=!1}}async submit(e){if(e.preventDefault(),this.busy||!this.op||this.readonlyDialog)return;let t=new FormData(e.target),i=u=>String(t.get(u)??"").trim(),a=this.s,r=this.row,o=this.op,c=this.t;this.err="",this.busy=!0;try{let u={name:r?.name,index:this.index,week:a.start};if(o==="gap"){let d=a.periods[this.index],h=this.draft.map(({date:m,name:g,slot:f,amount:b,max:$})=>{let _=b.trim().replace(",","."),z=Number(_)*4;if(!/^\d+([.]\d{1,2})?$/.test(_)||!Number.isInteger(z)||z<=0||z>$)throw this.period=(Date.parse(m)-Date.parse(d.start))/864e5,Error([this.date(m),g,this.times[f],c("Viertelschritte bis ","Quarter units up to ")+this.num($/4)].join(" \xB7 "));return{date:m,name:g,slot:f,amount:_}});if(this.addNote&&h.push({date:i("date"),name:i("name"),slot:+i("slot"),note:i("note")}),!h.length)return;u={start:d.start,items:h}}else if(o==="fill_demo")u={week:a.start,count:this.fillCount};else if(o==="prepared")u={week:a.periods[this.index].start},i("reset_lead")!==""&&(u.reset_lead=+i("reset_lead"));else if(o==="delete_plan"){let d=a.plans[this.index];if(i("confirm")!==d.name)throw Error(c("Der Planname stimmt nicht \xFCberein.","The plan name does not match."));await this.run(o,{confirm:d.name},d.id);return}else if(o==="resolve")u={index:this.index,deduct:t.has("deduct")};else if(o==="create"){if(u={name:i("name"),mode:this.mode},t.has("file")){let d=t.get("file");if(d.size>12e6)throw Error("Max. 12 MB");let h=JSON.parse(await d.text());if(this.mode==="backup")u.backup=h;else if(["medication-plan-v1","medication-test-v1"].includes(h.format))u.rows=h.rows;else throw Error(c("Falsches Importformat.","Wrong format."))}}else if(["settings","access","notify"].includes(o)){if(u={...a.options},o==="settings"){let d=t.get("image");Object.assign(u,{name:i("name"),person:i("person"),sort:i("sort"),lead:+i("lead"),default:t.has("default"),photo:t.has("remove")?"":d?.size?await nt(d):u.photo})}if(o==="access"){u.access={},u.sensors=t.has("sensors");for(let d of a.users)i("role"+d.id)&&(u.access[d.id]=i("role"+d.id))}if(o==="notify"){let d=Array.from(t.keys()).filter(h=>h.startsWith("channel_")).map(h=>h.slice(8));Object.assign(u,{target:d.shift()||"off",others:d,time:i("time"),language:i("language"),refill:t.has("refill"),boxes:t.has("boxes"),appointments:t.has("appointments")})}}else if(o==="rotation")u={date:i("date"),weeks:+i("weeks"),boxes:+i("boxes"),box:+i("box")};else if(o==="save_demo"){let d=this.prn?null:this.days.map((h,m)=>this.times.map((g,f)=>{let b=i("d"+m+f).replace(",","."),$=Number(b)*4;if(!/^\d+([.]\d{1,2})?$/.test(b)||!Number.isInteger($)||$>400)throw Error(c("Bitte alle Felder in Viertelschritten ausf\xFCllen.","Use quarter units in all fields."));return $}));u={name:i("name"),original:r?.name,ingredient:i("ingredient"),strength:i("strength"),form:i("form"),pack:i("pack")?+i("pack"):null,lead:+i("lead"),amount:i("amount"),extra:t.has("extra"),note:i("note"),since:i("since"),months:i("months")?+i("months"):null,slots:d}}else{for(let d of["amount","prior","due","start","end","expiry","reason"])i(d)&&(u[d]=i(d));u.against=t.has("against")}await this.run(["notify","access"].includes(o)?"settings":o,u)}catch(u){this.err=u instanceof SyntaxError?c("Ung\xFCltige JSON-Datei.","Invalid JSON file."):u.message||c("Ung\xFCltige Eingabe.","Invalid input.")}finally{this.busy=!1}}get readonlyDialog(){return["overview","details"].includes(this.op)||!this.write}modalTitle(){let e=this.t;return{gap:e("Box bearbeiten","Box details"),resolve:e("Offener Hinweis","Open issue"),create:e("Neuer Plan","New plan"),order:e("Bestellen","Order"),cancel_order:e("Bestellung stornieren","Cancel order"),details:this.row?.name,settings:e("Person und Plan","Person and plan"),access:e("Zugriff und Sensoren","Access and sensors"),notify:e("Benachrichtigungen","Notifications"),export:e("Backup exportieren","Export backup"),rotation:e("Boxen und Bef\xFClltag","Boxes and fill day"),delete_plan:e("Plan l\xF6schen","Delete plan"),archive:e("Plan archivieren","Archive plan"),deliver_demo:e("Lieferung eintragen","Record delivery"),correct_demo:e("Bestand korrigieren","Correct stock"),fill_demo:e("Bef\xFCllung pr\xFCfen","Review fill"),prepared:e("Vorbereitete Box \xFCbernehmen","Record a prepared box"),overview:e("Medikamentenplan","Schedule"),save_demo:this.row?e("Pr\xE4parat bearbeiten","Edit item"):e("Pr\xE4parat hinzuf\xFCgen","Add item"),undo_demo:e("R\xFCckg\xE4ngig machen","Undo"),delete_demo:e("Pr\xE4parat l\xF6schen","Delete item"),accept_import:e("Import pr\xFCfen","Review import"),withdraw:e("Bedarf entnehmen","Withdraw as needed"),pause:e("Pause eintragen","Schedule pause"),resume:e("Pause aufheben","Remove pause"),discard:e("Packung entfernen","Remove lot")}[this.op]}rotationInfo(){if(this.op!=="rotation")return;let e=this.dlg.querySelector("form"),t=e.querySelector("input[name=box]"),i=new FormData(e),a=String(i.get("date"));t.min="1",t.max=String(i.get("boxes")),+t.value>+t.max&&(t.value=t.max);let r=Number(i.get("boxes")),o=7*Number(i.get("weeks"));e.querySelector("#rotationPreview").textContent=a&&t.value&&t.validity.valid?Array.from({length:r},(c,u)=>{let d=(+t.value+u)%r+1,h=this.date(w(a,1+u*o))+" \u2013 "+this.date(w(a,(u+1)*o));return"Box "+d+" \xB7 "+h+(u===r-1?this.t(" \xB7 neu bef\xFCllen am "," \xB7 fill on ")+this.date(a):"")}).join(`
`):""}render(){let e=this.s,t=this.t,i=e?.options,a=e?.rows.filter(c=>c.review).length,r=this.tabs,o={gap:t("Speichern","Save")+(this.draft.length||this.addNote?" ("+(this.draft.length+Number(this.addNote))+")":""),delete_plan:t("Endg\xFCltig l\xF6schen","Delete permanently"),resolve:t("Erledigt","Resolve"),create:t("Plan anlegen","Create plan"),accept_import:t("Import \xFCbernehmen","Accept import"),deliver_demo:t("Lieferung buchen","Record delivery"),prepared:t("Ohne Abzug \xFCbernehmen","Record without deduction"),fill_demo:this.fillCount+" "+(this.fillCount===1?t("Box","box"):t("Boxen","boxes"))+(e?.gaps.some(c=>c.pending)?t(" unvollst\xE4ndig buchen"," \xB7 book incomplete"):t(" buchen"," \xB7 book")),export:t("Herunterladen","Download"),undo_demo:t("R\xFCckg\xE4ngig machen","Undo"),delete_demo:t("L\xF6schen","Delete"),archive:t("Archivieren","Archive"),withdraw:t("Entnahme buchen","Record withdrawal")}[this.op]||t("Speichern","Save");return l`<header>
        <div class="toolbar">
          ${this.narrow?l`<button class="menu flat" aria-label=${t("Men\xFC","Menu")} @click=${()=>this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}>${x("menu")}</button>`:p}
          <h1>${x("pill")} ${t("Medikamente","Medication")}</h1>
          ${e?.id&&this.admin?l`<button class="chip notify" @click=${()=>this.open("notify")}>${x("bell")} ${i.target==="off"?t("Aus","Off"):i.time}</button>`:p}
        </div>
      </header>
      <main>
        ${this.err&&!this.op?l`<p class="error" role="alert">${this.err}</p>
                <button @click=${()=>this.load()}>
                  ${t("Aktualisieren","Refresh")}
                </button>`:p}
        ${this.notice?l`<p class="notice" role="status">${this.notice}</p>`:p}
        ${e?e.id?l` <div class="navigation">
                    <div class="person">
                      ${i.photo?l`<img alt="" src=${i.photo} />`:l`<i>${(i.person||i.name).slice(0,1).toUpperCase()}</i>`}
                      <label class="picker"
                        >${i.person||t("Aktiver Plan","Active plan")}
                        ${this.write?"":t("\xB7 Leserechte","\xB7 Read only")}
                        <select
                          aria-label=${t("Aktiver Plan","Active plan")}
                          ?disabled=${this.busy}
                          @change=${c=>this.load(c.target.value)}
                        >
                          ${e.plans.filter(c=>!c.archived).map(c=>l`<option value=${c.id} .selected=${c.id===e.id}>${c.name}</option>`)}
                        </select></label
                      >
                    </div>
                    ${this.admin?l`<button class="chip" @click=${()=>this.open("create")}>${x("plus")} ${t("Neuer Plan","New plan")}</button>`:p}
                  </div>
                  <nav>
                    ${r.map((c,u)=>u===4&&!this.write?p:l`<button aria-current=${this.page===u?"page":"false"} @click=${()=>this.nav(u)}>${x(["calendar","pill","cart","history","gear"][u])}<span>${c}</span></button>`)}
                  </nav>
                  ${a&&this.page<3?l`<button class="review importcheck" @click=${()=>this.open(this.write?"accept_import":"overview")}>${t("Import pr\xFCfen","Review import")} · ${a} ${x("list")}</button>`:p}
                  ${this.page===0?this.overview(e):this.page<3?this.list(e,this.page===1):this.page===3?l`<section class="stock">
                              <h2>${r[3]}</h2>
                              ${e.entries.length?e.entries.map((c,u)=>l`<div class="entry">
                                          <small
                                            >${this.date(c.day,!0)}</small
                                          ><strong
                                            >${this.historyTitle(c.title)}</strong
                                          >
                                          <p>${this.historyNote(c)}</p>
                                          ${!u&&e.canUndo&&this.write?l`<button class="chip" @click=${()=>this.open("undo_demo")}>${x("reset")} ${t("R\xFCckg\xE4ngig machen","Undo")}</button>`:p}
                                        </div>`):l`<p class="empty">
                                      ${t("Noch keine Buchungen.","No entries yet.")}
                                    </p>`}
                            </section>`:this.settings(e)}`:l`<section class="start">
                  ${x("pill")}
                  <h2>${t("Medikamentenpl\xE4ne","Medication plans")}</h2>
                  ${this.languagePicker()}
                  ${this.admin?l`<p>
                            ${t("Lege einen Plan an oder lade eine Sicherung.","Create a plan or restore a backup.")}
                          </p>
                          <button
                            class="primary"
                            @click=${()=>this.open("create")}
                          >
                            ${t("Neuer Plan","New plan")}</button
                          >${this.directory(e)}`:l`<p>
                          ${t("F\xFCr dich ist kein Plan freigegeben.","No shared plans.")}
                        </p>`}
                </section>`:p}
      </main>
      <dialog
        aria-labelledby="modal-title"
        @cancel=${c=>{c.preventDefault(),this.busy||this.close()}}
      >
        ${e&&this.op?V(this.op,l`<form
                  @submit=${this.submit}
                  @keydown=${this.editorKeydown}
                  @input=${()=>this.rotationInfo()}
                >
                  <h2 id="modal-title">${this.modalTitle()}</h2>
                  ${this.row&&!["details","deliver_demo"].includes(this.op)?l`<p>${this.row.name} · ${this.row.strength}</p>`:p}
                  ${this.form(e)}
                  ${this.err?l`<p class="error" role="alert">${this.err}</p>`:p}
                  <div class="actions">
                    <button
                      type="button"
                      class="flat"
                      ?disabled=${this.busy}
                      @click=${()=>this.close()}
                    >
                      ${this.readonlyDialog?t("Schlie\xDFen","Close"):t("Abbrechen","Cancel")}
                    </button>
                    ${this.readonlyDialog?p:l`<button
                            class=${["delete_demo","delete_plan","discard","archive"].includes(this.op)?"primary red":"primary"}
                            type="submit"
                            ?disabled=${this.busy||this.op==="gap"&&!this.draft.length&&!this.addNote||this.op==="fill_demo"&&e.fill_options[this.fillCount-1].missing.length>0}
                          >
                            ${o}
                          </button>`}
                  </div>
                </form>`):p}
      </dialog>`}};O.styles=Me,O.properties={hass:{attribute:!1},narrow:{type:Boolean},s:{state:!0},page:{state:!0},op:{state:!0},busy:{state:!0},err:{state:!0},notice:{state:!0},filter:{state:!0},mode:{state:!0},row:{state:!0},period:{state:!0},fillCount:{state:!0},fillIndex:{state:!0},draft:{state:!0},addNote:{state:!0},prn:{state:!0},feedback:{state:!0}};customElements.get("medication-manager-panel")||customElements.define("medication-manager-panel",O);var K=class extends E{constructor(){super(...arguments);this.timer=0;this.seq=0;this.error=!1;this.onLanguageChange=()=>this.requestUpdate()}setConfig(e){this.config=e,this.s=void 0,this.refresh()}getCardSize(){return 3}connectedCallback(){super.connectedCallback(),window.addEventListener("medication-manager-language",this.onLanguageChange),this.timer=window.setInterval(()=>this.refresh(),6e4),this.refresh()}disconnectedCallback(){clearInterval(this.timer),window.removeEventListener("medication-manager-language",this.onLanguageChange),this.seq++,super.disconnectedCallback()}updated(e){e.has("hass")&&e.get("hass")?.user?.id!==this.hass?.user?.id&&(this.s=void 0,this.refresh())}async refresh(){if(!this.hass||!this.config||!this.isConnected)return;let e=++this.seq;try{let t=await Z(this.hass,"read",this.config.plan||"");if(e!==this.seq)return;this.s=t.id&&(!this.config.plan||this.config.plan===t.id)?t:void 0,this.error=!this.s}catch{e===this.seq&&(this.s=void 0,this.error=!0)}}render(){let e=this.s,t=I(this.hass)==="en",i=t?"en-GB":"de-DE",a=this.localName==="medication-stock-card";return l`<ha-card
      ><div style="padding:18px;line-height:1.75;overflow-wrap:anywhere">
        ${e?l`<strong>${e.options.name}</strong> ${a?e.rows.slice(0,Math.max(1,Number(this.config?.limit)||5)).map(r=>l`<div>
                              ${r.name} · ${r.unset?"?":r.qty.toLocaleString(i)}
                              ${r.count===null?"":" \xB7 "+r.count+(t?r.count===1?" fill":" fills":r.count===1?" Bef\xFCllung":" Bef\xFCllungen")}
                            </div>`):l`<div>Box ${e.box} · ${new Date(e.sunday+"T12:00:00").toLocaleDateString(i)}</div>
                        <div>
                          ${t?"Reorder / follow up":"Nachbestellen / nachfragen"}
                          · ${e.alerts.length}
                        </div>
                        <div>
                          ${t?"Box issues":"Boxhinweise"} ·
                          ${e.gaps.length}
                        </div>
                        <div>
                          ${t?"Check":"Pr\xFCfen"} · ${e.missing.length}
                        </div>`}`:this.error?t?"No shared plan":"Kein freigegebener Plan":"\u2026"}
        <a
          style="color:var(--primary-color);display:block;margin-top:8px"
          href="/medikamente"
          >${t?"Open medication manager":"Medikamente \xF6ffnen"} ›</a
        >
      </div></ha-card
    >`}};K.properties={hass:{attribute:!1},s:{state:!0},config:{state:!0},error:{state:!0}};for(let n of["medication-summary-card","medication-stock-card"])if(!customElements.get(n)){customElements.define(n,class extends K{});let s=window;s.customCards=s.customCards||[],s.customCards.push({type:n,name:n.includes("summary")?"Medication Manager \xB7 Overview":"Medication Manager \xB7 Stock",preview:!0})}
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
