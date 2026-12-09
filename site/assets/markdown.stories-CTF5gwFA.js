import{r as C,j as n}from"./iframe-B7IXMWwg.js";/* empty css                 */import{c as R}from"./cn-a2cGjBH1.js";import{C as I,a as A}from"./code-block-DlvoN67k.js";import{M as k,r as B}from"./index-DuTrcrRc.js";import{r as T,a as S}from"./index-CONb_Qak.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";function M(o){if(!o)return"plaintext";const e=o.match(/language-(\w+)/);return e?e[1]:"plaintext"}const E={code:function({className:e,children:t,...a}){if(!a.node?.position?.start.line||a.node?.position?.start.line===a.node?.position?.end.line)return n.jsx("span",{className:R("pf-markdown-inline-code",e),...a,children:t});const s=M(e);return n.jsx(I,{className:e,children:n.jsx(A,{code:t,language:s})})},pre:function({children:e}){return n.jsx(n.Fragment,{children:e})},u:function({children:e,...t}){return n.jsx("span",{className:"pf-markdown-underline",...t,children:e})},a:function({href:e,children:t,...a}){return n.jsx("a",{href:e,className:"pf-markdown-link",target:"_blank",rel:"noopener noreferrer",...a,children:t})},table:function({children:e,...t}){return n.jsx("div",{className:"pf-markdown-table-scroll",children:n.jsx("table",{className:"pf-markdown-table",...t,children:e})})},th:function({children:e,...t}){return n.jsx("th",{className:"pf-markdown-heading-cell",...t,children:e})},td:function({children:e,...t}){return n.jsx("td",{className:"pf-markdown-cell",...t,children:e})}};function v({children:o,className:e,components:t=E}){return n.jsx("div",{className:e,children:n.jsx(k,{remarkPlugins:[B,S],rehypePlugins:[T],components:t,children:o})})}const y=C.memo(v);y.displayName="Markdown";v.__docgenInfo={description:"",methods:[],displayName:"MarkdownComponent",props:{children:{required:!0,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},components:{required:!1,tsType:{name:"Partial",elements:[{name:"Components"}],raw:"Partial<Components>"},description:"",defaultValue:{value:`{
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
}`,computed:!1}}}};const{expect:r,within:w}=__STORYBOOK_MODULE_TEST__,f=`## Summary

**Bottom-line decision**

For styrene-divinylbenzene copolymer used as an ion-exchange resin/membrane/molecular sieve in oligosaccharides (and fibre-source ingredients), the provided ANVISA table shows no numerical maximum residue limit (MRL) stated (shown as "-"), but its use is restricted to process temperatures ≤ 20 °C. For beer production, the provided context does not state an applicable MRL or authorisation condition.

**Key legal/regulatory reasons**

- ANVISA's listing for ion exchange resins only shows the MRL column as "-" and limits use to process temperature ≤ 20 °C.
- Where a use (e.g. beer) is not incorporated in Brazilian legislation, the applicant should request inclusion/extension and identify the MRL by food category.

## References

| Jurisdiction | Citation | URL | Topic | Requirement/Limit | Implications |
|---|---|---|---|---|---|
| Brazil | ANVISA IN No. 407/2025, Annex IV, item 22.0 table row Ion exchange resin | https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&link=S&tipo=INM&numeroAto=00000407&seqAto=000&valorAno=2025&orgao=DC/ANVISA/MS&cod_modulo=310&cod_menu=8542 | Oligosaccharides use | Residue limit shown as "-"; process temp ≤ 20 °C | No numeric MRL stated; must meet ≤ 20 °C condition |
| Brazil | ANVISA IN No. 356/2025, table: Ion exchange resin styrene-divinylbenzene variants | https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&link=S&tipo=INM&numeroAto=00000356&seqAto=000&valorAno=2025&orgao=DC/ANVISA/MS&cod_modulo=310&cod_menu=8542 | Processing aid listing | Residue limit shown as "-" for listed resins | Supports that some listings may not state a numeric MRL in-table |
| Brazil | Guide No. 43/2020, ii.c and related text on limits for processing aids | https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&tipo=GUI&numeroAto=00000043&seqAto=222&valorAno=2020&orgao=ANVISA/MS&codTipo=&desItem=&desItemFim=&cod_menu=9483&cod_modulo=644&pesquisa=true | How limits are set | Limits relate to product sold/consumed; residue limit ppm/ppb | If beer use not listed, dossier should define residue limit + basis |
| Brazil | ANVISA IN No. 344/2025, Section 2.2 processing aids | https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&link=S&tipo=INM&numeroAto=00000344&seqAto=000&valorAno=2025&orgao=DC/ANVISA/MS&cod_modulo=310&cod_menu=9431 | Processing aid application | Request must include max residue limit for each food category | For beer, a formal request stating residue limit + method may be needed |
`,P=`## Summary

**Bottom-line decision**

In France, a food additive dossier must evaluate (and describe the methods used to evaluate) acute toxicity, long-term toxicity, reproductive effects, mutagenic and/or carcinogenic effects, allergenic properties and immune effects, plus possible nutritional effects, and include any relevant human data if available.

**Key legal/regulatory reasons**

- The French Order of 5 November 1991 (Article 2, Part III, section 8.1) lists the physio-toxicological endpoints that must be reported.
- The same Order requires inclusion of human physiological/toxicological information (8.2) and any other relevant information (8.3).

## References

| Jurisdiction | Citation | URL | Topic | Requirement/Limit | Implications |
|---|---|---|---|---|---|
| France | Order of 5 Nov 1991, Art. 2, Part III, sec. 8.1 | https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000327671/2022-06-13 | Toxicology endpoints | Acute; long-term; reproductive; mutagenic or carcinogenic; methods described | Must include these endpoints and methods in additive dossier |
| France | Order of 5 Nov 1991, Art. 2, Part III, sec. 8.1 | https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000327671/2022-06-13 | Allergenicity and nutrition | Allergenic and immune effects; possible nutritional effects; present results | Requires allergenicity-immune and nutrition effects reporting |
| France | Order of 5 Nov 1991, Art. 2, Part III, sec. 8.2-8.3 | https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000327671/2022-06-13 | Human data; other tox info | Include human physio-toxicological info; other useful similar info | Add relevant human evidence to strengthen dossier |
| France | Order of 5 Nov 1991, Annex II, I (General info) | https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000327671/2022-06-13 | Administrative format | Declaration files prepared in 5 copies; written in French | Submission formatting requirement for declaration pathway |
`,U={title:"Components/Markdown/Markdown",id:"ui-markdown",component:y,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{children:{control:"text",description:"Raw markdown string to render — paste a real agent response here to preview it"}},decorators:[o=>n.jsx("div",{className:"pf-story-markdown-preview",children:n.jsx(o,{})})]},d={args:{children:f}},m={args:{children:f}},p={args:{children:P}},b=[{name:"Document",className:"pf-content-prose",prose:!0},{name:"Document, small",className:"pf-content-prose pf-content-prose-small",prose:!0},{name:"Conversation",className:"pf-conversation-prose",prose:!0},{name:"Conversation, small",className:"pf-conversation-prose pf-conversation-prose-small",prose:!0},{name:"Standalone Markdown",className:"",prose:!1},{name:"Document, prose excluded",className:"pf-content-prose not-prose",prose:!1}],u={args:{children:`Ingredient amounts per batch.

---

| Ingredient | Amount |
| --- | --- |
| Cocoa | 12 g |
| Sugar | 8 g |
`},render:({children:o})=>n.jsx(n.Fragment,{children:b.map(({name:e,className:t})=>n.jsxs("section",{"aria-label":e,children:[n.jsx("h3",{children:e}),n.jsx(y,{className:t,children:o})]},e))}),play:async({canvasElement:o})=>{await Promise.all(b.map(async({name:e,prose:t})=>{const a=w(w(o).getByRole("region",{name:e})),i=a.getByRole("separator"),s=a.getByRole("table"),c=s.parentElement;if(!c)throw new Error("Expected a Markdown table scroll wrapper");if(await r(i.nextElementSibling).toBe(c),await r(c).toHaveClass("pf-markdown-table-scroll"),await r(w(s).getByRole("columnheader",{name:"Ingredient"})).toBeInTheDocument(),!i.getClientRects().length)return;const l=getComputedStyle(c);if(await r(l.overflowX).toBe("auto"),await r(getComputedStyle(s).marginTop).toBe("0px"),t){const x=s.getBoundingClientRect().top-i.getBoundingClientRect().bottom,N=Number.parseFloat(getComputedStyle(i).marginBottom);await r(Math.abs(x-N)).toBeLessThan(1),await r(l.marginBottom).toBe("0px")}else await r(Number.parseFloat(l.marginTop)).toBeGreaterThan(0),await r(l.marginBottom).toBe(l.marginTop)}))}},g={args:{children:f},decorators:[o=>n.jsx("div",{className:"pf-story-markdown-compact-preview",children:n.jsx(o,{})})]},h={args:{children:f},globals:{theme:"dark"},parameters:{docs:{story:{inline:!1}}},decorators:[o=>n.jsx("div",{className:"pf-story-markdown-compact-preview",children:n.jsx(o,{})})]};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    children: BRAZIL_REPORT
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    children: BRAZIL_REPORT
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    children: FRANCE_REPORT
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    children: \`Ingredient amounts per batch.

---

| Ingredient | Amount |
| --- | --- |
| Cocoa | 12 g |
| Sugar | 8 g |
\`
  },
  render: ({
    children
  }) => <>
      {tableContexts.map(({
      name,
      className
    }) => <section key={name} aria-label={name}>
          <h3>{name}</h3>
          <Markdown className={className}>{children}</Markdown>
        </section>)}
    </>,
  play: async ({
    canvasElement
  }) => {
    await Promise.all(tableContexts.map(async ({
      name,
      prose
    }) => {
      const sample = within(within(canvasElement).getByRole("region", {
        name
      }));
      const divider = sample.getByRole("separator");
      const table = sample.getByRole("table");
      const scroll = table.parentElement;
      if (!scroll) throw new Error("Expected a Markdown table scroll wrapper");
      await expect(divider.nextElementSibling).toBe(scroll);
      await expect(scroll).toHaveClass("pf-markdown-table-scroll");
      await expect(within(table).getByRole("columnheader", {
        name: "Ingredient"
      })).toBeInTheDocument();
      // Portable stories have no layout engine. Canvas also checks geometry.
      if (!divider.getClientRects().length) return;
      const style = getComputedStyle(scroll);
      await expect(style.overflowX).toBe("auto");
      await expect(getComputedStyle(table).marginTop).toBe("0px");
      if (prose) {
        const gap = table.getBoundingClientRect().top - divider.getBoundingClientRect().bottom;
        const dividerMargin = Number.parseFloat(getComputedStyle(divider).marginBottom);
        await expect(Math.abs(gap - dividerMargin)).toBeLessThan(1);
        await expect(style.marginBottom).toBe("0px"); // Last prose block.
      } else {
        await expect(Number.parseFloat(style.marginTop)).toBeGreaterThan(0);
        await expect(style.marginBottom).toBe(style.marginTop);
      }
    }));
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: BRAZIL_REPORT
  },
  decorators: [Story => <div className="pf-story-markdown-compact-preview">
        <Story />
      </div>]
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    children: BRAZIL_REPORT
  },
  globals: {
    theme: "dark"
  },
  parameters: {
    docs: {
      story: {
        inline: false
      }
    }
  },
  decorators: [Story => <div className="pf-story-markdown-compact-preview">
        <Story />
      </div>]
}`,...h.parameters?.docs?.source}}};const X=["Playground","BrazilReport","FranceReport","ProseTableAfterDivider","NarrowPanel","DarkMode"];export{m as BrazilReport,h as DarkMode,p as FranceReport,g as NarrowPanel,d as Playground,u as ProseTableAfterDivider,X as __namedExportsOrder,U as default};
