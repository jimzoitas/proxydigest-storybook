import{j as e}from"./iframe-jve9Pu0q.js";import{T as t}from"./text-DiAfSlv1.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-CDs6biXw.js";import"./useRenderElement-BHqAHJjv.js";const i=["body","body-compact","title","subtitle","footnote","caption","section-title","section-heading","section-description","body-large","title-compact","detail"],x={title:"Design System Package/Text",component:t,parameters:{controls:{include:["variant","tone","weight","children"]}},args:{variant:"body",children:"The quick brown fox jumps over the lazy dog."},argTypes:{variant:{control:"select",options:i},tone:{control:"select",options:[void 0,"default","muted","danger","warning","success"]},weight:{control:"select",options:[void 0,"medium","semibold"]},children:{control:"text"}}},n={},o={render:()=>e.jsxs("div",{children:[i.map(a=>e.jsxs(t,{variant:a,children:[a,": The quick brown fox"]},a)),e.jsx(t,{variant:"footnote",tone:"default",children:"footnote, tone default"}),e.jsx(t,{variant:"footnote",tone:"danger",children:"Unable to save the recipe."}),e.jsx(t,{variant:"body",tone:"warning",children:"Review the ingredient quantities."}),e.jsx(t,{variant:"body",tone:"success",children:"Step yield reached 100%."}),e.jsx(t,{variant:"body",tone:"muted",weight:"semibold",children:"body, muted, semibold"})]})},r={render:()=>e.jsxs("div",{children:[e.jsx(t,{variant:"title",render:e.jsx("h2",{}),children:"Heading"}),e.jsx("button",{type:"button",children:e.jsx(t,{variant:"subtitle",render:e.jsx("span",{}),children:"Save"})})]})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const v=["Playground","Roles","Inline"];export{r as Inline,n as Playground,o as Roles,v as __namedExportsOrder,x as default};
