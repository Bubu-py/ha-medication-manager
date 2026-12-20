var I=globalThis,ee=I.ShadowRoot&&(I.ShadyCSS===void 0||I.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,te=Symbol(),le=new WeakMap,$e=class{constructor(n,s,e){if(this._$cssResult$=!0,e!==te)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=s}get styleSheet(){let n=this.o,s=this.t;if(ee&&n===void 0){let e=s!==void 0&&s.length===1;e&&(n=le.get(s)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),e&&le.set(s,n))}return n}toString(){return this.cssText}},Le=n=>new $e(typeof n=="string"?n:n+"",void 0,te),ve=(n,...s)=>{let e=n.length===1?n[0]:s.reduce((t,i,a)=>t+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[a+1],n[0]);return new $e(e,n,te)},Oe=(n,s)=>{if(ee)n.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of s){let t=document.createElement("style"),i=I.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,n.appendChild(t)}},de=ee?n=>n:n=>n instanceof CSSStyleSheet?(s=>{let e="";for(let t of s.cssRules)e+=t.cssText;return Le(e)})(n):n,{is:Ue,defineProperty:Ie,getOwnPropertyDescriptor:qe,getOwnPropertyNames:je,getOwnPropertySymbols:Fe,getPrototypeOf:Ve}=Object,j=globalThis,pe=j.trustedTypes,We=pe?pe.emptyScript:"",Ze=j.reactiveElementPolyfillSupport,C=(n,s)=>n,X={toAttribute(n,s){switch(s){case Boolean:n=n?We:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,s){let e=n;switch(s){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},we=(n,s)=>!Ue(n,s),ce={attribute:!0,type:String,converter:X,reflect:!1,useDefault:!1,hasChanged:we};Symbol.metadata??=Symbol("metadata"),j.litPropertyMetadata??=new WeakMap;var B=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,s=ce){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(n,s),!s.noAccessor){let e=Symbol(),t=this.getPropertyDescriptor(n,e,s);t!==void 0&&Ie(this.prototype,n,t)}}static getPropertyDescriptor(n,s,e){let{get:t,set:i}=qe(this.prototype,n)??{get(){return this[s]},set(a){this[s]=a}};return{get:t,set(a){let o=t?.call(this);i?.call(this,a),this.requestUpdate(n,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??ce}static _$Ei(){if(this.hasOwnProperty(C("elementProperties")))return;let n=Ve(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(C("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C("properties"))){let s=this.properties,e=[...je(s),...Fe(s)];for(let t of e)this.createProperty(t,s[t])}let n=this[Symbol.metadata];if(n!==null){let s=litPropertyMetadata.get(n);if(s!==void 0)for(let[e,t]of s)this.elementProperties.set(e,t)}this._$Eh=new Map;for(let[s,e]of this.elementProperties){let t=this._$Eu(s,e);t!==void 0&&this._$Eh.set(t,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let s=[];if(Array.isArray(n)){let e=new Set(n.flat(1/0).reverse());for(let t of e)s.unshift(de(t))}else n!==void 0&&s.push(de(n));return s}static _$Eu(n,s){let e=s.attribute;return e===!1?void 0:typeof e=="string"?e:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,s=this.constructor.elementProperties;for(let e of s.keys())this.hasOwnProperty(e)&&(n.set(e,this[e]),delete this[e]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Oe(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,s,e){this._$AK(n,e)}_$ET(n,s){let e=this.constructor.elementProperties.get(n),t=this.constructor._$Eu(n,e);if(t!==void 0&&e.reflect===!0){let i=(e.converter?.toAttribute!==void 0?e.converter:X).toAttribute(s,e.type);this._$Em=n,i==null?this.removeAttribute(t):this.setAttribute(t,i),this._$Em=null}}_$AK(n,s){let e=this.constructor,t=e._$Eh.get(n);if(t!==void 0&&this._$Em!==t){let i=e.getPropertyOptions(t),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:X;this._$Em=t;let o=a.fromAttribute(s,i.type);this[t]=o??this._$Ej?.get(t)??o,this._$Em=null}}requestUpdate(n,s,e,t=!1,i){if(n!==void 0){let a=this.constructor;if(t===!1&&(i=this[n]),e??=a.getPropertyOptions(n),!((e.hasChanged??we)(i,s)||e.useDefault&&e.reflect&&i===this._$Ej?.get(n)&&!this.hasAttribute(a._$Eu(n,e))))return;this.C(n,s,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,s,{useDefault:e,reflect:t,wrapped:i},a){e&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,a??s??this[n]),i!==!0||a!==void 0)||(this._$AL.has(n)||(this.hasUpdated||e||(s=void 0),this._$AL.set(n,s)),t===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[t,i]of this._$Ep)this[t]=i;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,i]of e){let{wrapped:a}=i,o=this[t];a!==!0||this._$AL.has(t)||o===void 0||this.C(t,void 0,i,o)}}let n=!1,s=this._$AL;try{n=this.shouldUpdate(s),n?(this.willUpdate(s),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(s)):this._$EM()}catch(e){throw n=!1,this._$EM(),e}n&&this._$AE(s)}willUpdate(n){}_$AE(n){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(n){}firstUpdated(n){}};B.elementStyles=[],B.shadowRootOptions={mode:"open"},B[C("elementProperties")]=new Map,B[C("finalized")]=new Map,Ze?.({ReactiveElement:B}),(j.reactiveElementVersions??=[]).push("2.1.2");var ie=globalThis,he=n=>n,q=ie.trustedTypes,ue=q?q.createPolicy("lit-html",{createHTML:n=>n}):void 0,ne="$lit$",w=`lit$${Math.random().toFixed(9).slice(2)}$`,se="?"+w,Ge=`<${se}>`,E=document,T=()=>E.createComment(""),R=n=>n===null||typeof n!="object"&&typeof n!="function",ae=Array.isArray,ye=n=>ae(n)||typeof n?.[Symbol.iterator]=="function",Q=`[ 	
\f\r]`,N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ge=/-->/g,me=/>/g,_=RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),fe=/'/g,be=/"/g,ke=/^(?:script|style|textarea|title)$/i,re=n=>(s,...e)=>({_$litType$:n,strings:s,values:e}),l=re(1),at=re(2),rt=re(3),D=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),xe=new WeakMap,A=E.createTreeWalker(E,129);function _e(n,s){if(!ae(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ue!==void 0?ue.createHTML(s):s}var Ae=(n,s)=>{let e=n.length-1,t=[],i,a=s===2?"<svg>":s===3?"<math>":"",o=N;for(let r=0;r<e;r++){let d=n[r],h,p,g=-1,u=0;for(;u<d.length&&(o.lastIndex=u,p=o.exec(d),p!==null);)u=o.lastIndex,o===N?p[1]==="!--"?o=ge:p[1]!==void 0?o=me:p[2]!==void 0?(ke.test(p[2])&&(i=RegExp("</"+p[2],"g")),o=_):p[3]!==void 0&&(o=_):o===_?p[0]===">"?(o=i??N,g=-1):p[1]===void 0?g=-2:(g=o.lastIndex-p[2].length,h=p[1],o=p[3]===void 0?_:p[3]==='"'?be:fe):o===be||o===fe?o=_:o===ge||o===me?o=N:(o=_,i=void 0);let m=o===_&&n[r+1].startsWith("/>")?" ":"";a+=o===N?d+Ge:g>=0?(t.push(h),d.slice(0,g)+ne+d.slice(g)+w+m):d+w+(g===-2?r:m)}return[_e(n,a+(n[e]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),t]},Y=class Pe{constructor({strings:s,_$litType$:e},t){let i;this.parts=[];let a=0,o=0,r=s.length-1,d=this.parts,[h,p]=Ae(s,e);if(this.el=Pe.createElement(h,t),A.currentNode=this.el.content,e===2||e===3){let g=this.el.content.firstChild;g.replaceWith(...g.childNodes)}for(;(i=A.nextNode())!==null&&d.length<r;){if(i.nodeType===1){if(i.hasAttributes())for(let g of i.getAttributeNames())if(g.endsWith(ne)){let u=p[o++],m=i.getAttribute(g).split(w),f=/([.?@])?(.*)/.exec(u);d.push({type:1,index:a,name:f[2],strings:m,ctor:f[1]==="."?ze:f[1]==="?"?Be:f[1]==="@"?De:H}),i.removeAttribute(g)}else g.startsWith(w)&&(d.push({type:6,index:a}),i.removeAttribute(g));if(ke.test(i.tagName)){let g=i.textContent.split(w),u=g.length-1;if(u>0){i.textContent=q?q.emptyScript:"";for(let m=0;m<u;m++)i.append(g[m],T()),A.nextNode(),d.push({type:2,index:++a});i.append(g[u],T())}}}else if(i.nodeType===8)if(i.data===se)d.push({type:2,index:a});else{let g=-1;for(;(g=i.data.indexOf(w,g+1))!==-1;)d.push({type:7,index:a}),g+=w.length-1}a++}}static createElement(s,e){let t=E.createElement("template");return t.innerHTML=s,t}};function S(n,s,e=n,t){if(s===D)return s;let i=t!==void 0?e._$Co?.[t]:e._$Cl,a=R(s)?void 0:s._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(n),i._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(s=S(n,i._$AS(n,s.values),i,t)),s}var Ee=class{constructor(n,s){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:s},parts:e}=this._$AD,t=(n?.creationScope??E).importNode(s,!0);A.currentNode=t;let i=A.nextNode(),a=0,o=0,r=e[0];for(;r!==void 0;){if(a===r.index){let d;r.type===2?d=new F(i,i.nextSibling,this,n):r.type===1?d=new r.ctor(i,r.name,r.strings,this,n):r.type===6&&(d=new Me(i,this,n)),this._$AV.push(d),r=e[++o]}a!==r?.index&&(i=A.nextNode(),a++)}return A.currentNode=E,t}p(n){let s=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(n,e,s),s+=e.strings.length-2):e._$AI(n[s])),s++}},F=class Se{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,e,t,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=s,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,e=this._$AM;return e!==void 0&&s?.nodeType===11&&(s=e.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,e=this){s=S(this,s,e),R(s)?s===c||s==null||s===""?(this._$AH!==c&&this._$AR(),this._$AH=c):s!==this._$AH&&s!==D&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):ye(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==c&&R(this._$AH)?this._$AA.nextSibling.data=s:this.T(E.createTextNode(s)),this._$AH=s}$(s){let{values:e,_$litType$:t}=s,i=typeof t=="number"?this._$AC(s):(t.el===void 0&&(t.el=Y.createElement(_e(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let a=new Ee(i,this),o=a.u(this.options);a.p(e),this.T(o),this._$AH=a}}_$AC(s){let e=xe.get(s.strings);return e===void 0&&xe.set(s.strings,e=new Y(s)),e}k(s){ae(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let a of s)i===e.length?e.push(t=new Se(this.O(T()),this.O(T()),this,this.options)):t=e[i],t._$AI(a),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(s=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);s!==this._$AB;){let t=he(s).nextSibling;he(s).remove(),s=t}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},H=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,s,e,t,i){this.type=1,this._$AH=c,this._$AN=void 0,this.element=n,this.name=s,this._$AM=t,this.options=i,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=c}_$AI(n,s=this,e,t){let i=this.strings,a=!1;if(i===void 0)n=S(this,n,s,0),a=!R(n)||n!==this._$AH&&n!==D,a&&(this._$AH=n);else{let o=n,r,d;for(n=i[0],r=0;r<i.length-1;r++)d=S(this,o[e+r],s,r),d===D&&(d=this._$AH[r]),a||=!R(d)||d!==this._$AH[r],d===c?n=c:n!==c&&(n+=(d??"")+i[r+1]),this._$AH[r]=d}a&&!t&&this.j(n)}j(n){n===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},ze=class extends H{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===c?void 0:n}},Be=class extends H{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==c)}},De=class extends H{constructor(n,s,e,t,i){super(n,s,e,t,i),this.type=5}_$AI(n,s=this){if((n=S(this,n,s,0)??c)===D)return;let e=this._$AH,t=n===c&&e!==c||n.capture!==e.capture||n.once!==e.once||n.passive!==e.passive,i=n!==c&&(e===c||t);t&&this.element.removeEventListener(this.name,this,e),i&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},Me=class{constructor(n,s,e){this.element=n,this.type=6,this._$AN=void 0,this._$AM=s,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(n){S(this,n)}},Ke={M:ne,P:w,A:se,C:1,L:Ae,R:Ee,D:ye,V:S,I:F,H,N:Be,U:De,B:ze,F:Me},Je=ie.litHtmlPolyfillSupport;Je?.(Y,F),(ie.litHtmlVersions??=[]).push("3.3.3");var Qe=(n,s,e)=>{let t=e?.renderBefore??s,i=t._$litPart$;if(i===void 0){let a=e?.renderBefore??null;t._$litPart$=i=new F(s.insertBefore(T(),a),a,void 0,e??{})}return i._$AI(n),i},oe=globalThis,P=class extends B{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=Qe(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return D}};P._$litElement$=!0,P.finalized=!0,oe.litElementHydrateSupport?.({LitElement:P});var Xe=oe.litElementPolyfillSupport;Xe?.({LitElement:P});(oe.litElementVersions??=[]).push("4.2.2");var Ye=n=>(...s)=>({_$litDirective$:n,values:s}),et=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,s,e){this._$Ct=n,this._$AM=s,this._$Ci=e}_$AS(n,s){return this.update(n,s)}update(n,s){return this.render(...s)}},{I:ot}=Ke,tt={},it=(n,s=tt)=>n._$AH=s,V=Ye(class extends et{constructor(){super(...arguments),this.key=c}render(n,s){return this.key=n,s}update(n,[s,e]){return s!==this.key&&(it(n),this.key=s),e}});var Ne=ve`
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
`;var Ce=n=>"medication_manager.language."+(n?.user?.id??""),W=new Map,Te=n=>{let s=Ce(n);if(!W.has(s)){let e=null;try{e=window.localStorage.getItem(s)}catch{}W.set(s,e==="de"||e==="en"?e:"auto")}return W.get(s)},U=n=>{let s=Te(n);return s!=="auto"?s:/^de(?:[-_]|$)/i.test(n?.language??"")?"de":"en"},L=(n,s)=>new Date(Date.parse(n)+s*864e5).toISOString().slice(0,10),Z=(n,s="read",e="",t={})=>n.callWS({type:"medication_manager/plans",action:s,plan:e,data:{...t,ui_language:U(n)}}),nt=async n=>{if(n.size>5e6)throw Error("Max. 5 MB");let s=await createImageBitmap(n),e=document.createElement("canvas");e.width=e.height=144;let t=Math.min(s.width,s.height);return e.getContext("2d").drawImage(s,(s.width-t)/2,(s.height-t)/2,t,t,0,0,144,144),s.close(),e.toDataURL("image/jpeg",.78)},st={gear:"M3 6h7m4 0h7M3 18h3m4 0h11M3 12h12m4 0h2M14 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM19 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM10 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",bell:"M4 17h16l-2-3V9a6 6 0 0 0-12 0v5ZM10 20q2 3 4 0",calendar:"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-14 5h3m4 0h3",tick:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7.5 12l3 3 6-6",plus:"M12 4v16M4 12h16",menu:"M3 6h18M3 12h18M3 18h18",pill:"M20 4a5.6 5.6 0 0 0-8 0l-8 8a5.66 5.66 0 0 0 8 8l8-8a5.6 5.6 0 0 0 0-8ZM8 8l8 8",cart:"M3 9h18l-2 10q-.2 1-2 1H7q-2 0-2-1L3 9ZM2 9h20M6 9l4-6m8 6-4-6m-5 10v3m6-3v3",list:"M4 3h16q1 0 1 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 1-2ZM6 8l1.5 1.5L10 7m3 1h5M6 15l1.5 1.5L10 14m3 1h5",history:"M3 11a9 9 0 1 1 2 7M3 4v7h6m3-4v5l4 2",edit:"M4 16 16 4q2-2 4 0t0 4L8 20l-5 1ZM14 6l4 4",reset:"M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6"},x=n=>l`<svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    stroke="currentColor"
    fill="none"
    stroke-width="1.9"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d=${st[n]} />
  </svg>`,O=class extends P{constructor(){super(...arguments);this.narrow=!1;this.page=0;this.op="";this.busy=!1;this.err="";this.notice="";this.feedback="";this.filter="";this.mode="";this.period=0;this.draft=[];this.addNote=!1;this.prn=!1;this.index=0;this.timer=0}get t(){return(e,t)=>U(this.hass)==="en"?t:e}languagePicker(){let e=this.t,t=Te(this.hass);return l`<label class="languagePicker">
      ${e("Anzeigesprache","Display language")}
      <select @change=${i=>{let a=i.target.value,o=Ce(this.hass);W.set(o,a);try{a==="auto"?window.localStorage.removeItem(o):window.localStorage.setItem(o,a)}catch{}this.err=this.notice=this.feedback="",this.requestUpdate(),window.dispatchEvent(new Event("medication-manager-language"))}}>
        <option value="auto" .selected=${t==="auto"}>${e("Wie Home Assistant","Match Home Assistant")}</option>
        <option value="de" .selected=${t==="de"}>Deutsch</option>
        <option value="en" .selected=${t==="en"}>English</option>
      </select>
    </label>`}get days(){return this.t("Mo Di Mi Do Fr Sa So","Mon Tue Wed Thu Fri Sat Sun").split(" ")}get times(){return this.t("Morgens Mittags Abends Nachts","Morning Noon Evening Night").split(" ")}get admin(){return this.s?.role==="admin"}get write(){return this.admin||this.s?.role==="edit"}get dlg(){return this.renderRoot.querySelector("dialog")}date(e,t=!1){return e?new Date(e+"T12:00:00").toLocaleDateString(this.t("de-DE","en-GB"),t?{weekday:"short",day:"numeric",month:"long",year:"numeric"}:{day:"2-digit",month:"2-digit"}):"\u2013"}num(e){return e.toLocaleString(this.t("de-DE","en-GB"))}updated(e){e.has("err")&&this.err&&this.op&&this.dlg.querySelector('[role="alert"]')?.scrollIntoView({block:"center"}),e.has("hass")&&this.hass&&!this.s&&!this.busy&&!this.err&&this.load()}connectedCallback(){super.connectedCallback(),this.timer=window.setInterval(()=>{!document.hidden&&!this.op&&!this.busy&&this.hass&&this.s&&this.load(this.s.id,!0)},45e3)}disconnectedCallback(){clearInterval(this.timer),super.disconnectedCallback()}async load(e="",t=!1){if(!(this.busy||!this.hass)){this.busy=!0,t||(this.err=this.notice=this.filter="");try{let i=await Z(this.hass,"read",e);(!this.op||this.s?.role!==i.role||e!==i.id)&&(this.op&&this.close(),this.s=i),t||this.nav(0)}catch{this.err=this.t("Laden fehlgeschlagen.","Could not load plans."),this.s=void 0}finally{this.busy=!1}}}nav(e){this.page=e,this.filter=this.notice="",this.scrollTop=0}close(){this.dlg.close(),this.op=this.err=this.feedback=""}async open(e,t,i=0){this.busy||(this.err=this.feedback=this.notice="",this.row=t??(e==="deliver_demo"?this.s?.rows[0]:void 0),this.op=e,this.period=0,this.draft=[],this.addNote=!1,this.index=i,this.mode="blank",this.prn=t?.slots===null,await this.updateComplete,this.dlg.open||this.dlg.showModal(),this.dlg.scrollTop=0,this.rotationInfo())}historyTitle(e){if(this.t("de","en")==="de")return e;let t={Ge\u00E4ndert:"Updated",Angelegt:"Created",Gel\u00F6scht:"Deleted",Lieferung:"Delivery",Geliefert:"Delivered",Bestellt:"Ordered",Teillieferung:"Partial delivery",Entnahme:"Withdrawal",Korrektur:"Adjustment","Hinweis erledigt":"Issue closed",Unvollst\u00E4ndig:"Incomplete",Nachgelegt:"Replenished","Packung entfernt":"Lot removed",Pause:"Paused","Pause beendet":"Pause removed","Import \xFCbernommen":"Import accepted","Bestellung storniert":"Order cancelled","Bef\xFClltermin ge\xE4ndert":"Fill date updated"};if(/^Box [0-9]+ · übernommen$/.test(e))return e.replace("\xFCbernommen","imported");let[i,...a]=e.split(" \xB7 ");return[(Object.hasOwn(t,i)?t[i]:void 0)??i.replace("teilweise gebucht","partially booked").replace("bef\xFCllt","filled"),...a].join(" \xB7 ")}historyNote(e){return this.t(e.note,e.note_en??e.note)}get tabs(){let e=this.t;return[e("\xDCbersicht","Overview"),e("Medikamente","Medication"),e("Vorrat","Stock"),e("Verlauf","History"),e("Einstellungen","Settings")]}units(e,t=!1){return this.num(e)+" "+this.t(t?"Stk.":"St\xFCck",e===1?"unit":"units")}stock(e){let t=this.t;return e.unset?(e.qty?"+"+this.num(e.qty)+" \xB7 ":"")+t("Bestand offen","Stock unknown"):this.units(e.qty)}status(e){let t=this.t;return e.review?t("Entwurf","Draft"):e.paused?t("Pausiert","Paused"):e.order?e.late?t("\xDCberf\xE4llig","Overdue"):t("Bestellt","Ordered"):e.unset?t("Offen","Unknown"):e.count===null?t("Bei Bedarf","As needed"):e.count+" "+(e.count===1?t("Bef\xFCllung","fill"):t("Bef\xFCllungen","fills"))}item(e,t=!1){return l`<button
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
      ${t&&this.write?x("edit"):c}
    </button>`}boxTile(e,t,i){let a=this.t,o=t.box===e.box,r=e.gaps.filter(h=>h.start===t.start&&h.box===t.box),d=Array.from({length:e.duration},(h,p)=>L(t.start,p));return l`<button
      class=${"boxTile "+(r.length?"partial":o?"next":t.booked?"done":"prior")}
      aria-label=${"Box "+t.box+" "+a("bearbeiten","details")}
      @click=${()=>this.open("gap",void 0,i)}
    >
      <h3 class="between">
        Box ${t.box} ${x(this.write?"edit":"list")}
      </h3>
      <div class="period">${this.date(t.start)} – ${this.date(t.end)}</div>
      <div class="case">
        ${d.map((h,p)=>l`<span class=${r.some(g=>g.date===h)?"miss":""}>${p<7?this.days[(new Date(h).getUTCDay()+6)%7]:+h.slice(8)}</span>`)}
      </div>
      <div class="status">
        ${r.length?a("Unvollst\xE4ndig","Incomplete"):o?a("Zu bef\xFCllen","To fill"):t.booked?a("Gebucht","Booked"):a("Vorzeitraum","Earlier period")}
      </div>
    </button>`}issue(e){return[e.date?this.date(e.date,!0):this.t("Gesamter Zeitraum","Entire period"),e.name,this.times[e.slot],e.q?this.units(e.q/4):"",e.note].filter(Boolean).join(" \xB7 ")}gapList(e,t){return e.gaps.map((i,a)=>t&&(t.start!==i.start||t.box!==i.box)?c:l`<button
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
          </button>`)}gapForm(e){let t=this.t,i=e.periods[this.index],a=Array.from({length:e.duration},(u,m)=>L(i.start,m)),o=Math.floor(this.period/7),r=a[this.period],d=u=>(new Date(u).getUTCDay()+6)%7,h=u=>{this.period=u,this.dlg.scrollTop=0},p=e.gaps.filter(u=>u.start===i.start&&u.box===i.box),g=this.times.map((u,m)=>{let f=e.rows.flatMap(b=>{if(b.review||!b.slots||b.pause&&b.pause[0]<=r&&r<=b.pause[1])return[];let $=b.name,k=b.slots[d(r)][m];if(!k)return[];let z=v=>v.date===r&&v.name===$&&v.slot===m,K=p.filter(z).reduce((v,He)=>v+He.q,0),M=k-K,y=this.draft.find(z),J=[$,b.strength].filter(Boolean).join(" "),Re=()=>{this.err="",this.draft=y?this.draft.filter(v=>v!==y):[...this.draft,{date:r,name:$,slot:m,amount:this.num(M/4),max:M}]};return[l`<div class="gapDose">
              <button
                type="button"
                class="gapPick"
                ?disabled=${M<=0||this.busy}
                aria-pressed=${!!y}
                aria-label=${[u,J,y?t("Auswahl aufheben","Undo selection"):t("Fehlt","Missing")].join(" \xB7 ")}
                @click=${Re}
              >
                <span
                  ><strong>${J}</strong>
                  ${K?l`<small
                        >${this.num(K/4)}
                        ${t("bereits als fehlend markiert","already marked missing")}</small
                      >`:c}
                </span>
                <span>${this.units(k/4,!0)}</span>
                <b aria-hidden="true"
                  >${y?"+":M<=0?"!":"\u2212"}</b
                >
              </button>
              ${y?l`<label class="gapAmount"
                    >${t("Fehlt","Missing")} · ${t("max.","max.")}
                    ${this.num(M/4)}
                    <input
                      inputmode="decimal"
                      aria-label=${t("Fehlmenge","Missing units")+" \xB7 "+J+" \xB7 "+u}
                      .value=${y.amount}
                      @input=${v=>{y.amount=v.target.value,this.err=""}}
                    />
                  </label>`:c}
            </div>`]});return{time:u,rows:f}}).filter(u=>u.rows.length);return l`<p>
        Box ${i.box} · ${this.date(i.start,!0)} – ${this.date(i.end,!0)}
      </p>
      ${this.write?l`
            <div class="gapCalendar">
              ${a.length>7?l`<div class="gapWeeks">
                    ${Array.from({length:a.length/7},(u,m)=>l` <button
                          type="button"
                          aria-pressed=${m===o}
                          @click=${()=>h(7*m)}
                        >
                          ${t("Woche","Week")} ${m+1}
                          ${[...p,...this.draft].some(f=>Math.floor(a.indexOf(f.date)/7)===m)?" \u2022":""}
                        </button>`)}
                  </div>`:c}
              <div class="gapDays">
                ${a.slice(o*7,o*7+7).map((u,m)=>{let f=this.draft.filter(b=>b.date===u).length+p.filter(b=>b.date===u).length;return l`<button
                    type="button"
                    aria-pressed=${u===r}
                    aria-label=${this.date(u,!0)+(f?" \xB7 "+f+(f===1?t(" Hinweis"," issue"):t(" Hinweise"," issues")):"")}
                    @click=${()=>h(o*7+m)}
                  >
                    ${this.days[d(u)]}<small>${this.date(u)}</small>
                    ${f?l`<b>${f}</b>`:c}
                  </button>`})}
              </div>
            </div>
            <p class="sub">
              ${t("Mit \u2212 die geplante Menge als fehlend markieren. Teilmengen kannst du direkt \xE4ndern. Mit + nimmst du die Auswahl zur\xFCck.","Tap \u2212 to mark the scheduled quantity missing. Edit partial amounts directly. Tap + to undo.")}
            </p>
            ${V(r,l`${g.map(({time:u,rows:m})=>l`<h3 class="gapTime">${u}</h3>
                    ${m}`)}`)}
            ${g.length?c:l`<p>
                  ${t("F\xFCr diesen Tag sind keine festen Mengen eingeplant.","No fixed quantities scheduled for this day.")}
                </p>`}
            <p class="sub">
              ${i.start===e.start?t("Die markierten Mengen werden beim Bef\xFCllen ausgelassen. Der Wochenplan bleibt gleich.","Marked amounts are skipped at fill time. The weekly schedule stays the same."):t("Die Auswahl folgt dem aktuellen Plan. Fr\xFChere Buchungen bleiben unver\xE4ndert.","Based on the current schedule. Previous bookings stay unchanged.")}
            </p>
            <label class="inline"
              ><input
                type="checkbox"
                .checked=${this.addNote}
                @change=${u=>this.addNote=u.target.checked}
              />
              ${t("Hinweis ohne Fehlmenge hinzuf\xFCgen","Add a note without a quantity")}
            </label>
            ${this.addNote?l`
                  ${this.select(t("Zeitraum","Period"),"date",[["",t("Gesamte Box","Entire box")],...a.map(u=>[u,this.date(u,!0)])],"")}
                  <div class="fields">
                    ${this.select(t("Pr\xE4parat","Item"),"name",[["",t("Allgemein","General")],...e.rows.map(u=>[u.name,u.name])],"")}
                    ${this.select(t("Tageszeit","Time"),"slot",[[-1,"\u2013"],...this.times.map((u,m)=>[m,u])],-1)}
                  </div>
                  ${this.field(t("Notiz (optional)","Note (optional)"),"note","","text",!1,200)}
                `:c}
          `:c}
      ${p.length?l`<h3>${t("Offene Hinweise","Open issues")}</h3>
            ${this.gapList(e,i)}`:c}
      ${!this.write&&!p.length?l`<p>${t("Keine offenen Hinweise.","No open issues.")}</p>`:c}`}overview(e){let t=this.t,i=e.rows.filter(p=>p.deadline&&!p.order),a=e.rows.filter(p=>p.order),o=e.rows.filter(p=>p.months),r=e.rows.filter(p=>p.expiry.length),d=(p,g,u)=>l`<button class="stat" @click=${()=>this.nav(u)}>
        <b>${p}</b>${g}
      </button>`,h=(p,g,u,m=!0)=>g.length?l`<section class=${m?"warn":"stock"}>
            <h2>${p}</h2>
            ${g.map(f=>l`<button class="row item" @click=${()=>this.open("details",f)}><strong>${f.name}</strong><span class=${f.late?"danger":"amber"}>${u(f)}</span></button>`)}
          </section>`:c;return l`<div class="stats">
        ${d(e.rows.length,t("Pr\xE4parate","Items"),1)}${d(i.length,t("Nachbestellen","Reorder"),2)}${d(a.length,t("Bestellt","Ordered"),2)}${d(e.missing.length,t("Zu pr\xFCfen","Check"),2)}
      </div>
      <div class="layout">
        <div>
          <div class="topline">
            <button
              class="datebutton"
              @click=${()=>this.write&&this.open("rotation")}
            >
              ${x("calendar")}<span
                ><small>${t("N\xE4chste Bef\xFCllung","Next fill")}</small
                >${this.date(e.sunday,!0)}</span
              >${this.write?x("edit"):c}
            </button>
          </div>
          <div class="boxes">
            ${e.periods.map((p,g)=>this.boxTile(e,p,g))}
          </div>
          ${e.gaps.length?l`<section class="warn issue">
                  <h2>${t("Unvollst\xE4ndige Boxen","Incomplete boxes")}</h2>
                  ${this.gapList(e)}
                </section>`:c}
          <button
            class="primary"
            ?disabled=${!e.rows.some(p=>p.slots)}
            @click=${()=>this.open("fill_demo")}
          >
            ${x("list")} ${t("Bef\xFCllung pr\xFCfen","Review fill")}
          </button>
          ${h(t("Nachbestellen","Reorder"),i,p=>p.count===0?t("Vorrat fehlt","Insufficient"):t("bis ","by ")+this.date(p.deadline))}
          ${h(t("Offene Bestellungen","Pending orders"),a,p=>this.num(p.order.q/4)+" \xB7 "+(p.late?t("F\xE4llig ","Due "):"")+this.date(p.order.due),!1)}
          ${h(t("Verfallsdatum pr\xFCfen","Check expiry"),r,p=>this.date(p.expiry.map(g=>g.end).sort()[0],!0))}
          ${h(t("\xDCberpr\xFCfung","Review"),o,p=>p.due?this.date(p.due,!0):t("Start offen","Start missing"),!1)}
        </div>
        <div>
          <section class="stock">
            <div class="between">
              <h2>${t("Vorrat au\xDFerhalb der Boxen","Stock outside boxes")}</h2>
              <button class="chip" @click=${()=>this.nav(2)}>
                ${t("Alle","All")} ›
              </button>
            </div>
            ${e.rows.slice(0,6).map(p=>this.item(p))}
            ${e.rows.length?c:l`<p class="empty">${t("Noch keine Pr\xE4parate.","No items yet.")}</p>`}
          </section>
          ${this.write?l`<button class="outline" @click=${()=>this.open(e.rows.length?"deliver_demo":"save_demo")}>${x("plus")} ${e.rows.length?t("Lieferung eintragen","Record delivery"):t("Pr\xE4parat hinzuf\xFCgen","Add item")}</button>`:c}
          <button class="outline" @click=${()=>this.open("overview")}>
            ${t("Medikamentenplan ansehen","View schedule")}
          </button>
          ${e.entries.length?l`<button class="recent" @click=${()=>this.nav(3)}>
                  ${x("history")}<span
                    ><small>${t("Letzte \xC4nderung","Last change")}</small
                    >${this.historyTitle(e.entries[0].title)}</span
                  >
                </button>`:c}
        </div>
      </div>`}list(e,t){let i=this.t,a=e.rows.filter(o=>(o.name+" "+o.ingredient).toLowerCase().includes(this.filter.toLowerCase()));return(t||e.options.sort==="name")&&a.sort((o,r)=>o.name.localeCompare(r.name,U(this.hass))),l`<section class="stock">
      <div class="between">
        <h2>${this.tabs[this.page]}</h2>
        ${this.write?l`<button class="chip" ?disabled=${!t&&!e.rows.length} @click=${()=>this.open(t?"save_demo":"deliver_demo")}>${x("plus")} ${t?i("Neu","Add"):i("Lieferung","Delivery")}</button>`:c}
      </div>
      <input
        type="search"
        placeholder=${i("Name oder Wirkstoff suchen","Search name or ingredient")}
        .value=${this.filter}
        @input=${o=>this.filter=o.target.value}
      />
      ${a.map(o=>this.item(o,t))}
      ${a.length?c:l`<p class="empty">${i("Keine Eintr\xE4ge","No items")}</p>`}
    </section>`}settings(e){let t=this.t,i=e.options,a=(o,r,d)=>l`<button
        class=${o==="delete_plan"?"row item danger":"row item"}
        @click=${()=>this.open(o,void 0,o==="delete_plan"?e.plans.findIndex(h=>h.id===e.id):0)}
      >
        <span><strong>${r}</strong><small>${d}</small></span
        >›
      </button>`;return l`<section class="stock">
        <h2>${t("Plan verwalten","Manage plan")}</h2>
        ${this.languagePicker()}
        ${this.admin?a("settings",t("Person und Plan","Person and plan"),i.person||i.name):c}
        ${this.write?a("rotation",t("Boxen und Bef\xFClltag","Boxes and fill day"),e.boxes+" \xD7 "+e.duration+t(" Tage"," days")+" \xB7 "+this.date(e.sunday,!0)):c}
        ${this.admin?l`${a("notify",t("Benachrichtigungen","Notifications"),i.target==="off"?t("Aus","Off"):i.time+" \xB7 "+(1+i.others.length)+t(" Ziele"," targets"))}
              ${a("access",t("Zugriff und Sensoren","Access and sensors"),t("Freigaben f\xFCr Home Assistant","Home Assistant permissions"))}
              ${a("export",t("Backup exportieren","Export backup"),t("Plan, Bestand und Verlauf als JSON","Schedule, inventory and history as JSON"))}
              ${a("create",t("Neuer Plan oder Wiederherstellung","New plan or restore"),t("Leer, Beispieldaten, Import oder Backup","Empty, examples, import or backup"))}
              ${a("archive",t("Plan archivieren","Archive plan"),t("Freigaben und Erinnerungen deaktivieren","Disable sharing and reminders"))}
              ${a("delete_plan",t("Plan l\xF6schen","Delete plan"),t("Plan, Bestand und Verlauf endg\xFCltig entfernen","Permanently remove plan, stock and history"))}`:c}
      </section>
      ${this.admin?l`<section class="stock">
              <h2>${t("Alle Pl\xE4ne","All plans")}</h2>
              ${this.directory(e)}
            </section>`:c}`}directory(e){let t=this.t;return e.plans.map((i,a)=>l`<div class="row planRow">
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
            @click=${()=>this.open("delete_plan",void 0,a)}>${t("L\xF6schen","Delete")}</button>`:c}
        </div>`)}field(e,t,i="",a="text",o=!1,r=60){return l`<label
      >${e}<input
        name=${t}
        .value=${String(i??"")}
        type=${a}
        ?required=${o}
        maxlength=${r}
    /></label>`}check(e,t,i=!1){return l`<label class="inline"
      ><input name=${t} type="checkbox" .checked=${i} />${e}</label
    >`}select(e,t,i,a){return l`<label
      >${e}<select name=${t}>
        ${i.map(([o,r])=>l`<option value=${o} .selected=${o===a}>${r}</option>`)}
      </select></label
    >`}adminForm(e){let t=this.t,i=e.options,a=this.field,o=this.check;switch(this.op){case"create":return l`${a(t("Planname","Plan name"),"name","","text",!0,50)}
          <label
            >${t("Vorlage","Source")}<select
              name="mode"
              @change=${r=>this.mode=r.target.value}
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
                  </p>`:c}`;case"settings":return l`${a(t("Planname","Plan name"),"name",i.name,"text",!0,50)}
          ${a(t("Person","Person"),"person",i.person)}
          <label
            >${t("Profilbild","Photo")}<input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              name="image"
          /></label>
          ${i.photo?o(t("Profilbild entfernen","Remove photo"),"remove"):c}
          ${o(t("Beim Start \xF6ffnen","Open by default"),"default",e.id===e.default)}
          ${this.select(t("Sortierung","Sort"),"sort",[["stock",t("Reichweite","Coverage")],["name","Name"]],i.sort)}
          ${a(t("Bestellvorlauf f\xFCr neue Pr\xE4parate in Tagen","Default reorder lead in days"),"lead",i.lead,"number",!0)}`;case"rotation":return l`<div class="fields">
            ${this.select(t("Anzahl Boxen","Boxes"),"boxes",Array.from({length:6},(r,d)=>[d+1,d+1]),e.boxes)}
            ${this.select(t("Wochen je Box","Weeks per box"),"weeks",[1,2,3,4].map(r=>[r,r]),e.duration/7)}
          </div>
          ${a(t("N\xE4chste Box (Nummer)","Next box number"),"box",e.box,"number",!0)}
          ${a(t("N\xE4chster Bef\xFClltag","Next fill day"),"date",e.sunday,"date",!0)}
          <p>
            ${t("Die gew\xE4hlte Box beginnt am Folgetag zuz\xFCglich der Zeit f\xFCr die \xFCbrigen Boxen. Der Termin wiederholt sich nach jeder gebuchten Box. Bereits gebuchter Vorrat bleibt unver\xE4ndert.","Coverage begins the next day plus the duration of all other boxes. Each booking advances the date by one period. Past deductions are unchanged.")}
          </p>
          <p class="blue" id="rotationPreview"></p>`;case"access":return l`<p>
            ${t("Administratoren sehen alle Pl\xE4ne. Bearbeiter k\xF6nnen auch Pr\xE4parate l\xF6schen und Buchungen zur\xFCcknehmen.","Admins see all plans. Editors can also delete items and undo bookings.")}
          </p>
          ${e.users.map(r=>this.select(r.name,"role"+r.id,[["",t("Kein Zugriff","No access")],["read",t("Lesen","View")],["edit",t("Bearbeiten","Edit")]],i.access[r.id]||""))}
          ${o(t("HA-Sensoren und Ereignisse aktivieren","Enable HA sensors and events"),"sensors",i.sensors)}
          <p class="sub">
            ${t("HA kann Werte au\xDFerhalb dieser Freigaben anzeigen und im Verlauf speichern. Keine Namen oder Dosierungen. Beim Abschalten bleibt der bisherige HA-Verlauf erhalten.","HA can expose these values outside plan permissions and keep history after disabling. Names and doses are omitted.")}
          </p>
          <p>${t("Plan-ID","Plan ID")} · ${e.id}</p>
          ${i.sensors?e.rows.map(r=>l`<small class="row">${r.name} · ${r.uid.slice(0,8)}</small>`):c}`;case"notify":return l`<p>
            ${t("Eine Sammelmeldung pro Tag und Ziel, sobald eine Aufgabe offen ist. Kein Ziel bedeutet aus.","One summary per day and destination if tasks are due. Leave all unchecked to disable.")}
          </p>
          ${[...new Set([...e.targets,...[i.target,...i.others].filter(r=>r!=="off")])].map(r=>l`<div class="between">
                ${o(r==="ha"?t("Home Assistant \xB7 Glocke","Home Assistant \xB7 bell"):r.replace("mobile_app_","").replaceAll("_"," "),"channel_"+r,[i.target,...i.others].includes(r))}
                <button
                  type="button"
                  class="chip"
                  ?disabled=${this.busy||!e.targets.includes(r)}
                  @click=${()=>this.test(r)}
                >
                  Test
                </button>
              </div>`)}
          <small class="sub"
            >${t("Die Glocke kann f\xFCr andere HA-Benutzer sichtbar sein.","The bell may be visible to other HA users.")}</small
          >
          ${this.feedback?l`<p class="notice">${this.feedback}</p>`:c}
          <div class="fields">
            ${a(t("T\xE4glich ab","Daily from"),"time",i.time,"time",!0)}
            ${this.select(t("Meldungssprache","Notification language"),"language",[["de","Deutsch"],["en","English"]],i.language)}
          </div>
          ${o(t("Nachbestellen, Liefertermine und Verfall","Reorders, deliveries and expiry"),"refill",i.refill)}
          ${o(t("Pr\xFCftermine","Reviews"),"appointments",i.appointments)}
          ${o(t("F\xE4llige und unvollst\xE4ndige Boxen","Due and incomplete boxes"),"boxes",i.boxes)}`;case"export":return l`<p>
          ${t("Diese JSON-Datei enth\xE4lt private Daten einschlie\xDFlich Profilbild und Verlauf im Klartext. Bitte gesch\xFCtzt ablegen.","This JSON file contains private data including photo and history in plain text. Keep it private.")}
        </p>`;case"delete_plan":{let r=e.plans[this.index];return l`<p><strong>${r.name}</strong> · ${r.count} ${t("Pr\xE4parate","items")}</p>
          <p>${t("Der Plan wird mit Bestand, Verlauf, Freigaben und Erinnerungen dauerhaft gel\xF6scht. Das l\xE4sst sich nicht r\xFCckg\xE4ngig machen. Exporte, Backups und HA-Verlaufsdaten bleiben erhalten.","Permanently deletes this plan, inventory, history, sharing and reminders. This cannot be undone. Exports, backups and HA history are retained.")}</p>
          ${a(t("Zur Best\xE4tigung den Plannamen eingeben","Type the plan name to confirm"),"confirm","","text",!0,50)}`}case"archive":return l`<p>
          ${i.name} ·
          ${t("Best\xE4nde und Verlauf bleiben gespeichert. Freigaben, Sensoren und Erinnerungen werden deaktiviert.","Stock and history are retained. Sharing, sensors and reminders are disabled.")}
        </p>`}return c}editor(e,t){let i=this.t,a=this.field,o=this.check;return l`<div class="fields">
        ${a("Name","name",t?.name,"text",!0)}
        ${a(i("Wirkstoff","Ingredient"),"ingredient",t?.ingredient,"text",!1,80)}
        ${a(i("St\xE4rke","Strength"),"strength",t?.strength,"text",!1,30)}
        ${a(i("Form","Form"),"form",t?.form??i("Tablette","Tablet"),"text",!0,30)}
        ${a(i("St\xFCck je Packung","Pack size"),"pack",t?.pack,"number")}
        ${a(i("Vorlauf in Tagen","Lead days"),"lead",t?.lead??e.options.lead,"number",!0)}
      </div>
      ${!t||t.unset?l`${a(i("Gesamtbestand inkl. Lieferungen (optional)","Total stock including deliveries (optional)"),"amount")}${t?.qty?l`<p>${this.stock(t)}</p>`:c}`:l`<p>${this.stock(t)}</p>`}
      <label class="inline"
        ><input
          type="checkbox"
          .checked=${this.prn}
          @change=${r=>this.prn=r.target.checked}
        />${i("Nur bei Bedarf","As needed only")}</label
      >
      <div ?hidden=${this.prn}>
        <div class="dose">
          <span></span>${this.times.map(r=>l`<span>${r}</span>`)}
          ${this.days.map((r,d)=>l`<b>${r}</b>${this.times.map((h,p)=>l`<input inputmode="decimal" aria-label=${r+" "+h} name=${"d"+d+p} .value=${this.num((t?.slots?.[d][p]??0)/4)} />`)}`)}
        </div>
        <button
          type="button"
          class="outline"
          @click=${()=>{let r=this.dlg.querySelectorAll(".dose input");r.forEach((d,h)=>d.value=r[h%4].value)}}
        >
          ${i("Montag auf alle Tage \xFCbertragen","Copy Monday to all days")}
        </button>
        ${o(i("Zus\xE4tzlich bei Bedarf","Also as needed"),"extra",!!t?.extra)}
      </div>
      <details>
        <summary>${i("Hinweise und Pr\xFCftermin","Notes and review")}</summary>
        ${a(i("Hinweise","Notes"),"note",t?.note,"text",!1,400)}
        <div class="fields">
          ${a(i("Startdatum","Start date"),"since",t?.since,"date")}${a(i("Pr\xFCfung nach Monaten","Review after months"),"months",t?.months,"number")}
        </div>
      </details>
      ${t?l`<button class="flat danger" type="button" @click=${()=>this.open("delete_demo",t)}>${i("Pr\xE4parat l\xF6schen","Delete item")}</button>`:c}`}details(e){let t=this.t,i=(a,o)=>this.write?l`<button
            class="outline"
            type="button"
            @click=${()=>this.open(a,e)}
          >
            ${o}
          </button>`:c;return l`<p>
        ${[e.ingredient,e.strength,e.form].filter(Boolean).join(" \xB7 ")}
      </p>
      <div class="balance between">
        <b>${this.stock(e)}</b><span>${this.status(e)}</span>
      </div>
      <p>${e.note}</p>
      ${e.pause?l`<p>${t("Pause","Paused")} · ${e.pause.map(a=>this.date(a,!0)).join(" \u2013 ")}</p>`:c}
      ${e.order?l`<p class="amber">${t("Bestellt","Ordered")} · ${this.num(e.order.q/4)} · ${this.date(e.order.due,!0)}</p>`:c}
      ${(e.lots||[]).map((a,o)=>l`<div class="row"><span>${this.num(a.q/4)} · ${t("Verfall","Expiry")} ${this.date(a.end,!0)}</span>${this.write?l`<button type="button" class="chip" @click=${()=>this.open("discard",e,o)}>${t("Entfernen","Remove")}</button>`:c}</div>`)}
      ${i("deliver_demo",t("Lieferung eintragen","Record delivery"))}
      ${e.order?i("cancel_order",t("Bestellung stornieren","Cancel order")):i("order",t("Als bestellt markieren","Mark as ordered"))}
      ${(!e.slots||e.extra)&&!e.unset&&!e.paused?i("withdraw",t("Bedarf entnehmen","Withdraw as needed")):c}
      ${i("correct_demo",t("Bestand korrigieren","Correct stock"))}
      ${i("save_demo",t("Pr\xE4parat bearbeiten","Edit item"))}
      ${i("pause",e.pause?t("Pause \xE4ndern","Edit pause"):t("Pause eintragen","Schedule pause"))}
      ${e.pause?i("resume",t("Pause aufheben","Remove pause")):c}`}table(e){let t=this.op==="fill_demo",i=this.t,a=t?e.duration:7,o=Array.from({length:a},(r,d)=>t?this.date(L(e.start,d)):this.days[d]);return l`${t?l`<p>Box ${e.box} · ${this.date(e.start,!0)} – ${this.date(e.end,!0)}</p>
              <p class="sub">
                ${i("Bucht den gesamten Zeitraum. Pausen sind eingerechnet. Bedarf wird separat entnommen.","Books the full period including pauses. As-needed withdrawals are separate.")}
              </p>`:l`<p>
              ${i("Wochenplan vor Abzug von Pausen. Importierte Angaben mit der Vorlage vergleichen.","Weekly schedule before pauses. Compare imported entries with the original.")}
            </p>`}
      <div class="switches dates">
        ${o.map((r,d)=>l`<button type="button" aria-pressed=${this.period===d} @click=${()=>this.period=d}>${r}</button>`)}
      </div>
      <div class="overview head">
        <span>${i("Pr\xE4parat","Item")}</span
        >${this.times.map(r=>l`<span>${r}</span>`)}
      </div>
      ${e.rows.map(r=>{let d=t?r.upcoming:r.slots;return l`<div class="overview">
          <span
            ><strong>${r.name}</strong
            ><small>${r.strength}</small>
            ${r.review?l`<small class="amber">${i("Entwurf","Draft")}</small>`:c}</span
          >
          ${d?d[this.period].map(h=>l`<b>${h?this.num(h/4):"\xB7"}</b>`):l`<span class="wide">${i("Bei Bedarf","As needed")}</span>`}
          <span class="annot"
            >${t&&d?i("Gesamt ","Total ")+this.num(r.cost)+" \xB7 "+this.stock(r):""}
            ${r.pause?" \xB7 "+i("Pause ","Paused ")+r.pause.join(" \u2013 "):""}
            ${r.extra?i("Zus\xE4tzlich bei Bedarf","Also as needed"):""}
            ${r.note}</span
          >
        </div>`})}
      ${t&&e.gaps.some(r=>r.pending)?l`<section class="warn">
              <h2>${i("Unvollst\xE4ndig","Incomplete")}</h2>
              ${e.gaps.filter(r=>r.pending).map(r=>l`<p>${this.issue(r)}</p>`)}
              <p>
                ${i("Eingetragene Fehlmengen sind bereits abgezogen. Reine Notizen \xE4ndern die Buchung nicht.","Missing units are already excluded. Notes alone do not change the deduction.")}
              </p>
            </section>`:c}
      ${t&&e.missing.length?l`<p class="error">${i("Plan oder g\xFCltigen Vorrat pr\xFCfen","Check schedule or valid stock")} · ${e.missing.join(", ")}</p>`:c}`}form(e){let t=this.t,i=this.row,a=this.field;switch(this.op){case"gap":return this.gapForm(e);case"resolve":{let o=e.gaps[this.index];return l`<p>Box ${o.box} · ${this.issue(o)}</p>
          ${o.pending?l`<p>${t("Beim Entfernen einer Fehlmenge wird wieder die volle Planmenge f\xFCr die Buchung vorgesehen.","Removing a shortage restores the full scheduled quantity for booking.")}</p>`:o.q&&this.write?this.check(t("Jetzt vom Vorrat abziehen","Deduct from stock now")+" \xB7 "+this.num(o.q/4),"deduct"):c}
          <p class="sub">
            ${t("Ohne Abbuchung wird nur der Hinweis geschlossen.","Without a deduction only the note is closed.")}
          </p>`}case"details":return this.details(i);case"save_demo":return this.editor(e,this.row);case"accept_import":case"overview":case"fill_demo":return this.table(e);case"deliver_demo":return l`<label
            >${t("Pr\xE4parat","Item")}<select
              name="name"
              @change=${o=>{this.row=e.rows.find(r=>r.name===o.target.value)}}
            >
              ${[...e.rows].sort((o,r)=>o.name.localeCompare(r.name,U(this.hass))).map(o=>l`<option value=${o.name} .selected=${o===i}>${o.name} · ${o.strength} · ${this.stock(o)}</option>`)}
            </select></label
          >
          ${V(i.name,l`${a(t("Liefermenge in St\xFCck","Delivered units"),"amount",i.order?i.order.q/4:"","text",!0)}
            ${i.pack?l`<button type="button" class="chip" @click=${()=>this.dlg.querySelector("[name=amount]").value=String(i.pack)}>+ ${t("Eine Packung einsetzen","Use one pack")} · ${i.pack}</button>`:c}
            ${i.unset?l`${a(t("Bestand vor der ersten Lieferung","Stock before the first delivery"),"prior")}
                    <p class="sub">
                      ${t("Leer lassen, wenn unbekannt. Fr\xFChere Lieferungen z\xE4hlen mit.","Leave blank if unknown. Earlier deliveries are included.")}
                    </p>`:c}
            ${a(t("Verfallsdatum (optional)","Expiry (optional)"),"expiry","","date")}
            ${i.order?this.check(t("Offene Bestellung verrechnen","Apply to pending order"),"against",!0):c}`)}`;case"order":return l`${a(t("Bestellte St\xFCckzahl","Ordered units"),"amount",i.pack,"text",!0)}
        ${a(t("Lieferung pr\xFCfen ab","Follow up from"),"due",L(e.today,3),"date",!0)}`;case"correct_demo":return l`${a(t("Gez\xE4hlter Gesamtbestand","Counted total"),"amount",i.unset?"":i.qty,"text",!0)}${a(t("Grund","Reason"),"reason")}
          <p>
            ${t("Datierte Packungen bleiben enthalten. Entferne verbrauchte Packungen zuvor einzeln.","Dated lots are included. Remove depleted lots first.")}
          </p>`;case"withdraw":return l`${a(t("Entnommene St\xFCckzahl","Units taken"),"amount","","text",!0)}`;case"pause":return l`${a(t("Von","From"),"start",i.pause?.[0]||e.today,"date",!0)}
          ${a(t("Bis einschlie\xDFlich","Through"),"end",i.pause?.[1]||e.today,"date",!0)}
          <p>
            ${t("Gilt f\xFCr k\xFCnftige Buchungen. Bereits vorbereitete Boxen separat pr\xFCfen.","For future bookings. Check prepared boxes separately.")}
          </p>`;case"discard":return l`<p>
          ${this.num(i.lots[this.index].q/4)} · ${this.date(i.lots[this.index].end,!0)}
        </p>`;case"undo_demo":return l`<p>${this.historyTitle(e.entries[0].title)}</p>
          <p>${this.historyNote(e.entries[0])}</p>`;case"delete_demo":case"cancel_order":case"resume":return l`<p>${i.name} · ${this.stock(i)}</p>`;default:return this.adminForm(e)}}async test(e){this.busy=!0,this.err=this.feedback="";try{await Z(this.hass,"test",this.s.id,{target:e}),this.feedback=this.t("Testnachricht \xFCbergeben.","Test sent.")}catch{this.err=this.t("Test fehlgeschlagen.","Test failed.")}finally{this.busy=!1}}async run(e,t={},i=this.s.id){let a=this.s,o=this.t;this.busy=!0;try{let r=await Z(this.hass,e,i,{...t,revision:a.revision,version:a.version});if(e==="export"){let d=document.createElement("a");d.href=URL.createObjectURL(new Blob([JSON.stringify(r)],{type:"application/json"})),d.download="medication-plan-"+a.today+".json",d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e4)}else this.s=r;this.close(),["create","archive","restore","delete_plan"].includes(e)&&this.nav(0),this.notice=e==="export"?o("Backup erstellt.","Backup created."):e==="delete_plan"?o("Plan gel\xF6scht.","Plan deleted."):o("Gespeichert.","Saved."),this.scrollTop=0}catch(r){r.code==="conflict"||r.code==="unauthorized"||r.message?.includes("anderen Fenster")?(this.close(),this.busy=!1,await this.load(i),this.err=o("\xC4nderung verworfen. Aktuelle Daten geladen.","Change rejected. Latest data loaded.")):this.err=r.code==="invalid_input"&&r.message?r.message:o("Speichern fehlgeschlagen.","Could not save changes.")}finally{this.busy=!1}}async submit(e){if(e.preventDefault(),this.busy||!this.op||this.readonlyDialog)return;let t=new FormData(e.target),i=h=>String(t.get(h)??"").trim(),a=this.s,o=this.row,r=this.op,d=this.t;this.err="",this.busy=!0;try{let h={name:o?.name,index:this.index,week:a.start};if(r==="gap"){let p=a.periods[this.index],g=this.draft.map(({date:u,name:m,slot:f,amount:b,max:$})=>{let k=b.trim().replace(",","."),z=Number(k)*4;if(!/^\d+([.]\d{1,2})?$/.test(k)||!Number.isInteger(z)||z<=0||z>$)throw this.period=(Date.parse(u)-Date.parse(p.start))/864e5,Error([this.date(u),m,this.times[f],d("Viertelschritte bis ","Quarter units up to ")+this.num($/4)].join(" \xB7 "));return{date:u,name:m,slot:f,amount:k}});if(this.addNote&&g.push({date:i("date"),name:i("name"),slot:+i("slot"),note:i("note")}),!g.length)return;h={start:p.start,items:g}}else if(r==="delete_plan"){let p=a.plans[this.index];if(i("confirm")!==p.name)throw Error(d("Der Planname stimmt nicht \xFCberein.","The plan name does not match."));await this.run(r,{confirm:p.name},p.id);return}else if(r==="resolve")h={index:this.index,deduct:t.has("deduct")};else if(r==="create"){if(h={name:i("name"),mode:this.mode},t.has("file")){let p=t.get("file");if(p.size>12e6)throw Error("Max. 12 MB");let g=JSON.parse(await p.text());if(this.mode==="backup")h.backup=g;else if(["medication-plan-v1","medication-test-v1"].includes(g.format))h.rows=g.rows;else throw Error(d("Falsches Importformat.","Wrong format."))}}else if(["settings","access","notify"].includes(r)){if(h={...a.options},r==="settings"){let p=t.get("image");Object.assign(h,{name:i("name"),person:i("person"),sort:i("sort"),lead:+i("lead"),default:t.has("default"),photo:t.has("remove")?"":p?.size?await nt(p):h.photo})}if(r==="access"){h.access={},h.sensors=t.has("sensors");for(let p of a.users)i("role"+p.id)&&(h.access[p.id]=i("role"+p.id))}if(r==="notify"){let p=Array.from(t.keys()).filter(g=>g.startsWith("channel_")).map(g=>g.slice(8));Object.assign(h,{target:p.shift()||"off",others:p,time:i("time"),language:i("language"),refill:t.has("refill"),boxes:t.has("boxes"),appointments:t.has("appointments")})}}else if(r==="rotation")h={date:i("date"),weeks:+i("weeks"),boxes:+i("boxes"),box:+i("box")};else if(r==="save_demo"){let p=this.prn?null:this.days.map((g,u)=>this.times.map((m,f)=>{let b=i("d"+u+f).replace(",","."),$=Number(b)*4;if(!/^\d+([.]\d{1,2})?$/.test(b)||!Number.isInteger($)||$>400)throw Error(d("Bitte alle Felder in Viertelschritten ausf\xFCllen.","Use quarter units in all fields."));return $}));h={name:i("name"),original:o?.name,ingredient:i("ingredient"),strength:i("strength"),form:i("form"),pack:i("pack")?+i("pack"):null,lead:+i("lead"),amount:i("amount"),extra:t.has("extra"),note:i("note"),since:i("since"),months:i("months")?+i("months"):null,slots:p}}else{for(let p of["amount","prior","due","start","end","expiry","reason"])i(p)&&(h[p]=i(p));h.against=t.has("against")}await this.run(["notify","access"].includes(r)?"settings":r,h)}catch(h){this.err=h instanceof SyntaxError?d("Ung\xFCltige JSON-Datei.","Invalid JSON file."):h.message||d("Ung\xFCltige Eingabe.","Invalid input.")}finally{this.busy=!1}}get readonlyDialog(){return["overview","details"].includes(this.op)||!this.write}modalTitle(){let e=this.t;return{gap:e("Box bearbeiten","Box details"),resolve:e("Offener Hinweis","Open issue"),create:e("Neuer Plan","New plan"),order:e("Bestellen","Order"),cancel_order:e("Bestellung stornieren","Cancel order"),details:this.row?.name,settings:e("Person und Plan","Person and plan"),access:e("Zugriff und Sensoren","Access and sensors"),notify:e("Benachrichtigungen","Notifications"),export:e("Backup exportieren","Export backup"),rotation:e("Boxen und Bef\xFClltag","Boxes and fill day"),delete_plan:e("Plan l\xF6schen","Delete plan"),archive:e("Plan archivieren","Archive plan"),deliver_demo:e("Lieferung eintragen","Record delivery"),correct_demo:e("Bestand korrigieren","Correct stock"),fill_demo:e("Bef\xFCllung pr\xFCfen","Review fill"),overview:e("Medikamentenplan","Schedule"),save_demo:this.row?e("Pr\xE4parat bearbeiten","Edit item"):e("Pr\xE4parat hinzuf\xFCgen","Add item"),undo_demo:e("R\xFCckg\xE4ngig machen","Undo"),delete_demo:e("Pr\xE4parat l\xF6schen","Delete item"),accept_import:e("Import pr\xFCfen","Review import"),withdraw:e("Bedarf entnehmen","Withdraw as needed"),pause:e("Pause eintragen","Schedule pause"),resume:e("Pause aufheben","Remove pause"),discard:e("Packung entfernen","Remove lot")}[this.op]}rotationInfo(){if(this.op!=="rotation")return;let e=this.dlg.querySelector("form"),t=e.querySelector("input[name=box]"),i=new FormData(e),a=String(i.get("date"));t.min="1",t.max=String(i.get("boxes")),+t.value>+t.max&&(t.value=t.max),a&&(e.querySelector("#rotationPreview").textContent=this.t("Beginn der n\xE4chsten Box \xB7 ","Next box starts \xB7 ")+this.date(L(a,1+(Number(i.get("boxes"))-1)*7*Number(i.get("weeks"))),!0))}render(){let e=this.s,t=this.t,i=e?.options,a=e?.rows.filter(d=>d.review).length,o=this.tabs,r={gap:t("Speichern","Save")+(this.draft.length||this.addNote?" ("+(this.draft.length+Number(this.addNote))+")":""),delete_plan:t("Endg\xFCltig l\xF6schen","Delete permanently"),resolve:t("Erledigt","Resolve"),create:t("Plan anlegen","Create plan"),accept_import:t("Import \xFCbernehmen","Accept import"),deliver_demo:t("Lieferung buchen","Record delivery"),fill_demo:e?.gaps.some(d=>d.pending)?t("Unvollst\xE4ndig buchen","Book incomplete"):t("Bef\xFCllung buchen","Book fill"),export:t("Herunterladen","Download"),undo_demo:t("R\xFCckg\xE4ngig machen","Undo"),delete_demo:t("L\xF6schen","Delete"),archive:t("Archivieren","Archive"),withdraw:t("Entnahme buchen","Record withdrawal")}[this.op]||t("Speichern","Save");return l`<header>
        <div class="toolbar">
          ${this.narrow?l`<button class="menu flat" aria-label=${t("Men\xFC","Menu")} @click=${()=>this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}>${x("menu")}</button>`:c}
          <h1>${x("pill")} ${t("Medikamente","Medication")}</h1>
          ${e?.id&&this.admin?l`<button class="chip notify" @click=${()=>this.open("notify")}>${x("bell")} ${i.target==="off"?t("Aus","Off"):i.time}</button>`:c}
        </div>
      </header>
      <main>
        ${this.err&&!this.op?l`<p class="error" role="alert">${this.err}</p>
                <button @click=${()=>this.load()}>
                  ${t("Aktualisieren","Refresh")}
                </button>`:c}
        ${this.notice?l`<p class="notice" role="status">${this.notice}</p>`:c}
        ${e?e.id?l` <div class="navigation">
                    <div class="person">
                      ${i.photo?l`<img alt="" src=${i.photo} />`:l`<i>${(i.person||i.name).slice(0,1).toUpperCase()}</i>`}
                      <label class="picker"
                        >${i.person||t("Aktiver Plan","Active plan")}
                        ${this.write?"":t("\xB7 Leserechte","\xB7 Read only")}
                        <select
                          aria-label=${t("Aktiver Plan","Active plan")}
                          ?disabled=${this.busy}
                          @change=${d=>this.load(d.target.value)}
                        >
                          ${e.plans.filter(d=>!d.archived).map(d=>l`<option value=${d.id} .selected=${d.id===e.id}>${d.name}</option>`)}
                        </select></label
                      >
                    </div>
                    ${this.admin?l`<button class="chip" @click=${()=>this.open("create")}>${x("plus")} ${t("Neuer Plan","New plan")}</button>`:c}
                  </div>
                  <nav>
                    ${o.map((d,h)=>h===4&&!this.write?c:l`<button aria-current=${this.page===h?"page":"false"} @click=${()=>this.nav(h)}>${x(["calendar","pill","cart","history","gear"][h])}<span>${d}</span></button>`)}
                  </nav>
                  ${a&&this.page<3?l`<button class="review importcheck" @click=${()=>this.open(this.write?"accept_import":"overview")}>${t("Import pr\xFCfen","Review import")} · ${a} ${x("list")}</button>`:c}
                  ${this.page===0?this.overview(e):this.page<3?this.list(e,this.page===1):this.page===3?l`<section class="stock">
                              <h2>${o[3]}</h2>
                              ${e.entries.length?e.entries.map((d,h)=>l`<div class="entry">
                                          <small
                                            >${this.date(d.day,!0)}</small
                                          ><strong
                                            >${this.historyTitle(d.title)}</strong
                                          >
                                          <p>${this.historyNote(d)}</p>
                                          ${!h&&e.canUndo&&this.write?l`<button class="chip" @click=${()=>this.open("undo_demo")}>${x("reset")} ${t("R\xFCckg\xE4ngig machen","Undo")}</button>`:c}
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
                </section>`:c}
      </main>
      <dialog
        aria-labelledby="modal-title"
        @cancel=${d=>{d.preventDefault(),this.busy||this.close()}}
      >
        ${e&&this.op?V(this.op,l`<form
                  @submit=${this.submit}
                  @input=${()=>this.rotationInfo()}
                >
                  <h2 id="modal-title">${this.modalTitle()}</h2>
                  ${this.row&&!["details","deliver_demo"].includes(this.op)?l`<p>${this.row.name} · ${this.row.strength}</p>`:c}
                  ${this.form(e)}
                  ${this.err?l`<p class="error" role="alert">${this.err}</p>`:c}
                  <div class="actions">
                    <button
                      type="button"
                      class="flat"
                      ?disabled=${this.busy}
                      @click=${()=>this.close()}
                    >
                      ${this.readonlyDialog?t("Schlie\xDFen","Close"):t("Abbrechen","Cancel")}
                    </button>
                    ${this.readonlyDialog?c:l`<button
                            class=${["delete_demo","delete_plan","discard","archive"].includes(this.op)?"primary red":"primary"}
                            type="submit"
                            ?disabled=${this.busy||this.op==="gap"&&!this.draft.length&&!this.addNote||this.op==="fill_demo"&&e.missing.length>0}
                          >
                            ${r}
                          </button>`}
                  </div>
                </form>`):c}
      </dialog>`}};O.styles=Ne,O.properties={hass:{attribute:!1},narrow:{type:Boolean},s:{state:!0},page:{state:!0},op:{state:!0},busy:{state:!0},err:{state:!0},notice:{state:!0},filter:{state:!0},mode:{state:!0},row:{state:!0},period:{state:!0},draft:{state:!0},addNote:{state:!0},prn:{state:!0},feedback:{state:!0}};customElements.get("medication-manager-panel")||customElements.define("medication-manager-panel",O);var G=class extends P{constructor(){super(...arguments);this.timer=0;this.seq=0;this.error=!1;this.onLanguageChange=()=>this.requestUpdate()}setConfig(e){this.config=e,this.s=void 0,this.refresh()}getCardSize(){return 3}connectedCallback(){super.connectedCallback(),window.addEventListener("medication-manager-language",this.onLanguageChange),this.timer=window.setInterval(()=>this.refresh(),6e4),this.refresh()}disconnectedCallback(){clearInterval(this.timer),window.removeEventListener("medication-manager-language",this.onLanguageChange),this.seq++,super.disconnectedCallback()}updated(e){e.has("hass")&&e.get("hass")?.user?.id!==this.hass?.user?.id&&(this.s=void 0,this.refresh())}async refresh(){if(!this.hass||!this.config||!this.isConnected)return;let e=++this.seq;try{let t=await Z(this.hass,"read",this.config.plan||"");if(e!==this.seq)return;this.s=t.id&&(!this.config.plan||this.config.plan===t.id)?t:void 0,this.error=!this.s}catch{e===this.seq&&(this.s=void 0,this.error=!0)}}render(){let e=this.s,t=U(this.hass)==="en",i=t?"en-GB":"de-DE",a=this.localName==="medication-stock-card";return l`<ha-card
      ><div style="padding:18px;line-height:1.75;overflow-wrap:anywhere">
        ${e?l`<strong>${e.options.name}</strong> ${a?e.rows.slice(0,Math.max(1,Number(this.config?.limit)||5)).map(o=>l`<div>
                              ${o.name} · ${o.unset?"?":o.qty.toLocaleString(i)}
                              ${o.count===null?"":" \xB7 "+o.count+(t?o.count===1?" fill":" fills":o.count===1?" Bef\xFCllung":" Bef\xFCllungen")}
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
    >`}};G.properties={hass:{attribute:!1},s:{state:!0},config:{state:!0},error:{state:!0}};for(let n of["medication-summary-card","medication-stock-card"])if(!customElements.get(n)){customElements.define(n,class extends G{});let s=window;s.customCards=s.customCards||[],s.customCards.push({type:n,name:n.includes("summary")?"Medication Manager \xB7 Overview":"Medication Manager \xB7 Stock",preview:!0})}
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
