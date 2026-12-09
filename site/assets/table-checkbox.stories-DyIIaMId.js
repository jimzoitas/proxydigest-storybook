import{j as u,r as p}from"./iframe-D4jK_Ide.js";import{T as h}from"./table-checkbox-D5wCcLaG.js";import"./preload-helper-PPVm8Dsz.js";import"./checkbox-CyRyYIRn.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./minus-xQrKBFhF.js";import"./createLucideIcon-CmcOSHWI.js";import"./check-K-LOPUSG.js";import"./CheckboxIndicator-CtigtbbB.js";import"./useRenderElement-CPECTe_W.js";import"./useControlled-BHEFrPGS.js";import"./useIsoLayoutEffect-B8L085V6.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-DDev0ud-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BTTUuaf-.js";import"./reason-parts-rOH9-Obl.js";import"./useLabelableId-xbaD-QGo.js";import"./FieldItemContext-DwGb7S54.js";import"./useAriaLabelledBy-DKOU7opt.js";import"./useValueChanged-B9aXT9YU.js";import"./useOpenChangeComplete-2j9f9kq9.js";import"./index-7RPOHy_v.js";import"./index-63yOePes.js";import"./useAnimationFrame-Cp4fywOS.js";import"./useOnMount-PmVZDST3.js";import"./useTransitionStatus-BCuDk_Hk.js";const{expect:l,fn:b,userEvent:x,within:f}=__STORYBOOK_MODULE_TEST__;function C(e){const[d,t]=p.useState(e.checked),[g,k]=p.useState(e.indeterminate);return u.jsx(h,{...e,checked:d,indeterminate:g,onCheckedChange:m=>{t(m),k(!1),e.onCheckedChange(m)}})}const Q={title:"Components/Data Display/Table Checkbox",component:h,tags:["autodocs"],parameters:{controls:{include:["size","checked","indeterminate","disabled"]},docs:{description:{component:"The Data Grid uses the shared Checkbox for row and select-all controls. Supply checked and onCheckedChange to manage selection. Set indeterminate to show a dash for a partial selection. The grid uses the default Checkbox size (16px at a 16px root) for both row and select-all controls. Explicit small (14px) and large (18px) variants remain available. The grid owns the selection column width."}}},args:{size:"default",checked:!1,indeterminate:!1,disabled:!1,"aria-label":"Select row",onCheckedChange:b()},argTypes:{size:{control:"inline-radio",options:["sm","default","lg"]},checked:{control:"boolean"},indeterminate:{control:"boolean"},disabled:{control:"boolean"}},render:e=>u.jsx(C,{...e},`${e.checked}:${e.indeterminate}`)},a={},r={args:{size:"default",checked:!0}},o={args:{size:"sm",checked:!0}},s={args:{size:"lg",checked:!0}},n={args:{indeterminate:!0}},c={args:{disabled:!0}},i={play:async({canvasElement:e,args:d})=>{const t=f(e).getByRole("checkbox");t.focus(),await l(t).toHaveAttribute("data-control-size","default"),await x.keyboard(" "),await l(t).toBeChecked(),await l(d.onCheckedChange).toHaveBeenCalledWith(!0)}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
