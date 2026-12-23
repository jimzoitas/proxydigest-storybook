import{j as e}from"./iframe-Dp9CunYc.js";import{L as a}from"./label-CtkbkBKa.js";import{I as p}from"./input-BY0pYjyM.js";import{C as c}from"./checkbox-Re9HoPsT.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-BCbxXYw-.js";import"./useIsoLayoutEffect-QOxjTB-R.js";import"./useRenderElement-BMQS2B-O.js";import"./useTimeout-CmSkCxUl.js";import"./useOnMount-CfUXkhXA.js";import"./useSetFieldFocused-BKaLimBJ.js";import"./useBaseUiId-DVRZtKqT.js";import"./reason-parts-DBE8CJDB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Ue9AWlmU.js";/* empty css                 */import"./minus-CvmQRQdu.js";import"./createLucideIcon-DU9i4hvi.js";import"./check-DHNDAnMD.js";import"./CheckboxIndicator-CgcfSOhx.js";import"./useControlled-DTC6qiWK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-BaklwHI2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-zZBw8wVm.js";import"./useAriaLabelledBy-CUsyqXin.js";import"./useOpenChangeComplete-Xtsln21q.js";import"./index-BkFKpZNR.js";import"./index-CHo2YtzX.js";import"./useAnimationFrame-BuJhLcAI.js";import"./useTransitionStatus-DqvTOJn5.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
