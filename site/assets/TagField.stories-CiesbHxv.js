import{j as o,r as d}from"./iframe-BoKmal37.js";import{T as u}from"./index-_oc9WMRf.js";import{L as g}from"./label-GoRicl3h.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BnAGAvEj.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CyhN2s6m.js";import"./x-tcju9kru.js";import"./createLucideIcon-DGnR6i5e.js";import"./useRender-BYbPOVf9.js";import"./useRenderElement--7wbqivH.js";import"./search-BFYjtLtv.js";import"./input-CCHiBLV7.js";import"./Input-sy4oimKf.js";import"./useIsoLayoutEffect-rr3doCLQ.js";import"./useTimeout-CH7IJNrN.js";import"./useOnMount-B3EognQt.js";import"./useSetFieldFocused-B7tMFsS6.js";import"./useBaseUiId-DrPWo2yB.js";import"./reason-parts-DlQXkloK.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BNqvqEcQ.js";import"./floating-BNEmHnI0.js";import"./check-DTfig5Tq.js";import"./chevron-down-7GFgzRFR.js";import"./useControlled-gLTV26S_.js";import"./ListboxSeparator-DkWQ3Awh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CGb7ibj8.js";import"./useOpenChangeComplete-B5cZq8e9.js";import"./index-CjAr7QnP.js";import"./index-BHd8oUH9.js";import"./useAnimationFrame-cxghULwK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BR2X5egf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-FSAP1RMO.js";import"./with-selector-CPAqP17f.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BvptUQzi.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DsQJubK9.js";import"./getHighlightReason-G4WSE_QT.js";import"./getPseudoElementBounds-DwZ6o-YD.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CtcI4Oqw.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Wzyrf-l5.js";import"./DirectionContext-CLCizIR2.js";import"./useTypeahead-DTMyz2jq.js";import"./CompositeList-CBvDRWYd.js";import"./useCompositeListItem-PGOtOcD6.js";import"./useButton-DoSxRSrh.js";import"./inertValue-DXTdNiSv.js";import"./usePositioner-BcyHelQl.js";import"./useAnchoredPopupScrollLock-MZMSEeBj.js";import"./useInitialLiveRegionTextMutation-PfFeBOLL.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
