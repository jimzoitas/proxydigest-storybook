import{j as o,r as d}from"./iframe-s0aXOyGa.js";import{T as u}from"./index-DWVC9PBy.js";import{L as g}from"./label-fNn0otTF.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BkIa_u35.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-D692aRSx.js";import"./x-D9W4TENx.js";import"./createLucideIcon-CNdy6lwZ.js";import"./useRender-BGf7BM8w.js";import"./useRenderElement-eKtv2XOk.js";import"./search-BB8v-Z4B.js";import"./input-V8dkOD1Q.js";import"./Input-LVN9zhZR.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./useTimeout-CMWV3kfb.js";import"./useOnMount-FUZjrhRB.js";import"./useSetFieldFocused-cp78KfDI.js";import"./useBaseUiId-cydhWesF.js";import"./reason-parts-7M7vSnFK.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C0C-CI90.js";import"./floating-BNEmHnI0.js";import"./check-DsK6ZZhw.js";import"./chevron-down-Diey5L-K.js";import"./useControlled-Cq0C4lvv.js";import"./ListboxSeparator-BtxX5jOM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-C9HqdBWg.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./useAnimationFrame-2YZ3o4py.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-COIWVoUF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DS9ywOk1.js";import"./with-selector-CJtrlWbp.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cq59CUAE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-xkGhhc4t.js";import"./getHighlightReason-CaYreq4Z.js";import"./getPseudoElementBounds-BvQWCWfN.js";import"./serializeValue-B8e3iXO-.js";import"./filter-De7TdBb3.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BNVe_Dpx.js";import"./DirectionContext-Cds2vXuv.js";import"./useTypeahead-Daa2CaK8.js";import"./CompositeList-MNlTAJnD.js";import"./useCompositeListItem-CRbieUFt.js";import"./useButton-X21k1q-e.js";import"./inertValue-DGsSJVuq.js";import"./usePositioner-yIYLBoX3.js";import"./useAnchoredPopupScrollLock-zABrTGnP.js";import"./useInitialLiveRegionTextMutation-DdthAH1w.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
