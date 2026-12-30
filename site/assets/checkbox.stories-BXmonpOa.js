import{j as a}from"./iframe-BHP41e6Z.js";import{C as r}from"./checkbox-DTT1AbEA.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                 */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./minus-7SEQxfeb.js";import"./createLucideIcon-DVLYCS-m.js";import"./check-C2xtAHNt.js";import"./CheckboxIndicator-NwBSAL3r.js";import"./useRenderElement-BpDgQ2Ct.js";import"./useControlled-B6mvkG3T.js";import"./useIsoLayoutEffect-OFL4-4-s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-DV9aMcys.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DlZ0oH-V.js";import"./reason-parts-DPD_SZyP.js";import"./useSetFieldFocused-gpHG1oUc.js";import"./FieldItemContext-2u1yaQvn.js";import"./useAriaLabelledBy-Z_BoPKWr.js";import"./useValueChanged-ggE05IY-.js";import"./useOpenChangeComplete-Db237hn9.js";import"./index-C7lxcL3y.js";import"./index-zTfvWsNk.js";import"./useAnimationFrame-duA6_gl2.js";import"./useOnMount-BPukspc2.js";import"./useTransitionStatus-DoBypzlx.js";const _={title:"Design System Package/Checkbox",component:r,parameters:{controls:{include:["size","defaultChecked","indeterminate","disabled"]}},args:{size:"medium",defaultChecked:!0,indeterminate:!1,disabled:!1},argTypes:{size:{control:"inline-radio",options:["small","medium","large","xlarge"],description:"14, 16, 18 and 22px at a 16px root. Medium is the default."},defaultChecked:{control:"boolean"},indeterminate:{control:"boolean"},disabled:{control:"boolean"}},render:e=>a.jsx(r,{"aria-label":"Example",...e},String(e.defaultChecked))},i={},t={parameters:{controls:{exclude:["size"]}},render:e=>a.jsxs("div",{className:"pf-checkbox-story-row",children:[a.jsx(r,{...e,"aria-label":"Small",size:"small"}),a.jsx(r,{...e,"aria-label":"Medium",size:"medium"}),a.jsx(r,{...e,"aria-label":"Large",size:"large"}),a.jsx(r,{...e,"aria-label":"Extra large",size:"xlarge"})]},String(e.defaultChecked))},l={render:e=>a.jsxs("div",{className:"pf-checkbox-story-row",children:[a.jsx(r,{...e,"aria-label":"Unchecked",defaultChecked:!1}),a.jsx(r,{...e,"aria-label":"Checked",defaultChecked:!0}),a.jsx(r,{...e,"aria-label":"Indeterminate",indeterminate:!0}),a.jsx(r,{...e,"aria-label":"Disabled unchecked",disabled:!0,defaultChecked:!1}),a.jsx(r,{...e,"aria-label":"Disabled checked",disabled:!0,defaultChecked:!0}),a.jsx(r,{...e,"aria-label":"Disabled indeterminate",disabled:!0,indeterminate:!0})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
