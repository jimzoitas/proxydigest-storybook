import{j as e}from"./iframe-CWT8Fsp-.js";import{L as a}from"./label-plnCIpDe.js";import{I as p}from"./input-DSXbwLOK.js";import{C as c}from"./checkbox-CfCSlv_N.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-CWzu3Ove.js";import"./useIsoLayoutEffect-VsLsfPk5.js";import"./useRenderElement-C-4xE0Tj.js";import"./useTimeout-MgtvuwX8.js";import"./useOnMount-4Fe3eXBu.js";import"./useSetFieldFocused-Dh1Mk4bI.js";import"./useBaseUiId-CO02bo3d.js";import"./reason-parts-CWbMNCow.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-VsjMvpcE.js";/* empty css                 */import"./minus-DLYWGby_.js";import"./createLucideIcon-C4HzpD4h.js";import"./check-DdJnLVrJ.js";import"./CheckboxIndicator-WM33v4Vl.js";import"./useControlled-BnQv_GHH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-GmnsL-s4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-DZGdXXpJ.js";import"./useAriaLabelledBy-B7NjZk_n.js";import"./useOpenChangeComplete-VHPLWzMe.js";import"./index-DgmKe9t2.js";import"./index-CWXQirQB.js";import"./useAnimationFrame-DQkhMjpF.js";import"./useTransitionStatus-BGHBi9tQ.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
