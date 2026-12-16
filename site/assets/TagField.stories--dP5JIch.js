import{j as o,r as d}from"./iframe-CS3kSfm4.js";import{T as u}from"./index-PfYoDK6Y.js";import{L as g}from"./label-BppQxW1h.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DvDwA24m.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BU00s9l1.js";import"./x-UEjtzJwO.js";import"./createLucideIcon-BkL0hUNu.js";import"./useRender-Dq9xfSSj.js";import"./useRenderElement-9gsvmruX.js";import"./search-iUHvMgzs.js";import"./input-BTvZ-Hj5.js";import"./Input-Ba_E1r1_.js";import"./useIsoLayoutEffect-BxyFeXel.js";import"./useTimeout-Ctqf9_Zz.js";import"./useOnMount-CxZ_zbKU.js";import"./useSetFieldFocused-DeZBMq1-.js";import"./useBaseUiId-GI3z-vzD.js";import"./reason-parts-BmLHy4pd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-ebpmlmrM.js";import"./floating-BNEmHnI0.js";import"./check-CXtEHDRh.js";import"./chevron-down-BZr1e4RO.js";import"./useControlled-BwYzAGV1.js";import"./ListboxSeparator-CZNVDXpZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Cig8HuzD.js";import"./useOpenChangeComplete-XPl8W6Kt.js";import"./index-9EZoFpgR.js";import"./index-_S8MUjfu.js";import"./useAnimationFrame-D2iwu7vL.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ptmNBKyU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Dnk8TNoh.js";import"./with-selector-BPtE8txf.js";import"./useTransitionStatus--zUaM00B.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-D4chax2g.js";import"./getHighlightReason-CU7otSS8.js";import"./getPseudoElementBounds-rgYURuuG.js";import"./serializeValue-B8e3iXO-.js";import"./filter-_qG59z5Z.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BLvY8nYy.js";import"./DirectionContext-D40uWz50.js";import"./useTypeahead-u-XekpNt.js";import"./CompositeList-CxyW8QXU.js";import"./useCompositeListItem-qhgxsH18.js";import"./useButton-YFNugRXZ.js";import"./inertValue-D5e2zPU-.js";import"./usePositioner-CwHUaWLd.js";import"./useAnchoredPopupScrollLock-blMh5-qA.js";import"./useInitialLiveRegionTextMutation-Cb_mBsZZ.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
