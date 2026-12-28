import{j as o,r as d}from"./iframe-CWT8Fsp-.js";import{T as u}from"./index-B-Y0z-nk.js";import{L as g}from"./label-plnCIpDe.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DJn6vtl2.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-JjdKtAnO.js";import"./x-DAm-tIxv.js";import"./createLucideIcon-C4HzpD4h.js";import"./useRender-DtjCEldY.js";import"./useRenderElement-C-4xE0Tj.js";import"./search-DYdXk0cQ.js";import"./input-DSXbwLOK.js";import"./Input-CWzu3Ove.js";import"./useIsoLayoutEffect-VsLsfPk5.js";import"./useTimeout-MgtvuwX8.js";import"./useOnMount-4Fe3eXBu.js";import"./useSetFieldFocused-Dh1Mk4bI.js";import"./useBaseUiId-CO02bo3d.js";import"./reason-parts-CWbMNCow.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-VsjMvpcE.js";import"./floating-BNEmHnI0.js";import"./check-DdJnLVrJ.js";import"./chevron-down-BizF1Cs9.js";import"./button-DcbccskM.js";import"./loader-circle-BiXCc7YT.js";import"./sparkle-hPgdf8hV.js";import"./plus-BI4D16u5.js";import"./sparkles-D3AuwJ8I.js";import"./indicator-BM4SJU2g.js";import"./Button-Br5MRwqy.js";import"./useButton-GmnsL-s4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-BnQv_GHH.js";import"./ListboxSeparator-BxhHug_r.js";import"./FloatingRootStore-gQjdyyuN.js";import"./useOpenChangeComplete-VHPLWzMe.js";import"./index-DgmKe9t2.js";import"./index-CWXQirQB.js";import"./useAnimationFrame-DQkhMjpF.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ynz4KxX4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIpmqs2k.js";import"./with-selector-BIjRgZQ-.js";import"./useTransitionStatus-BGHBi9tQ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DDcj5vKZ.js";import"./getHighlightReason-C8VKotFW.js";import"./getPseudoElementBounds-CEbmCSwe.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Ba-SWICc.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-5-ghL4X7.js";import"./DirectionContext-D4Bhp0so.js";import"./useTypeahead-ZOF7ZzXg.js";import"./CompositeList-losIYe83.js";import"./useCompositeListItem-DWGyajHe.js";import"./inertValue-K5M7N8sp.js";import"./usePositioner-B_5HIfZd.js";import"./useAnchoredPopupScrollLock-B9HpiL2C.js";import"./useInitialLiveRegionTextMutation-BTl9-Wgq.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
