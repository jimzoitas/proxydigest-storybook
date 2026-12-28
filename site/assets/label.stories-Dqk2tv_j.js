import{j as e}from"./iframe-9vHCk13H.js";import{L as a}from"./label-BM4jWNAx.js";import{I as p}from"./input-CMdiJ141.js";import{C as c}from"./checkbox-BVqfRLzj.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-B4UE9x3X.js";import"./useIsoLayoutEffect-CQrBOO-Q.js";import"./useRenderElement-CEoqrs7D.js";import"./useTimeout-DAEBCcX4.js";import"./useOnMount-CajhSXcq.js";import"./useSetFieldFocused-B8oNLkpy.js";import"./useBaseUiId-D55QBif9.js";import"./reason-parts-B1ItN28o.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CPcEdqBt.js";/* empty css                 */import"./minus-ChxlHURJ.js";import"./createLucideIcon-A_HrEFZl.js";import"./check-hhJsmQx9.js";import"./CheckboxIndicator-BO4lwK1k.js";import"./useControlled-DoF6pZFz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-E6VPrajO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-Cutl0lyf.js";import"./useAriaLabelledBy-CMtfJqoA.js";import"./useOpenChangeComplete-CwmywebT.js";import"./index-CGT1Q1B9.js";import"./index-By3fwoPL.js";import"./useAnimationFrame-DWeSlrue.js";import"./useTransitionStatus-lrg2kPqL.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
