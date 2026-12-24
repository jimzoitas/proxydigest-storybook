import{j as o,r as d}from"./iframe-BMpJfKQF.js";import{T as u}from"./index-6alp1SJT.js";import{L as g}from"./label-DGTrzt-F.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-HesYgtdq.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DbuexBu-.js";import"./x-CeqtDx2n.js";import"./createLucideIcon-0xnikPJF.js";import"./useRender-CYZLe7Kp.js";import"./useRenderElement-DGLI-SKB.js";import"./search-DbUNjh4I.js";import"./input-JGGIdQ12.js";import"./Input-DaN8TZeI.js";import"./useIsoLayoutEffect-BNeuv6u9.js";import"./useTimeout-BcHCrjqM.js";import"./useOnMount-BrM3B32C.js";import"./useSetFieldFocused-CX6hwvHQ.js";import"./useBaseUiId-V04snBY0.js";import"./reason-parts-Dmjqc6E2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CCBmQH1G.js";import"./floating-BNEmHnI0.js";import"./check-GWyjJljd.js";import"./chevron-down-DHh9gPoR.js";import"./button-DPetDSOj.js";import"./loader-circle-DEYq36nb.js";import"./sparkle-FoCh-nEN.js";import"./plus-N6nIvlbM.js";import"./sparkles-CxRNZKC5.js";import"./indicator-BmZ96yUG.js";import"./Button-DSr7hX26.js";import"./useButton-D0vJOMvc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-BxuIqtgl.js";import"./ListboxSeparator-CCy13Ucw.js";import"./FloatingRootStore-CP2Xf5YY.js";import"./useOpenChangeComplete-P2XnoD96.js";import"./index--fd1x6oB.js";import"./index-DiMbhs-C.js";import"./useAnimationFrame-DZxbl1Fo.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-1j-y28vy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bc5ZP2r_.js";import"./with-selector-9emyR8m2.js";import"./useTransitionStatus-BvU8I1xP.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-C6RIse4i.js";import"./getHighlightReason-DTAp6HVc.js";import"./getPseudoElementBounds-CrgPEoMp.js";import"./serializeValue-B8e3iXO-.js";import"./filter-D2S04IGN.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CG8SvQhx.js";import"./DirectionContext-BZElKkFa.js";import"./useTypeahead-dAn7e6bF.js";import"./CompositeList-5TgH7ifX.js";import"./useCompositeListItem-B61Yih1q.js";import"./inertValue-B0s7X851.js";import"./usePositioner-KOsyxI0N.js";import"./useAnchoredPopupScrollLock-4UWTwLo0.js";import"./useInitialLiveRegionTextMutation-BxtKw2uC.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
