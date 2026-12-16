import{j as o,r as d}from"./iframe-D8FNQgxf.js";import{T as u}from"./index-CZ8drfbK.js";import{L as g}from"./label-CSIat2fw.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CzxE0t3C.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Da3sTYQ-.js";import"./x-BA6DPkGP.js";import"./createLucideIcon-CGR1Q9zB.js";import"./useRender-m0vEKkkW.js";import"./useRenderElement-BO4PJQui.js";import"./search-Bj5ySLRZ.js";import"./input-CaPk3_OW.js";import"./Input-B6rovOLh.js";import"./useIsoLayoutEffect-D1RB0dzU.js";import"./useTimeout-CosnqtH5.js";import"./useOnMount-CJNdQ3_g.js";import"./useSetFieldFocused-C-2g2SIa.js";import"./useBaseUiId-8-y_KJNT.js";import"./reason-parts-CVoeFi1e.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Sr4wmEQV.js";import"./floating-BNEmHnI0.js";import"./check-BeK-hmrH.js";import"./chevron-down-BENjvgwq.js";import"./useControlled-CsnQJeCf.js";import"./ListboxSeparator-qURaSOF6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DscUMh4G.js";import"./useOpenChangeComplete-G4mCNxQT.js";import"./index-CJH8hT2g.js";import"./index-Pi21pPNA.js";import"./useAnimationFrame-E7kvnAU4.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DvAR2Iu1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClJkr2Fz.js";import"./with-selector-B2FOxClz.js";import"./useTransitionStatus-Dk4sKdCE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Ba0i8lPe.js";import"./getHighlightReason-OSqN8nM_.js";import"./getPseudoElementBounds-CmPZYiyG.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CKeYKWUO.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CbSndmAW.js";import"./DirectionContext-CQsR29Ip.js";import"./useTypeahead-CIoNj2-s.js";import"./CompositeList-ClU7f7rB.js";import"./useCompositeListItem-CU3_54sk.js";import"./useButton-C2XSa-da.js";import"./inertValue-pZGyyqyA.js";import"./usePositioner-ZqYVIsRV.js";import"./useAnchoredPopupScrollLock-BaJ6l-z1.js";import"./useInitialLiveRegionTextMutation-I_u76n0c.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
