import{j as e}from"./iframe-DHcDB0YW.js";import{L as a}from"./label-Dqf-j7CV.js";import{I as p}from"./input-Cw9Qmick.js";import{C as c}from"./checkbox-CuBTHsk0.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-skhbCtUJ.js";import"./useIsoLayoutEffect-BXm1TZes.js";import"./useRenderElement-DOmKKNlb.js";import"./useTimeout-2Sep51aK.js";import"./useOnMount-q0Dh6xEj.js";import"./useSetFieldFocused-Fs8pf88D.js";import"./useBaseUiId-CYJ716ff.js";import"./reason-parts-CyKaMdPu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B_pZsCdI.js";/* empty css                 */import"./minus-3y_pL3_K.js";import"./createLucideIcon-BasMycqt.js";import"./check-BCEkTAdQ.js";import"./CheckboxIndicator-Dhl1Tmve.js";import"./useControlled-6eABcNym.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-DWp3Zw9Y.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-Bd4QFzy1.js";import"./useAriaLabelledBy-BPNsFBUa.js";import"./useOpenChangeComplete-CTUAqlry.js";import"./index-B1RUuqpb.js";import"./index-B82iKqUg.js";import"./useAnimationFrame-C13GG-rO.js";import"./useTransitionStatus-MXwWujfm.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
