import{j as o,r as d}from"./iframe-CCD7yW7m.js";import{T as u}from"./index-DuJwGFcL.js";import{L as g}from"./label-BWHBRpVM.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DiXiLt3r.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-C5C9MvbQ.js";import"./x-CXFn8myU.js";import"./createLucideIcon-o2Gsw-4W.js";import"./useRender-edJbQRi8.js";import"./useRenderElement-C6JOu2sW.js";import"./search-Cd-hT_70.js";import"./input-Aq4m_-ol.js";import"./Input-C0R08rPw.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./useTimeout-CaNRHT8j.js";import"./useOnMount-CESId2e0.js";import"./useSetFieldFocused-ETXecELd.js";import"./useBaseUiId-CTilaqLr.js";import"./reason-parts-DLl43Bcy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Derkazf3.js";import"./floating-BNEmHnI0.js";import"./check-ICDU9aq8.js";import"./chevron-down-DHG3gavN.js";import"./button-DmCDozd1.js";import"./loader-circle-BPw-S6sC.js";import"./sparkle-D2Pc1Qzq.js";import"./plus-CKwKbjvb.js";import"./sparkles-Ta5uyLrA.js";import"./indicator-BtgE0yhV.js";import"./Button-FzORksrz.js";import"./useButton-OgavLgYL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-0Aobam8_.js";import"./ListboxSeparator-BHLHLHpS.js";import"./FloatingRootStore-D_zeIpzC.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DLRXfLhv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D5IFsZ75.js";import"./with-selector-EIRVA5Bb.js";import"./useTransitionStatus-CfjW_Fn2.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-wovJ5DUe.js";import"./getHighlightReason-j9mmOJtr.js";import"./getPseudoElementBounds-BFPV_cy4.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B_QIZFsc.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-7aXP3oEi.js";import"./DirectionContext-CdhVRKwb.js";import"./useTypeahead-COq0sLYD.js";import"./CompositeList-_0wN4VEJ.js";import"./useCompositeListItem-y6t22nN-.js";import"./inertValue-B61LVso7.js";import"./usePositioner-C24Z4m0P.js";import"./useAnchoredPopupScrollLock-05ZaWAHO.js";import"./useInitialLiveRegionTextMutation-Bu8ypafs.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
