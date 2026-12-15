import{j as o,r as d}from"./iframe-Dy0HJEfK.js";import{T as u}from"./index-BT7_eRZI.js";import{L as g}from"./label-BTxJRtZr.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BHKVqCH_.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-T8NsaGs5.js";import"./x-Bdh701he.js";import"./createLucideIcon-BdSMfhIF.js";import"./useRender-Dp2HFBDv.js";import"./useRenderElement-B0MWwh5Y.js";import"./search-BJjN5tVL.js";import"./input-DEqxDjzU.js";import"./Input-DLKfDMsp.js";import"./useIsoLayoutEffect-D04SNEy9.js";import"./useTimeout-DsX1w8tw.js";import"./useOnMount-DuQyQp5Q.js";import"./useSetFieldFocused-DDQ9_vCV.js";import"./useBaseUiId-D29YLuz9.js";import"./reason-parts-ClNXJpRT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D2jE_97s.js";import"./floating-BNEmHnI0.js";import"./check-mFs9e010.js";import"./chevron-down-Djpa4UD-.js";import"./useControlled-B1HwtzTe.js";import"./ListboxSeparator-B_3jAz6V.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DGfnr8vB.js";import"./useOpenChangeComplete-CFy-A2Jf.js";import"./index-t8yarmUK.js";import"./index-COZFvgRz.js";import"./useAnimationFrame-C8y0bZVs.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DETg7Riq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DWk8koQ4.js";import"./with-selector-DthGAVoj.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DPT6hmZ8.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CsaJrdyT.js";import"./getHighlightReason-H-VIVSCY.js";import"./getPseudoElementBounds-ln4cc58h.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Ci-iShhi.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-FMfe129J.js";import"./DirectionContext-DBQ4fUTE.js";import"./useTypeahead-EtnEeqVG.js";import"./CompositeList-BQqAutJI.js";import"./useCompositeListItem-BFfgZxXN.js";import"./useButton-CLHA4EzI.js";import"./inertValue-J4x5TwRb.js";import"./usePositioner-Bnuqqu42.js";import"./useAnchoredPopupScrollLock-BgUWTsI2.js";import"./useInitialLiveRegionTextMutation-BqXZT1p4.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
