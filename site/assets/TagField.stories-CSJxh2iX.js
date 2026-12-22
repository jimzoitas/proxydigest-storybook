import{j as o,r as d}from"./iframe-BuBpzDvS.js";import{T as u}from"./index-B211R9mI.js";import{L as g}from"./label-C-HZoUr9.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DVU9X4FB.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CEvGzATE.js";import"./x-Dli3MN0U.js";import"./createLucideIcon-BZ7_jfIq.js";import"./useRender-Q6eYJPtB.js";import"./useRenderElement-C2WvAVnQ.js";import"./search-CBzZVZIc.js";import"./input-ZtduHhS7.js";import"./Input-ON56_uu5.js";import"./useIsoLayoutEffect-DXPn9dMp.js";import"./useTimeout-AcloYaQt.js";import"./useOnMount-DKZVvW9H.js";import"./useSetFieldFocused-Bz4tzsm3.js";import"./useBaseUiId-Dimhuu4E.js";import"./reason-parts-D_7mQDEo.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BbuOe7Cs.js";import"./floating-BNEmHnI0.js";import"./check-DWRWTvaz.js";import"./chevron-down-YpppmUKn.js";import"./useControlled-C2tl1n--.js";import"./ListboxSeparator-B7N5P1QO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-C9FBYVkv.js";import"./useOpenChangeComplete-FDHkp7QX.js";import"./index-D0K21GVz.js";import"./index-CTfe6G0m.js";import"./useAnimationFrame-LQxPm92K.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-N_lIcZ-s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Chd-2thY.js";import"./with-selector-BR3WmcgA.js";import"./useTransitionStatus-KCRSJOyL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-D_JVqE7y.js";import"./getHighlightReason-DdzYD3w6.js";import"./getPseudoElementBounds-ZxD7eV8c.js";import"./serializeValue-B8e3iXO-.js";import"./filter--HlLwpUY.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Ca1nZG78.js";import"./DirectionContext-DU6JF2QK.js";import"./useTypeahead-DShgZ3o2.js";import"./CompositeList-DinW2GWJ.js";import"./useCompositeListItem-CR6hG0ea.js";import"./useButton-u-_sfZP0.js";import"./inertValue-BC3MRRHz.js";import"./usePositioner-CM3p_3WY.js";import"./useAnchoredPopupScrollLock-CRvlrWsS.js";import"./useInitialLiveRegionTextMutation-JicFYxVQ.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
