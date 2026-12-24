import{j as e}from"./iframe-n_ScVHF3.js";import{L as a}from"./label-Cy_keWhx.js";import{I as p}from"./input-BwhQ3Pj_.js";import{C as c}from"./checkbox-DDNLF35Z.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-CCW-8SoO.js";import"./useIsoLayoutEffect-BZKGYXe5.js";import"./useRenderElement-C7hcBxpO.js";import"./useTimeout-BBcPGpJf.js";import"./useOnMount-Cw4jf3FR.js";import"./useSetFieldFocused-D8bygEfC.js";import"./useBaseUiId-Dpnpus15.js";import"./reason-parts-CNCo8mYi.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BKYJljo9.js";/* empty css                 */import"./minus-C5R71iwI.js";import"./createLucideIcon-D1HmzuNl.js";import"./check-CUiC3xyw.js";import"./CheckboxIndicator-CbO4cqhJ.js";import"./useControlled-DzNxQxrt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-DDFxKfLq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-JRXEF6cY.js";import"./useAriaLabelledBy-CQ9Ca2Zo.js";import"./useOpenChangeComplete-D6-gflYs.js";import"./index-DD8GbDvT.js";import"./index-DsqXYM8e.js";import"./useAnimationFrame-D4Nu98MX.js";import"./useTransitionStatus-q_lChy1m.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
