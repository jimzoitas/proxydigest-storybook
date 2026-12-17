import{j as o,r as d}from"./iframe-rrSocka_.js";import{T as u}from"./index-DlF-dbdz.js";import{L as g}from"./label-CWBZqgj2.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-IP5GCpsc.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DNH51u4p.js";import"./x-DDKDD65S.js";import"./createLucideIcon-BRKMT2FJ.js";import"./useRender-1-w79iKS.js";import"./useRenderElement-BFObgOOW.js";import"./search-CsDie7IJ.js";import"./input-a0QZnj7T.js";import"./Input-DGZz8qMD.js";import"./useIsoLayoutEffect-CE65v6or.js";import"./useTimeout-DENFLKEO.js";import"./useOnMount-BZTwmXZB.js";import"./useSetFieldFocused-D7X_dLKR.js";import"./useBaseUiId-DeD9fSln.js";import"./reason-parts-CICH0yrE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BCidX2_9.js";import"./floating-BNEmHnI0.js";import"./check-BDRvbqfI.js";import"./chevron-down-ZhoWyczc.js";import"./useControlled-DkTOp9NO.js";import"./ListboxSeparator-BQdrvbO1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BJuPvnf1.js";import"./useOpenChangeComplete-hWzgIg0q.js";import"./index-DIg7h-xP.js";import"./index-C3GEyLXd.js";import"./useAnimationFrame-CN0VQa6R.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Bh0GOZ_3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_bCtbBT.js";import"./with-selector-gC4nVrun.js";import"./useTransitionStatus-DdDUYgeE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DiRETjf5.js";import"./getHighlightReason-dC5IXElq.js";import"./getPseudoElementBounds-FtAZ_0ZW.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DJmjCWQM.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Biqa_lGn.js";import"./DirectionContext-uCzQZ_cT.js";import"./useTypeahead-BWSqxdiZ.js";import"./CompositeList-CzwxS2T2.js";import"./useCompositeListItem-CjlC6HBt.js";import"./useButton-DwAMj3wM.js";import"./inertValue-vsbZtLiv.js";import"./usePositioner-CxiHcXbI.js";import"./useAnchoredPopupScrollLock-vpyl6Xjt.js";import"./useInitialLiveRegionTextMutation-BxQADIGT.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
