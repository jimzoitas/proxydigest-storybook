import{j as a}from"./iframe-CUHLA5n3.js";import{I as r}from"./input-7ml8-pJQ.js";import{i as o}from"./input-sizes-Ca1GUdUz.js";/* empty css                      */import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./Input-bytcg6m-.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./useRenderElement-BE7jofem.js";import"./useTimeout-DhqKD_6C.js";import"./useOnMount-CY5FIaQ3.js";import"./useSetFieldFocused-BG-xgBWM.js";import"./useBaseUiId-D5Z4rB7B.js";import"./reason-parts-CJH9feQU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-qc7OSVBb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const V={title:"Design System Package/Input",component:r,parameters:{controls:{include:["size","align","inset","htmlSize","disabled","readOnly","placeholder","aria-invalid"]}},args:{size:"medium",align:"left",inset:"default",disabled:!1,readOnly:!1,placeholder:"Type here","aria-invalid":!1},argTypes:{size:{control:"inline-radio",options:o},align:{control:"inline-radio",options:["left","center","right"]},inset:{control:"inline-radio",options:["default","compact"]},htmlSize:{control:{type:"number",min:1},description:"Native input size in characters. The host owns the column width."},disabled:{control:"boolean"},readOnly:{control:"boolean"},placeholder:{control:"text"},"aria-invalid":{control:"boolean"}},render:e=>a.jsx("div",{className:"pf-input-story-stack",children:a.jsx(r,{"aria-label":"Example",...e})})},l={},i={render:()=>a.jsxs("div",{className:"pf-input-story-stack",children:[a.jsx(r,{"aria-label":"Output amount",size:"xsmall",inset:"compact",align:"right",inputMode:"decimal",defaultValue:"12.25"}),a.jsx(r,{"aria-label":"Batch amount",size:"small",inset:"compact",align:"right",inputMode:"decimal",defaultValue:"320"})]})},t={render:e=>a.jsxs("div",{className:"pf-input-story-stack",children:[a.jsx(r,{...e,"aria-label":"Extra small",size:"xsmall"}),a.jsx(r,{...e,"aria-label":"Small",size:"small"}),a.jsx(r,{...e,"aria-label":"Medium",size:"medium"}),a.jsx(r,{...e,"aria-label":"Regular",size:"regular"}),a.jsx(r,{...e,"aria-label":"Large",size:"large"})]})},s={render:e=>a.jsxs("div",{className:"pf-input-story-stack",children:[a.jsx(r,{...e,"aria-label":"Default",placeholder:void 0}),a.jsx(r,{...e,"aria-label":"Placeholder"}),a.jsx(r,{...e,"aria-label":"Disabled",disabled:!0,defaultValue:"Disabled"}),a.jsx(r,{...e,"aria-label":"Read only",readOnly:!0,defaultValue:"Read only"}),a.jsx(r,{...e,"aria-label":"Invalid","aria-invalid":!0,defaultValue:"Invalid"}),a.jsx(r,{...e,"aria-label":"File",type:"file"})]})},n={render:e=>a.jsx("div",{className:"pf-input-story-stack",children:a.jsx(r,{...e,"aria-label":"Amount",type:"number",trailingAdornment:"kg"})})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-input-story-stack">
      <Input aria-label="Output amount" size="xsmall" inset="compact" align="right" inputMode="decimal" defaultValue="12.25" />
      <Input aria-label="Batch amount" size="small" inset="compact" align="right" inputMode="decimal" defaultValue="320" />
    </div>
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-input-story-stack">
      <Input {...args} aria-label="Extra small" size="xsmall" />
      <Input {...args} aria-label="Small" size="small" />
      <Input {...args} aria-label="Medium" size="medium" />
      <Input {...args} aria-label="Regular" size="regular" />
      <Input {...args} aria-label="Large" size="large" />
    </div>
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-input-story-stack">
      <Input {...args} aria-label="Default" placeholder={undefined} />
      <Input {...args} aria-label="Placeholder" />
      <Input {...args} aria-label="Disabled" disabled defaultValue="Disabled" />
      <Input {...args} aria-label="Read only" readOnly defaultValue="Read only" />
      <Input {...args} aria-label="Invalid" aria-invalid defaultValue="Invalid" />
      <Input {...args} aria-label="File" type="file" />
    </div>
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-input-story-stack">
      <Input {...args} aria-label="Amount" type="number" trailingAdornment="kg" />
    </div>
}`,...n.parameters?.docs?.source}}};const A=["Playground","CompactAmounts","Sizes","States","WithTrailingAdornment"];export{i as CompactAmounts,l as Playground,t as Sizes,s as States,n as WithTrailingAdornment,A as __namedExportsOrder,V as default};
