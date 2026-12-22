import{j as o,r as d}from"./iframe-jmFQHutx.js";import{T as u}from"./index-DyYaADGy.js";import{L as g}from"./label-HGp_MUJc.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BLY6NJuz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BMGUJMmk.js";import"./x-CYwVcXBG.js";import"./createLucideIcon-BLXKHNAn.js";import"./useRender-D0-s_E1H.js";import"./useRenderElement-CODTPGFq.js";import"./search-oy1VlOJ3.js";import"./input-7aCY61rO.js";import"./Input-UtKbvT1E.js";import"./useIsoLayoutEffect-DxMMwgsQ.js";import"./useTimeout-uj98EjGm.js";import"./useOnMount-BVhOm4G9.js";import"./useSetFieldFocused-DXkXt9z3.js";import"./useBaseUiId-UPVEREkw.js";import"./reason-parts-C4xdeIMg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-MlLv9_v_.js";import"./floating-BNEmHnI0.js";import"./check-diDaertG.js";import"./chevron-down-BzDg-wOm.js";import"./useControlled-BkHtcEU_.js";import"./ListboxSeparator-BWQhHKHP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-2MDOTQOu.js";import"./useOpenChangeComplete-anrUjw-F.js";import"./index-UvRuwxXL.js";import"./index-0BKDRGN-.js";import"./useAnimationFrame-B0kBdADZ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-aMHUcP0b.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CNq6Nyv2.js";import"./with-selector-CV_3rQAX.js";import"./useTransitionStatus-D-d_mqDE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-_g8ywxdU.js";import"./getHighlightReason-Cj1iT117.js";import"./getPseudoElementBounds-B0Kfg-ky.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CMBgtX9F.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-D9L-CpfJ.js";import"./DirectionContext-e1VoS9gl.js";import"./useTypeahead-BKjnkyBV.js";import"./CompositeList-DDOLSJx2.js";import"./useCompositeListItem-BnOp8J4K.js";import"./useButton-CKbX4LAa.js";import"./inertValue-D13Impme.js";import"./usePositioner-BFYZgE4-.js";import"./useAnchoredPopupScrollLock-Dm7HHpuF.js";import"./useInitialLiveRegionTextMutation-Boe1QMmH.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
