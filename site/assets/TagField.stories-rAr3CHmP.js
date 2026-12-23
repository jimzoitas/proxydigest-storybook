import{j as o,r as d}from"./iframe-CI-6tmy7.js";import{T as u}from"./index-C52y-9cg.js";import{L as g}from"./label-f9eeHWO1.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-hUKf0_3V.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BlfM5Zqz.js";import"./x-CqWn0zpi.js";import"./createLucideIcon-BfWibGJW.js";import"./useRender-DmLkHsaM.js";import"./useRenderElement-D4bmD4Hq.js";import"./search-Brny-Xql.js";import"./input-P2vYR2xE.js";import"./Input-ClbTEdy2.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./useTimeout-BOmxoF2O.js";import"./useOnMount-8F79bJUE.js";import"./useSetFieldFocused-CuTDfQn7.js";import"./useBaseUiId-JGpKzFHW.js";import"./reason-parts-P3LH08wZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DiHdu5Cc.js";import"./floating-BNEmHnI0.js";import"./check-D4i1A0sP.js";import"./chevron-down-DpFfu3K9.js";import"./useControlled-D8Qkz5UH.js";import"./ListboxSeparator-CUBpOAqp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-mCdpocp5.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DDVyN-JX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DAcWubJc.js";import"./with-selector-CH0h2pxX.js";import"./useTransitionStatus-Dy8URyuQ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DEe__0RY.js";import"./getHighlightReason-BkIS78RC.js";import"./getPseudoElementBounds-D07crX52.js";import"./serializeValue-B8e3iXO-.js";import"./filter-POOsJkSm.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DO7rUzhQ.js";import"./DirectionContext-B1Q7bkIg.js";import"./useTypeahead-Bqnty30V.js";import"./CompositeList-B0Df2tzC.js";import"./useCompositeListItem-DYtC15y3.js";import"./useButton-Ryu_4Gie.js";import"./inertValue-CkrmCX4h.js";import"./usePositioner-DgWxjseL.js";import"./useAnchoredPopupScrollLock-CafLc3Xi.js";import"./useInitialLiveRegionTextMutation-DuFSwYbg.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
