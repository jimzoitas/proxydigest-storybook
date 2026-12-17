import{j as o,r as d}from"./iframe-CSwKCiWt.js";import{T as u}from"./index-CiRyouTV.js";import{L as g}from"./label-CArCgFQZ.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DZuuGOzt.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BzHgZQRI.js";import"./x-BiE8t_tc.js";import"./createLucideIcon-BZC9mEID.js";import"./useRender-s_W4wpPB.js";import"./useRenderElement-kaOlvAuP.js";import"./search-BHSAbiHT.js";import"./input-RzR-ksMC.js";import"./Input-Dxnc_yON.js";import"./useIsoLayoutEffect-B70VYaf3.js";import"./useTimeout-BnTMAoa1.js";import"./useOnMount-CcmD3yUM.js";import"./useSetFieldFocused-BuVgqLxM.js";import"./useBaseUiId-DqpV9yvE.js";import"./reason-parts-Bq_EJ1Po.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CAb8i_Up.js";import"./floating-BNEmHnI0.js";import"./check-CycDgzMV.js";import"./chevron-down-D9O_he5n.js";import"./useControlled-DEupQxzl.js";import"./ListboxSeparator-DwTYQVLA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DD-hDvLi.js";import"./useOpenChangeComplete-D_4hoioE.js";import"./index-DH6ral8c.js";import"./index-DkKPD0Qc.js";import"./useAnimationFrame-B7hURQGq.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D0Jn7Jj9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-zl6JG1AP.js";import"./with-selector-21yrGHp_.js";import"./useTransitionStatus-6lOLz1jz.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DL5quo_L.js";import"./getHighlightReason-VNTBf37T.js";import"./getPseudoElementBounds-DzcwRxHF.js";import"./serializeValue-B8e3iXO-.js";import"./filter-C_k1gXSh.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Bkob4PZY.js";import"./DirectionContext-DQIb4_vh.js";import"./useTypeahead-CSXYzyEr.js";import"./CompositeList-BVnyWW1g.js";import"./useCompositeListItem-BOwaGrVS.js";import"./useButton-Dt-HHOtk.js";import"./inertValue-DppvVQVl.js";import"./usePositioner-BU9IMmTE.js";import"./useAnchoredPopupScrollLock-BCKxW6Ur.js";import"./useInitialLiveRegionTextMutation-BYI8_m2h.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
