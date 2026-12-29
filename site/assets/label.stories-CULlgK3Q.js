import{j as o}from"./iframe-CNVk05ev.js";import{L as c}from"./label-DfDKoyS8.js";import{I as s}from"./input-D71lpYlo.js";import{C as p}from"./checkbox-2RMCSpuP.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-a0HN718j.js";import"./useIsoLayoutEffect-DncXQ2c0.js";import"./useRenderElement-C3oiV3Lt.js";import"./useTimeout-BcjLjXEA.js";import"./useOnMount-08PxQn4d.js";import"./useSetFieldFocused-DL1uBIzz.js";import"./useBaseUiId-BdZS57dr.js";import"./reason-parts-DCvkCt1e.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-vg2kxIjn.js";/* empty css                 */import"./minus-Bqft5ZWu.js";import"./createLucideIcon-CymEKIZ2.js";import"./check-Bqil1n4W.js";import"./CheckboxIndicator-BxBAdmFj.js";import"./useControlled-CXT6rpPu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-RLglVp_8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-Bl2RUpFa.js";import"./useAriaLabelledBy-D1pMjA_O.js";import"./useOpenChangeComplete-Dxh-pxEK.js";import"./index-asGjuM_1.js";import"./index-BrbJGfxj.js";import"./useAnimationFrame-DYt4eGUt.js";import"./useTransitionStatus-B-Br6Ix3.js";const{expect:d,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,N={title:"Design System Package/Label",component:c,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option","stacked"]},tone:{control:"select",options:[void 0,"muted"]}}},r={},t={args:{appearance:"field",children:"Document name"},render:n=>o.jsxs("div",{children:[o.jsx(c,{...n,htmlFor:"document-name"}),o.jsx(s,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const i=u(n),m=i.getByRole("textbox",{name:"Document name"});await l.click(i.getByText("Document name")),await d(m).toHaveFocus()}},e={...t,args:{appearance:"stacked",children:"Document name"}},a={render:()=>o.jsxs(c,{appearance:"option",tone:"muted",htmlFor:"volume",children:[o.jsx(p,{id:"volume"})," Volume"]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
