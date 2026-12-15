import{j as e}from"./iframe-DPQBYHbS.js";import{T as t}from"./text-BB61LUng.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-D3cwkaeR.js";import"./useRenderElement-qZWeweWk.js";const c=""+new URL("typeface-Bi6LEuwR.css",import.meta.url).href,d=["body","body-compact","title","subtitle","footnote","caption","overline","section-title","section-heading","section-description","body-large","title-compact","detail"],g={title:"Design System Package/Text",component:t,parameters:{controls:{include:["variant","tone","weight","lines","children"]}},args:{variant:"body",children:"The quick brown fox jumps over the lazy dog."},argTypes:{variant:{control:"select",options:d},tone:{control:"select",options:[void 0,"default","muted","danger","warning","success"]},weight:{control:"select",options:[void 0,"medium","semibold"]},lines:{control:"select",options:[void 0,1,2]},children:{control:"text"}}},n={},r={render:()=>e.jsxs("div",{children:[d.map(s=>e.jsxs(t,{variant:s,children:[s,": The quick brown fox"]},s)),e.jsx(t,{variant:"footnote",tone:"default",children:"footnote, tone default"}),e.jsx(t,{variant:"footnote",tone:"danger",children:"Unable to save the recipe."}),e.jsx(t,{variant:"body",tone:"warning",children:"Review the ingredient quantities."}),e.jsx(t,{variant:"body",tone:"success",children:"Step yield reached 100%."}),e.jsx(t,{variant:"body",tone:"muted",weight:"semibold",children:"body, muted, semibold"})]})},o={render:()=>e.jsxs("div",{children:[e.jsx(t,{variant:"title",render:e.jsx("h2",{}),children:"Heading"}),e.jsx("button",{type:"button",children:e.jsx(t,{variant:"subtitle",render:e.jsx("span",{}),children:"Save"})})]})},i={render:()=>e.jsxs("section",{children:[e.jsx(t,{variant:"overline",tone:"muted",render:e.jsx("h2",{}),children:"Target specs"}),e.jsxs(t,{lines:2,children:["Smooth texture with a mild oat flavour.",e.jsx("br",{}),"Unsweetened, with a lightly toasted finish.",e.jsx("br",{}),"Serve chilled."]})]})},a={render:()=>e.jsxs("div",{children:[e.jsx("link",{rel:"stylesheet",href:c}),e.jsx(t,{variant:"title",render:e.jsx("h1",{}),children:"Plant-based yogurt"}),e.jsx(t,{variant:"section-heading",render:e.jsx("h2",{}),children:"Workbench"}),e.jsx(t,{variant:"subtitle",weight:"semibold",children:"Review in progress"}),e.jsx(t,{variant:"body",children:"Review concepts, recipes and finished goods for the chilled range."})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <section>
      <Text variant="overline" tone="muted" render={<h2 />}>
        Target specs
      </Text>
      <Text lines={2}>
        Smooth texture with a mild oat flavour.
        <br />
        Unsweetened, with a lightly toasted finish.
        <br />
        Serve chilled.
      </Text>
    </section>
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <div>
      {typefaceUrl && <link rel="stylesheet" href={typefaceUrl} />}
      <Text variant="title" render={<h1 />}>
        Plant-based yogurt
      </Text>
      <Text variant="section-heading" render={<h2 />}>
        Workbench
      </Text>
      <Text variant="subtitle" weight="semibold">
        Review in progress
      </Text>
      <Text variant="body">
        Review concepts, recipes and finished goods for the chilled range.
      </Text>
    </div>
}`,...a.parameters?.docs?.source}}};const b=["Playground","Roles","Inline","RecipePreview","PageTypography"];export{o as Inline,a as PageTypography,n as Playground,i as RecipePreview,r as Roles,b as __namedExportsOrder,g as default};
