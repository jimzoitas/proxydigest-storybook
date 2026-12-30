import{j as o}from"./iframe-BHP41e6Z.js";import{L as c}from"./label-BZV7Cwq3.js";import{I as s}from"./input-CWkC4XQe.js";import{C as p}from"./checkbox-DTT1AbEA.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-Bym35DrS.js";import"./useIsoLayoutEffect-OFL4-4-s.js";import"./useRenderElement-BpDgQ2Ct.js";import"./useTimeout-lsrBBn2g.js";import"./useOnMount-BPukspc2.js";import"./useSetFieldFocused-gpHG1oUc.js";import"./useBaseUiId-DlZ0oH-V.js";import"./reason-parts-DPD_SZyP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-ggE05IY-.js";/* empty css                 */import"./minus-7SEQxfeb.js";import"./createLucideIcon-DVLYCS-m.js";import"./check-C2xtAHNt.js";import"./CheckboxIndicator-NwBSAL3r.js";import"./useControlled-B6mvkG3T.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-DV9aMcys.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-2u1yaQvn.js";import"./useAriaLabelledBy-Z_BoPKWr.js";import"./useOpenChangeComplete-Db237hn9.js";import"./index-C7lxcL3y.js";import"./index-zTfvWsNk.js";import"./useAnimationFrame-duA6_gl2.js";import"./useTransitionStatus-DoBypzlx.js";const{expect:d,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,N={title:"Design System Package/Label",component:c,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option","stacked"]},tone:{control:"select",options:[void 0,"muted"]}}},r={},t={args:{appearance:"field",children:"Document name"},render:n=>o.jsxs("div",{children:[o.jsx(c,{...n,htmlFor:"document-name"}),o.jsx(s,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const i=u(n),m=i.getByRole("textbox",{name:"Document name"});await l.click(i.getByText("Document name")),await d(m).toHaveFocus()}},e={...t,args:{appearance:"stacked",children:"Document name"}},a={render:()=>o.jsxs(c,{appearance:"option",tone:"muted",htmlFor:"volume",children:[o.jsx(p,{id:"volume"})," Volume"]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
