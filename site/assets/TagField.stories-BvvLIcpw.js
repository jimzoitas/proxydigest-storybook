import{j as o,r as d}from"./iframe-DQpqE2pS.js";import{T as u}from"./index-CNK9wz6j.js";import{L as g}from"./label-B2S7oleo.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-aY151E7M.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-C7P1AaNz.js";import"./x-tPAbNted.js";import"./createLucideIcon-DDxnNHRJ.js";import"./useRender-DrB68xjM.js";import"./useRenderElement-HJJlASpx.js";import"./search-DPEConXs.js";import"./input-DBozkzIr.js";import"./Input-tl9qcKC8.js";import"./useIsoLayoutEffect-D-e6sDfw.js";import"./useTimeout-Ds-KvK0t.js";import"./useOnMount-C1dheb-X.js";import"./useSetFieldFocused-DDl8Z8Am.js";import"./useBaseUiId-ClTkTujT.js";import"./reason-parts-BgEWQaqm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CMmeT5W5.js";import"./floating-BNEmHnI0.js";import"./check-7xtMvzlD.js";import"./chevron-down-CJfnYMh1.js";import"./useControlled-D8VzRSH-.js";import"./ListboxSeparator-C0c4wtFv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-D3P0DKFN.js";import"./useOpenChangeComplete-Dm6076-A.js";import"./index-274SXzC4.js";import"./index-BuxRfbHs.js";import"./useAnimationFrame-93VAhs9T.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-eQDRcgU1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CnKBI8rt.js";import"./with-selector-B4oTYoCS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-8RXFzGdB.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-ByjLnbNl.js";import"./getHighlightReason-DOnUMaag.js";import"./getPseudoElementBounds-TT57eNwQ.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B8k7LP1h.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-D45EnSKN.js";import"./DirectionContext-BZi2DdLR.js";import"./useTypeahead-BXocUkHf.js";import"./CompositeList-cB9wrzOK.js";import"./useCompositeListItem-aFIm_xVo.js";import"./useButton-Cp-qhn6C.js";import"./inertValue-CrfpI9rZ.js";import"./usePositioner-C-cMwdD_.js";import"./useAnchoredPopupScrollLock-CcTuHaQj.js";import"./useInitialLiveRegionTextMutation-CGha3yqB.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
