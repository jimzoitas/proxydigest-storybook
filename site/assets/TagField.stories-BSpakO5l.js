import{j as o,r as d}from"./iframe-BsAl6Sa_.js";import{T as u}from"./index-COeWYq4i.js";import{L as g}from"./label-CGccTxXw.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BDlc1Gfy.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Deo0ITTL.js";import"./x-BX3e9e0i.js";import"./createLucideIcon-EFLhlGgX.js";import"./useRender-LQO7Jkv8.js";import"./useRenderElement-gHkvd7fG.js";import"./search-C9T-S8DA.js";import"./input-DwOQru7j.js";import"./Input-CN2GkIu1.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useTimeout-C1qVtmOK.js";import"./useOnMount-DYUkjYsl.js";import"./useSetFieldFocused-Dp_0VIDL.js";import"./useBaseUiId-0TWKCUhR.js";import"./reason-parts-DqKsdC5t.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-2gSlFyzD.js";import"./floating-BNEmHnI0.js";import"./check-04HTCRAw.js";import"./chevron-down-BMkjelGs.js";import"./useControlled-rr0lp921.js";import"./ListboxSeparator-oWZY-59H.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CKZRaLpI.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./useAnimationFrame-gSJXAqu9.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DQDyePqS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BgeSxt39.js";import"./with-selector-DlUVWgFH.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DSRaxZ7I.js";import"./getHighlightReason-D6S-3Njv.js";import"./getPseudoElementBounds-uO4QQEfo.js";import"./serializeValue-B8e3iXO-.js";import"./filter-LwaSm4Gh.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DYFXQBf0.js";import"./DirectionContext-DV8-hmN6.js";import"./useTypeahead-6Z4259V1.js";import"./CompositeList-D8hnLZk9.js";import"./useCompositeListItem-BZXHJN1L.js";import"./useButton-x1zgUIn0.js";import"./inertValue-BuS5X-bJ.js";import"./usePositioner-C5c3j8Uw.js";import"./useAnchoredPopupScrollLock-DGsanrxM.js";import"./useInitialLiveRegionTextMutation-CIXtoX7i.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
