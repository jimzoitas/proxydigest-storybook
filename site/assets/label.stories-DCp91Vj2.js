import{j as o}from"./iframe-eRYvOw86.js";import{L as c}from"./label-CM7yDhNp.js";import{I as s}from"./input-C6k-8O0F.js";import{C as p}from"./checkbox-D4eSGKmF.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-DhIDLepN.js";import"./useIsoLayoutEffect-BQZ1XA5L.js";import"./useRenderElement-vnBGb2Z-.js";import"./useTimeout-DsJP0p7K.js";import"./useOnMount-ZHsuRraI.js";import"./useSetFieldFocused-DOp7jiMv.js";import"./useBaseUiId-BjyiwiDb.js";import"./reason-parts-BVRH_-Gm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DX_JfOQS.js";/* empty css                 */import"./minus-3dxLlIil.js";import"./createLucideIcon-Bs1u60wE.js";import"./check-DA-jlwii.js";import"./CheckboxIndicator-CiHFC-4P.js";import"./useControlled-BsRZdy4-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-CamXUw3F.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-lhpZAta2.js";import"./useAriaLabelledBy-DegSdZJX.js";import"./useOpenChangeComplete-CuCfZQ_w.js";import"./index-pX3PtzFR.js";import"./index-Cut7TVVc.js";import"./useAnimationFrame-HZjBZgyl.js";import"./useTransitionStatus-R4AAsuWI.js";const{expect:d,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,N={title:"Design System Package/Label",component:c,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option","stacked"]},tone:{control:"select",options:[void 0,"muted"]}}},r={},t={args:{appearance:"field",children:"Document name"},render:n=>o.jsxs("div",{children:[o.jsx(c,{...n,htmlFor:"document-name"}),o.jsx(s,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const i=u(n),m=i.getByRole("textbox",{name:"Document name"});await l.click(i.getByText("Document name")),await d(m).toHaveFocus()}},e={...t,args:{appearance:"stacked",children:"Document name"}},a={render:()=>o.jsxs(c,{appearance:"option",tone:"muted",htmlFor:"volume",children:[o.jsx(p,{id:"volume"})," Volume"]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
