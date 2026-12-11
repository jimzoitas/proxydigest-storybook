import{r as l,j as r}from"./iframe-zfeMCeQO.js";import{c as t}from"./cn-M6QGW1UD.js";import{M as p,r as d}from"./index-DJgJ28ZD.js";import{r as c,a as m}from"./index-pr9oEgsL.js";import{a as u,C as f}from"./code-block-CbpshErj.js";function h(o){if(!o)return"plaintext";const n=o.match(/language-(\w+)/);return n?n[1]:"plaintext"}const k={code:function({className:n,children:e,...a}){if(!a.node?.position?.start.line||a.node?.position?.start.line===a.node?.position?.end.line)return r.jsx("span",{className:t("pf-markdown-inline-code",n),...a,children:e});const i=h(n);return r.jsx(u,{className:n,children:r.jsx(f,{code:e,language:i})})},pre:function({children:n}){return r.jsx(r.Fragment,{children:n})},u:function({children:n,...e}){return r.jsx("span",{className:"pf-markdown-underline",...e,children:n})},a:function({href:n,children:e,...a}){return r.jsx("a",{href:n,className:"pf-markdown-link",target:"_blank",rel:"noopener noreferrer",...a,children:e})},table:function({children:n,...e}){return r.jsx("div",{className:"pf-markdown-table-scroll",children:r.jsx("table",{className:"pf-markdown-table",...e,children:n})})},th:function({children:n,...e}){return r.jsx("th",{className:"pf-markdown-heading-cell",...e,children:n})},td:function({children:n,...e}){return r.jsx("td",{className:"pf-markdown-cell",...e,children:n})}};function s({children:o,className:n,measure:e,components:a=k}){return r.jsx("div",{className:t("pf-markdown",n),"data-measure":e,children:r.jsx(p,{remarkPlugins:[d,m],rehypePlugins:[c],components:a,children:o})})}const b=l.memo(s);s.__docgenInfo={description:"",methods:[],displayName:"MarkdownComponent",props:{children:{required:!0,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},measure:{required:!1,tsType:{name:"union",raw:'"reading" | "full"',elements:[{name:"literal",value:'"reading"'},{name:"literal",value:'"full"'}]},description:"Keep the prose reading measure, or let wide content use its container."},components:{required:!1,tsType:{name:"Partial",elements:[{name:"Components"}],raw:"Partial<Components>"},description:"",defaultValue:{value:`{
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
}`,computed:!1}}}};export{b as M};
