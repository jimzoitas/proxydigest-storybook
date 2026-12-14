import{j as o,r as d}from"./iframe-C1Uw95A1.js";import{T as u}from"./index-BYWWclzr.js";import{L as g}from"./label-feCcpFQg.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BWbu6BcV.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Dux2WYMv.js";import"./x-Cx08cQLX.js";import"./createLucideIcon-Behdp28i.js";import"./useRender-9fAATvTv.js";import"./useRenderElement-BOUFbijY.js";import"./search-loB0_jHg.js";import"./input-Rt98FfU2.js";import"./Input-BsMvpyeA.js";import"./useIsoLayoutEffect-DrDra11v.js";import"./useTimeout-X1k4Gz3G.js";import"./useOnMount-DED4UvvB.js";import"./useSetFieldFocused-DmUMuBtn.js";import"./useBaseUiId-BuWQ5Vuy.js";import"./reason-parts-Da4ugyFp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B4564Drt.js";import"./floating-BNEmHnI0.js";import"./check-Ce7k_zFk.js";import"./chevron-down-B99tFxzd.js";import"./useControlled-B3qBPoFO.js";import"./ListboxSeparator-BXF2SJVz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-B-qBMgBz.js";import"./useOpenChangeComplete-DprqEofd.js";import"./index-5uKgLwjo.js";import"./index-tgteNIpd.js";import"./useAnimationFrame-DjtJ4hrV.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-dJDRFHGX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D1xJF7LW.js";import"./with-selector-fInYX0zH.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-AQJM7ORl.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-5KZFP1tu.js";import"./getHighlightReason-B9SAyDNJ.js";import"./getPseudoElementBounds-BrWefNlj.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B9PIA_rD.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-9C5GqBLe.js";import"./DirectionContext-D6dMjFm_.js";import"./useTypeahead-C-_OPSMq.js";import"./CompositeList-BPlJJpHB.js";import"./useCompositeListItem-CywxFNcW.js";import"./useButton-BXGsF3da.js";import"./inertValue-DVYPDurk.js";import"./usePositioner-D_b19J2T.js";import"./useAnchoredPopupScrollLock-DkAJP2Bf.js";import"./useInitialLiveRegionTextMutation-ByFtTW6t.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
