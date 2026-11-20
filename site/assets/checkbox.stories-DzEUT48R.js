import{j as m}from"./iframe-Dl1lDpzy.js";/* empty css                      */import{C as p}from"./checkbox-DoW35lTr.js";import{L as f}from"./label-BP-CyVRA.js";import{C as h}from"./catalog.examples-Nul9UNSY.js";import"./preload-helper-PPVm8Dsz.js";import"./minus-D8gY9Q7x.js";import"./button-BSELBa7P.js";import"./Indicator-B4a0lBmn.js";import"./loader-circle-Nde9cJwr.js";import"./input-C8Jgleae.js";import"./textarea-rhsJmV8-.js";import"./radio-group-EazDPLGI.js";import"./circle-CDbQ0yTh.js";import"./slider--VDGeyoz.js";import"./stringifyLocale-BMPUsiav.js";import"./card-DVqCrqZF.js";import"./badge-C_gh9Fxq.js";import"./alert-BRRv5eCp.js";import"./avatar-B4aLOOGx.js";import"./separator-B86NkOt7.js";import"./Separator-DTHddR52.js";import"./skeleton-Bv6B6lMS.js";import"./progress-DyqGmlHj.js";import"./tabs-BOvK65xF.js";import"./accordion-Xj1014La.js";import"./accordion-DObkRNFr.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./collapsible-xn5OXJtJ.js";import"./dialog-Bc3pQdT_.js";import"./overlay-dialog-BFwsuOBu.js";import"./sheet-BXvHeCVK.js";import"./alert-dialog-y_SZWPbJ.js";import"./hover-card-BEzW9itM.js";import"./dropdown-menu-lQucYkwu.js";import"./menu-dmM5Em3E.js";import"./chevron-right-BoGOSJYF.js";import"./context-menu-CcIrk2OC.js";import"./calendar-BhytOQZY.js";import"./chevron-left-Bqqyj8Pi.js";import"./resizable-B_NVzpQl.js";import"./use-mobile-9rIIVi9O.js";import"./grip-vertical-Cp8YKylH.js";import"./table-BqZG1QJT.js";import"./search-field-ezvuKQT2.js";import"./index.module-CdUWkv7M.js";const{expect:l,userEvent:g,within:x}=__STORYBOOK_MODULE_TEST__,me={title:"Components/Controls/Checkbox",id:"components-inputs-selection-checkbox",component:p,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["size","defaultChecked","disabled","required"]},docs:{description:{component:"Use Checkbox for independent choices and Radio group for mutually exclusive choices. Checkbox defaults to 16px at a 16px root. Set size to sm for a 14px control or lg for an 18px control. All three sizes use Control tokens and show keyboard focus on the border. Use defaultChecked for the initial state or checked and onCheckedChange to control it. A mixed selection shows a dash. Set name, value and required for forms."}}},render:e=>m.jsxs(f,{className:"pf-story-toolbar",children:[m.jsx(p,{...e},String(e.defaultChecked)),"Vegan"]}),args:{size:"default",defaultChecked:!1,disabled:!1,required:!1,"aria-label":"Vegan"},argTypes:{size:{control:"inline-radio",options:["sm","default","lg"],description:"Small, default and large use 14px, 16px and 18px boxes. Box dimensions scale with the root font size.",table:{defaultValue:{summary:"default"}}},defaultChecked:{control:"select",options:[!1,!0,"indeterminate"]},disabled:{control:"boolean"},required:{control:"boolean"}}},r={},o={...h},t={args:{size:void 0},play:async({canvasElement:e,args:u})=>{const d=x(e).getByRole("checkbox");await l(d).toHaveAttribute("data-control-size",u.size??"default"),d.focus(),await g.keyboard(" "),await l(d).toBeChecked()}},a={args:{defaultChecked:"indeterminate"}},s={args:{disabled:!0}},i={args:{size:"sm",defaultChecked:!0}},n={args:{size:"default",defaultChecked:!0}},c={args:{size:"lg",defaultChecked:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
