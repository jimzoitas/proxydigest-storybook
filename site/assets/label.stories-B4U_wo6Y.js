import{j as e}from"./iframe-CI-6tmy7.js";import{L as a}from"./label-f9eeHWO1.js";import{I as p}from"./input-P2vYR2xE.js";import{C as c}from"./checkbox-CXMjRaws.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-ClbTEdy2.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./useRenderElement-D4bmD4Hq.js";import"./useTimeout-BOmxoF2O.js";import"./useOnMount-8F79bJUE.js";import"./useSetFieldFocused-CuTDfQn7.js";import"./useBaseUiId-JGpKzFHW.js";import"./reason-parts-P3LH08wZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DiHdu5Cc.js";/* empty css                 */import"./minus-CkkfLKmX.js";import"./createLucideIcon-BfWibGJW.js";import"./check-D4i1A0sP.js";import"./CheckboxIndicator-GIlpyn2m.js";import"./useControlled-D8Qkz5UH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-Ryu_4Gie.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-DG209z5_.js";import"./useAriaLabelledBy-B6x8wcdS.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useTransitionStatus-Dy8URyuQ.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
