import{j as u,r as p}from"./iframe-DdmS-fNz.js";import{T as h}from"./table-checkbox-BC5XejxI.js";import"./preload-helper-PPVm8Dsz.js";import"./checkbox-BtSAcR_D.js";/* empty css                 */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./minus-CnV_A970.js";import"./createLucideIcon-sZc0XTcT.js";import"./check-B0cQwKHL.js";import"./CheckboxIndicator-DMT2kfoC.js";import"./useRenderElement-BMpJ4-5r.js";import"./useControlled-C0KEhUbQ.js";import"./useIsoLayoutEffect-nsFW-ifx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-BXd4vNVj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B7-HydOK.js";import"./reason-parts-DEDLZVwP.js";import"./useSetFieldFocused-DgdPNaW6.js";import"./FieldItemContext-n_JVi0QJ.js";import"./useAriaLabelledBy-tNj3VbmE.js";import"./useValueChanged-Caa-4-pt.js";import"./useOpenChangeComplete-DnMIqHce.js";import"./index-BrZxfEcW.js";import"./index-9ewbYbSk.js";import"./useAnimationFrame-BxQCaqRs.js";import"./useOnMount--sR7I9EZ.js";import"./useTransitionStatus-rFGGVKUU.js";const{expect:m,fn:b,userEvent:x,within:C}=__STORYBOOK_MODULE_TEST__;function f(e){const[d,a]=p.useState(e.checked),[g,k]=p.useState(e.indeterminate);return u.jsx(h,{...e,checked:d,indeterminate:g,onCheckedChange:l=>{a(l),k(!1),e.onCheckedChange(l)}})}const V={title:"Components/Data Display/Table Checkbox",component:h,tags:["autodocs"],parameters:{controls:{include:["size","checked","indeterminate","disabled"]},docs:{description:{component:"The Data Grid uses the package Checkbox for row and select-all controls. Supply checked and onCheckedChange to manage selection. Set indeterminate to show a dash for a partial selection. The grid uses the default Checkbox size (16px at a 16px root) for both row and select-all controls. Explicit small (14px) and large (18px) variants remain available. The grid owns the selection column width."}}},args:{size:"default",checked:!1,indeterminate:!1,disabled:!1,"aria-label":"Select row",onCheckedChange:b()},argTypes:{size:{control:"inline-radio",options:["sm","default","lg"]},checked:{control:"boolean"},indeterminate:{control:"boolean"},disabled:{control:"boolean"}},render:e=>u.jsx(f,{...e},`${e.checked}:${e.indeterminate}`)},t={},r={args:{size:"default",checked:!0}},o={args:{size:"sm",checked:!0}},s={args:{size:"lg",checked:!0}},n={args:{indeterminate:!0}},c={args:{disabled:!0}},i={play:async({canvasElement:e,args:d})=>{const a=C(e).getByRole("checkbox");a.focus(),await m(a).toHaveAttribute("data-size","medium"),await x.keyboard(" "),await m(a).toBeChecked(),await m(d.onCheckedChange).toHaveBeenCalledWith(!0)}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const X=["Playground","Default","Small","Large","Indeterminate","Disabled","KeyboardSelection"];export{r as Default,c as Disabled,n as Indeterminate,i as KeyboardSelection,s as Large,t as Playground,o as Small,X as __namedExportsOrder,V as default};
