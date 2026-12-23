import{j as e}from"./iframe-CCD7yW7m.js";import{L as a}from"./label-BWHBRpVM.js";import{I as p}from"./input-Aq4m_-ol.js";import{C as c}from"./checkbox-DYqqOmu6.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";/* empty css                    */import"./Input-C0R08rPw.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./useRenderElement-C6JOu2sW.js";import"./useTimeout-CaNRHT8j.js";import"./useOnMount-CESId2e0.js";import"./useSetFieldFocused-ETXecELd.js";import"./useBaseUiId-CTilaqLr.js";import"./reason-parts-DLl43Bcy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Derkazf3.js";/* empty css                 */import"./minus-BCI64ner.js";import"./createLucideIcon-o2Gsw-4W.js";import"./check-ICDU9aq8.js";import"./CheckboxIndicator-C_egEQ2L.js";import"./useControlled-0Aobam8_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useButton-OgavLgYL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FieldItemContext-p2gHCUFV.js";import"./useAriaLabelledBy-CbekKR1c.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./useTransitionStatus-CfjW_Fn2.js";const{expect:s,userEvent:l,within:d}=__STORYBOOK_MODULE_TEST__,J={title:"Design System Package/Label",component:a,parameters:{controls:{include:["children","appearance","tone"]}},args:{children:"Email address"},argTypes:{children:{control:"text"},appearance:{control:"select",options:[void 0,"field","option"]},tone:{control:"select",options:[void 0,"muted"]}}},t={},o={args:{appearance:"field",children:"Document name"},render:n=>e.jsxs("div",{children:[e.jsx(a,{...n,htmlFor:"document-name"}),e.jsx(p,{id:"document-name",defaultValue:"Specification.pdf"})]}),play:async({canvasElement:n})=>{const m=d(n),i=m.getByRole("textbox",{name:"Document name"});await l.click(m.getByText("Document name")),await s(i).toHaveFocus()}},r={render:()=>e.jsxs(a,{appearance:"option",tone:"muted",htmlFor:"volume",children:[e.jsx(c,{id:"volume"})," Volume"]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
