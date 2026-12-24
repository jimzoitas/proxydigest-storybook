import{j as o,r as d}from"./iframe-5QSDXv4I.js";import{T as u}from"./index-ZPivJEB5.js";import{L as g}from"./label-B0KiO7VF.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-isKhoFJm.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DfJcMwb-.js";import"./x-C-lyNFQo.js";import"./createLucideIcon-B0LATc6u.js";import"./useRender-K7g8eDsE.js";import"./useRenderElement-BSKaawJZ.js";import"./search-BkxBXYb8.js";import"./input-CbKwrxHO.js";import"./Input-BgLL59Wg.js";import"./useIsoLayoutEffect-DXNOcR2g.js";import"./useTimeout-DX0UUkDV.js";import"./useOnMount-BnGMAJpP.js";import"./useSetFieldFocused-2FjEcqVL.js";import"./useBaseUiId-CneiHNAg.js";import"./reason-parts-C0VYfhX_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-HO2m8Cb4.js";import"./floating-BNEmHnI0.js";import"./check-CSsNGx78.js";import"./chevron-down-B0eP41hu.js";import"./button-BnME7Cc6.js";import"./loader-circle-CfBNPL6t.js";import"./sparkle-Ciod6anW.js";import"./plus-BDcBtKNv.js";import"./sparkles-B7iDb17U.js";import"./indicator-B54VBbMw.js";import"./Button-BoYf5TLQ.js";import"./useButton-DGuC7t7a.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-m386SHpM.js";import"./ListboxSeparator-DXTMVDS9.js";import"./FloatingRootStore-CzTdHmu1.js";import"./useOpenChangeComplete-CumvkbLi.js";import"./index-CVO9Hsgf.js";import"./index-DZLiKZ1P.js";import"./useAnimationFrame-S99RLuN1.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CG0Y7ktm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BqwbDGdv.js";import"./with-selector-C2UiKt2V.js";import"./useTransitionStatus-BCFY-7cj.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BqOXz-Sd.js";import"./getHighlightReason-BYsSRLiH.js";import"./getPseudoElementBounds-ClvYoggI.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BG_7xXo_.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BDkGZGjB.js";import"./DirectionContext-D9IJpZG1.js";import"./useTypeahead-B55Hxtvb.js";import"./CompositeList-NhAm6nO8.js";import"./useCompositeListItem-D1GtVZc6.js";import"./inertValue-2HIy9nI7.js";import"./usePositioner-Clise7ZY.js";import"./useAnchoredPopupScrollLock-DTax4CJX.js";import"./useInitialLiveRegionTextMutation-BuStdiNA.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Ce=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,Ce as __namedExportsOrder,je as default};
