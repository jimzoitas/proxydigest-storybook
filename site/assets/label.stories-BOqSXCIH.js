import{j as o}from"./iframe-DKlsR6XM.js";import{L as c}from"./label-B1QeYSxs.js";import{I as s}from"./input-Croy9fTZ.js";import{C as p}from"./checkbox-DkpU08FQ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-BAF-go3k.js";import"./useIsoLayoutEffect-BnKAN8VM.js";import"./useRenderElement-CLiMMVEF.js";import"./useTimeout-DPjM2lmj.js";import"./useOnMount-Blrq9ERs.js";import"./useSetFieldFocused-BbdpcXJa.js";import"./useBaseUiId-JUgFtSut.js";import"./reason-parts-B8-hUmJo.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DMpA857U.js";/* empty css                 */import"./minus-KCY8YPVQ.js";import"./createLucideIcon-DBRTkUs4.js";import"./check-BIWe_Eha.js";import"./CheckboxIndicator-BIyBktQ0.js";import"./useControlled-UKjQJeGo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-BoQA8JIE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-tUx10jk_.js";import"./useAriaLabelledBy-ByN3rBbI.js";import"./useOpenChangeComplete-COoYurnW.js";import"./index-GGqXh_l6.js";import"./index-348cnJUU.js";import"./useAnimationFrame-BrkQX-qO.js";import"./useTransitionStatus-Ccnanaop.js";const{expect:d,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,N={title:"Design System Package/Label",component:c,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option","stacked"]},tone:{control:"select",options:[void 0,"muted"]}}},r={},t={args:{appearance:"field",children:"Document name"},render:n=>o.jsxs("div",{children:[o.jsx(c,{...n,htmlFor:"document-name"}),o.jsx(s,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const i=u(n),m=i.getByRole("textbox",{name:"Document name"});await l.click(i.getByText("Document name")),await d(m).toHaveFocus()}},e={...t,args:{appearance:"stacked",children:"Document name"}},a={render:()=>o.jsxs(c,{appearance:"option",tone:"muted",htmlFor:"volume",children:[o.jsx(p,{id:"volume"})," Volume"]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  ...Field,
  args: {
    appearance: "stacked",
    children: "Document name"
  }
}`,...e.parameters?.docs?.source},description:{story:"Pair the block label with the control id. The parent owns the vertical gap.",...e.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <Label appearance="option" tone="muted" htmlFor="volume">
      <Checkbox id="volume" /> Volume
    </Label>
}`,...a.parameters?.docs?.source}}};const Q=["Playground","Field","Stacked","Option"];export{t as Field,a as Option,r as Playground,e as Stacked,Q as __namedExportsOrder,N as default};
