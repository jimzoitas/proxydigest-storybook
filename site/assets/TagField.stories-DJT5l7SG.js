import{j as o,r as d}from"./iframe-CiOPTJ9N.js";import{T as u}from"./index-BLxF8BD6.js";import{L as g}from"./label-DCvJX93c.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-4ocq4QKP.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BEmzxeNY.js";import"./x-BANXbbhS.js";import"./createLucideIcon-ojCb-Uvu.js";import"./useRender-Dakidp3i.js";import"./useRenderElement-4ppdMBZS.js";import"./search-BuHhlfUU.js";import"./input-Copbqtuo.js";import"./Input-AEL7WDvD.js";import"./useIsoLayoutEffect-CI2ppurR.js";import"./useTimeout-mjuLVLGk.js";import"./useOnMount-Bb0TY2a1.js";import"./useSetFieldFocused-DUJbyfxH.js";import"./useBaseUiId-DdAjsaWa.js";import"./reason-parts-OgvL0qy-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C09HQ9i2.js";import"./floating-BNEmHnI0.js";import"./check-BkgrxgKh.js";import"./chevron-down-CkK83lwo.js";import"./useControlled-CnrpnwCz.js";import"./ListboxSeparator-CDyS-hYu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-YRIqWl-c.js";import"./useOpenChangeComplete-m3Xc4xOa.js";import"./index-B6PlyuTu.js";import"./index-C_lpPNCz.js";import"./useAnimationFrame-D7SiRsDd.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-OqrsHnO9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-QmTP_9Kj.js";import"./with-selector-Byv5YUP5.js";import"./useTransitionStatus-i8vROly5.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BALTNBwG.js";import"./getHighlightReason-YZregoy1.js";import"./getPseudoElementBounds-BWFrRKTn.js";import"./serializeValue-B8e3iXO-.js";import"./filter-uAhZM8Dm.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DDXmBm1g.js";import"./DirectionContext-36r8GnfH.js";import"./useTypeahead-CVugtzMn.js";import"./CompositeList-CPlMh-nE.js";import"./useCompositeListItem-BDHB3BNR.js";import"./useButton-xb0H-oM_.js";import"./inertValue-D7-TYIoG.js";import"./usePositioner-DpMNeaQg.js";import"./useAnchoredPopupScrollLock-ZqiGP_I1.js";import"./useInitialLiveRegionTextMutation-ZbANPwCK.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
