import{j as o,r as d}from"./iframe-CZYXov9P.js";import{T as u}from"./index-DvUGquZ7.js";import{L as g}from"./label-C6B48zyD.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CyFXd-u8.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DVjBeFnh.js";import"./x-CeGkXHtd.js";import"./createLucideIcon-DaXqdCyH.js";import"./useRender-1UC7_SBj.js";import"./useRenderElement-C88YytSA.js";import"./search-DPHsz8SI.js";import"./input-C8r5rjWd.js";import"./Input-D1UAEcB1.js";import"./useIsoLayoutEffect-BG3bqcnA.js";import"./useTimeout-BnD7fZD4.js";import"./useOnMount-BuCKk5Ka.js";import"./useSetFieldFocused-DD7jXZKX.js";import"./useBaseUiId-DTFqjkTF.js";import"./reason-parts-_38d1tBM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-uZgjJKwk.js";import"./floating-BNEmHnI0.js";import"./check-bDjQNYqq.js";import"./chevron-down-nbGondK3.js";import"./button-D72G0_y6.js";import"./loader-circle-CeQqr5-X.js";import"./sparkle-Deb1Eiw-.js";import"./plus-BvaLMX4J.js";import"./sparkles-CPS7w0kT.js";import"./indicator-Btp3zkcO.js";import"./Button-C8to5FqA.js";import"./useButton-ZZa8EQIy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-CRRMWmJ-.js";import"./ListboxSeparator-6-aBMXxF.js";import"./FloatingRootStore-ClyfcUv-.js";import"./useOpenChangeComplete-CNyXWUc9.js";import"./index-qqs3jrHD.js";import"./index-B4bYgqv-.js";import"./useAnimationFrame-DQ1Ck22J.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BWHBA7OI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLX5dtfz.js";import"./with-selector-DdFjKt5H.js";import"./useTransitionStatus-RcdWyG8G.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-B4iSPVF9.js";import"./getHighlightReason-DDiCCmNP.js";import"./getPseudoElementBounds-BIOApeIF.js";import"./serializeValue-B8e3iXO-.js";import"./filter-68VRrnq0.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-hHOo9-ZX.js";import"./DirectionContext-BrbNk4qZ.js";import"./useTypeahead-LXNH-8S0.js";import"./CompositeList-C263R77s.js";import"./useCompositeListItem-Djb1g42f.js";import"./inertValue-Cn4z4Yit.js";import"./usePositioner--z6Q7cwv.js";import"./useAnchoredPopupScrollLock-dpLGid5J.js";import"./useInitialLiveRegionTextMutation-BRLu1TFf.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
