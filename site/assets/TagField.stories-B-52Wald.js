import{j as o,r as d}from"./iframe-jAnSH5Tf.js";import{T as u}from"./index-Bg_jz0iG.js";import{L as g}from"./label-BYbPt6T7.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BGvRLmxH.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-MPoApsxa.js";import"./x-BhdnvFCB.js";import"./createLucideIcon-CJq1-JxC.js";import"./useRender-CqsDVz2V.js";import"./useRenderElement-C_ZqbgEi.js";import"./search-v3X7bFra.js";import"./input-BxrgmV5f.js";import"./Input-kKMXNKGc.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./useTimeout-DVg2hEoH.js";import"./useOnMount-CaB9gnqT.js";import"./useSetFieldFocused-CgFMXiVt.js";import"./useBaseUiId-DYYp32w2.js";import"./reason-parts-CvzF1FHO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BYPq1spK.js";import"./floating-BNEmHnI0.js";import"./check-CvPAwSJL.js";import"./chevron-down-DT0_D9OO.js";import"./useControlled-BCJz8S52.js";import"./ListboxSeparator-BRlA_M2F.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DSW6EyrE.js";import"./useOpenChangeComplete-Cm9eEDbO.js";import"./index-DFHsCDem.js";import"./index-pMdUYN2d.js";import"./useAnimationFrame-Bh7rBz5_.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DustbCZU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BzxFM3co.js";import"./with-selector--a_eMcZJ.js";import"./useTransitionStatus-DT9pWVUa.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CcYcPtl7.js";import"./getHighlightReason-D-J6iSbh.js";import"./getPseudoElementBounds-DQ2WBm4_.js";import"./serializeValue-B8e3iXO-.js";import"./filter-OS5YF77x.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DmKt18za.js";import"./DirectionContext-BEZZvgrA.js";import"./useTypeahead-BVmHkhFK.js";import"./CompositeList-9_kypjgP.js";import"./useCompositeListItem-Cm9nMv8A.js";import"./useButton-Dtjz8CUJ.js";import"./inertValue-GhasL7wX.js";import"./usePositioner-BhgEs9Ja.js";import"./useAnchoredPopupScrollLock-De_kNnqH.js";import"./useInitialLiveRegionTextMutation-BrTCDMfb.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
