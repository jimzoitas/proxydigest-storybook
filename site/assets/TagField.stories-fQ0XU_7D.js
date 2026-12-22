import{j as o,r as d}from"./iframe-immX5XYj.js";import{T as u}from"./index-GX6Kriel.js";import{L as g}from"./label-B1TzNw5J.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DHp9Dvub.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DXr6ie6B.js";import"./x-BSO6ZXhI.js";import"./createLucideIcon-5PtV2NKY.js";import"./useRender-Dbr74T2c.js";import"./useRenderElement-BafIqLDt.js";import"./search-ipqF4nNY.js";import"./input-CVr0h4zW.js";import"./Input-BG2nhXpg.js";import"./useIsoLayoutEffect-4fEr3e79.js";import"./useTimeout-B5GtIAOU.js";import"./useOnMount-YfYh1iFm.js";import"./useSetFieldFocused-CYYwcy3e.js";import"./useBaseUiId-BoyN5mhH.js";import"./reason-parts-CN0CS1f1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CetZh08j.js";import"./floating-BNEmHnI0.js";import"./check-DNVGChEx.js";import"./chevron-down-DA_cotCf.js";import"./useControlled-BGWxVOHE.js";import"./ListboxSeparator-IQ6Z7WfL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-D6x1x6sP.js";import"./useOpenChangeComplete-C6_S2Bjh.js";import"./index-DBpJbEB6.js";import"./index-uJUyyLxt.js";import"./useAnimationFrame-DgRoMwr8.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C1XmELXZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BKr-hdue.js";import"./with-selector-Bx7zGFyi.js";import"./useTransitionStatus-CEaqHwq2.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-jzFnt_3N.js";import"./getHighlightReason-LpumLkbJ.js";import"./getPseudoElementBounds-DOPelKcd.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BU2rSvFK.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DZ2-pLfx.js";import"./DirectionContext-BpDjMbUI.js";import"./useTypeahead-DISEq9vN.js";import"./CompositeList-lYZXTkRG.js";import"./useCompositeListItem-BPDp4TWg.js";import"./useButton-DDSMiFMt.js";import"./inertValue-BNywhKE7.js";import"./usePositioner-Cegw36ch.js";import"./useAnchoredPopupScrollLock-BDJEmZd7.js";import"./useInitialLiveRegionTextMutation-D-m-FrPX.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
