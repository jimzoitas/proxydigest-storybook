import{j as o,r as d}from"./iframe-yIhSlcuK.js";import{T as u}from"./index-voCk3-bR.js";import{L as g}from"./label-1LlsWX3N.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Lcok1HLA.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CJjil-pn.js";import"./x-DVtovZRF.js";import"./createLucideIcon-BSpqh-gR.js";import"./useRender-jEz2EVWM.js";import"./useRenderElement-CwkcOV9B.js";import"./search-C2fSTjF4.js";import"./input-Ca33M-46.js";import"./Input-Bvv8gGtv.js";import"./useIsoLayoutEffect-rHwyMDpf.js";import"./useTimeout-Cdiq6E_6.js";import"./useOnMount-CvC6ii5B.js";import"./useSetFieldFocused-CAmqon_B.js";import"./useBaseUiId-B2lTwNQi.js";import"./reason-parts-DAprvRA2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Cmz4QnJD.js";import"./floating-BNEmHnI0.js";import"./check-Cgw-vWVs.js";import"./chevron-down-Cu-qpiPF.js";import"./useControlled-a4vqhXKm.js";import"./ListboxSeparator-CF8eJmBL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BmDN3wso.js";import"./useOpenChangeComplete-CLJ5plyY.js";import"./index-Y4p19Vab.js";import"./index-kToMZJJs.js";import"./useAnimationFrame-CEkCk-7y.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CRwvXT9T.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BlmNARWe.js";import"./with-selector-CXWnBSGX.js";import"./useTransitionStatus-BVi0KJTv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Dkuvnyzj.js";import"./getHighlightReason-CTU1jT8_.js";import"./getPseudoElementBounds-fm_Mew_w.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Dxl7FdMw.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-V-VQBu4L.js";import"./DirectionContext-z7_rgODM.js";import"./useTypeahead-CsJ52X2L.js";import"./CompositeList-COJM1TcW.js";import"./useCompositeListItem-D0ti9iuv.js";import"./useButton-Ck2ohobw.js";import"./inertValue-B_30nRaM.js";import"./usePositioner-DgyNskIs.js";import"./useAnchoredPopupScrollLock-CcpCJg3_.js";import"./useInitialLiveRegionTextMutation-BhxbfPxB.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
