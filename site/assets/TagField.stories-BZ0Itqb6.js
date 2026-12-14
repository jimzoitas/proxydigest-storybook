import{j as o,r as d}from"./iframe-cUeDJAr2.js";import{T as u}from"./index-C0nquR2Y.js";import{L as g}from"./label-CSbeZ5BE.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DWKFXWDx.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-ZzGEb_Qo.js";import"./x-gfPbdyGl.js";import"./createLucideIcon-DCsXxUry.js";import"./useRender-CxL-d4V7.js";import"./useRenderElement-DNbPAAoI.js";import"./search-C9w0e8lx.js";import"./input-D0i88VCK.js";import"./Input-DcqZdluT.js";import"./useIsoLayoutEffect-9rIukrrn.js";import"./useTimeout-DexAlhkd.js";import"./useOnMount-D4k0xYOx.js";import"./useSetFieldFocused-CLkjF-0i.js";import"./useBaseUiId-DQRWrl4_.js";import"./reason-parts-B_gu3GQp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CH_4Av-C.js";import"./floating-BNEmHnI0.js";import"./check-Dtq8lJX4.js";import"./chevron-down-D4JqnBAu.js";import"./useControlled-CPYSsKAf.js";import"./ListboxSeparator-Gi7MoA52.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CPkGuuNc.js";import"./useOpenChangeComplete-B-S_ik-r.js";import"./index-UQslKhgj.js";import"./index-BG32Knqh.js";import"./useAnimationFrame-D-Ebw1lw.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-dSll8RvR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C_sFRVaS.js";import"./with-selector-CE_dftTa.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BjoSMSyW.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-B6OAFcUn.js";import"./getHighlightReason-CQHsZgY2.js";import"./getPseudoElementBounds-B9SbZKtx.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CWNa1vSo.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Dul1TFiM.js";import"./DirectionContext-DHzQF5c-.js";import"./useTypeahead-DI9K4SdV.js";import"./CompositeList-Dn-B9cCX.js";import"./useCompositeListItem-CHIcGvW5.js";import"./useButton-30pBve5G.js";import"./inertValue-Bx39I5HF.js";import"./usePositioner-Df8_mUkM.js";import"./useAnchoredPopupScrollLock-DJYLQ-cl.js";import"./useInitialLiveRegionTextMutation-B-JMCKPO.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
