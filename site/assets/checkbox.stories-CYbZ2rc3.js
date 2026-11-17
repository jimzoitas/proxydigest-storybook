import{j as m}from"./iframe-BUYvqojb.js";/* empty css                      */import{C as p}from"./checkbox-CUwwtwtS.js";import{L as f}from"./label-D0aty6LX.js";import{C as h}from"./catalog.examples-uC4bdQHe.js";import"./preload-helper-PPVm8Dsz.js";import"./minus-BrWs8s8L.js";import"./button-E1P9U0l7.js";import"./Indicator-s8N6TCvb.js";import"./loader-circle-DGnXu8Am.js";import"./input-hpi2s7KK.js";import"./textarea-BfG51GQj.js";import"./radio-group-BKScAL4d.js";import"./circle-BUHAxp54.js";import"./slider-Di4ct-pC.js";import"./stringifyLocale-BMPUsiav.js";import"./card-CZ-gSvQB.js";import"./badge-Cx_pE7N0.js";import"./alert-C8SZpS2s.js";import"./avatar-BpD1WJst.js";import"./separator-Dwk_2pS2.js";import"./Separator-QYl7fCgp.js";import"./skeleton-svpF5_iz.js";import"./progress-D7GcycCn.js";import"./tabs-B3GEtSng.js";import"./accordion-BRDE0EQU.js";import"./accordion-QlntDXNi.js";import"./useCollapsiblePanel-DgktAVh1.js";import"./collapsible-DzpN9VOt.js";import"./dialog-CUkse23B.js";import"./overlay-dialog-DlAH9sob.js";import"./sheet-BjvXOhzX.js";import"./alert-dialog-Ce7706rD.js";import"./hover-card-C1imsuhx.js";import"./dropdown-menu-C98lbUqj.js";import"./menu-CRzVkpHX.js";import"./chevron-right-Bp52iU-K.js";import"./context-menu-B1Yg3yLE.js";import"./calendar-DxEYBShg.js";import"./chevron-left-sdWvZwMU.js";import"./resizable-kPIzhQqZ.js";import"./use-mobile-9YnURjwY.js";import"./grip-vertical-DvDEcdFd.js";import"./table-D2RCl6Qv.js";import"./search-field-DJuMOTnx.js";import"./index.module-Qu6aMwLF.js";const{expect:l,userEvent:g,within:x}=__STORYBOOK_MODULE_TEST__,me={title:"Components/Controls/Checkbox",id:"components-inputs-selection-checkbox",component:p,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["size","defaultChecked","disabled","required"]},docs:{description:{component:"Use Checkbox for independent choices and Radio group for mutually exclusive choices. Checkbox defaults to 16px at a 16px root. Set size to sm for a 14px control or lg for an 18px control. All three sizes use Control tokens and show keyboard focus on the border. Use defaultChecked for the initial state or checked and onCheckedChange to control it. A mixed selection shows a dash. Set name, value and required for forms."}}},render:e=>m.jsxs(f,{className:"pf-story-toolbar",children:[m.jsx(p,{...e},String(e.defaultChecked)),"Vegan"]}),args:{size:"default",defaultChecked:!1,disabled:!1,required:!1,"aria-label":"Vegan"},argTypes:{size:{control:"inline-radio",options:["sm","default","lg"],description:"Small, default and large use 14px, 16px and 18px boxes. Box dimensions scale with the root font size.",table:{defaultValue:{summary:"default"}}},defaultChecked:{control:"select",options:[!1,!0,"indeterminate"]},disabled:{control:"boolean"},required:{control:"boolean"}}},r={},o={...h},t={args:{size:void 0},play:async({canvasElement:e,args:u})=>{const d=x(e).getByRole("checkbox");await l(d).toHaveAttribute("data-control-size",u.size??"default"),d.focus(),await g.keyboard(" "),await l(d).toBeChecked()}},a={args:{defaultChecked:"indeterminate"}},s={args:{disabled:!0}},i={args:{size:"sm",defaultChecked:!0}},n={args:{size:"default",defaultChecked:!0}},c={args:{size:"lg",defaultChecked:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
