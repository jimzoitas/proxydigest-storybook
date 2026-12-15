import{j as o,r as d}from"./iframe-Cld12ChX.js";import{T as u}from"./index-XIXZmlwL.js";import{L as g}from"./label-Bz8sS9sG.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-I_O4AFSW.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-XEeC5ova.js";import"./x-BxYtBuah.js";import"./createLucideIcon-ChrHQaGe.js";import"./useRender-C1ARz6q1.js";import"./useRenderElement-CA0pG72-.js";import"./search-TJ6dO2NW.js";import"./input-DXFcQ33H.js";import"./Input-CvXmFGf3.js";import"./useIsoLayoutEffect-eNE6ThSY.js";import"./useTimeout-Bh7zSkQk.js";import"./useOnMount-C008nIH9.js";import"./useSetFieldFocused-izFj-wcS.js";import"./useBaseUiId-DduRU168.js";import"./reason-parts-0aWmHeVY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C8B-Glfo.js";import"./floating-BNEmHnI0.js";import"./check-OWeWabbt.js";import"./chevron-down-Z9r7I_CX.js";import"./useControlled-CMwMkUOg.js";import"./ListboxSeparator-BsC9TaaZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BTuKOXGQ.js";import"./useOpenChangeComplete-D9YItNp8.js";import"./index-CTIHwEJZ.js";import"./index-xXXtggAi.js";import"./useAnimationFrame-B8bjdPx4.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-FdTYNa1-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BesMRCxc.js";import"./with-selector-HdoWamaY.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B5qULjK_.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DEt09udl.js";import"./getHighlightReason-K_VyBFrI.js";import"./getPseudoElementBounds-C4KjCCuE.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BHX7zEAu.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-ClBDmOPK.js";import"./DirectionContext-SVD5npQi.js";import"./useTypeahead-BzjgQbmQ.js";import"./CompositeList-C0Uj_fel.js";import"./useCompositeListItem-ar4PHvXG.js";import"./useButton-VEsODvxV.js";import"./inertValue-DRFX7EUF.js";import"./usePositioner-DH2etGhW.js";import"./useAnchoredPopupScrollLock-Cap4zIaJ.js";import"./useInitialLiveRegionTextMutation--ipG8LQp.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const fe=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,fe as __namedExportsOrder,Te as default};
