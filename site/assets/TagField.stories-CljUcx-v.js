import{j as o,r as d}from"./iframe-BIKLhLkC.js";import{T as u}from"./index-3YOibaPu.js";import{L as g}from"./label-BFowl3e8.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DW3_M9vx.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CpfAoeFg.js";import"./x-DREqawpf.js";import"./createLucideIcon-S--tn2u3.js";import"./useRender-CWfdabCu.js";import"./useRenderElement-C1kOFS18.js";import"./search-BtQOxgnF.js";import"./input-Djl6YyIv.js";import"./Input-CBhQz2XW.js";import"./useIsoLayoutEffect-BfyPM4y3.js";import"./useTimeout-CHLtYGZs.js";import"./useOnMount-BALEuz1S.js";import"./useSetFieldFocused-aucaXQw1.js";import"./useBaseUiId-Br3FVq_U.js";import"./reason-parts-BcPm8xmH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BQy7zv2O.js";import"./floating-BNEmHnI0.js";import"./check-BxFIAB7Y.js";import"./chevron-down-CbssQrrm.js";import"./useControlled-DOZlrs7s.js";import"./ListboxSeparator-CC-QZDet.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CvIZ-gfy.js";import"./useOpenChangeComplete-BejOLEzM.js";import"./index-CT5b0-Ri.js";import"./index-B8ZFGp2S.js";import"./useAnimationFrame-DdPX3ZqQ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-IUB8O15H.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-B2PCJDKa.js";import"./with-selector-C0KYnM2t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BpXTImwA.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DFXJoZxu.js";import"./getHighlightReason-CxcJU5Qc.js";import"./getPseudoElementBounds-B2jl584r.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CKlu-2Kb.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BEm4ez0M.js";import"./DirectionContext-CNw9OywM.js";import"./useTypeahead-DY9oZxD2.js";import"./CompositeList-CnIxf6VV.js";import"./useCompositeListItem-C0QT3bea.js";import"./useButton-DPGyGbSf.js";import"./inertValue-ByrvH5NY.js";import"./usePositioner-BycYYJDR.js";import"./useAnchoredPopupScrollLock-CamAq709.js";import"./useInitialLiveRegionTextMutation-4UHSm5DB.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
