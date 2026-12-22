import{j as o,r as d}from"./iframe-Dxr7CVIE.js";import{T as u}from"./index-iflPlmal.js";import{L as g}from"./label-BrTxZPQ_.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-JNwlqQMk.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DMSNMTRm.js";import"./x-B_zFRhBK.js";import"./createLucideIcon-Cwx1vhk1.js";import"./useRender-DF-cvTnJ.js";import"./useRenderElement-DvoHItal.js";import"./search-q6WorKjD.js";import"./input-CJTVddNO.js";import"./Input-BbRvk2Eg.js";import"./useIsoLayoutEffect-CUi-MD0V.js";import"./useTimeout-C7URB-Lg.js";import"./useOnMount-jO5yLTcY.js";import"./useSetFieldFocused-DuejbcXQ.js";import"./useBaseUiId-DYi_bsYB.js";import"./reason-parts-BFoQs12W.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CY08bFCS.js";import"./floating-BNEmHnI0.js";import"./check-55kQhKNh.js";import"./chevron-down-Dq-eTG48.js";import"./useControlled-DHT2m9Qa.js";import"./ListboxSeparator-CyFaTYeR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Zf4nKGeW.js";import"./useOpenChangeComplete-BozKz8Hs.js";import"./index-BOLwkZTI.js";import"./index-CJ9iHKvi.js";import"./useAnimationFrame-BVHBBlDP.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Cx8VfdJV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BLlTy3cE.js";import"./with-selector-DjFx6Pp6.js";import"./useTransitionStatus-3ZiMSfgv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-ogD5FjGB.js";import"./getHighlightReason-CntIelZU.js";import"./getPseudoElementBounds-CKPY5J2R.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B4iAha6j.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CB5VPUx-.js";import"./DirectionContext-hiIylarO.js";import"./useTypeahead-etFLtPRK.js";import"./CompositeList-COE-lpMG.js";import"./useCompositeListItem-DTKjuBRj.js";import"./useButton-L8v5M9ol.js";import"./inertValue-B1XldobL.js";import"./usePositioner-Ck2op_yL.js";import"./useAnchoredPopupScrollLock-yRe6KBjU.js";import"./useInitialLiveRegionTextMutation-jkQvQxVP.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
