import{j as o,r as d}from"./iframe-L_L2jDLU.js";import{T as u}from"./index-BDnDLBib.js";import{L as g}from"./label-DTIoR0JU.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-B2w1yj0W.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-B-I2zwHt.js";import"./x-BJgO5GTf.js";import"./createLucideIcon-MQepE6jg.js";import"./useRender-BQnDswR6.js";import"./useRenderElement-DJTwnJG3.js";import"./search-rDGc0oSU.js";import"./input-DldJ4sav.js";import"./Input-KetWD093.js";import"./useIsoLayoutEffect-DudL6L7p.js";import"./useTimeout-CTK5VUh6.js";import"./useOnMount-C93hZwRJ.js";import"./useSetFieldFocused-D5bJ8qRW.js";import"./useBaseUiId-CqgZ9cq7.js";import"./reason-parts-BFabCsQ4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Crn8AXog.js";import"./floating-BNEmHnI0.js";import"./check--5rsf0vQ.js";import"./chevron-down-B_vWzhL8.js";import"./useControlled-CZMrpmhb.js";import"./ListboxSeparator-OpZN0KwB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-D7d9KgFx.js";import"./useOpenChangeComplete-ClKrWuQK.js";import"./index-CkpXmN27.js";import"./index-D8isEvQF.js";import"./useAnimationFrame-CDKjiY5B.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ClU2J9MC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-V3gwwIIl.js";import"./with-selector-DT8BpbQ9.js";import"./useTransitionStatus-BXD3_2Qy.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Bsdll4pw.js";import"./getHighlightReason-B-kfCg4E.js";import"./getPseudoElementBounds-DEytlkmm.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DXsliOtQ.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-D7oSuBMe.js";import"./DirectionContext-DhMZjkDG.js";import"./useTypeahead-CIgO5IV3.js";import"./CompositeList-Ca6s0Z_9.js";import"./useCompositeListItem-C5QhXbgq.js";import"./useButton-DY9ayhLi.js";import"./inertValue-xg_hMeF3.js";import"./usePositioner-Dccozv9n.js";import"./useAnchoredPopupScrollLock-BU91oswK.js";import"./useInitialLiveRegionTextMutation-DDMG4HWE.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
