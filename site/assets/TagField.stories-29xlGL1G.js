import{j as o,r as d}from"./iframe-D6pewhp1.js";import{T as u}from"./index-DD6rfCJA.js";import{L as g}from"./label-CAIM2xoD.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CLDm4XvU.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CY5Olms-.js";import"./x-3MuzUk32.js";import"./createLucideIcon-BLzo1Hym.js";import"./useRender-DXh4KptO.js";import"./useRenderElement-BOkd_san.js";import"./search-zmqw7l6X.js";import"./input-xBoX_hLr.js";import"./Input-DO3lAd0m.js";import"./useIsoLayoutEffect-Dfv8Abo3.js";import"./useTimeout-BxmVOsqb.js";import"./useOnMount-BInOW9NF.js";import"./useSetFieldFocused-DPBVORiL.js";import"./useBaseUiId-_w7Gpp03.js";import"./reason-parts-NMiWu9N9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-ByDUdxQu.js";import"./floating-BNEmHnI0.js";import"./check-BUPkCWjp.js";import"./chevron-down-Da0h6baC.js";import"./useControlled-BTknb7xz.js";import"./ListboxSeparator-Brg1LtqA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-By8YKxzb.js";import"./useOpenChangeComplete-CgIEjE1p.js";import"./index-XmN2S7Aq.js";import"./index-CPaHu1Xz.js";import"./useAnimationFrame-CMkhCmMp.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Brbf8ahD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DW3NF5eN.js";import"./with-selector-F1YhlwaN.js";import"./useTransitionStatus-BXGxE9SN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CB4powU5.js";import"./getHighlightReason-6tP1_U6w.js";import"./getPseudoElementBounds-8_yzBDot.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DTobm6t_.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-XK8dIsPW.js";import"./DirectionContext-Cbu1m0pI.js";import"./useTypeahead-CHPJzNv0.js";import"./CompositeList-D5-uJeQ0.js";import"./useCompositeListItem-B5CFc4jo.js";import"./useButton-BSnY28uM.js";import"./inertValue-Bss01lMJ.js";import"./usePositioner-hKZDf_Ls.js";import"./useAnchoredPopupScrollLock-DEfo1hhc.js";import"./useInitialLiveRegionTextMutation-OK0Cg5FV.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
