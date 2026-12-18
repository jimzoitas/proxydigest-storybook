import{j as o,r as d}from"./iframe-CXnYhzz-.js";import{T as u}from"./index-BDiwUysk.js";import{L as g}from"./label-CWZRfumk.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-B6RG0H2i.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-eHNP7MxP.js";import"./x-BhNt1yox.js";import"./createLucideIcon-DlduBTWi.js";import"./useRender-C2galfSA.js";import"./useRenderElement-Dr5eVdm1.js";import"./search-WurTZv5k.js";import"./input-CgE0Os0Z.js";import"./Input-DjezLZF-.js";import"./useIsoLayoutEffect-C2zTAI1Z.js";import"./useTimeout-Cm_JTzde.js";import"./useOnMount-ChrU6pbd.js";import"./useSetFieldFocused-DJKg8fH-.js";import"./useBaseUiId-CwdNTltm.js";import"./reason-parts-DeAuPcXp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Cx0bcIEQ.js";import"./floating-BNEmHnI0.js";import"./check-C49iJ12K.js";import"./chevron-down-DZ1QHSZa.js";import"./useControlled-DjtWN8Nt.js";import"./ListboxSeparator-VStC1kxk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DIRl0Hfn.js";import"./useOpenChangeComplete-S_M_kr6C.js";import"./index-CucM2qYI.js";import"./index-YuZ1QWHi.js";import"./useAnimationFrame-C65UwOjl.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Lb_2LgTF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BZQocEW7.js";import"./with-selector-DND4qNyM.js";import"./useTransitionStatus-DCO4wjXq.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CTPp68Ji.js";import"./getHighlightReason-_vFY2NSZ.js";import"./getPseudoElementBounds-DahvqH87.js";import"./serializeValue-B8e3iXO-.js";import"./filter-D51ZVN9R.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-srpQxkY6.js";import"./DirectionContext-BmDSbdTo.js";import"./useTypeahead-Dfw3F2ei.js";import"./CompositeList-D6Pga0ls.js";import"./useCompositeListItem-BZWEvmZg.js";import"./useButton-BkTd7prG.js";import"./inertValue-y9d9UcLJ.js";import"./usePositioner-CiZw8Cca.js";import"./useAnchoredPopupScrollLock-DeKl3dJ3.js";import"./useInitialLiveRegionTextMutation-BJ4TpZfW.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
