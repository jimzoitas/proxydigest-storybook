import{j as o,r as d}from"./iframe-B0dnxg95.js";import{T as u}from"./index-T4xtkiVh.js";import{L as g}from"./label-4GDnaoGE.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BkIaa_CZ.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Cx0Lnwzt.js";import"./x-CXZrWIWl.js";import"./createLucideIcon-CrsPa8Pl.js";import"./useRender-D7GJ-Ukh.js";import"./useRenderElement-Bb3Qg_j3.js";import"./search-BB443hZk.js";import"./input-Cr3CZ5Y5.js";import"./Input-DxRuXMAz.js";import"./useIsoLayoutEffect-DmjrvSrn.js";import"./useTimeout-CNDi_50O.js";import"./useOnMount-CcKmkGRr.js";import"./useSetFieldFocused-B5BLrtm6.js";import"./useBaseUiId-DjidA0ov.js";import"./reason-parts-BC1bOfl3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B6lujmvI.js";import"./floating-BNEmHnI0.js";import"./check-BreZ7MHZ.js";import"./chevron-down-DbDlU3jG.js";import"./useControlled-BkDTURGa.js";import"./ListboxSeparator-JFIsNzzA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DAafvjzp.js";import"./useOpenChangeComplete-T9K1huqN.js";import"./index-x5Qij0tS.js";import"./index-7SUBgLoJ.js";import"./useAnimationFrame-Cog-6ru2.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-wKQq4lmZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbP3mqPb.js";import"./with-selector-BzqyR66D.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DMaEG2l5.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-bldhe-WH.js";import"./getHighlightReason-m8h2QTQY.js";import"./getPseudoElementBounds-a43oDpu_.js";import"./serializeValue-B8e3iXO-.js";import"./filter-UfkqYvo2.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BpxN-5Wa.js";import"./DirectionContext-Jsf1sgwQ.js";import"./useTypeahead-WPLs_I4t.js";import"./CompositeList-DzEyCuXR.js";import"./useCompositeListItem-BpJYoiyY.js";import"./useButton-Djyzxebc.js";import"./inertValue-B4clGGSY.js";import"./usePositioner-BTLGjbJl.js";import"./useAnchoredPopupScrollLock-qCuLuYiD.js";import"./useInitialLiveRegionTextMutation-DL639GOn.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
