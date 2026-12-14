import{j as o,r as d}from"./iframe-BaLKXTVZ.js";import{T as u}from"./index-ChqmqpAB.js";import{L as g}from"./label-lezAonYR.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-6DCHSsVC.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CewZyeA2.js";import"./x-Dag6_9tZ.js";import"./createLucideIcon-DNtxnA9F.js";import"./useRender-o7cvgOlP.js";import"./useRenderElement-DAEH321m.js";import"./search-b6pa4NjM.js";import"./input-8Hzf6JDP.js";import"./Input-DlxCFueT.js";import"./useIsoLayoutEffect-C6mWaHgt.js";import"./useTimeout-Cl7n1FGb.js";import"./useOnMount-CcAT8FYF.js";import"./useSetFieldFocused-DDM0Stcp.js";import"./useBaseUiId-CDQFHEGJ.js";import"./reason-parts-C-b8wyME.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DBQCBTJI.js";import"./floating-BNEmHnI0.js";import"./check-DGoJPAKZ.js";import"./chevron-down-BjwREyWe.js";import"./useControlled-JgfR-dV3.js";import"./ListboxSeparator-ijGSgpkG.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-gPLiuk2V.js";import"./useOpenChangeComplete-fLRC01VO.js";import"./index-BJYDNYpJ.js";import"./index-Br2N4uY4.js";import"./useAnimationFrame-B_VK79Jr.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-usIxXWEr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DKOM7p2G.js";import"./with-selector-ClWjYI3R.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CLJOv6ZZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-LzBOYc3a.js";import"./getHighlightReason-Cv9-1ZBe.js";import"./getPseudoElementBounds-AGmewIRo.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DmkN7Y5y.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-r5bWtnQh.js";import"./DirectionContext-DtHgm1Oz.js";import"./useTypeahead-Cmg4TMpM.js";import"./CompositeList-DtLmCvaP.js";import"./useCompositeListItem-B2dRk4LA.js";import"./useButton-4nJwHHGe.js";import"./inertValue-NJw3_b3K.js";import"./usePositioner-cskJTQPz.js";import"./useAnchoredPopupScrollLock-FFng4Ity.js";import"./useInitialLiveRegionTextMutation-CStkjbv2.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
