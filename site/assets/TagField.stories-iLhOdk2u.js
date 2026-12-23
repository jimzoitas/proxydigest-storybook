import{j as o,r as d}from"./iframe--lUCpGgJ.js";import{T as u}from"./index-Cfqns1jY.js";import{L as g}from"./label-DooSui06.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DdNeFIXF.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-pbfSMbs_.js";import"./x-B_IGVZT9.js";import"./createLucideIcon-C5mvLbmv.js";import"./useRender-aRmiq9Wg.js";import"./useRenderElement-p3KQMu65.js";import"./search-D4rL3bfb.js";import"./input-D6m9fEcN.js";import"./Input-Cq3G3ehn.js";import"./useIsoLayoutEffect-bOg3ttA8.js";import"./useTimeout-BnJoqPgA.js";import"./useOnMount-CKiozzbL.js";import"./useSetFieldFocused-WlS383F-.js";import"./useBaseUiId-CmvV9zgr.js";import"./reason-parts-DcNCdtyY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B9-UOONt.js";import"./floating-BNEmHnI0.js";import"./check-DeM7WbxY.js";import"./chevron-down-DSLFFfBO.js";import"./button-BOyeWldh.js";import"./loader-circle-D4CmQA_B.js";import"./sparkle-DzfceqWB.js";import"./plus-B-3lRGnl.js";import"./sparkles-C6GMV3H6.js";import"./indicator-DqV4-16O.js";import"./Button-V4mRU_4t.js";import"./useButton-CLntik08.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-CtK9112n.js";import"./ListboxSeparator-bxpIsJMW.js";import"./FloatingRootStore-LyiEKf0l.js";import"./useOpenChangeComplete-BwGWjLw_.js";import"./index-DF6pDMWZ.js";import"./index-yd6ni-bC.js";import"./useAnimationFrame-DJlJwFVj.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D7AccLJt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BtBE2jrx.js";import"./with-selector-DACimwEk.js";import"./useTransitionStatus-DUmdn6aK.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BSBUC7yl.js";import"./getHighlightReason-CLOCAUlB.js";import"./getPseudoElementBounds-C56xzjwm.js";import"./serializeValue-B8e3iXO-.js";import"./filter-fBJKCqzT.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-C7ga23Y7.js";import"./DirectionContext-CKSJ0XQW.js";import"./useTypeahead-BNdsGf-G.js";import"./CompositeList-CEWjbYfm.js";import"./useCompositeListItem-CT3YTGHT.js";import"./inertValue-TlfOUCXb.js";import"./usePositioner-AN-MOvSR.js";import"./useAnchoredPopupScrollLock-DLoSyIyZ.js";import"./useInitialLiveRegionTextMutation-DvqqLNTQ.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
