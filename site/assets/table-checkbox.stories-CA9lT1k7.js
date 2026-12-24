import{j as u,r as p}from"./iframe-DHcDB0YW.js";import{T as h}from"./table-checkbox-DDokmCc7.js";import"./preload-helper-PPVm8Dsz.js";import"./checkbox-CuBTHsk0.js";/* empty css                 */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./minus-3y_pL3_K.js";import"./createLucideIcon-BasMycqt.js";import"./check-BCEkTAdQ.js";import"./CheckboxIndicator-Dhl1Tmve.js";import"./useRenderElement-DOmKKNlb.js";import"./useControlled-6eABcNym.js";import"./useIsoLayoutEffect-BXm1TZes.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-DWp3Zw9Y.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CYJ716ff.js";import"./reason-parts-CyKaMdPu.js";import"./useSetFieldFocused-Fs8pf88D.js";import"./FieldItemContext-Bd4QFzy1.js";import"./useAriaLabelledBy-BPNsFBUa.js";import"./useValueChanged-B_pZsCdI.js";import"./useOpenChangeComplete-CTUAqlry.js";import"./index-B1RUuqpb.js";import"./index-B82iKqUg.js";import"./useAnimationFrame-C13GG-rO.js";import"./useOnMount-q0Dh6xEj.js";import"./useTransitionStatus-MXwWujfm.js";const{expect:m,fn:b,userEvent:x,within:f}=__STORYBOOK_MODULE_TEST__;function C(e){const[d,t]=p.useState(e.checked),[g,k]=p.useState(e.indeterminate);return u.jsx(h,{...e,checked:d,indeterminate:g,onCheckedChange:l=>{t(l),k(!1),e.onCheckedChange(l)}})}const Q={title:"Components/Data Display/Table Checkbox",component:h,tags:["autodocs"],parameters:{controls:{include:["size","checked","indeterminate","disabled"]},docs:{description:{component:"The Data Grid uses the default 16px Checkbox for row and select-all controls. Supply checked and onCheckedChange to manage selection. Set indeterminate to show a dash for a partial selection. The grid owns the selection column width."}}},args:{size:"default",checked:!1,indeterminate:!1,disabled:!1,"aria-label":"Select row",onCheckedChange:b()},argTypes:{size:{control:"inline-radio",options:["sm","default","lg","xl"],description:"At a 16px root, sm is 14px, default is 16px, lg is 18px and xl is 22px.",table:{defaultValue:{summary:"default"}}},checked:{control:"boolean"},indeterminate:{control:"boolean"},disabled:{control:"boolean"}},render:e=>u.jsx(C,{...e},`${e.checked}:${e.indeterminate}`)},a={},r={args:{size:"default",checked:!0}},o={args:{size:"sm",checked:!0}},s={args:{size:"lg",checked:!0}},n={args:{indeterminate:!0}},c={args:{disabled:!0}},i={play:async({canvasElement:e,args:d})=>{const t=f(e).getByRole("checkbox");t.focus(),await m(t).toHaveAttribute("data-size","medium"),await x.keyboard(" "),await m(t).toBeChecked(),await m(d.onCheckedChange).toHaveBeenCalledWith(!0)}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
