import{j as e}from"./iframe--lUCpGgJ.js";import{L as a}from"./label-DooSui06.js";import{I as p}from"./input-D6m9fEcN.js";import{C as c}from"./checkbox-C-oFd59x.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-Cq3G3ehn.js";import"./useIsoLayoutEffect-bOg3ttA8.js";import"./useRenderElement-p3KQMu65.js";import"./useTimeout-BnJoqPgA.js";import"./useOnMount-CKiozzbL.js";import"./useSetFieldFocused-WlS383F-.js";import"./useBaseUiId-CmvV9zgr.js";import"./reason-parts-DcNCdtyY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B9-UOONt.js";/* empty css                 */import"./minus-iP896LlP.js";import"./createLucideIcon-C5mvLbmv.js";import"./check-DeM7WbxY.js";import"./CheckboxIndicator-CgfoGOpt.js";import"./useControlled-CtK9112n.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-CLntik08.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-De6p-tkx.js";import"./useAriaLabelledBy-BBo-BAJ7.js";import"./useOpenChangeComplete-BwGWjLw_.js";import"./index-DF6pDMWZ.js";import"./index-yd6ni-bC.js";import"./useAnimationFrame-DJlJwFVj.js";import"./useTransitionStatus-DUmdn6aK.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
