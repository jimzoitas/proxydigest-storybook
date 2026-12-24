import{j as e}from"./iframe-5QSDXv4I.js";import{L as a}from"./label-B0KiO7VF.js";import{I as p}from"./input-CbKwrxHO.js";import{C as c}from"./checkbox-lnr30owU.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-BgLL59Wg.js";import"./useIsoLayoutEffect-DXNOcR2g.js";import"./useRenderElement-BSKaawJZ.js";import"./useTimeout-DX0UUkDV.js";import"./useOnMount-BnGMAJpP.js";import"./useSetFieldFocused-2FjEcqVL.js";import"./useBaseUiId-CneiHNAg.js";import"./reason-parts-C0VYfhX_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-HO2m8Cb4.js";/* empty css                 */import"./minus-CQiPUW3o.js";import"./createLucideIcon-B0LATc6u.js";import"./check-CSsNGx78.js";import"./CheckboxIndicator-0fysWSO_.js";import"./useControlled-m386SHpM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-DGuC7t7a.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-D2rSQLTG.js";import"./useAriaLabelledBy-jO4z3s-2.js";import"./useOpenChangeComplete-CumvkbLi.js";import"./index-CVO9Hsgf.js";import"./index-DZLiKZ1P.js";import"./useAnimationFrame-S99RLuN1.js";import"./useTransitionStatus-BCFY-7cj.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "field",
    children: "Document name"
  },
  render: args => <div>
      <Label {...args} htmlFor="document-name" />
      <Input id="document-name" defaultValue="Specification.pdf" />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox", {
      name: "Document name"
    });
    await userEvent.click(canvas.getByText("Document name"));
    await expect(input).toHaveFocus();
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <Label appearance="option" tone="muted" htmlFor="volume">
      <Checkbox id="volume" /> Volume
    </Label>
}`,...r.parameters?.docs?.source}}};const N=["Playground","Field","Option"];export{o as Field,r as Option,t as Playground,N as __namedExportsOrder,J as default};
