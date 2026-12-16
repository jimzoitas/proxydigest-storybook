import{j as o,r as d}from"./iframe-8giiUca0.js";import{T as u}from"./index-DHCVA4r2.js";import{L as g}from"./label-DCt8T9HB.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CIycoBcq.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DtMoBBDL.js";import"./x-ChniEzhR.js";import"./createLucideIcon-DLX_PaVS.js";import"./useRender-7qcEVVOd.js";import"./useRenderElement-D871uJlz.js";import"./search-BgVQWeJW.js";import"./input-DVQoUWaf.js";import"./Input-DJ08VEr1.js";import"./useIsoLayoutEffect-CNHB_QkI.js";import"./useTimeout-CiOKA0Ow.js";import"./useOnMount-f8jPDTbI.js";import"./useSetFieldFocused-BBk-Elnk.js";import"./useBaseUiId-DEDWg-gg.js";import"./reason-parts-DwrMxe_0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B_kPolvw.js";import"./floating-BNEmHnI0.js";import"./check-B7nA2GIN.js";import"./chevron-down-Dwd1B8Rc.js";import"./useControlled-CtGa3i2K.js";import"./ListboxSeparator-BefAiS8y.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-C_THYSha.js";import"./useOpenChangeComplete-Sb7yyW82.js";import"./index-BfjHTeGT.js";import"./index-DYdBnIKW.js";import"./useAnimationFrame-BN2mE4s4.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D_jgBNT6.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-g1UMCjhE.js";import"./with-selector-DyKZ7KoU.js";import"./useTransitionStatus-D-9MVNkT.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Bh5pCAVJ.js";import"./getHighlightReason-Ds3NjlO2.js";import"./getPseudoElementBounds-BQQ7ObRX.js";import"./serializeValue-B8e3iXO-.js";import"./filter-dr_OlPg2.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-0cRJHwuN.js";import"./DirectionContext-CTx26Nb_.js";import"./useTypeahead-BSZLNcQ8.js";import"./CompositeList-C2hBMqaR.js";import"./useCompositeListItem-DPiI0iq-.js";import"./useButton-Dltlc5pp.js";import"./inertValue-BPCpLSM2.js";import"./usePositioner-DeEWtE75.js";import"./useAnchoredPopupScrollLock-Otx8BCOV.js";import"./useInitialLiveRegionTextMutation-We6lOnf7.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("combobox", {
      name: "Tags"
    });
    await userEvent.click(input);
    await userEvent.click(await within(canvasElement.ownerDocument.body).findByRole("option", {
      name: "Summer"
    }));
    await userEvent.type(input, "Winter{Enter}");
    await expect(canvas.getByRole("button", {
      name: "Remove Winter"
    })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Remove Winter"
    }));
    await expect(canvas.queryByRole("button", {
      name: "Remove Winter"
    })).toBeNull();
  }
}`,...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: ["Spring", "Summer"]
  }
}`,...r.parameters?.docs?.source},description:{story:"Stable anatomy fixture independent of interactive playback.",...r.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    value: [],
    suggestions: []
  }
}`,...m.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "borderless"
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    value: ["Spring", "Summer"]
  }
}`,...p.parameters?.docs?.source}}};const Te=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,Te as __namedExportsOrder,Ee as default};
