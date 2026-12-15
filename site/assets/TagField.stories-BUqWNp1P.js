import{j as o,r as d}from"./iframe-fGB-zvpx.js";import{T as u}from"./index-DKeXOgIM.js";import{L as g}from"./label-CQpeXnzr.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Bnx7TO6_.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Cac07YZL.js";import"./x-DYtz6Ltq.js";import"./createLucideIcon-Dw-3MeJl.js";import"./useRender-BnkXIJki.js";import"./useRenderElement-CdGnls0R.js";import"./search-txrR5M7O.js";import"./input-DIT10U30.js";import"./Input-CdSPX7uY.js";import"./useIsoLayoutEffect-7FqOw3na.js";import"./useTimeout-DiKvOeoz.js";import"./useOnMount-DOGDA9mL.js";import"./useSetFieldFocused-BZ0ddEmx.js";import"./useBaseUiId-DO3Ko0t0.js";import"./reason-parts-CmOINPiW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BkQpcsRk.js";import"./floating-BNEmHnI0.js";import"./check-BGrlKTXE.js";import"./chevron-down-IxshVdp-.js";import"./useControlled-BY21fgyj.js";import"./ListboxSeparator-DAl11ge8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-ByuUm0qB.js";import"./useOpenChangeComplete-DRcXiP2t.js";import"./index-b50tLOK9.js";import"./index-ISsngAd-.js";import"./useAnimationFrame-qfMpzzIi.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BHgUDUxV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BAi_nTiy.js";import"./with-selector-Cxyy9U-a.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D2HGVIf0.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CcVC5gYQ.js";import"./getHighlightReason-D72-lmMk.js";import"./getPseudoElementBounds-7K6U3In8.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DYxC8nHM.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Dz3azjmE.js";import"./DirectionContext-AQHfue0C.js";import"./useTypeahead-DQ4gjAtU.js";import"./CompositeList-BXqsdmby.js";import"./useCompositeListItem-AVeLf3fH.js";import"./useButton-BvMrkGKj.js";import"./inertValue-cFTePzoF.js";import"./usePositioner-D0---_eA.js";import"./useAnchoredPopupScrollLock-VY8vASk1.js";import"./useInitialLiveRegionTextMutation-BD_xvTIg.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
