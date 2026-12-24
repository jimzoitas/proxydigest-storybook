import{j as o,r as d}from"./iframe-3L7_7LHR.js";import{T as u}from"./index-nN2Ryjgx.js";import{L as g}from"./label-h_ktM73W.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BwmUG-ai.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-pLDgTYQo.js";import"./x-yh6IsHGE.js";import"./createLucideIcon-CPNlauE0.js";import"./useRender-BVWh1EBI.js";import"./useRenderElement-1Ny6Hd-v.js";import"./search-Dfga0H9O.js";import"./input-CeLMLYDp.js";import"./Input-BULdRLnB.js";import"./useIsoLayoutEffect-Dj5i0e14.js";import"./useTimeout-f6eFu8_n.js";import"./useOnMount-y89t_ybK.js";import"./useSetFieldFocused-DSeuu2b4.js";import"./useBaseUiId-CihZpSfI.js";import"./reason-parts-D2VQPsGt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-t8MA0xVe.js";import"./floating-BNEmHnI0.js";import"./check-bTPhc19-.js";import"./chevron-down-BwNs3yZR.js";import"./button-DjCCWDuL.js";import"./loader-circle-BnlduKG-.js";import"./sparkle-BdD815NG.js";import"./plus-DyrQpxiI.js";import"./sparkles-Bjohr-Jh.js";import"./indicator-ttUB1WHj.js";import"./Button-BdJjgXau.js";import"./useButton-BYFWDpSg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-EFtJqViH.js";import"./ListboxSeparator-6oDKkro0.js";import"./FloatingRootStore-CzHIYt_p.js";import"./useOpenChangeComplete-B4KQrfmH.js";import"./index-COHnr3A7.js";import"./index-Iq1q-XVZ.js";import"./useAnimationFrame-WAH6I_IQ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Br5CSTVY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yGlQgNrO.js";import"./with-selector-BYz0uhQ3.js";import"./useTransitionStatus-BLBj3FMS.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-ClI5Jyq8.js";import"./getHighlightReason-CZ_r6peQ.js";import"./getPseudoElementBounds-BqYb13q7.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DO1IeJbF.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-iJk4jckL.js";import"./DirectionContext-Co71_NbG.js";import"./useTypeahead-6erBlKOQ.js";import"./CompositeList-D3dR2NWp.js";import"./useCompositeListItem-DY3PREaK.js";import"./inertValue-Cw-4psnB.js";import"./usePositioner-C6tSFcFh.js";import"./useAnchoredPopupScrollLock-BMbTJaFO.js";import"./useInitialLiveRegionTextMutation-DIAIqJr8.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
