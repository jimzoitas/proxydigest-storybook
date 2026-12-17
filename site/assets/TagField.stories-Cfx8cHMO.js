import{j as o,r as d}from"./iframe-C4V9yRnO.js";import{T as u}from"./index-BycGJusi.js";import{L as g}from"./label-DYdRrI2a.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-D57z2jkm.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DZbLnI4K.js";import"./x-D5SnrpmM.js";import"./createLucideIcon-DZwQi5_d.js";import"./useRender-DWUVDDdM.js";import"./useRenderElement-FEQBGL5D.js";import"./search-XsRMEfWH.js";import"./input-BjnBi_ZS.js";import"./Input-BC7nCQLp.js";import"./useIsoLayoutEffect-B28sS3cI.js";import"./useTimeout-2Dq8fKRL.js";import"./useOnMount-DvDvUKAs.js";import"./useSetFieldFocused-BvFEaapl.js";import"./useBaseUiId-Dezkdn4m.js";import"./reason-parts-BkO3B60O.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C4xodncD.js";import"./floating-BNEmHnI0.js";import"./check-B4JW2pEm.js";import"./chevron-down-DViyBw_E.js";import"./useControlled-DzVvfyrM.js";import"./ListboxSeparator-D6D9xkPJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-JnUW8WPs.js";import"./useOpenChangeComplete-BeQb96bu.js";import"./index-CFIP3LCa.js";import"./index-Cx6cGbhr.js";import"./useAnimationFrame-o2qo8exw.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Dzi2Supb.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-52KSVElc.js";import"./with-selector-XGnYtpro.js";import"./useTransitionStatus-DTQV8O5s.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-GnOBNLFW.js";import"./getHighlightReason-DLVolJvL.js";import"./getPseudoElementBounds-CJu0uYM1.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DjaWqvg8.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-P-H-hwIo.js";import"./DirectionContext-BfpfRhh6.js";import"./useTypeahead-0KF9KJc3.js";import"./CompositeList-BsVcxIBo.js";import"./useCompositeListItem-Cb09FeGg.js";import"./useButton-f5UCe-Ac.js";import"./inertValue-BR4sSMBf.js";import"./usePositioner-BZg9rt6R.js";import"./useAnchoredPopupScrollLock-B3dZpOlk.js";import"./useInitialLiveRegionTextMutation-Byc2Cp-C.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
