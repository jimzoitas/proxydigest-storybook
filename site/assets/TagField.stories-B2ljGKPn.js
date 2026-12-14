import{j as o,r as d}from"./iframe-dabBkAVH.js";import{T as u}from"./index-CfxjZxgA.js";import{L as g}from"./label-ByEAQ9iv.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-3KOI588P.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BO3FuPs2.js";import"./x-BYBUsFWm.js";import"./createLucideIcon-X_Lnu825.js";import"./useRender-DX09Giy5.js";import"./useRenderElement-rc2JF_xQ.js";import"./search-D6T0G5Hs.js";import"./input-B6wrJmMM.js";import"./Input-c_pGnvma.js";import"./useIsoLayoutEffect-DgfjVeCV.js";import"./useTimeout-JezD2cwt.js";import"./useOnMount-C-SbQmne.js";import"./useSetFieldFocused-FJxEYvCV.js";import"./useBaseUiId-DJyKjdf_.js";import"./reason-parts-CCIHeiG3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DkgwSQeh.js";import"./floating-BNEmHnI0.js";import"./check-BHKTtaxE.js";import"./chevron-down-C0l0B-7Z.js";import"./useControlled-Cjb8joPd.js";import"./ListboxSeparator-CneR13XH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-D7gMhtP2.js";import"./useOpenChangeComplete-C0tDuRvw.js";import"./index-zawmmBQJ.js";import"./index--355l5Eh.js";import"./useAnimationFrame-B_NLnW7h.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BZMU7m-I.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CiFF1gwA.js";import"./with-selector-BJpiqjkU.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DQB0EswQ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DJPPZLDl.js";import"./getHighlightReason-DlZgSNNI.js";import"./getPseudoElementBounds-B0yLTrmg.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BGMyUvvK.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Oq8xleSm.js";import"./DirectionContext-CLyMbx6z.js";import"./useTypeahead-fzKcNREi.js";import"./CompositeList-BHWmwjDF.js";import"./useCompositeListItem-DwrxHhPt.js";import"./useButton-CMdBFZvI.js";import"./inertValue-BsQm4F06.js";import"./usePositioner-f2iH6L6-.js";import"./useAnchoredPopupScrollLock-BFk9gkDz.js";import"./useInitialLiveRegionTextMutation-D0ljpfVy.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const fe=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,fe as __namedExportsOrder,Te as default};
