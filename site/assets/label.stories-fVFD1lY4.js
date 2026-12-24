import{j as e}from"./iframe-BMpJfKQF.js";import{L as a}from"./label-DGTrzt-F.js";import{I as p}from"./input-JGGIdQ12.js";import{C as c}from"./checkbox-D9OaU-Cv.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-DaN8TZeI.js";import"./useIsoLayoutEffect-BNeuv6u9.js";import"./useRenderElement-DGLI-SKB.js";import"./useTimeout-BcHCrjqM.js";import"./useOnMount-BrM3B32C.js";import"./useSetFieldFocused-CX6hwvHQ.js";import"./useBaseUiId-V04snBY0.js";import"./reason-parts-Dmjqc6E2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CCBmQH1G.js";/* empty css                 */import"./minus-DuCK_U5F.js";import"./createLucideIcon-0xnikPJF.js";import"./check-GWyjJljd.js";import"./CheckboxIndicator-D9dDS54s.js";import"./useControlled-BxuIqtgl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-D0vJOMvc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-BKteh8gv.js";import"./useAriaLabelledBy-e66eo5ze.js";import"./useOpenChangeComplete-P2XnoD96.js";import"./index--fd1x6oB.js";import"./index-DiMbhs-C.js";import"./useAnimationFrame-DZxbl1Fo.js";import"./useTransitionStatus-BvU8I1xP.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
