import{j as o,r as d}from"./iframe-B69oMrzx.js";import{T as u}from"./index-WdU2g03W.js";import{L as g}from"./label-BKWetdg9.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-D-OY8PMU.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DFw-jXil.js";import"./x-Dxv7nZqv.js";import"./createLucideIcon-Bff3bk32.js";import"./useRender-Qc0Dfvpw.js";import"./useRenderElement-uvKygCrS.js";import"./search-DlTpzO2_.js";import"./input-Cw0toj_J.js";import"./Input-cg_3FPH_.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./useTimeout-B20nLTnV.js";import"./useOnMount-BWVFDxbU.js";import"./useSetFieldFocused-DwMgINNK.js";import"./useBaseUiId-Bo7VP1IA.js";import"./reason-parts-B_hpkUhN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CLMU9x5I.js";import"./floating-BNEmHnI0.js";import"./check-CceFVmvx.js";import"./chevron-down-qZqOVk1G.js";import"./button-D27z88W2.js";import"./loader-circle-BQjRs12D.js";import"./sparkle-D-JcfUYa.js";import"./plus-8SukTSQi.js";import"./sparkles-B3LrtVj7.js";import"./indicator-0tYkSDJy.js";import"./Button-BZqgqhiP.js";import"./useButton-08JcNsG2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-BeNW-lKu.js";import"./ListboxSeparator-ClK29WIm.js";import"./FloatingRootStore-DXyprZmF.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./useAnimationFrame-Co37yyfz.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-A4ypEhQa.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-w8fUjcte.js";import"./with-selector-BPxRF2t4.js";import"./useTransitionStatus-D1q0CDS-.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-riDCYBAW.js";import"./getHighlightReason-Jdcq2AWI.js";import"./getPseudoElementBounds-UTsUhIhk.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CExWAnkl.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BhLFdyP-.js";import"./DirectionContext-BjzoifhI.js";import"./useTypeahead-CeXOoOuV.js";import"./CompositeList-BajVZj_6.js";import"./useCompositeListItem-DUdxRL-f.js";import"./inertValue-C0eGclUW.js";import"./usePositioner-C0vLmpO8.js";import"./useAnchoredPopupScrollLock-BsXchED2.js";import"./useInitialLiveRegionTextMutation-3SUaFLJU.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
