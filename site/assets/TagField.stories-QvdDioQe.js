import{j as o,r as d}from"./iframe-BljgErXe.js";import{T as u}from"./index-DNrVEyND.js";import{L as g}from"./label-DArl9pyt.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BTzJbfwg.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CvrrOyg2.js";import"./x-BKkbvxHR.js";import"./createLucideIcon-_Y3dXDYw.js";import"./useRender-Bo6MnhBr.js";import"./useRenderElement-Dn5xL1n0.js";import"./search-NyutnCUe.js";import"./input-Dy1RB11b.js";import"./Input-4UamKVAZ.js";import"./useIsoLayoutEffect-SDfA5RFh.js";import"./useTimeout-cNe1pqXy.js";import"./useOnMount-MLAoHHzd.js";import"./useSetFieldFocused-CfvVk19F.js";import"./useBaseUiId-oDVhQ6R-.js";import"./reason-parts-Dh5QZP53.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CiGSsfEr.js";import"./floating-BNEmHnI0.js";import"./check-CcMishvw.js";import"./chevron-down-IwH_yOCk.js";import"./useControlled-BIz0Uo1u.js";import"./ListboxSeparator-CCPGFPlq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-id1jxdQa.js";import"./useOpenChangeComplete-Colmwv6X.js";import"./index-B__5Tu47.js";import"./index-DY_SXQ3i.js";import"./useAnimationFrame-CfElf1XU.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CjnB_4Kj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CzL6mb_P.js";import"./with-selector-CAEKayiU.js";import"./useTransitionStatus-cf5iI7CY.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CsMSaZDi.js";import"./getHighlightReason-BHJ75pWz.js";import"./getPseudoElementBounds-2xANQ2iO.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BpMoBuci.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-ZBA3rOVr.js";import"./DirectionContext-CN6Vp0XL.js";import"./useTypeahead-BduPiFtx.js";import"./CompositeList-1VNKkXwE.js";import"./useCompositeListItem-F1j6LP_v.js";import"./useButton-cA-lhAxu.js";import"./inertValue-Do5_Jgz2.js";import"./usePositioner-Cjqalc8X.js";import"./useAnchoredPopupScrollLock-Cx9_Szh3.js";import"./useInitialLiveRegionTextMutation-Cdrhqjyv.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
