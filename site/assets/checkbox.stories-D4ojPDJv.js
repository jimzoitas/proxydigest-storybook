import{j as a}from"./iframe-XxF9dt-U.js";import{C as r}from"./checkbox-Cb0Hhhjz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                 */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./minus-CdfW63Ig.js";import"./createLucideIcon-CJOPoxbb.js";import"./check-DvMuDxo_.js";import"./CheckboxIndicator-rhm9Hr6I.js";import"./useRenderElement-BpZaHMlo.js";import"./useControlled-D73q1_Pk.js";import"./useIsoLayoutEffect-C9hI8q6D.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-eDY9yGZj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-e8JRI_Ie.js";import"./reason-parts-DHLvyp9G.js";import"./useSetFieldFocused-DVWvwep3.js";import"./FieldItemContext-CPY9sP5k.js";import"./useAriaLabelledBy-CeisPd6v.js";import"./useValueChanged-CyWjYTC8.js";import"./useOpenChangeComplete-Bntxk6g_.js";import"./index-DQFL-ofj.js";import"./index-i0oDW5Fb.js";import"./useAnimationFrame-BXLZTBJy.js";import"./useOnMount-CNC2t8lt.js";import"./useTransitionStatus-DjaGd8wN.js";const _={title:"Design System Package/Checkbox",component:r,parameters:{controls:{include:["size","defaultChecked","indeterminate","disabled"]}},args:{size:"medium",defaultChecked:!0,indeterminate:!1,disabled:!1},argTypes:{size:{control:"inline-radio",options:["small","medium","large","xlarge"],description:"14, 16, 18 and 22px at a 16px root. Medium is the default."},defaultChecked:{control:"boolean"},indeterminate:{control:"boolean"},disabled:{control:"boolean"}},render:e=>a.jsx(r,{"aria-label":"Example",...e},String(e.defaultChecked))},i={},t={parameters:{controls:{exclude:["size"]}},render:e=>a.jsxs("div",{className:"pf-checkbox-story-row",children:[a.jsx(r,{...e,"aria-label":"Small",size:"small"}),a.jsx(r,{...e,"aria-label":"Medium",size:"medium"}),a.jsx(r,{...e,"aria-label":"Large",size:"large"}),a.jsx(r,{...e,"aria-label":"Extra large",size:"xlarge"})]},String(e.defaultChecked))},l={render:e=>a.jsxs("div",{className:"pf-checkbox-story-row",children:[a.jsx(r,{...e,"aria-label":"Unchecked",defaultChecked:!1}),a.jsx(r,{...e,"aria-label":"Checked",defaultChecked:!0}),a.jsx(r,{...e,"aria-label":"Indeterminate",indeterminate:!0}),a.jsx(r,{...e,"aria-label":"Disabled unchecked",disabled:!0,defaultChecked:!1}),a.jsx(r,{...e,"aria-label":"Disabled checked",disabled:!0,defaultChecked:!0}),a.jsx(r,{...e,"aria-label":"Disabled indeterminate",disabled:!0,indeterminate:!0})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      exclude: ["size"]
    }
  },
  render: args => <div key={String(args.defaultChecked)} className="pf-checkbox-story-row">
      <Checkbox {...args} aria-label="Small" size="small" />
      <Checkbox {...args} aria-label="Medium" size="medium" />
      <Checkbox {...args} aria-label="Large" size="large" />
      <Checkbox {...args} aria-label="Extra large" size="xlarge" />
    </div>
}`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-checkbox-story-row">
      <Checkbox {...args} aria-label="Unchecked" defaultChecked={false} />
      <Checkbox {...args} aria-label="Checked" defaultChecked />
      <Checkbox {...args} aria-label="Indeterminate" indeterminate />
      <Checkbox {...args} aria-label="Disabled unchecked" disabled defaultChecked={false} />
      <Checkbox {...args} aria-label="Disabled checked" disabled defaultChecked />
      <Checkbox {...args} aria-label="Disabled indeterminate" disabled indeterminate />
    </div>
}`,...l.parameters?.docs?.source}}};const O=["Playground","Sizes","States"];export{i as Playground,t as Sizes,l as States,O as __namedExportsOrder,_ as default};
