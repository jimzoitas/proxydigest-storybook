import{j as o,r as d}from"./iframe-CUHLA5n3.js";import{T as u}from"./index-EVkEEOlc.js";import{L as g}from"./label-C1ysNpgk.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DA3HpGx4.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-D3Iuehn3.js";import"./x-FRIF4CFG.js";import"./createLucideIcon-DR1t2LB9.js";import"./useRender-BqRDaO4H.js";import"./useRenderElement-BE7jofem.js";import"./search-MdAaQGU0.js";import"./input-7ml8-pJQ.js";import"./Input-bytcg6m-.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./useTimeout-DhqKD_6C.js";import"./useOnMount-CY5FIaQ3.js";import"./useSetFieldFocused-BG-xgBWM.js";import"./useBaseUiId-D5Z4rB7B.js";import"./reason-parts-CJH9feQU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-qc7OSVBb.js";import"./floating-BNEmHnI0.js";import"./check-BUE_-PGu.js";import"./chevron-down-DcoteXUe.js";import"./useControlled-BtZMFxGl.js";import"./ListboxSeparator-BY_48xPM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CCYtIsYD.js";import"./useOpenChangeComplete-N5270bBx.js";import"./index-B-bGIMrX.js";import"./index-DPIPaQ4b.js";import"./useAnimationFrame-BLcQDv82.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C-0XVJ5A.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-4VCqnoc_.js";import"./with-selector-CDjEsok9.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Di8tVzIZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BsIQv08l.js";import"./getHighlightReason-hVpNNawu.js";import"./getPseudoElementBounds-BjNuHx-z.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BeT1jQpk.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CESq9FT8.js";import"./DirectionContext-CVS1QAYF.js";import"./useTypeahead-5JpthMSf.js";import"./CompositeList-DcfJGvy-.js";import"./useCompositeListItem-DiaebNfb.js";import"./useButton-DXYqfqRo.js";import"./inertValue-Capxxs-P.js";import"./usePositioner-B03p3FUt.js";import"./useAnchoredPopupScrollLock-UZ2OBV_7.js";import"./useInitialLiveRegionTextMutation-BnEZLSKK.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
