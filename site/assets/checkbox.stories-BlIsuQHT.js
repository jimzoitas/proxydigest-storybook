import{j as a}from"./iframe-473M46_c.js";import{C as r}from"./checkbox-0RlpzU17.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                 */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./minus-CHIMJDDf.js";import"./createLucideIcon-BWvRca_2.js";import"./check-Dg74OEmH.js";import"./CheckboxIndicator-uOLnhgIK.js";import"./useRenderElement-D6w3pe3F.js";import"./useControlled-DyTO4puS.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-C20_KlVT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CHsVR87L.js";import"./reason-parts-Dn-mUsUm.js";import"./useSetFieldFocused-BLPJbTDe.js";import"./FieldItemContext-u2fMRusZ.js";import"./useAriaLabelledBy-DjxMRHCj.js";import"./useValueChanged-DupmZjRG.js";import"./useOpenChangeComplete-Codd9COy.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./useOnMount-qTRCISn7.js";import"./useTransitionStatus-D7q-qPXt.js";const _={title:"Design System Package/Checkbox",component:r,parameters:{controls:{include:["size","defaultChecked","indeterminate","disabled"]}},args:{size:"medium",defaultChecked:!0,indeterminate:!1,disabled:!1},argTypes:{size:{control:"inline-radio",options:["small","medium","large","xlarge"],description:"14, 16, 18 and 22px at a 16px root. Medium is the default."},defaultChecked:{control:"boolean"},indeterminate:{control:"boolean"},disabled:{control:"boolean"}},render:e=>a.jsx(r,{"aria-label":"Example",...e},String(e.defaultChecked))},i={},t={parameters:{controls:{exclude:["size"]}},render:e=>a.jsxs("div",{className:"pf-checkbox-story-row",children:[a.jsx(r,{...e,"aria-label":"Small",size:"small"}),a.jsx(r,{...e,"aria-label":"Medium",size:"medium"}),a.jsx(r,{...e,"aria-label":"Large",size:"large"}),a.jsx(r,{...e,"aria-label":"Extra large",size:"xlarge"})]},String(e.defaultChecked))},l={render:e=>a.jsxs("div",{className:"pf-checkbox-story-row",children:[a.jsx(r,{...e,"aria-label":"Unchecked",defaultChecked:!1}),a.jsx(r,{...e,"aria-label":"Checked",defaultChecked:!0}),a.jsx(r,{...e,"aria-label":"Indeterminate",indeterminate:!0}),a.jsx(r,{...e,"aria-label":"Disabled unchecked",disabled:!0,defaultChecked:!1}),a.jsx(r,{...e,"aria-label":"Disabled checked",disabled:!0,defaultChecked:!0}),a.jsx(r,{...e,"aria-label":"Disabled indeterminate",disabled:!0,indeterminate:!0})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
