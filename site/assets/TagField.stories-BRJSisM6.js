import{j as o,r as d}from"./iframe-CdrNzxbz.js";import{T as u}from"./index-qrzHIRoK.js";import{L as g}from"./label-BGp3VTHP.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DdKn86SR.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BLUiSFQ1.js";import"./x-sYw1Ln8L.js";import"./createLucideIcon-DHIYYEhu.js";import"./useRender-CuOTp6z7.js";import"./useRenderElement-DO47HeAi.js";import"./search-C2SdQfLF.js";import"./input-BO3Xvh5y.js";import"./Input-Cg_sj_LU.js";import"./useIsoLayoutEffect-sX-TpW2v.js";import"./useTimeout-Biw_-IYa.js";import"./useOnMount-BBvqt76J.js";import"./useSetFieldFocused-i_DukiX9.js";import"./useBaseUiId-BE5F3B6b.js";import"./reason-parts-CnUTA2QZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CoVnlUf6.js";import"./floating-BNEmHnI0.js";import"./check-BKchNxfa.js";import"./chevron-down-BHbv8GVs.js";import"./useControlled-CwyI6AtU.js";import"./ListboxSeparator-wWMDoLXr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DwR2RkPr.js";import"./useOpenChangeComplete-C2GINt8o.js";import"./index-CPO8H2r3.js";import"./index-CFPugEna.js";import"./useAnimationFrame-BobLCPCK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DB0BKsbq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DA7PeRlh.js";import"./with-selector-BV7pvjIQ.js";import"./useTransitionStatus-Cko40ta9.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CuYQlG44.js";import"./getHighlightReason-jqQVZB6a.js";import"./getPseudoElementBounds-CIHbQGVz.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BQ2367i4.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CqURdF_M.js";import"./DirectionContext-BTWO0dPR.js";import"./useTypeahead-r0jbrskL.js";import"./CompositeList-CkKTs3GC.js";import"./useCompositeListItem-TRsFRZOW.js";import"./useButton-DTBWTUlJ.js";import"./inertValue-Djxg7bFo.js";import"./usePositioner-5L5ONOOG.js";import"./useAnchoredPopupScrollLock-CyPDRNqY.js";import"./useInitialLiveRegionTextMutation-D1kWiQ77.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
