import{j as o,r as d}from"./iframe-BQpxr49o.js";import{T as u}from"./index-nZb5GoQj.js";import{L as g}from"./label-CkMXsY7R.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DWnj4pSY.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CzjmG-ph.js";import"./x-C-uTeSVD.js";import"./createLucideIcon-D7Q7P5ft.js";import"./useRender-DaK0umcY.js";import"./useRenderElement-CR1FRuun.js";import"./search-_ryklFHH.js";import"./input-WQERsveI.js";import"./Input-DVPP17ON.js";import"./useIsoLayoutEffect-DbnHXNhx.js";import"./useTimeout-DOKH_fmL.js";import"./useOnMount-BEHiY3pJ.js";import"./useSetFieldFocused-RfECY3Pq.js";import"./useBaseUiId-DtZt8nCm.js";import"./reason-parts-Cuv2eeAY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BkoXI2aI.js";import"./floating-BNEmHnI0.js";import"./check-C8kuf57x.js";import"./chevron-down-HaoehwcV.js";import"./useControlled-Co9AQ_W0.js";import"./ListboxSeparator-Hwp8cpvo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-7GC8ioL4.js";import"./useOpenChangeComplete-BbNaFqvI.js";import"./index-GPjCnkd9.js";import"./index-BUIe47ws.js";import"./useAnimationFrame-Bwn8G4cP.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-pqVe6fJ4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DwXbNdlV.js";import"./with-selector-ZcYRoM16.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DMV_xxWb.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BZac4THa.js";import"./getHighlightReason-CF80s24c.js";import"./getPseudoElementBounds-DPYRb2jg.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CocvbmUb.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DCTEEIi8.js";import"./DirectionContext-C53xaM4t.js";import"./useTypeahead-BJ-71TAo.js";import"./CompositeList-DB3xtgkU.js";import"./useCompositeListItem-B2Ac4bbM.js";import"./useButton-BrlNOgvD.js";import"./inertValue-Dtp3_eQD.js";import"./usePositioner-CTD_pN-c.js";import"./useAnchoredPopupScrollLock-DlkwL_EQ.js";import"./useInitialLiveRegionTextMutation-bNnXfFCN.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const fe=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,fe as __namedExportsOrder,Te as default};
