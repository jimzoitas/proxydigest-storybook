import{j as u,r as p}from"./iframe-C5hSGEMd.js";import{T as h}from"./table-checkbox-D4Gaw8JW.js";import"./preload-helper-PPVm8Dsz.js";import"./checkbox-DA30qw04.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./minus-BpNMBtzU.js";import"./createLucideIcon-C-mYzgRz.js";import"./check-B8E1LM_2.js";import"./CheckboxIndicator-BL-17m7B.js";import"./useRenderElement-91sbfstb.js";import"./useControlled-CLtUPRPb.js";import"./useIsoLayoutEffect-sf6Ri0Ko.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-BrW_urCb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DdbpgcLp.js";import"./reason-parts-DuWnTpOt.js";import"./useLabelableId-DRAwUtRq.js";import"./FieldItemContext-BfkNg6cm.js";import"./useAriaLabelledBy-BCw3Tu3R.js";import"./useValueChanged-CwexUIyj.js";import"./useOpenChangeComplete-Bb1ETHw5.js";import"./index-vjK8kq8c.js";import"./index-DyeoQha9.js";import"./useAnimationFrame-DC8BapJk.js";import"./useOnMount-BXKNotY5.js";import"./useTransitionStatus-bt27XNFw.js";const{expect:l,fn:b,userEvent:x,within:f}=__STORYBOOK_MODULE_TEST__;function C(e){const[d,t]=p.useState(e.checked),[g,k]=p.useState(e.indeterminate);return u.jsx(h,{...e,checked:d,indeterminate:g,onCheckedChange:m=>{t(m),k(!1),e.onCheckedChange(m)}})}const Q={title:"Components/Data Display/Table Checkbox",component:h,tags:["autodocs"],parameters:{controls:{include:["size","checked","indeterminate","disabled"]},docs:{description:{component:"The Data Grid uses the shared Checkbox for row and select-all controls. Supply checked and onCheckedChange to manage selection. Set indeterminate to show a dash for a partial selection. The grid uses the default Checkbox size (16px at a 16px root) for both row and select-all controls. Explicit small (14px) and large (18px) variants remain available. The grid owns the selection column width."}}},args:{size:"default",checked:!1,indeterminate:!1,disabled:!1,"aria-label":"Select row",onCheckedChange:b()},argTypes:{size:{control:"inline-radio",options:["sm","default","lg"]},checked:{control:"boolean"},indeterminate:{control:"boolean"},disabled:{control:"boolean"}},render:e=>u.jsx(C,{...e},`${e.checked}:${e.indeterminate}`)},a={},r={args:{size:"default",checked:!0}},o={args:{size:"sm",checked:!0}},s={args:{size:"lg",checked:!0}},n={args:{indeterminate:!0}},c={args:{disabled:!0}},i={play:async({canvasElement:e,args:d})=>{const t=f(e).getByRole("checkbox");t.focus(),await l(t).toHaveAttribute("data-control-size","default"),await x.keyboard(" "),await l(t).toBeChecked(),await l(d.onCheckedChange).toHaveBeenCalledWith(!0)}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
    await expect(checkbox).toHaveAttribute("data-control-size", "default");
    await userEvent.keyboard(" ");
    await expect(checkbox).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true);
  }
}`,...i.parameters?.docs?.source}}};const V=["Playground","Default","Small","Large","Indeterminate","Disabled","KeyboardSelection"];export{r as Default,c as Disabled,n as Indeterminate,i as KeyboardSelection,s as Large,a as Playground,o as Small,V as __namedExportsOrder,Q as default};
