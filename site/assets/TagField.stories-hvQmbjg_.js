import{j as o,r as d}from"./iframe-ItAp_0GE.js";import{T as u}from"./index-BLXTQXsY.js";import{L as g}from"./label-D3NqTYlg.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CXw-L_pY.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-B148yO_U.js";import"./x-Duovc5E8.js";import"./createLucideIcon-DPHEKMmy.js";import"./useRender-DLr0Rr56.js";import"./useRenderElement-Bn2aFjBJ.js";import"./search-DRJAafO1.js";import"./input-D9ju0Eyi.js";import"./Input-BfTZr7CB.js";import"./useIsoLayoutEffect-DDWw1Ynz.js";import"./useTimeout-HbMWBegj.js";import"./useOnMount-CSTIfzBV.js";import"./useSetFieldFocused-Cwx36XQg.js";import"./useBaseUiId-DJH3ehLG.js";import"./reason-parts-B4kE8WSv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Dy7OycmT.js";import"./floating-BNEmHnI0.js";import"./check-DTuP8fu7.js";import"./chevron-down-D1cpIePo.js";import"./useControlled-BQNJesl4.js";import"./ListboxSeparator-BXwAYRh_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Do060W3j.js";import"./useOpenChangeComplete-BtmmzuBr.js";import"./index-DwHkVX_z.js";import"./index-a1qAhn8z.js";import"./useAnimationFrame-UoUDdjKj.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CbHnW586.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1vYdHk2.js";import"./with-selector-esk-vWVb.js";import"./useTransitionStatus-BRMdSh9N.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-etF0Ctre.js";import"./getHighlightReason-6Q2827yx.js";import"./getPseudoElementBounds-DDCK1hPh.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Bq3v61ch.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-YLeWiEP4.js";import"./DirectionContext-HX-vnGY-.js";import"./useTypeahead-49-wtue2.js";import"./CompositeList-CXbc7oVI.js";import"./useCompositeListItem-BGy67Hi8.js";import"./useButton-D2c_jmQQ.js";import"./inertValue-__NMJ7rU.js";import"./usePositioner-CulWJLAt.js";import"./useAnchoredPopupScrollLock-BBxBpI2V.js";import"./useInitialLiveRegionTextMutation-CfCLMzpW.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
