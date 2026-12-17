import{j as o,r as d}from"./iframe-DNGbE1LD.js";import{T as u}from"./index-CsMSo9Qg.js";import{L as g}from"./label-BcqGsMkh.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-43VLYWb_.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-dkgpJbGb.js";import"./x-D_1YO2qy.js";import"./createLucideIcon-CG0royjr.js";import"./useRender-s5bscHHD.js";import"./useRenderElement-BU5eSnX0.js";import"./search-BEse3ZA-.js";import"./input-DaE1FuG0.js";import"./Input-D99_Ss88.js";import"./useIsoLayoutEffect-BKkh4FrF.js";import"./useTimeout-g5d6-SBu.js";import"./useOnMount-COy-Y2DG.js";import"./useSetFieldFocused-CxkpxAr-.js";import"./useBaseUiId-C4ffB2c5.js";import"./reason-parts-TrAE7qLO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Dd8WnPO7.js";import"./floating-BNEmHnI0.js";import"./check-DRilzqbI.js";import"./chevron-down-DH2YOu58.js";import"./useControlled-BSkPUjc4.js";import"./ListboxSeparator-5TqdTlrT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-C3hxUQw-.js";import"./useOpenChangeComplete-Cp1Bf1og.js";import"./index-B22kCPBp.js";import"./index-DPFjA0pr.js";import"./useAnimationFrame-phmEvV0_.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D6HwXnDo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D07FUeZw.js";import"./with-selector-BoAQouZ1.js";import"./useTransitionStatus-CtQ-HSPu.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CjDRhE-R.js";import"./getHighlightReason-lyyVttzM.js";import"./getPseudoElementBounds-o1NO96lI.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B7rUlBn7.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Sutm94Zu.js";import"./DirectionContext-uT4LEA0a.js";import"./useTypeahead-B3Joyvh_.js";import"./CompositeList-BDntkHgD.js";import"./useCompositeListItem-k5nP5fcs.js";import"./useButton-DRxfknKv.js";import"./inertValue-D5oyfrrI.js";import"./usePositioner-CV3pICWF.js";import"./useAnchoredPopupScrollLock-D7sC2kZk.js";import"./useInitialLiveRegionTextMutation-CxgA_XWT.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
