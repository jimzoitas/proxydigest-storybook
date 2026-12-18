import{j as o,r as d}from"./iframe-BsWaDHqt.js";import{T as u}from"./index-Bw_zXrP1.js";import{L as g}from"./label-yw6EDjt6.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Bcuvwvo1.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-XzLd0_V5.js";import"./x-BH94DT2E.js";import"./createLucideIcon-BwWV958F.js";import"./useRender-CK7ouiCC.js";import"./useRenderElement-CvKsBIkS.js";import"./search-DTbiCDKB.js";import"./input-Eei1BfPS.js";import"./Input-BTDmGaIJ.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./useTimeout-P-2zoOBN.js";import"./useOnMount-80rbhp9Y.js";import"./useSetFieldFocused-BxolmXdq.js";import"./useBaseUiId-DBUiQmlb.js";import"./reason-parts-DuLMboct.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Coqvi3_Q.js";import"./floating-BNEmHnI0.js";import"./check-Cj_xftQU.js";import"./chevron-down-DS2vjJ2I.js";import"./useControlled-Ha97C00z.js";import"./ListboxSeparator-DTRn9tCJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./useAnimationFrame-Cho3v70D.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BZREs-q4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./useTransitionStatus-D8NKz7cX.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-C9f1SXAP.js";import"./getHighlightReason-kwLLoTQT.js";import"./getPseudoElementBounds-CqN28glv.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CvLU4DS6.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CQWpJFJw.js";import"./DirectionContext-BntDsCmm.js";import"./useTypeahead-DmBzCkjY.js";import"./CompositeList-hAHtTOt3.js";import"./useCompositeListItem-EW1xUIq6.js";import"./useButton-CSbK7IT3.js";import"./inertValue-luyojy8A.js";import"./usePositioner-UbG21dYw.js";import"./useAnchoredPopupScrollLock-DdkZOW0v.js";import"./useInitialLiveRegionTextMutation-DFKNHppa.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
