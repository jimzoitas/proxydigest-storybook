import{r as l,j as r}from"./iframe-B7IXMWwg.js";import{M as c,r as p}from"./index-DuTrcrRc.js";import{r as d,a as m}from"./index-CONb_Qak.js";import{c as u}from"./cn-M6QGW1UD.js";import{a as f,C as h}from"./code-block-DJgcSB1u.js";import"./preload-helper-PPVm8Dsz.js";import"./index-2ma4wKeH.js";import"./index-ByhRK_9F.js";import"./clsx-B-dksMZM.js";import"./bundle-full-KU5bP7Fq.js";function g(o){if(!o)return"plaintext";const n=o.match(/language-(\w+)/);return n?n[1]:"plaintext"}const k={code:function({className:n,children:e,...a}){if(!a.node?.position?.start.line||a.node?.position?.start.line===a.node?.position?.end.line)return r.jsx("span",{className:u("pf-markdown-inline-code",n),...a,children:e});const i=g(n);return r.jsx(f,{className:n,children:r.jsx(h,{code:e,language:i})})},pre:function({children:n}){return r.jsx(r.Fragment,{children:n})},u:function({children:n,...e}){return r.jsx("span",{className:"pf-markdown-underline",...e,children:n})},a:function({href:n,children:e,...a}){return r.jsx("a",{href:n,className:"pf-markdown-link",target:"_blank",rel:"noopener noreferrer",...a,children:e})},table:function({children:n,...e}){return r.jsx("div",{className:"pf-markdown-table-scroll",children:r.jsx("table",{className:"pf-markdown-table",...e,children:n})})},th:function({children:n,...e}){return r.jsx("th",{className:"pf-markdown-heading-cell",...e,children:n})},td:function({children:n,...e}){return r.jsx("td",{className:"pf-markdown-cell",...e,children:n})}};function s({children:o,className:n,components:e=k}){return r.jsx("div",{className:n,children:r.jsx(c,{remarkPlugins:[p,m],rehypePlugins:[d],components:e,children:o})})}const C=l.memo(s);s.__docgenInfo={description:"",methods:[],displayName:"MarkdownComponent",props:{children:{required:!0,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},components:{required:!1,tsType:{name:"Partial",elements:[{name:"Components"}],raw:"Partial<Components>"},description:"",defaultValue:{value:`{
  code: function CodeComponent({ className, children, ...props }) {
    const isInline =
      !props.node?.position?.start.line ||
      props.node?.position?.start.line === props.node?.position?.end.line;

    if (isInline) {
      return (
        <span className={cn("pf-markdown-inline-code", className)} {...props}>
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
  a: function LinkComponent({ href, children, ...props }) {
    return (
      <a
        href={href}
        className="pf-markdown-link"
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  },
  table: function TableComponent({ children, ...props }) {
    return (
      <div className="pf-markdown-table-scroll">
        <table className="pf-markdown-table" {...props}>
          {children}
        </table>
      </div>
    );
  },
  th: function ThComponent({ children, ...props }) {
    return (
      <th className="pf-markdown-heading-cell" {...props}>
        {children}
      </th>
    );
  },
  td: function TdComponent({ children, ...props }) {
    return (
      <td className="pf-markdown-cell" {...props}>
        {children}
      </td>
    );
  },
}`,computed:!1}}}};const w=`# Reducing sugar

Compare **sweetness** and _texture_ separately, then check the [spec](https://example.com).
A single line break stays a line break.

- Review ingredient amounts
- Run a small pilot batch

| Ingredient | Amount |
| --- | --- |
| Sugar | 12 g |
| Fibre | 4 g |

Inline \`code\` and a block:

\`\`\`ts
const total = amounts.reduce((sum, value) => sum + value, 0);
\`\`\``,B={title:"Design System Package/Markdown",component:C,parameters:{controls:{include:["children"]}},args:{children:w},argTypes:{children:{control:"text"}}},t={};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};const L=["Playground"];export{t as Playground,L as __namedExportsOrder,B as default};
