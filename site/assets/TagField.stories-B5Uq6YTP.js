import{j as o,r as d}from"./iframe-Tsz3BOw7.js";import{T as u}from"./index-CqtOwl0S.js";import{L as g}from"./label-Cur2vlsc.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Dqd7py_-.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CDliQvNZ.js";import"./x-BGMZNJZe.js";import"./createLucideIcon-BvhwlY7g.js";import"./useRender-C8TUQO-L.js";import"./useRenderElement-BbCd1vm-.js";import"./search-CGP785Mx.js";import"./input-DRqsCpNL.js";import"./Input-CxqffNQj.js";import"./useIsoLayoutEffect-B_YpnRto.js";import"./useTimeout-_J6mcVv4.js";import"./useOnMount-CIIQdyk_.js";import"./useSetFieldFocused-CPl_iUvt.js";import"./useBaseUiId-Cxw_7qiq.js";import"./reason-parts-BfeavavP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-GyeQSsL6.js";import"./floating-BNEmHnI0.js";import"./check-DDPFHK2t.js";import"./chevron-down-yedwOhjP.js";import"./useControlled-Crbd7CGw.js";import"./ListboxSeparator-BlIJNk4V.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-6nKvB2g1.js";import"./useOpenChangeComplete-DOdduOGy.js";import"./index-C0CxQZbJ.js";import"./index-pHsHdOw1.js";import"./useAnimationFrame-DOdk_pzn.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BOty-snv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgWQ7rGG.js";import"./with-selector-BFo4V6xr.js";import"./useTransitionStatus-GdEYdZ1o.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CndMdOGW.js";import"./getHighlightReason--l8clWa6.js";import"./getPseudoElementBounds-jyWUumoR.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DUi9oy_L.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DyEBLcCA.js";import"./DirectionContext-BwTMCTbf.js";import"./useTypeahead-CWp9UupX.js";import"./CompositeList-ZHMjuPOc.js";import"./useCompositeListItem-DkKNI6Hh.js";import"./useButton-8UQxj3_f.js";import"./inertValue-C89UoxsQ.js";import"./usePositioner-Dv2uR0fQ.js";import"./useAnchoredPopupScrollLock-BGZD9jKT.js";import"./useInitialLiveRegionTextMutation-Bf-c6qpr.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
