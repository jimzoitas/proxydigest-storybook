import{j as o,r as d}from"./iframe-C9cf-w0u.js";import{T as u}from"./index-QfgmwFGw.js";import{L as g}from"./label-CglPaXD9.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BGb24mFk.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DacvG33N.js";import"./x-5zXHu5Rg.js";import"./createLucideIcon-DY0u1_Rk.js";import"./useRender-yNoMn6AN.js";import"./useRenderElement-Zvaqxior.js";import"./search-CGq6Q3C0.js";import"./input-DECAcvfJ.js";import"./Input-CAtxFxBF.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./useTimeout-p4W3nE0m.js";import"./useOnMount-Doidugi8.js";import"./useSetFieldFocused-ETXjDONa.js";import"./useBaseUiId-CIt-yzM5.js";import"./reason-parts-B9khEa39.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CNNkQZ8d.js";import"./floating-BNEmHnI0.js";import"./check-ILXQMYyy.js";import"./chevron-down-CRZBky9B.js";import"./useControlled-BlFvySRr.js";import"./ListboxSeparator-ChT8bKs2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DA4j6IZu.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./useAnimationFrame-CfKrdLZm.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-B-XB5TZ-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DVxLxI68.js";import"./with-selector-BcQO5I4c.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DqqbQNdN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BvJk970x.js";import"./getHighlightReason-aGUIIE8U.js";import"./getPseudoElementBounds-fA4GD88C.js";import"./serializeValue-B8e3iXO-.js";import"./filter-dPQbQsUO.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CuYylkTt.js";import"./DirectionContext-C322lPPs.js";import"./useTypeahead-BBPGjCeU.js";import"./CompositeList-DtblwYfT.js";import"./useCompositeListItem-CC3Pikzh.js";import"./useButton-PoXV5sUx.js";import"./inertValue-sY_AGGYa.js";import"./usePositioner-Cqq7RkNY.js";import"./useAnchoredPopupScrollLock-Cbp0URBG.js";import"./useInitialLiveRegionTextMutation-DjgmBsmM.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
