import{r as p,j as a}from"./iframe-C4V9yRnO.js";import{d as c,M as m,r as u}from"./index-Bip0r-46.js";import{c as l}from"./cn-M6QGW1UD.js";import{r as f,a as h}from"./index-Cw21IaSs.js";import{a as k,C as g}from"./code-block-DlfNqlAA.js";function C(r,n=c){return r?(e,o,s)=>{const t=n(e,o,s);if(!t)return t;const i=r(t,o,s);return i==null?i:n(i,o,s)}:n}function w(r){if(!r)return"plaintext";const n=r.match(/language-(\w+)/);return n?n[1]:"plaintext"}const x={code:function({className:n,children:e,...o}){if(!o.node?.position?.start.line||o.node?.position?.start.line===o.node?.position?.end.line)return a.jsx("span",{className:l("pf-markdown-inline-code",n),...o,children:e});const t=w(n);return a.jsx(k,{className:n,children:a.jsx(g,{code:e,language:t})})},pre:function({children:n}){return a.jsx(a.Fragment,{children:n})},u:function({children:n,...e}){return a.jsx("span",{className:"pf-markdown-underline",...e,children:n})},a:function({href:n,children:e,...o}){return a.jsx("a",{href:n,className:"pf-markdown-link",target:"_blank",rel:"noopener noreferrer",...o,children:e})},table:function({children:n,...e}){return a.jsx("div",{className:"pf-markdown-table-scroll",children:a.jsx("table",{className:"pf-markdown-table",...e,children:n})})},th:function({children:n,...e}){return a.jsx("th",{className:"pf-markdown-heading-cell",...e,children:n})},td:function({children:n,...e}){return a.jsx("td",{className:"pf-markdown-cell",...e,children:n})}};function d({children:r,className:n,measure:e,rawHtmlAsText:o,urlTransform:s,components:t=x}){return a.jsx("div",{className:l("pf-markdown",n),"data-measure":e,children:a.jsx(m,{remarkPlugins:[u,h],rehypePlugins:o?[]:[f],urlTransform:C(s),components:t,children:r})})}const v=p.memo(d);d.__docgenInfo={description:"",methods:[],displayName:"MarkdownComponent",props:{children:{required:!0,tsType:{name:"string"},description:""},rawHtmlAsText:{required:!1,tsType:{name:"boolean"},description:"Render HTML tags literally while retaining Markdown syntax."},urlTransform:{required:!1,tsType:{name:"UrlTransform"},description:"Map filtered URLs. Mapped values are checked again before rendering."},className:{required:!1,tsType:{name:"string"},description:""},measure:{required:!1,tsType:{name:"union",raw:'"reading" | "full"',elements:[{name:"literal",value:'"reading"'},{name:"literal",value:'"full"'}]},description:"Keep the prose reading measure, or let wide content use its container."},components:{required:!1,tsType:{name:"Partial",elements:[{name:"Components"}],raw:"Partial<Components>"},description:"",defaultValue:{value:`{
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
}`,computed:!1}}}};export{v as M};
