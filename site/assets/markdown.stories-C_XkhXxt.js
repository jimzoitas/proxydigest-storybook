import{r as B,j as e}from"./iframe-net_T0jR.js";/* empty css                 */import{c as R}from"./cn-a2cGjBH1.js";import{C as A,a as T}from"./code-block-Dc69nsAA.js";import{M as I,r as S}from"./index-DUuGhst5.js";import{r as M,a as P}from"./index-DSVcuOZ_.js";import{M as v}from"./markdown-CjcLwHUA.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";import"./cn-M6QGW1UD.js";import"./code-block-DAl6cmHS.js";function E(t){if(!t)return"plaintext";const n=t.match(/language-(\w+)/);return n?n[1]:"plaintext"}const F={code:function({className:n,children:a,...o}){if(!o.node?.position?.start.line||o.node?.position?.start.line===o.node?.position?.end.line)return e.jsx("span",{className:R("pf-markdown-inline-code",n),...o,children:a});const s=E(n);return e.jsx(A,{className:n,children:e.jsx(T,{code:a,language:s})})},pre:function({children:n}){return e.jsx(e.Fragment,{children:n})},u:function({children:n,...a}){return e.jsx("span",{className:"pf-markdown-underline",...a,children:n})},a:function({href:n,children:a,...o}){return e.jsx("a",{href:n,className:"pf-markdown-link",target:"_blank",rel:"noopener noreferrer",...o,children:a})},table:function({children:n,...a}){return e.jsx("div",{className:"pf-markdown-table-scroll",children:e.jsx("table",{className:"pf-markdown-table",...a,children:n})})},th:function({children:n,...a}){return e.jsx("th",{className:"pf-markdown-heading-cell",...a,children:n})},td:function({children:n,...a}){return e.jsx("td",{className:"pf-markdown-cell",...a,children:n})}};function k({children:t,className:n,measure:a,components:o=F}){return e.jsx("div",{className:R("pf-markdown",n),"data-measure":a,children:e.jsx(I,{remarkPlugins:[S,P],rehypePlugins:[M],components:o,children:t})})}const x=B.memo(k);x.displayName="Markdown";k.__docgenInfo={description:"",methods:[],displayName:"MarkdownComponent",props:{children:{required:!0,tsType:{name:"string"},description:""},className:{required:!1,tsType:{name:"string"},description:""},measure:{required:!1,tsType:{name:"union",raw:'PackageMarkdownProps["measure"]'},description:""},components:{required:!1,tsType:{name:"Partial",elements:[{name:"Components"}],raw:"Partial<Components>"},description:"",defaultValue:{value:`{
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
}`,computed:!1}}}};const{expect:r,within:w}=__STORYBOOK_MODULE_TEST__,y=`## Summary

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
`,j=`## Summary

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
`,K={title:"Components/Markdown/Markdown",id:"ui-markdown",component:x,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{children:{control:"text",description:"Raw markdown string to render — paste a real agent response here to preview it"}},decorators:[t=>e.jsx("div",{className:"pf-story-markdown-preview",children:e.jsx(t,{})})]},d={args:{children:y}},m={args:{children:y}},p={args:{children:j}},u={args:{children:"The idea compares oat, pea and soy proteins across taste, texture and cost. The comparison uses the full detail column when more space is available."},render:({children:t})=>e.jsxs(e.Fragment,{children:[e.jsxs("section",{"aria-label":"Default reading measure",children:[e.jsx("h3",{children:"Default reading measure"}),e.jsx(v,{className:"pf-content-prose",children:t})]}),e.jsxs("section",{"aria-label":"Full-width idea detail",children:[e.jsx("h3",{children:"Full-width idea detail"}),e.jsx(v,{className:"pf-content-prose",measure:"full",children:t})]})]}),play:async({canvasElement:t})=>{const n=w(t),a=n.getByRole("region",{name:"Default reading measure"}),o=n.getByRole("region",{name:"Full-width idea detail"}),i=a.querySelector(".pf-markdown"),s=o.querySelector(".pf-markdown");if(!i||!s)throw new Error("Missing Markdown content");await r(i).not.toHaveAttribute("data-measure"),await r(s).toHaveAttribute("data-measure","full"),s.getClientRects().length&&(await r(getComputedStyle(i).maxWidth).not.toBe("none"),await r(getComputedStyle(s).maxWidth).toBe("none"),await r(s.getBoundingClientRect().width).toBeCloseTo(o.getBoundingClientRect().width))}},b=[{name:"Document",className:"pf-content-prose",prose:!0},{name:"Document, small",className:"pf-content-prose pf-content-prose-small",prose:!0},{name:"Conversation",className:"pf-conversation-prose",prose:!0},{name:"Conversation, small",className:"pf-conversation-prose pf-conversation-prose-small",prose:!0},{name:"Standalone Markdown",className:"",prose:!1},{name:"Document, prose excluded",className:"pf-content-prose not-prose",prose:!1}],g={args:{children:`Ingredient amounts per batch.

---

| Ingredient | Amount |
| --- | --- |
| Cocoa | 12 g |
| Sugar | 8 g |
`},render:({children:t})=>e.jsx(e.Fragment,{children:b.map(({name:n,className:a})=>e.jsxs("section",{"aria-label":n,children:[e.jsx("h3",{children:n}),e.jsx(x,{className:a,children:t})]},n))}),play:async({canvasElement:t})=>{await Promise.all(b.map(async({name:n,prose:a})=>{const o=w(w(t).getByRole("region",{name:n})),i=o.getByRole("separator"),s=o.getByRole("table"),c=s.parentElement;if(!c)throw new Error("Expected a Markdown table scroll wrapper");if(await r(i.nextElementSibling).toBe(c),await r(c).toHaveClass("pf-markdown-table-scroll"),await r(w(s).getByRole("columnheader",{name:"Ingredient"})).toBeInTheDocument(),!i.getClientRects().length)return;const l=getComputedStyle(c);if(await r(l.overflowX).toBe("auto"),await r(getComputedStyle(s).marginTop).toBe("0px"),a){const C=s.getBoundingClientRect().top-i.getBoundingClientRect().bottom,N=Number.parseFloat(getComputedStyle(i).marginBottom);await r(Math.abs(C-N)).toBeLessThan(1),await r(l.marginBottom).toBe("0px")}else await r(Number.parseFloat(l.marginTop)).toBeGreaterThan(0),await r(l.marginBottom).toBe(l.marginTop)}))}},h={args:{children:y},decorators:[t=>e.jsx("div",{className:"pf-story-markdown-compact-preview",children:e.jsx(t,{})})]},f={args:{children:y},globals:{theme:"dark"},parameters:{docs:{story:{inline:!1}}},decorators:[t=>e.jsx("div",{className:"pf-story-markdown-compact-preview",children:e.jsx(t,{})})]};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
    children: "The idea compares oat, pea and soy proteins across taste, texture and cost. The comparison uses the full detail column when more space is available."
  },
  render: ({
    children
  }) => <>
      <section aria-label="Default reading measure">
        <h3>Default reading measure</h3>
        <PackageMarkdown className="pf-content-prose">
          {children}
        </PackageMarkdown>
      </section>
      <section aria-label="Full-width idea detail">
        <h3>Full-width idea detail</h3>
        <PackageMarkdown className="pf-content-prose" measure="full">
          {children}
        </PackageMarkdown>
      </section>
    </>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const reading = canvas.getByRole("region", {
      name: "Default reading measure"
    });
    const full = canvas.getByRole("region", {
      name: "Full-width idea detail"
    });
    const readingRoot = reading.querySelector<HTMLElement>(".pf-markdown");
    const fullRoot = full.querySelector<HTMLElement>(".pf-markdown");
    if (!readingRoot || !fullRoot) throw new Error("Missing Markdown content");
    await expect(readingRoot).not.toHaveAttribute("data-measure");
    await expect(fullRoot).toHaveAttribute("data-measure", "full");
    if (!fullRoot.getClientRects().length) return;
    await expect(getComputedStyle(readingRoot).maxWidth).not.toBe("none");
    await expect(getComputedStyle(fullRoot).maxWidth).toBe("none");
    await expect(fullRoot.getBoundingClientRect().width).toBeCloseTo(full.getBoundingClientRect().width);
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    children: BRAZIL_REPORT
  },
  decorators: [Story => <div className="pf-story-markdown-compact-preview">
        <Story />
      </div>]
}`,...h.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};const $=["Playground","BrazilReport","FranceReport","ProseMeasure","ProseTableAfterDivider","NarrowPanel","DarkMode"];export{m as BrazilReport,f as DarkMode,p as FranceReport,h as NarrowPanel,d as Playground,u as ProseMeasure,g as ProseTableAfterDivider,$ as __namedExportsOrder,K as default};
