import{r as u,j as s,R as Y}from"./iframe-Dxr7CVIE.js";/* empty css                 */import{k as S}from"./marked.esm-B5D8JARp.js";import{N as J,L as Q}from"./constants-_pE4wszD.js";import{c as j}from"./cn-a2cGjBH1.js";import{c as Z,h as _,a as v,b as ee}from"./table-cell-sizing-quHNRlmD.js";import{S as ne}from"./source-basic-D4DJq6dG.js";import{u as te,a as I,aM as se,W as oe,aO as ae,aN as re}from"./store-Bol1yF43.js";import{T as ie}from"./Typography-BDZ11thx.js";import{C as le,a as ce}from"./code-block-xuK1xj6p.js";import{P as pe,a as me,b as de}from"./popover-C6G6wEpY.js";import{u as H}from"./useTranslation-C3Uqj-KE.js";import{C as ue}from"./chevron-right-DuzwYmJb.js";import{P as fe,T as d,b as he,c as ge,r as Ce,a as ke}from"./index-B5Rx_Qez.js";import{C as we,a as be,b as xe}from"./collapsible-BswOepKN.js";import{C as Ne}from"./chevron-down-Dq-eTG48.js";import{M as Te,r as ye}from"./index-DCR4fgT-.js";import{s as je}from"./aiAssistant.selectors-Cq61HDGw.js";function E({children:t}){const{t:n}=H("assistant"),[e,o]=u.useState(null),[i,a]=u.useState(!1);u.useEffect(()=>{e&&a(e.scrollHeight>e.clientHeight)},[t,e]),u.useEffect(()=>{if(!e||typeof ResizeObserver>"u")return;const p=new ResizeObserver(()=>a(e.scrollHeight>e.clientHeight));return p.observe(e),()=>p.disconnect()},[e]);const r=s.jsx("span",{ref:o,className:"pf-clamped-cell-text",children:t});return i?s.jsxs(pe,{children:[s.jsx(me,{asChild:!0,children:s.jsxs("button",{type:"button",title:n("markdownTable.viewDetails"),className:"pf-clamped-cell-trigger",children:[r,s.jsx("span",{className:"pf-clamped-cell-label",children:n("markdownTable.viewDetails")}),s.jsx(ue,{"aria-hidden":!0,className:"pf-clamped-cell-icon"})]})}),s.jsx(de,{align:"start",className:"pf-clamped-cell-popup",children:t})]}):r}E.__docgenInfo={description:`Markdown table cell content clamped to one line, so long notes don't turn
every row into a wall of text. When the text is actually cut off, the note
itself becomes the trigger that opens the full content in a popover.`,methods:[],displayName:"ClampedTableCell"};function Se(){return(t,n)=>{const e=String(n.value);if(!/<table\b/i.test(e))return;const o=fe.getFragmentParser(),i=l=>o.tokenizer.write(l,!1),a=l=>o.openElements.hasInTableScope(l),r=()=>a(d.TD)||a(d.TH)||a(d.CAPTION),p=l=>a(d.TABLE)&&(r()||Ae(l)),m=l=>{l.children.forEach((c,f)=>{c.type==="html"?i(c.value):c.type==="code"&&ve(c,e)&&p(c.value)?(l.children[f]={type:"html",value:c.value},i(c.value)):"children"in c&&m(c)})};m(t)}}function ve(t,n){const e=t.position?.start.offset;return e!==void 0&&!/^(?:`{3,}|~{3,})/.test(n.slice(e))}const Me=new Set([d.TABLE,d.CAPTION,d.COLGROUP,d.COL,d.TBODY,d.THEAD,d.TFOOT,d.TR,d.TD,d.TH]);function Ae(t){let n=!1;const e=a=>{Me.has(a.tagID)&&(n=!0)},o=()=>{},i=new he({},{onStartTag:e,onEndTag:e,onComment:o,onDoctype:o,onEof:o,onCharacter:o,onNullCharacter:o,onWhitespaceCharacter:o});return i.write(t,!1),n||i.state>ge.PLAINTEXT&&/<\/?[a-z][^<]*$/i.test(t)}function O({sections:t,renderBlock:n,components:e,defaultOpen:o}){const[i,a]=u.useState({}),r=u.useMemo(()=>({...e,h2:({children:l})=>s.jsx("span",{className:"pf-markdown-reply-section__title",children:l})}),[e]),p=(l,c)=>i[l]??c===o,m=l=>c=>a(f=>({...f,[l]:c}));return s.jsx(s.Fragment,{children:t.map(({heading:l,body:c},f)=>s.jsxs(we,{open:p(l,f),onOpenChange:m(l),children:[s.jsx("h2",{className:"pf-markdown-reply-section__heading",children:s.jsxs(be,{className:"pf-markdown-reply-section__trigger",children:[s.jsx(Ne,{"aria-hidden":!0,className:"pf-markdown-reply-section__chevron"}),n(l,r)]})}),s.jsx(xe,{className:"pf-markdown-reply-section__body",children:c.map(k=>n(k))})]},l))})}O.__docgenInfo={description:"A reply's `##` sections as collapsible blocks; closed, only the heading shows. Only the\nsection at `defaultOpen` is open by default, while streaming too. A click overrides that\ndefault for the life of the component.",methods:[],displayName:"ReplySections",props:{sections:{required:!0,tsType:{name:"Array",raw:'ReplyGroups["sections"]'},description:""},renderBlock:{required:!0,tsType:{name:"signature",type:"function",raw:"(index: number, components?: Partial<Components>) => ReactNode",signature:{arguments:[{type:{name:"number"},name:"index"},{type:{name:"Partial",elements:[{name:"Components"}],raw:"Partial<Components>"},name:"components"}],return:{name:"ReactNode"}}},description:""},components:{required:!0,tsType:{name:"Partial",elements:[{name:"Components"}],raw:"Partial<Components>"},description:""},defaultOpen:{required:!0,tsType:{name:"number"},description:"Position of the section that starts open; -1 for none."}}};function Ie(t){const n=S.lexer(t);if(n.some(a=>a.type!=="code"&&/^ {0,3}\[\^[^\]\s]+\]:/m.test(a.raw)))return[t];const o=n.map(a=>a.raw);if(!/<table\b/i.test(t))return o;const i=n.findIndex(a=>a.type==="html"||/<table\b/i.test(a.raw));return[...o.slice(0,i),o.slice(i).join("")]}function Le(t){const n=[],e=[];let o=!1;return t.forEach((i,a)=>{/^##[ \t]+\S[^\n]*\n*$/.test(i)?e.push({heading:a,body:[]}):(o||=i.includes("##")&&S.lexer(i).some(r=>r.type==="heading"&&r.depth===2&&r.text.trim()!==""),e.length?e[e.length-1].body.push(a):n.push(a))}),e.length&&!o?{preface:n,sections:e}:null}function Pe(t){return t.includes("]:")?S.lexer(t).filter(n=>n.type==="def"&&!n.tag.startsWith("^")):[]}function _e(t,n){const e=L(t);return n.filter(o=>e.includes(L(`[${o.tag}]`))).map(o=>o.raw.trim()).join(`
`)}function L(t){return t.toLowerCase().replace(/\s+/g," ").replace(/\[ /g,"[").replace(/ \]/g,"]")}function B(t){const n=Array.from(t.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)),o=Array.from(t.matchAll(/https?:\/\/[^\s|)]+/g)).map(i=>{const a=i[0],r=i.index||0,m=t.substring(Math.max(0,r-100),r).match(/[|]\s*([^|]+?)\s*;\s*$/),l=m?m[1].trim():a;return[i[0],l,a]});return[...n,...o]}function He(t){if(!t)return"plaintext";const n=t.match(/language-(\w+)/);return n?n[1]:"plaintext"}const P=u.createContext(new Set);function Ee(t){const e=y(t,"tbody").flatMap(r=>y(r,"tr")).map(r=>y(r,"td")),o=Math.max(0,...e.map(r=>r.length)),i=r=>e.every(p=>J.test(v(p[r]))),a=Array.from({length:o},(r,p)=>p).find(r=>!i(r));return new Set(e.flatMap(r=>r.filter((p,m)=>m!==a&&Oe(p))))}function y(t,n){return t?.children.flatMap(e=>e.type==="element"&&e.tagName===n?[e]:[])??[]}function Oe(t){return!_(t)&&v(t).length>=Q}const R={code:function({className:n,children:e,...o}){if(!o.node?.position?.start.line||o.node?.position?.start.line===o.node?.position?.end.line)return s.jsx("span",{className:j("pf-markdown-inline-code",n),...o,children:e});const a=He(n);return s.jsx(le,{className:n,children:s.jsx(ce,{code:e,language:a})})},pre:function({children:n}){return s.jsx(s.Fragment,{children:n})},u:function({children:n,...e}){return s.jsx("span",{className:"pf-markdown-underline",...e,children:n})},h1:function({children:n,...e}){return s.jsx("h1",{className:"pf-ai-markdown-heading-1",...e,children:n})},h2:function({children:n,...e}){return s.jsx("h2",{className:"pf-ai-markdown-heading-2",...e,children:n})},h3:function({children:n,...e}){return s.jsx("h3",{className:"pf-ai-markdown-heading-3",...e,children:n})},h4:function({children:n,...e}){return s.jsx("h4",{className:"pf-ai-markdown-heading-4",...e,children:n})},h5:function({children:n,...e}){return s.jsx("h5",{className:"pf-ai-markdown-heading-minor",...e,children:n})},h6:function({children:n,...e}){return s.jsx("h6",{className:"pf-ai-markdown-heading-minor",...e,children:n})},ul:function({children:n,...e}){return s.jsx("ul",{className:"pf-ai-markdown-list",...e,children:n})},a:function({href:n,children:e,...o}){return s.jsx("a",{href:n,className:"pf-ai-markdown-link",target:"_blank",rel:"noopener noreferrer",...o,children:e})},table:function({children:n,node:e,...o}){return s.jsx(P.Provider,{value:Ee(e),children:s.jsx("div",{className:"pf-markdown-table-scroll",children:s.jsx("table",{className:"pf-markdown-table",...o,children:n})})})},th:function({children:n,...e}){return s.jsx("th",{className:"pf-ai-markdown-heading-cell",...e,children:n})},td:function({children:n,node:e,...o}){const i=u.useContext(P);return s.jsx("td",{className:j("pf-markdown-cell",Z(v(e),_(e))),...o,children:i.has(e)?s.jsx(E,{children:n}):n})}},q=u.memo(function({content:n,definitions:e,components:o=R}){const i=B(n);let a=null;return i?.length>0&&(a=i.map((r,p)=>{const m=r[2],l=r[1];return s.jsx("div",{className:"pf-ai-markdown-source",children:s.jsx(ne,{href:m,name:l,description:l})},`${m}-${l}-${p?.toString()}`)})),s.jsxs("div",{className:"pf-ai-markdown-block",children:[s.jsx(Te,{remarkPlugins:[ye,ke,Se],rehypePlugins:[Ce,ee],components:o,children:e?`${e}

${n}`:n}),s.jsx("div",{className:"pf-ai-markdown-sources",children:a||null})]})},function(n,e){return n.content===e.content&&n.definitions===e.definitions});q.displayName="MemoizedMarkdownBlock";function z({spacing:t="default",children:n,id:e,className:o,measure:i,components:a=R,collapsibleSections:r,openSection:p,isStreaming:m}){const l=u.useId(),c=e??l,f=u.useMemo(()=>Ie(n),[n]),k=u.useMemo(()=>Pe(n),[n]),{t:D}=H("assistant"),M=te(),F=I(je),{isFeedbackSideSheetOpen:U}=I(se),C={[c]:[]},w=(h,b=a)=>{const x=f[h],W=B(x),G=new Set(C[c].map(T=>T[2])),V=W.filter(T=>!G.has(T[2]));C[c]=[...C[c],...V];const N=C[c],X=h===f.length-1,K=N?.length>0&&X;return s.jsxs(Y.Fragment,{children:[s.jsx(q,{content:x,definitions:_e(x,k),components:b}),K&&F===oe.enum.regulatory_agent&&!U&&s.jsx("div",{className:"pf-ai-markdown-all-sources",onClick:()=>{N?.length>0&&M(ae(N)),M(re(!0))},children:s.jsx(ie,{className:"pf-ai-markdown-sources-label",children:D("generatedIdea.showAllSourcesCitations")})})]},`${c}-block-${h}`)},g=r?Le(f):null,A=g&&p?g.sections.findIndex(({heading:h})=>f[h].toLowerCase().includes(p.toLowerCase())):-1,$=A===-1&&!!!(p&&m)?0:A;return s.jsx("div",{className:j("pf-markdown",o,t==="flush-start"&&"pf-ai-markdown--flush-start"),"data-measure":i,children:g?s.jsxs(s.Fragment,{children:[g.preface.map(h=>w(h)),s.jsx(O,{sections:g.sections,renderBlock:w,components:a,defaultOpen:$})]}):f.map((h,b)=>w(b))})}const Be=u.memo(z);Be.displayName="AiMarkdown";z.__docgenInfo={description:"",methods:[],displayName:"AiMarkdownComponent",props:{spacing:{required:!1,tsType:{name:"union",raw:'"default" | "flush-start"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"flush-start"'}]},description:"Align the first rich-text block with adjacent message content.",defaultValue:{value:'"default"',computed:!1}},children:{required:!0,tsType:{name:"string"},description:""},id:{required:!1,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},measure:{required:!1,tsType:{name:"union",raw:'PackageMarkdownProps["measure"]'},description:""},components:{required:!1,tsType:{name:"Partial",elements:[{name:"Components"}],raw:"Partial<Components>"},description:"",defaultValue:{value:`{
  code: function CodeComponent({ className, children, ...props }) {
    const isInline =
      !props.node?.position?.start.line ||
      props.node?.position?.start.line === props.node?.position?.end.line;

    if (isInline) {
      return (
        <span
          className={cn(
            "pf-markdown-inline-code",
            className,
          )}
          {...props}
        >
          {children}
        </span>
      );
    }

    const language = extractLanguage(className);

    return (
      <CodeBlock className={className}>
        <CodeBlockCode code={children as string} language={language} />
      </CodeBlock>
    );
  },
  pre: function PreComponent({ children }) {
    return <>{children}</>;
  },
  u: function UnderlineComponent({ children, ...props }) {
    return (
      <span className="pf-markdown-underline" {...props}>
        {children}
      </span>
    );
  },
  h1: function H1Component({ children, ...props }) {
    return (
      <h1 className="pf-ai-markdown-heading-1" {...props}>
        {children}
      </h1>
    );
  },
  h2: function H2Component({ children, ...props }) {
    return (
      <h2 className="pf-ai-markdown-heading-2" {...props}>
        {children}
      </h2>
    );
  },
  h3: function H3Component({ children, ...props }) {
    return (
      <h3 className="pf-ai-markdown-heading-3" {...props}>
        {children}
      </h3>
    );
  },
  h4: function H4Component({ children, ...props }) {
    return (
      <h4 className="pf-ai-markdown-heading-4" {...props}>
        {children}
      </h4>
    );
  },
  h5: function H5Component({ children, ...props }) {
    return (
      <h5 className="pf-ai-markdown-heading-minor" {...props}>
        {children}
      </h5>
    );
  },
  h6: function H6Component({ children, ...props }) {
    return (
      <h6 className="pf-ai-markdown-heading-minor" {...props}>
        {children}
      </h6>
    );
  },
  ul: function UlComponent({ children, ...props }) {
    return (
      <ul
        className="pf-ai-markdown-list"
        {...props}
      >
        {children}
      </ul>
    );
  },
  a: function LinkComponent({ href, children, ...props }) {
    return (
      <a
        href={href}
        className="pf-ai-markdown-link"
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  },
  table: function TableComponent({ children, node, ...props }) {
    return (
      <CollapsibleCellsContext.Provider value={findCollapsibleCells(node)}>
        <div className="pf-markdown-table-scroll">
          <table className="pf-markdown-table" {...props}>
            {children}
          </table>
        </div>
      </CollapsibleCellsContext.Provider>
    );
  },
  th: function ThComponent({ children, ...props }) {
    return (
      <th
        className="pf-ai-markdown-heading-cell"
        {...props}
      >
        {children}
      </th>
    );
  },
  td: function TdComponent({ children, node, ...props }) {
    const collapsibleCells = useContext(CollapsibleCellsContext);
    return (
      <td
        className={cn(
          "pf-markdown-cell",
          cellSizingClasses(hastCellText(node), hastCellHasLink(node)),
        )}
        {...props}
      >
        {collapsibleCells.has(node) ? <ClampedTableCell>{children}</ClampedTableCell> : children}
      </td>
    );
  },
}`,computed:!1}},collapsibleSections:{required:!1,tsType:{name:"boolean"},description:"Renders each `##` section as a collapsible block."},openSection:{required:!1,tsType:{name:"string"},description:"With `collapsibleSections`, the section whose heading contains this text (any case) starts open; otherwise the first."},isStreaming:{required:!1,tsType:{name:"boolean"},description:"The reply is still arriving: with `openSection`, sections stay closed until that heading arrives."}}};export{Be as A};
