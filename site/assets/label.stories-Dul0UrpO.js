import{j as o}from"./iframe-B69oMrzx.js";import{L as c}from"./label-BKWetdg9.js";import{I as s}from"./input-Cw0toj_J.js";import{C as p}from"./checkbox-gIuAeqwp.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-cg_3FPH_.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./useRenderElement-uvKygCrS.js";import"./useTimeout-B20nLTnV.js";import"./useOnMount-BWVFDxbU.js";import"./useSetFieldFocused-DwMgINNK.js";import"./useBaseUiId-Bo7VP1IA.js";import"./reason-parts-B_hpkUhN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CLMU9x5I.js";/* empty css                 */import"./minus-81DzZyXq.js";import"./createLucideIcon-Bff3bk32.js";import"./check-CceFVmvx.js";import"./CheckboxIndicator-CFlKwjpc.js";import"./useControlled-BeNW-lKu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-08JcNsG2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-MwY1FwPo.js";import"./useAriaLabelledBy-ROqKFxAr.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./useAnimationFrame-Co37yyfz.js";import"./useTransitionStatus-D1q0CDS-.js";const{expect:d,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,N={title:"Design System Package/Label",component:c,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option","stacked"]},tone:{control:"select",options:[void 0,"muted"]}}},r={},t={args:{appearance:"field",children:"Document name"},render:n=>o.jsxs("div",{children:[o.jsx(c,{...n,htmlFor:"document-name"}),o.jsx(s,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const i=u(n),m=i.getByRole("textbox",{name:"Document name"});await l.click(i.getByText("Document name")),await d(m).toHaveFocus()}},e={...t,args:{appearance:"stacked",children:"Document name"}},a={render:()=>o.jsxs(c,{appearance:"option",tone:"muted",htmlFor:"volume",children:[o.jsx(p,{id:"volume"})," Volume"]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
