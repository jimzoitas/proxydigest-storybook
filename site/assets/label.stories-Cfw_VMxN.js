import{j as e}from"./iframe-CW8N-ZDm.js";import{L as a}from"./label-CqXNerN-.js";import{I as p}from"./input-TG65f052.js";import{C as c}from"./checkbox-DfnqvJwk.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-C2DvGM9z.js";import"./useIsoLayoutEffect-CR0RURkk.js";import"./useRenderElement-BJKRzlYf.js";import"./useTimeout-DXq4-qQ9.js";import"./useOnMount-C6NUBQeL.js";import"./useSetFieldFocused-BvsJ1p_s.js";import"./useBaseUiId-wGG5l8Ls.js";import"./reason-parts-Cg-S9_s3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B3VxAVkT.js";/* empty css                 */import"./minus-BHSmvGNT.js";import"./createLucideIcon-DDD8KkRr.js";import"./check-Dhs-2EiB.js";import"./CheckboxIndicator-DIaXF6ow.js";import"./useControlled-DEu62Bkw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-D5jCTVYw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-CgpaIS1Q.js";import"./useAriaLabelledBy-BiwETa2S.js";import"./useOpenChangeComplete-Pw57b6t0.js";import"./index-CXoLH3X3.js";import"./index-D7x_xPnY.js";import"./useAnimationFrame-Dky7cEq1.js";import"./useTransitionStatus-BXIBLmGE.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
