import{j as e}from"./iframe-DSnPVfSx.js";import{I as r}from"./input-DapvbJIY.js";import{i as p}from"./input-sizes-Ca1GUdUz.js";/* empty css                      */import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./Input-DUpF9FkS.js";import"./useIsoLayoutEffect-B1J1KsVg.js";import"./useRenderElement-CfUyKnMf.js";import"./useTimeout-jwrGuEg9.js";import"./useOnMount-BD1KVWtN.js";import"./useSetFieldFocused-DboElUsC.js";import"./useBaseUiId-Cune00ej.js";import"./reason-parts-C6ZAbonZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-TKkqpPbq.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const O={title:"Design System Package/Input",component:r,parameters:{controls:{include:["size","appearance","align","inset","htmlSize","disabled","readOnly","placeholder","aria-invalid"]}},args:{size:"medium",align:"left",inset:"default",disabled:!1,readOnly:!1,placeholder:"Type here","aria-invalid":!1},argTypes:{size:{control:"inline-radio",options:p},align:{control:"inline-radio",options:["left","center","right"]},inset:{control:"inline-radio",options:["default","compact"]},htmlSize:{control:{type:"number",min:1},description:"Native input size in characters. The host owns the column width."},disabled:{control:"boolean"},readOnly:{control:"boolean"},placeholder:{control:"text"},"aria-invalid":{control:"boolean"}},render:a=>e.jsx("div",{className:"pf-input-story-stack",children:e.jsx(r,{"aria-label":"Example",...a})})},l={},i={render:()=>e.jsxs("div",{className:"pf-input-story-stack",children:[e.jsx(r,{"aria-label":"Output amount",size:"xsmall",inset:"compact",align:"right",inputMode:"decimal",defaultValue:"12.25"}),e.jsx(r,{"aria-label":"Batch amount",size:"small",inset:"compact",align:"right",inputMode:"decimal",defaultValue:"320"})]})},s={render:a=>e.jsxs("div",{className:"pf-input-story-stack",children:[e.jsx(r,{...a,"aria-label":"Extra small",size:"xsmall"}),e.jsx(r,{...a,"aria-label":"Small",size:"small"}),e.jsx(r,{...a,"aria-label":"Medium",size:"medium"}),e.jsx(r,{...a,"aria-label":"Regular",size:"regular"}),e.jsx(r,{...a,"aria-label":"Large",size:"large"})]})},n={render:a=>e.jsxs("div",{className:"pf-input-story-stack",children:[e.jsx(r,{...a,"aria-label":"Default",placeholder:void 0}),e.jsx(r,{...a,"aria-label":"Placeholder"}),e.jsx(r,{...a,"aria-label":"Disabled",disabled:!0,defaultValue:"Disabled"}),e.jsx(r,{...a,"aria-label":"Read only",readOnly:!0,defaultValue:"Read only"}),e.jsx(r,{...a,"aria-label":"Invalid","aria-invalid":!0,defaultValue:"Invalid"}),e.jsx(r,{...a,"aria-label":"File",type:"file"})]})},t={render:a=>e.jsx("div",{className:"pf-input-story-stack",children:e.jsx(r,{...a,"aria-label":"Amount",type:"number",trailingAdornment:"kg"})})},o={args:{appearance:"inline-title","aria-label":"Instruction title",defaultValue:"Keep sodium below the target"}},c={args:{appearance:"inline-search",size:"large",inset:"compact","aria-label":"Search resources",placeholder:"Search resources"}},d={parameters:{docs:{description:{story:"Use the larger query style in a dedicated search dialog. The empty field uses a smaller placeholder. For inline navigation, keep the inline-search appearance."}}},args:{appearance:"global-search",size:"medium","aria-label":"Search ingredients",placeholder:"Search ingredients"}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-input-story-stack">
      <Input aria-label="Output amount" size="xsmall" inset="compact" align="right" inputMode="decimal" defaultValue="12.25" />
      <Input aria-label="Batch amount" size="small" inset="compact" align="right" inputMode="decimal" defaultValue="320" />
    </div>
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-input-story-stack">
      <Input {...args} aria-label="Extra small" size="xsmall" />
      <Input {...args} aria-label="Small" size="small" />
      <Input {...args} aria-label="Medium" size="medium" />
      <Input {...args} aria-label="Regular" size="regular" />
      <Input {...args} aria-label="Large" size="large" />
    </div>
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-input-story-stack">
      <Input {...args} aria-label="Default" placeholder={undefined} />
      <Input {...args} aria-label="Placeholder" />
      <Input {...args} aria-label="Disabled" disabled defaultValue="Disabled" />
      <Input {...args} aria-label="Read only" readOnly defaultValue="Read only" />
      <Input {...args} aria-label="Invalid" aria-invalid defaultValue="Invalid" />
      <Input {...args} aria-label="File" type="file" />
    </div>
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-input-story-stack">
      <Input {...args} aria-label="Amount" type="number" trailingAdornment="kg" />
    </div>
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "inline-title",
    "aria-label": "Instruction title",
    defaultValue: "Keep sodium below the target"
  }
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "inline-search",
    size: "large",
    inset: "compact",
    "aria-label": "Search resources",
    placeholder: "Search resources"
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Use the larger query style in a dedicated search dialog. The empty field uses a smaller placeholder. For inline navigation, keep the inline-search appearance."
      }
    }
  },
  args: {
    appearance: "global-search",
    size: "medium",
    "aria-label": "Search ingredients",
    placeholder: "Search ingredients"
  }
}`,...d.parameters?.docs?.source}}};const D=["Playground","CompactAmounts","Sizes","States","WithTrailingAdornment","InlineTitle","InlineSearch","GlobalSearch"];export{i as CompactAmounts,d as GlobalSearch,c as InlineSearch,o as InlineTitle,l as Playground,s as Sizes,n as States,t as WithTrailingAdornment,D as __namedExportsOrder,O as default};
