import{j as m}from"./iframe-CNrmOxUU.js";/* empty css                      */import{C as p}from"./checkbox-CNPoe955.js";import{L as f}from"./label-C0H0vs4m.js";import{C as h}from"./catalog.examples-eO6wUhzd.js";import"./preload-helper-PPVm8Dsz.js";import"./minus-BtIINb55.js";import"./button-DCLvV-6D.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";import"./input-D0WTQGcE.js";import"./textarea-2pjUj096.js";import"./radio-group-DCl_1TuQ.js";import"./circle-Dsy9hFyy.js";import"./slider-Cu4YxG0Z.js";import"./stringifyLocale-BMPUsiav.js";import"./card-DyQFYPXv.js";import"./badge-Dkeo1nUP.js";import"./alert-DmESaPde.js";import"./avatar-BF8x4I50.js";import"./separator-CY0axqhH.js";import"./Separator-CZGwFj8V.js";import"./skeleton-15SZqd6J.js";import"./progress-wHWw1xWW.js";import"./tabs-CoSfMWRI.js";import"./accordion-CALr-DYO.js";import"./accordion-_PUOocUf.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./collapsible-DLvPSKvr.js";import"./dialog-C48ISP_I.js";import"./overlay-dialog-D9Z2ASxw.js";import"./sheet-BArGBHME.js";import"./alert-dialog-c3YT2Ewq.js";import"./hover-card-Bnq_U3OD.js";import"./dropdown-menu-BY4BlVki.js";import"./menu-CpdC5Mol.js";import"./chevron-right-DuVoHRiK.js";import"./context-menu-hk1LNUHk.js";import"./calendar-DC9jsri-.js";import"./chevron-left-Bz-2x9ti.js";import"./resizable-C2FjG4-0.js";import"./use-mobile-aXhyYgQ4.js";import"./grip-vertical-D7TV5BqO.js";import"./table-DPZwEaGi.js";import"./search-field-Bjw0_0dO.js";import"./index.module-C6D1NF8y.js";const{expect:l,userEvent:g,within:x}=__STORYBOOK_MODULE_TEST__,me={title:"Components/Controls/Checkbox",id:"components-inputs-selection-checkbox",component:p,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["size","defaultChecked","disabled","required"]},docs:{description:{component:"Use Checkbox for independent choices and Radio group for mutually exclusive choices. Checkbox defaults to 16px at a 16px root. Set size to sm for a 14px control or lg for an 18px control. All three sizes use Control tokens and show keyboard focus on the border. Use defaultChecked for the initial state or checked and onCheckedChange to control it. A mixed selection shows a dash. Set name, value and required for forms."}}},render:e=>m.jsxs(f,{className:"pf-story-toolbar",children:[m.jsx(p,{...e},String(e.defaultChecked)),"Vegan"]}),args:{size:"default",defaultChecked:!1,disabled:!1,required:!1,"aria-label":"Vegan"},argTypes:{size:{control:"inline-radio",options:["sm","default","lg"],description:"Small, default and large use 14px, 16px and 18px boxes. Box dimensions scale with the root font size.",table:{defaultValue:{summary:"default"}}},defaultChecked:{control:"select",options:[!1,!0,"indeterminate"]},disabled:{control:"boolean"},required:{control:"boolean"}}},r={},o={...h},t={args:{size:void 0},play:async({canvasElement:e,args:u})=>{const d=x(e).getByRole("checkbox");await l(d).toHaveAttribute("data-control-size",u.size??"default"),d.focus(),await g.keyboard(" "),await l(d).toBeChecked()}},a={args:{defaultChecked:"indeterminate"}},s={args:{disabled:!0}},i={args:{size:"sm",defaultChecked:!0}},n={args:{size:"default",defaultChecked:!0}},c={args:{size:"lg",defaultChecked:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
