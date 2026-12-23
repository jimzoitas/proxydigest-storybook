import{j as e}from"./iframe-D7ecLITh.js";import{L as a}from"./label-D7Yl5LnR.js";import{I as p}from"./input-Br36lXZ_.js";import{C as c}from"./checkbox-Cygjit3O.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-nf_xCDMi.js";import"./useIsoLayoutEffect-pwCGSsOl.js";import"./useRenderElement-COqxEoAy.js";import"./useTimeout-Dq9HftfN.js";import"./useOnMount-CcLGciUo.js";import"./useSetFieldFocused-KS-0np9d.js";import"./useBaseUiId-D-slDWIh.js";import"./reason-parts-CsFx4ohV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-OFY3pa5G.js";/* empty css                 */import"./minus-CgE9SdSZ.js";import"./createLucideIcon-DA5lIqZ3.js";import"./check-CqCtNlm4.js";import"./CheckboxIndicator-lfe3lCq7.js";import"./useControlled-jYx4KNm_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-CRZ_FgHV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-f7WWhTQT.js";import"./useAriaLabelledBy-DiNczj2l.js";import"./useOpenChangeComplete-TnWe1FSH.js";import"./index-HZJ1lKLR.js";import"./index-CA8a-HDo.js";import"./useAnimationFrame-B-M0PJfd.js";import"./useTransitionStatus-BofVJ6XF.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
