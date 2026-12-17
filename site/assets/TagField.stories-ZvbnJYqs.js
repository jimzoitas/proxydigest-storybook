import{j as o,r as d}from"./iframe-Blf-cEp-.js";import{T as u}from"./index-B-griv75.js";import{L as g}from"./label-COLVUviw.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Cs3-rBI5.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DKA1T24G.js";import"./x-BYEDN4yQ.js";import"./createLucideIcon-5dgP6OuR.js";import"./useRender-CE8ZORXh.js";import"./useRenderElement-CQd3PZbv.js";import"./search-DxhUgcgf.js";import"./input-62gGmizs.js";import"./Input-DfglQDkR.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./useTimeout-Cwm6XW9G.js";import"./useOnMount-C5xyuiY5.js";import"./useSetFieldFocused-CX-2MhhT.js";import"./useBaseUiId-BaWnTrzW.js";import"./reason-parts-CR61N-gO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C1qhQNW9.js";import"./floating-BNEmHnI0.js";import"./check-Cy6XBxTh.js";import"./chevron-down-Bl60HOGg.js";import"./useControlled-gU60HVvW.js";import"./ListboxSeparator-DVGKWktr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DRphEEWf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./useAnimationFrame-q9AP3YRu.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-XSHAMq9d.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BOHIkS-p.js";import"./with-selector-bf6RWJFN.js";import"./useTransitionStatus-AkBvtA2m.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DJk93XNf.js";import"./getHighlightReason-DK4p1_oJ.js";import"./getPseudoElementBounds-Cgmf97mS.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DWjErdim.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-NQ3p7KY2.js";import"./DirectionContext-Cncw-KbL.js";import"./useTypeahead-DVSReKUj.js";import"./CompositeList-qLvBxTxf.js";import"./useCompositeListItem-ClDIF2rf.js";import"./useButton-CCJSIU5B.js";import"./inertValue-Su958yIv.js";import"./usePositioner-Bqo68RpP.js";import"./useAnchoredPopupScrollLock-8TlPz8WF.js";import"./useInitialLiveRegionTextMutation-DmWblw_h.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
