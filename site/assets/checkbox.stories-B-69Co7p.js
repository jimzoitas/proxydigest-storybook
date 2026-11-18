import{j as m}from"./iframe-BPqeFqF_.js";/* empty css                      */import{C as p}from"./checkbox-N6zN72Sw.js";import{L as f}from"./label-TsleLH93.js";import{C as h}from"./catalog.examples-DJNq9Tpb.js";import"./preload-helper-PPVm8Dsz.js";import"./minus-LBppxXmt.js";import"./button-CY8j4oTw.js";import"./Indicator-D-WhyHdK.js";import"./loader-circle-Di0UvZN9.js";import"./input-jo3goDR4.js";import"./textarea-BRyeuo5x.js";import"./radio-group-Hfc2ey6v.js";import"./circle-eENTCEVT.js";import"./slider-KqirshxU.js";import"./stringifyLocale-BMPUsiav.js";import"./card-jpHfd9SG.js";import"./badge-h-1BWkpz.js";import"./alert-BPyV9DXK.js";import"./avatar-CCIuNEdG.js";import"./separator-DG9-XOmg.js";import"./Separator-C-DTjUAn.js";import"./skeleton-Bqtcu_hj.js";import"./progress-DAYpipkI.js";import"./tabs-DLNnBJ8Y.js";import"./accordion-d8bSI3UL.js";import"./accordion-B5M3HWOz.js";import"./useCollapsiblePanel-By72snYP.js";import"./collapsible-Clx_FpOz.js";import"./dialog-C3j1F8hO.js";import"./overlay-dialog-9d4oFPMz.js";import"./sheet-DvHAUoAm.js";import"./alert-dialog-BxHi0KtQ.js";import"./hover-card-CyAi-9AY.js";import"./dropdown-menu-dGPn6CNe.js";import"./menu-BoQpY8ab.js";import"./chevron-right-Cjk-HvYK.js";import"./context-menu-1h4EV6w2.js";import"./calendar-DQNPJ0mO.js";import"./chevron-left-BXBACkqQ.js";import"./resizable-Bgg8Q7qz.js";import"./use-mobile-DD1_lPiH.js";import"./grip-vertical-CrMeTnda.js";import"./table-KaLg_9UT.js";import"./search-field-DpJ5Lg1i.js";import"./index.module-LPyEgvGY.js";const{expect:l,userEvent:g,within:x}=__STORYBOOK_MODULE_TEST__,me={title:"Components/Controls/Checkbox",id:"components-inputs-selection-checkbox",component:p,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["size","defaultChecked","disabled","required"]},docs:{description:{component:"Use Checkbox for independent choices and Radio group for mutually exclusive choices. Checkbox defaults to 16px at a 16px root. Set size to sm for a 14px control or lg for an 18px control. All three sizes use Control tokens and show keyboard focus on the border. Use defaultChecked for the initial state or checked and onCheckedChange to control it. A mixed selection shows a dash. Set name, value and required for forms."}}},render:e=>m.jsxs(f,{className:"pf-story-toolbar",children:[m.jsx(p,{...e},String(e.defaultChecked)),"Vegan"]}),args:{size:"default",defaultChecked:!1,disabled:!1,required:!1,"aria-label":"Vegan"},argTypes:{size:{control:"inline-radio",options:["sm","default","lg"],description:"Small, default and large use 14px, 16px and 18px boxes. Box dimensions scale with the root font size.",table:{defaultValue:{summary:"default"}}},defaultChecked:{control:"select",options:[!1,!0,"indeterminate"]},disabled:{control:"boolean"},required:{control:"boolean"}}},r={},o={...h},t={args:{size:void 0},play:async({canvasElement:e,args:u})=>{const d=x(e).getByRole("checkbox");await l(d).toHaveAttribute("data-control-size",u.size??"default"),d.focus(),await g.keyboard(" "),await l(d).toBeChecked()}},a={args:{defaultChecked:"indeterminate"}},s={args:{disabled:!0}},i={args:{size:"sm",defaultChecked:!0}},n={args:{size:"default",defaultChecked:!0}},c={args:{size:"lg",defaultChecked:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Checkboxes
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    size: undefined
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const checkbox = within(canvasElement).getByRole("checkbox");
    await expect(checkbox).toHaveAttribute("data-control-size", args.size ?? "default");
    checkbox.focus();
    await userEvent.keyboard(" ");
    await expect(checkbox).toBeChecked();
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: "indeterminate"
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    size: "sm",
    defaultChecked: true
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    size: "default",
    defaultChecked: true
  }
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: "lg",
    defaultChecked: true
  }
}`,...c.parameters?.docs?.source}}};const pe=["Playground","ExistingExample","KeyboardSelection","Indeterminate","Disabled","Small","Default","Large"];export{n as Default,s as Disabled,o as ExistingExample,a as Indeterminate,t as KeyboardSelection,c as Large,r as Playground,i as Small,pe as __namedExportsOrder,me as default};
