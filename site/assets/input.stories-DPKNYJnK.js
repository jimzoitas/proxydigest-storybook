import{j as a}from"./iframe-xI1j1b_o.js";import{I as r}from"./input-C5cwj6v1.js";/* empty css                      */import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./Input-oVnRg-9U.js";import"./useIsoLayoutEffect--llidEPv.js";import"./useRenderElement-CGWbO3nQ.js";import"./useTimeout-CCt-75gP.js";import"./useOnMount-CJnAtO0A.js";import"./useLabelableId-D_9efw1t.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DNZWnl3d.js";import"./reason-parts-Bf5OmBST.js";import"./useValueChanged-Dvob7QDw.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";const S={title:"Design System Package/Input",component:r,parameters:{controls:{include:["size","disabled","readOnly","placeholder","aria-invalid"]}},args:{size:"medium",disabled:!1,readOnly:!1,placeholder:"Type here","aria-invalid":!1},argTypes:{size:{control:"inline-radio",options:["xsmall","small","medium","regular"]},disabled:{control:"boolean"},readOnly:{control:"boolean"},placeholder:{control:"text"},"aria-invalid":{control:"boolean"}},render:e=>a.jsx("div",{className:"pf-input-story-stack",children:a.jsx(r,{"aria-label":"Example",...e})})},l={},s={render:e=>a.jsxs("div",{className:"pf-input-story-stack",children:[a.jsx(r,{...e,"aria-label":"Extra small",size:"xsmall"}),a.jsx(r,{...e,"aria-label":"Small",size:"small"}),a.jsx(r,{...e,"aria-label":"Medium",size:"medium"}),a.jsx(r,{...e,"aria-label":"Regular",size:"regular"})]})},i={render:e=>a.jsxs("div",{className:"pf-input-story-stack",children:[a.jsx(r,{...e,"aria-label":"Default",placeholder:void 0}),a.jsx(r,{...e,"aria-label":"Placeholder"}),a.jsx(r,{...e,"aria-label":"Disabled",disabled:!0,defaultValue:"Disabled"}),a.jsx(r,{...e,"aria-label":"Read only",readOnly:!0,defaultValue:"Read only"}),a.jsx(r,{...e,"aria-label":"Invalid","aria-invalid":!0,defaultValue:"Invalid"}),a.jsx(r,{...e,"aria-label":"File",type:"file"})]})},t={render:e=>a.jsx("div",{className:"pf-input-story-stack",children:a.jsx(r,{...e,"aria-label":"Amount",type:"number",trailingAdornment:"kg"})})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-input-story-stack">
      <Input {...args} aria-label="Extra small" size="xsmall" />
      <Input {...args} aria-label="Small" size="small" />
      <Input {...args} aria-label="Medium" size="medium" />
      <Input {...args} aria-label="Regular" size="regular" />
    </div>
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-input-story-stack">
      <Input {...args} aria-label="Default" placeholder={undefined} />
      <Input {...args} aria-label="Placeholder" />
      <Input {...args} aria-label="Disabled" disabled defaultValue="Disabled" />
      <Input {...args} aria-label="Read only" readOnly defaultValue="Read only" />
      <Input {...args} aria-label="Invalid" aria-invalid defaultValue="Invalid" />
      <Input {...args} aria-label="File" type="file" />
    </div>
}`,...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-input-story-stack">
      <Input {...args} aria-label="Amount" type="number" trailingAdornment="kg" />
    </div>
}`,...t.parameters?.docs?.source}}};const k=["Playground","Sizes","States","WithTrailingAdornment"];export{l as Playground,s as Sizes,i as States,t as WithTrailingAdornment,k as __namedExportsOrder,S as default};
