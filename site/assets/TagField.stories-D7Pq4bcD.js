import{j as o,r as d}from"./iframe-tkSE8R2S.js";import{T as u}from"./index-DLZCg4Kr.js";import{L as g}from"./label-Bipkecst.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-D6Y9_FNn.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BsM2F1S1.js";import"./x-3ak13Jp0.js";import"./createLucideIcon-CQ4B5uoQ.js";import"./useRender-CxPiDVZx.js";import"./useRenderElement-BmzAvjTt.js";import"./search-ikzQfuwo.js";import"./input-DKNexDSB.js";import"./Input-BEtRFbqN.js";import"./useIsoLayoutEffect-2lx47PWU.js";import"./useTimeout-ClEssGrW.js";import"./useOnMount-aVdxNjhU.js";import"./useSetFieldFocused-F8JH5ABf.js";import"./useBaseUiId-B1vqLJrY.js";import"./reason-parts-CDEVYBDw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DlU8on5t.js";import"./floating-BNEmHnI0.js";import"./check-BXeNfEiO.js";import"./chevron-down-Clp7ViV2.js";import"./useControlled-D3Q0lFcc.js";import"./ListboxSeparator-T062aAhD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Cf9vtH4k.js";import"./useOpenChangeComplete-BKqPLO7I.js";import"./index-J3pbaz_4.js";import"./index-Bi3LR-Xh.js";import"./useAnimationFrame-lWsQjhJJ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-5DUlWmgW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-iTkmfoEE.js";import"./with-selector-BWy4DM2b.js";import"./useTransitionStatus-DqNNCkYo.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BWTBGuur.js";import"./getHighlightReason-DlETET4l.js";import"./getPseudoElementBounds-BCK9wFTy.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CpStSHZt.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-TWdx80wI.js";import"./DirectionContext-DXRsYGcm.js";import"./useTypeahead-BY-XqF_-.js";import"./CompositeList-B0yUgCHw.js";import"./useCompositeListItem-BfuhGRNU.js";import"./useButton-Co16DyAs.js";import"./inertValue-P89GhFlI.js";import"./usePositioner-6G-dieY4.js";import"./useAnchoredPopupScrollLock-BHUrhFdD.js";import"./useInitialLiveRegionTextMutation-BZ_HjT9o.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
