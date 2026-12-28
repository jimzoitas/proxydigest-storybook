import{j as o}from"./iframe-BUjDPVnK.js";import{L as c}from"./label-xVa83BGQ.js";import{I as s}from"./input-DrBF-wMd.js";import{C as p}from"./checkbox-Bzn9DLwj.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-CxAK-8k1.js";import"./useIsoLayoutEffect-DkcCDjby.js";import"./useRenderElement-BB_tIBlD.js";import"./useTimeout-BKyPMRSh.js";import"./useOnMount-BbywSjt7.js";import"./useSetFieldFocused-CwO9jAP6.js";import"./useBaseUiId-Bq6FeMr2.js";import"./reason-parts-YkHRL53g.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BT8uE3ku.js";/* empty css                 */import"./minus-DxLMGYaw.js";import"./createLucideIcon-rKKatfk3.js";import"./check-DjZ69D-s.js";import"./CheckboxIndicator-C1rM6vWR.js";import"./useControlled-l-1TLGTc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-CR1MAiBA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-DooiINS8.js";import"./useAriaLabelledBy-DScdk6nB.js";import"./useOpenChangeComplete-D1Jtw7Xz.js";import"./index-CBr4ytjA.js";import"./index-Dc6qZ_wj.js";import"./useAnimationFrame-DiudNHzI.js";import"./useTransitionStatus-CoTFTGoj.js";const{expect:d,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,N={title:"Design System Package/Label",component:c,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option","stacked"]},tone:{control:"select",options:[void 0,"muted"]}}},r={},t={args:{appearance:"field",children:"Document name"},render:n=>o.jsxs("div",{children:[o.jsx(c,{...n,htmlFor:"document-name"}),o.jsx(s,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const i=u(n),m=i.getByRole("textbox",{name:"Document name"});await l.click(i.getByText("Document name")),await d(m).toHaveFocus()}},e={...t,args:{appearance:"stacked",children:"Document name"}},a={render:()=>o.jsxs(c,{appearance:"option",tone:"muted",htmlFor:"volume",children:[o.jsx(p,{id:"volume"})," Volume"]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
