import{j as e}from"./iframe-QA_uH5ti.js";import{T as t}from"./text-Bv80NlY2.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-B9h78jZw.js";import"./useRenderElement-KWb7kbHj.js";const d=""+new URL("typeface-mRvw6pwt.css",import.meta.url).href,s=["body","body-compact","title","subtitle","footnote","caption","section-title","section-heading","section-description","body-large","title-compact","detail"],v={title:"Design System Package/Text",component:t,parameters:{controls:{include:["variant","tone","weight","children"]}},args:{variant:"body",children:"The quick brown fox jumps over the lazy dog."},argTypes:{variant:{control:"select",options:s},tone:{control:"select",options:[void 0,"default","muted","danger","warning","success"]},weight:{control:"select",options:[void 0,"medium","semibold"]},children:{control:"text"}}},n={},r={render:()=>e.jsxs("div",{children:[s.map(i=>e.jsxs(t,{variant:i,children:[i,": The quick brown fox"]},i)),e.jsx(t,{variant:"footnote",tone:"default",children:"footnote, tone default"}),e.jsx(t,{variant:"footnote",tone:"danger",children:"Unable to save the recipe."}),e.jsx(t,{variant:"body",tone:"warning",children:"Review the ingredient quantities."}),e.jsx(t,{variant:"body",tone:"success",children:"Step yield reached 100%."}),e.jsx(t,{variant:"body",tone:"muted",weight:"semibold",children:"body, muted, semibold"})]})},o={render:()=>e.jsxs("div",{children:[e.jsx(t,{variant:"title",render:e.jsx("h2",{}),children:"Heading"}),e.jsx("button",{type:"button",children:e.jsx(t,{variant:"subtitle",render:e.jsx("span",{}),children:"Save"})})]})},a={render:()=>e.jsxs("div",{children:[e.jsx("link",{rel:"stylesheet",href:d}),e.jsx(t,{variant:"title",render:e.jsx("h1",{}),children:"Plant-based yogurt"}),e.jsx(t,{variant:"section-heading",render:e.jsx("h2",{}),children:"Workbench"}),e.jsx(t,{variant:"body",children:"Review concepts, recipes and finished goods for the chilled range."})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div>
      {VARIANTS.map(variant => <Text key={variant} variant={variant}>
          {variant}: The quick brown fox
        </Text>)}
      <Text variant="footnote" tone="default">
        footnote, tone default
      </Text>
      <Text variant="footnote" tone="danger">
        Unable to save the recipe.
      </Text>
      <Text variant="body" tone="warning">
        Review the ingredient quantities.
      </Text>
      <Text variant="body" tone="success">
        Step yield reached 100%.
      </Text>
      <Text variant="body" tone="muted" weight="semibold">
        body, muted, semibold
      </Text>
    </div>
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div>
      <Text variant="title" render={<h2 />}>
        Heading
      </Text>
      <button type="button">
        <Text variant="subtitle" render={<span />}>
          Save
        </Text>
      </button>
    </div>
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div>
      {typefaceUrl && <link rel="stylesheet" href={typefaceUrl} />}
      <Text variant="title" render={<h1 />}>
        Plant-based yogurt
      </Text>
      <Text variant="section-heading" render={<h2 />}>
        Workbench
      </Text>
      <Text variant="body">
        Review concepts, recipes and finished goods for the chilled range.
      </Text>
    </div>
}`,...a.parameters?.docs?.source}}};const g=["Playground","Roles","Inline","PageTypography"];export{o as Inline,a as PageTypography,n as Playground,r as Roles,g as __namedExportsOrder,v as default};
