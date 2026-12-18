import{j as o,r as d}from"./iframe-D0h-Lk4s.js";import{T as u}from"./index-DK2KZgRF.js";import{L as g}from"./label-CR-cqgKq.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-D0Oec52Q.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BN-xvFqA.js";import"./x-BLRW8XXn.js";import"./createLucideIcon-DEfDk85x.js";import"./useRender-DRV-Zd3B.js";import"./useRenderElement-CcssmKdt.js";import"./search-CuCa2Ou4.js";import"./input-GrFQGVJg.js";import"./Input-DHjH0MSr.js";import"./useIsoLayoutEffect-WUPvh0Ph.js";import"./useTimeout-Btor2Azf.js";import"./useOnMount-BICXmG-Z.js";import"./useSetFieldFocused-COZbJbno.js";import"./useBaseUiId-DrfP4AgD.js";import"./reason-parts-B6BVsKkQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BNMBYvk0.js";import"./floating-BNEmHnI0.js";import"./check-CVOMYkmp.js";import"./chevron-down-Djy4pqhD.js";import"./useControlled-BQWaCWp_.js";import"./ListboxSeparator-k0E2ttpu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-D3-k7Ed0.js";import"./useOpenChangeComplete-C_u2f84C.js";import"./index-DlAkHyxs.js";import"./index-D6OWfgnc.js";import"./useAnimationFrame-BPp2FDYA.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CEKYNXJ3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-jyNHmt4r.js";import"./with-selector-DVTwv6Yk.js";import"./useTransitionStatus-5hb4MVmn.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Bo2we98T.js";import"./getHighlightReason-DIhLj7m3.js";import"./getPseudoElementBounds-BOoQSA5M.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DniNVws9.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DPwnFgdW.js";import"./DirectionContext-BnhcD8W2.js";import"./useTypeahead-DUxmc4tx.js";import"./CompositeList-C-BrJk4M.js";import"./useCompositeListItem-bDQPjaaA.js";import"./useButton-aMJKXEgi.js";import"./inertValue-duMP58Pc.js";import"./usePositioner-AqT4RiOE.js";import"./useAnchoredPopupScrollLock-CcFKzSIT.js";import"./useInitialLiveRegionTextMutation-D5seAktb.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
