import{j as u,r as p}from"./iframe-CI-6tmy7.js";import{T as h}from"./table-checkbox-DIa_rd-v.js";import"./preload-helper-PPVm8Dsz.js";import"./checkbox-CXMjRaws.js";/* empty css                 */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./minus-CkkfLKmX.js";import"./createLucideIcon-BfWibGJW.js";import"./check-D4i1A0sP.js";import"./CheckboxIndicator-GIlpyn2m.js";import"./useRenderElement-D4bmD4Hq.js";import"./useControlled-D8Qkz5UH.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-Ryu_4Gie.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-JGpKzFHW.js";import"./reason-parts-P3LH08wZ.js";import"./useSetFieldFocused-CuTDfQn7.js";import"./FieldItemContext-DG209z5_.js";import"./useAriaLabelledBy-B6x8wcdS.js";import"./useValueChanged-DiHdu5Cc.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useOnMount-8F79bJUE.js";import"./useTransitionStatus-Dy8URyuQ.js";const{expect:m,fn:b,userEvent:x,within:f}=__STORYBOOK_MODULE_TEST__;function C(e){const[d,t]=p.useState(e.checked),[g,k]=p.useState(e.indeterminate);return u.jsx(h,{...e,checked:d,indeterminate:g,onCheckedChange:l=>{t(l),k(!1),e.onCheckedChange(l)}})}const Q={title:"Components/Data Display/Table Checkbox",component:h,tags:["autodocs"],parameters:{controls:{include:["size","checked","indeterminate","disabled"]},docs:{description:{component:"The Data Grid uses the default 16px Checkbox for row and select-all controls. Supply checked and onCheckedChange to manage selection. Set indeterminate to show a dash for a partial selection. The grid owns the selection column width."}}},args:{size:"default",checked:!1,indeterminate:!1,disabled:!1,"aria-label":"Select row",onCheckedChange:b()},argTypes:{size:{control:"inline-radio",options:["sm","default","lg","xl"],description:"At a 16px root, sm is 14px, default is 16px, lg is 18px and xl is 22px.",table:{defaultValue:{summary:"default"}}},checked:{control:"boolean"},indeterminate:{control:"boolean"},disabled:{control:"boolean"}},render:e=>u.jsx(C,{...e},`${e.checked}:${e.indeterminate}`)},a={},r={args:{size:"default",checked:!0}},o={args:{size:"sm",checked:!0}},s={args:{size:"lg",checked:!0}},n={args:{indeterminate:!0}},c={args:{disabled:!0}},i={play:async({canvasElement:e,args:d})=>{const t=f(e).getByRole("checkbox");t.focus(),await m(t).toHaveAttribute("data-size","medium"),await x.keyboard(" "),await m(t).toBeChecked(),await m(d.onCheckedChange).toHaveBeenCalledWith(!0)}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    size: "default",
    checked: true
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    size: "sm",
    checked: true
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    size: "lg",
    checked: true
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    indeterminate: true
  }
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...c.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const checkbox = within(canvasElement).getByRole("checkbox");
    checkbox.focus();
    await expect(checkbox).toHaveAttribute("data-size", "medium");
    await userEvent.keyboard(" ");
    await expect(checkbox).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true);
  }
}`,...i.parameters?.docs?.source}}};const X=["Playground","Default","Small","Large","Indeterminate","Disabled","KeyboardSelection"];export{r as Default,c as Disabled,n as Indeterminate,i as KeyboardSelection,s as Large,a as Playground,o as Small,X as __namedExportsOrder,Q as default};
