import{j as o,r as d}from"./iframe-BD2waNhn.js";import{T as u}from"./index-CwX05hrc.js";import{L as g}from"./label-BCvhyLMd.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CaGAzgVo.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BsfAksJi.js";import"./x-BJE2l3q8.js";import"./createLucideIcon-PwXM0laG.js";import"./useRender-d2jbbT91.js";import"./useRenderElement--alhCZoI.js";import"./search-BUPuR5Ju.js";import"./input-6xr-8L2J.js";import"./Input-BLmQhG-h.js";import"./useIsoLayoutEffect-C9C7UpMD.js";import"./useTimeout-BD5VG56h.js";import"./useOnMount-iKa73IdU.js";import"./useSetFieldFocused-BWiNw-lx.js";import"./useBaseUiId-DTlDAW_s.js";import"./reason-parts-3SJbOl0o.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DRBKmUq5.js";import"./floating-BNEmHnI0.js";import"./check-BDHcU9q2.js";import"./chevron-down-D_vV7Yo2.js";import"./useControlled-R0PMheR6.js";import"./ListboxSeparator-r6iWhJ1j.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CShdPg6L.js";import"./useOpenChangeComplete-BtHbyXY6.js";import"./index-B-BrVufA.js";import"./index-2jjsVgm-.js";import"./useAnimationFrame-wXGdSPdm.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Ct5ltOk5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CEcGk5rx.js";import"./with-selector-CcFHducS.js";import"./useTransitionStatus-BaSC4M8s.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Bfi5QjcZ.js";import"./getHighlightReason-D_PD6Suj.js";import"./getPseudoElementBounds-CkygkEun.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DNjzcrkD.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Be2FyD-c.js";import"./DirectionContext-D4Hxc89L.js";import"./useTypeahead-vBm4DcdG.js";import"./CompositeList-B_Jnmj1X.js";import"./useCompositeListItem-DQ3Mgrut.js";import"./useButton-PN3D1Buh.js";import"./inertValue-D1df8QvR.js";import"./usePositioner-CD4wEun3.js";import"./useAnchoredPopupScrollLock-DZj40iCy.js";import"./useInitialLiveRegionTextMutation-B2ZS-xOa.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
