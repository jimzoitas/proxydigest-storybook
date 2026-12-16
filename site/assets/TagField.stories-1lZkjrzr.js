import{j as o,r as d}from"./iframe-snrmB4nh.js";import{T as u}from"./index-YLGKYpRn.js";import{L as g}from"./label-DJaNtHlw.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-aRrPbCrO.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-70kbHUpb.js";import"./x-DYBW5svR.js";import"./createLucideIcon-DuQp4mt0.js";import"./useRender-oz-3--eE.js";import"./useRenderElement-BMqBeobL.js";import"./search-c9SV0nhc.js";import"./input-Bz4ZiFDM.js";import"./Input-BWpe4M_c.js";import"./useIsoLayoutEffect-BFc0fVzT.js";import"./useTimeout-BBQymEmj.js";import"./useOnMount-DDNdZcNC.js";import"./useSetFieldFocused-vpQ6DKhP.js";import"./useBaseUiId-DGqih4xV.js";import"./reason-parts-DZjOfIx7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B-WYrg0W.js";import"./floating-BNEmHnI0.js";import"./check-CS1AiAnR.js";import"./chevron-down-BdzXuVy3.js";import"./useControlled-B-V1rsjm.js";import"./ListboxSeparator-CE2aFZ04.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-ev8v7zzF.js";import"./useOpenChangeComplete-8_2FpptF.js";import"./index-CRwRjB5t.js";import"./index-BoHotjR1.js";import"./useAnimationFrame-D51Dap7G.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CoYVv9W-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-vjcbC3Vq.js";import"./with-selector-D4gKcW_y.js";import"./useTransitionStatus-BVZuZOle.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-xzBFxz3Q.js";import"./getHighlightReason-Bg8L3qZa.js";import"./getPseudoElementBounds-Dr9GjRJ9.js";import"./serializeValue-B8e3iXO-.js";import"./filter-6XjOaGmA.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Djpn7YY9.js";import"./DirectionContext-DfNlpfU_.js";import"./useTypeahead-ByBplbD1.js";import"./CompositeList-CqRHrgo3.js";import"./useCompositeListItem-az_r8ML9.js";import"./useButton-DmX1Tacp.js";import"./inertValue-CcXPAfmw.js";import"./usePositioner-BiH-K8TK.js";import"./useAnchoredPopupScrollLock-DC-M0TC3.js";import"./useInitialLiveRegionTextMutation-F6nt2js4.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
