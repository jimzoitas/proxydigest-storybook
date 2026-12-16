import{j as o,r as d}from"./iframe-D0xNt0SJ.js";import{T as u}from"./index-ayLhVUyK.js";import{L as g}from"./label-CihSgshQ.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-yvJxs1qj.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BU20k5ZR.js";import"./x-yzmanGHo.js";import"./createLucideIcon-3e0SK1Ft.js";import"./useRender-cjxyjSJ3.js";import"./useRenderElement-D9GLNK89.js";import"./search-DMRx7ok5.js";import"./input-KHlCYlkK.js";import"./Input-DY_3TQkO.js";import"./useIsoLayoutEffect-C9Op6ngM.js";import"./useTimeout-BxdbtGE3.js";import"./useOnMount-CfbaswBk.js";import"./useSetFieldFocused-D-zhXdCj.js";import"./useBaseUiId-D16seD9D.js";import"./reason-parts-DmjD0NLx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C1GUkxA2.js";import"./floating-BNEmHnI0.js";import"./check-C5MSZVn7.js";import"./chevron-down-mC8WV0Wx.js";import"./useControlled-D1ay0L6N.js";import"./ListboxSeparator-C6vboPZt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BSdvZbaU.js";import"./useOpenChangeComplete-BmQXlqEK.js";import"./index-DDD7mMC-.js";import"./index-Cy9N1Age.js";import"./useAnimationFrame-CocdTabW.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DAxdj1Np.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D7PrDDmj.js";import"./with-selector-DkOoq3Nq.js";import"./useTransitionStatus-CsnvVUWz.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-B-6A0nWU.js";import"./getHighlightReason-_lGah12d.js";import"./getPseudoElementBounds-ClA4ub2J.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BACLDoFF.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-C66DeriJ.js";import"./DirectionContext-BlAZe7wD.js";import"./useTypeahead-BxIs8FWD.js";import"./CompositeList-CzX4kEZg.js";import"./useCompositeListItem-DO1jXbv6.js";import"./useButton-CT0PrBrU.js";import"./inertValue-Bl_EIbOx.js";import"./usePositioner-kS5a9jJ9.js";import"./useAnchoredPopupScrollLock-DZL5kqMK.js";import"./useInitialLiveRegionTextMutation-UBT_Otjy.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
