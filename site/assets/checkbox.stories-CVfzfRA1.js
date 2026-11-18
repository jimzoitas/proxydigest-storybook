import{j as m}from"./iframe-DtSphGVc.js";/* empty css                      */import{C as p}from"./checkbox-DKGlpd5l.js";import{L as f}from"./label-DGVYlsMJ.js";import{C as h}from"./catalog.examples-DgTkKg0o.js";import"./preload-helper-PPVm8Dsz.js";import"./minus-BGao5gPV.js";import"./button-fZ8R-AvC.js";import"./Indicator-Bp04mC6S.js";import"./loader-circle-CKvt71yS.js";import"./input-DyU61ZsC.js";import"./textarea-BpsJnVJj.js";import"./radio-group-CaS_v-G2.js";import"./circle-Vcizducv.js";import"./slider-Dga7srkC.js";import"./stringifyLocale-BMPUsiav.js";import"./card-Cr4V98kL.js";import"./badge-DMHfI2ir.js";import"./alert-BANXDBwS.js";import"./avatar-Pop3EMXF.js";import"./separator-BwdFwkiw.js";import"./Separator-zO4vqkbE.js";import"./skeleton-DVv_kbQS.js";import"./progress-QM9HUDHE.js";import"./tabs-BIq0wmW4.js";import"./accordion-DVah6sD4.js";import"./accordion-DNPPG7Rv.js";import"./useCollapsiblePanel-DXBRTza6.js";import"./collapsible-BSLT47gP.js";import"./dialog-BC8ikXUj.js";import"./overlay-dialog-C1iZUqKV.js";import"./sheet-XDjP6Zxs.js";import"./alert-dialog-DsvSV-1c.js";import"./hover-card-NRVlLetE.js";import"./dropdown-menu-A5VXVQeg.js";import"./menu-DdGXGi9E.js";import"./chevron-right-BQGQi5Mt.js";import"./context-menu-CHn8BPMZ.js";import"./calendar-Di89Foh6.js";import"./chevron-left-CEfN2o5r.js";import"./resizable-dSlb91lb.js";import"./use-mobile-1tRm5BE4.js";import"./grip-vertical-RluI_O8_.js";import"./table-CdzGNTCA.js";import"./search-field-DZVst60G.js";import"./index.module-DhLSCc3a.js";const{expect:l,userEvent:g,within:x}=__STORYBOOK_MODULE_TEST__,me={title:"Components/Controls/Checkbox",id:"components-inputs-selection-checkbox",component:p,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["size","defaultChecked","disabled","required"]},docs:{description:{component:"Use Checkbox for independent choices and Radio group for mutually exclusive choices. Checkbox defaults to 16px at a 16px root. Set size to sm for a 14px control or lg for an 18px control. All three sizes use Control tokens and show keyboard focus on the border. Use defaultChecked for the initial state or checked and onCheckedChange to control it. A mixed selection shows a dash. Set name, value and required for forms."}}},render:e=>m.jsxs(f,{className:"pf-story-toolbar",children:[m.jsx(p,{...e},String(e.defaultChecked)),"Vegan"]}),args:{size:"default",defaultChecked:!1,disabled:!1,required:!1,"aria-label":"Vegan"},argTypes:{size:{control:"inline-radio",options:["sm","default","lg"],description:"Small, default and large use 14px, 16px and 18px boxes. Box dimensions scale with the root font size.",table:{defaultValue:{summary:"default"}}},defaultChecked:{control:"select",options:[!1,!0,"indeterminate"]},disabled:{control:"boolean"},required:{control:"boolean"}}},r={},o={...h},t={args:{size:void 0},play:async({canvasElement:e,args:u})=>{const d=x(e).getByRole("checkbox");await l(d).toHaveAttribute("data-control-size",u.size??"default"),d.focus(),await g.keyboard(" "),await l(d).toBeChecked()}},a={args:{defaultChecked:"indeterminate"}},s={args:{disabled:!0}},i={args:{size:"sm",defaultChecked:!0}},n={args:{size:"default",defaultChecked:!0}},c={args:{size:"lg",defaultChecked:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
