import{j as o,r as d}from"./iframe-b08CL0Tt.js";import{T as u}from"./index-BRR5Gthk.js";import{L as g}from"./label-CotvQ4z-.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DyFf8w63.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DW1zKlew.js";import"./x-D2n_Da5l.js";import"./createLucideIcon-CRXxcETd.js";import"./useRender-Bba1x8Px.js";import"./useRenderElement-CubbNJPl.js";import"./search-DERcE6b-.js";import"./input-B-KOmIQ5.js";import"./Input-BncaoptN.js";import"./useIsoLayoutEffect-DnspmUN2.js";import"./useTimeout-DyLDEu1r.js";import"./useOnMount-CK6-hL3C.js";import"./useSetFieldFocused-sSYuMR_5.js";import"./useBaseUiId-DFMyleJt.js";import"./reason-parts-CNIlUmXg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-vvbgxW4N.js";import"./floating-BNEmHnI0.js";import"./check-CVe0sG8-.js";import"./chevron-down-DFyGhwSC.js";import"./useControlled-CVlpjTCr.js";import"./ListboxSeparator-BkgIN_X_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DHpdOtOy.js";import"./useOpenChangeComplete-BUgiBNZC.js";import"./index-xFlEEnvo.js";import"./index-DDkUOEBV.js";import"./useAnimationFrame-DkFTi-vM.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CFC6iAqh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B5KWJkgy.js";import"./with-selector-DVAayoxm.js";import"./useTransitionStatus-GWom9fdl.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BmSOVqeu.js";import"./getHighlightReason-82rdZos2.js";import"./getPseudoElementBounds-B9E7eKJB.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Bs_56vlK.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CIDeTdCb.js";import"./DirectionContext-CJ-T_buv.js";import"./useTypeahead-D50HiKqq.js";import"./CompositeList-BNJvgFLh.js";import"./useCompositeListItem-BgnIjL6f.js";import"./useButton-ZH7B4UaM.js";import"./inertValue-CUhGmloA.js";import"./usePositioner-BQSA4_zf.js";import"./useAnchoredPopupScrollLock-DLOjYKtP.js";import"./useInitialLiveRegionTextMutation-C_9Zo3RP.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Te=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,Te as __namedExportsOrder,Ee as default};
