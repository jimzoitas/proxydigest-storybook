import{j as o,r as d}from"./iframe-BrubTaL8.js";import{T as u}from"./index-BzvurD6I.js";import{L as g}from"./label-C8wy2VZS.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DH7QRvgy.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-KJU-1FGa.js";import"./x-BShuFO6g.js";import"./createLucideIcon-Bu2x5cpl.js";import"./useRender-QVDTRp8E.js";import"./useRenderElement-CeePj39s.js";import"./search-Dhfi2mhu.js";import"./input-D6Be3vWx.js";import"./Input-BfqPeUfE.js";import"./useIsoLayoutEffect-BNl-ed6I.js";import"./useTimeout-DuJySYIr.js";import"./useOnMount-Btkzxq5S.js";import"./useSetFieldFocused-DKi_v96G.js";import"./useBaseUiId-HimflKzK.js";import"./reason-parts-C9jRm6d3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BddzW3hZ.js";import"./floating-BNEmHnI0.js";import"./check-DMny3qXd.js";import"./chevron-down-Dddocy1H.js";import"./useControlled-Djm1dHNd.js";import"./ListboxSeparator-Dd61IsTV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BbG_-Eiv.js";import"./useOpenChangeComplete-BFw_zrFx.js";import"./index-BYOGT22U.js";import"./index-B7xg0Png.js";import"./useAnimationFrame-Jz9wGPNK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Ps-UWKrB.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9rFqith.js";import"./with-selector-DFqxk3FR.js";import"./useTransitionStatus-DEyCjyk1.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DbIyIU0g.js";import"./getHighlightReason-xq6RFhij.js";import"./getPseudoElementBounds-D0mm8hGs.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DJblRtJz.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-D6RuaDa9.js";import"./DirectionContext-Bz-5iaJO.js";import"./useTypeahead-CUsXm0yg.js";import"./CompositeList-Cc7TE_52.js";import"./useCompositeListItem-DBP0bstR.js";import"./useButton-BaD7nFHk.js";import"./inertValue-CUrIKAU6.js";import"./usePositioner-CDWxFGvk.js";import"./useAnchoredPopupScrollLock-DeJc0s-Y.js";import"./useInitialLiveRegionTextMutation-Bblpp_Xh.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
