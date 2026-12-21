import{j as o,r as d}from"./iframe-DgB6_TQn.js";import{T as u}from"./index-B3IiXAp3.js";import{L as g}from"./label-DZafuuCB.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-5AzEeNy_.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-hhxCgjr9.js";import"./x-qDFVgAhg.js";import"./createLucideIcon-CtGtz6aO.js";import"./useRender-puqXFuZz.js";import"./useRenderElement-L_-yD4f7.js";import"./search-CeR_81AM.js";import"./input-BiAjyKzS.js";import"./Input-C5E6aLg4.js";import"./useIsoLayoutEffect-Dc0UGiSO.js";import"./useTimeout-DppTVTR8.js";import"./useOnMount-BgM4xoak.js";import"./useSetFieldFocused-jYYjCnrA.js";import"./useBaseUiId-3pqkkew4.js";import"./reason-parts-Cw7sl8gW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-X3I7t8G5.js";import"./floating-BNEmHnI0.js";import"./check-0JizNWcx.js";import"./chevron-down-DwkO4O8b.js";import"./useControlled-TRCF0x9O.js";import"./ListboxSeparator-18Cf40U6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Djryj_2k.js";import"./useOpenChangeComplete-BVDd5HP9.js";import"./index-DK8n_Vxq.js";import"./index-Pet-nxD3.js";import"./useAnimationFrame-SQxk_Z1v.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-SLjl9BE6.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CSF73IXJ.js";import"./with-selector-BNsFD6wy.js";import"./useTransitionStatus-CLHSlF_w.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-3Oslc7er.js";import"./getHighlightReason-B967WPgH.js";import"./getPseudoElementBounds-B0hDVwYn.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CiA7zzkJ.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-D1pORXKQ.js";import"./DirectionContext-35IpxPxF.js";import"./useTypeahead-Wisip1Hv.js";import"./CompositeList-D4xYTYXZ.js";import"./useCompositeListItem-C_ZjTxPm.js";import"./useButton-CMZIgM82.js";import"./inertValue-DgcyocPg.js";import"./usePositioner-BEY3sxSO.js";import"./useAnchoredPopupScrollLock-CV6L1F3n.js";import"./useInitialLiveRegionTextMutation-C2qnjJRK.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
