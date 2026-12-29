import{j as o,r as d}from"./iframe-eRYvOw86.js";import{T as u}from"./index-245VM61O.js";import{L as g}from"./label-CM7yDhNp.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-ByTf2nft.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CQBeSZDY.js";import"./x-xHHy__qQ.js";import"./createLucideIcon-Bs1u60wE.js";import"./useRender-CsxgYUPR.js";import"./useRenderElement-vnBGb2Z-.js";import"./search-1deIj8lX.js";import"./input-C6k-8O0F.js";import"./Input-DhIDLepN.js";import"./useIsoLayoutEffect-BQZ1XA5L.js";import"./useTimeout-DsJP0p7K.js";import"./useOnMount-ZHsuRraI.js";import"./useSetFieldFocused-DOp7jiMv.js";import"./useBaseUiId-BjyiwiDb.js";import"./reason-parts-BVRH_-Gm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DX_JfOQS.js";import"./floating-BNEmHnI0.js";import"./check-DA-jlwii.js";import"./chevron-down-BSI7D47D.js";import"./button-T9hElIo5.js";import"./loader-circle-DUK9XLgS.js";import"./sparkle-8ipeq0B7.js";import"./plus-BPTtNweN.js";import"./sparkles-CNM3cXaf.js";import"./indicator-D6bFQZT-.js";import"./Button-CmmZCCVx.js";import"./useButton-CamXUw3F.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-BsRZdy4-.js";import"./ListboxSeparator-gfHyiLNK.js";import"./FloatingRootStore-B-zDFNG9.js";import"./useOpenChangeComplete-CuCfZQ_w.js";import"./index-pX3PtzFR.js";import"./index-Cut7TVVc.js";import"./useAnimationFrame-HZjBZgyl.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-B28Qn3cC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgTEqoyK.js";import"./with-selector-BQugqNFU.js";import"./useTransitionStatus-R4AAsuWI.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-LVfBWa3I.js";import"./getHighlightReason-eHwCWYM1.js";import"./getPseudoElementBounds-dpKVgkdv.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DOnfwIQ2.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-eligYheW.js";import"./DirectionContext-nbmJR6IC.js";import"./useTypeahead-C__x6tzB.js";import"./CompositeList-3c8T0GBJ.js";import"./useCompositeListItem-DGNYRdpi.js";import"./inertValue-gkMjGiqx.js";import"./usePositioner-B7_Ax7nQ.js";import"./useAnchoredPopupScrollLock-BKQLPNbk.js";import"./useInitialLiveRegionTextMutation-DcpgXbE_.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
