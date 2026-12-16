import{j as o,r as d}from"./iframe-FUMz6OG1.js";import{T as u}from"./index-GS5m7F-7.js";import{L as g}from"./label-CvklksDe.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-umAiHRyt.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-C11IXwr2.js";import"./x-UTRApfpW.js";import"./createLucideIcon-DuD5w5Tt.js";import"./useRender-Bdl8YDFg.js";import"./useRenderElement-BjAF7kKr.js";import"./search-DR2bQqqs.js";import"./input-CX9jPsIO.js";import"./Input-G_SFSwia.js";import"./useIsoLayoutEffect-ITxlB06v.js";import"./useTimeout-Bq7S0BSF.js";import"./useOnMount-DUvEehdB.js";import"./useSetFieldFocused-CG4P0Zmf.js";import"./useBaseUiId-C6fi_R8g.js";import"./reason-parts-DdtDrN12.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CmzciZTt.js";import"./floating-BNEmHnI0.js";import"./check-C2byhCtU.js";import"./chevron-down-H5yctXqP.js";import"./useControlled-BslP20PA.js";import"./ListboxSeparator-DYwMDHGw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CIRtJOE6.js";import"./useOpenChangeComplete-BV53CWPA.js";import"./index-CVg8ps2b.js";import"./index-DqINSmE4.js";import"./useAnimationFrame-DAbDC2qy.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DX-rIyff.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-gU0P9MXS.js";import"./with-selector-Cb6pDRVW.js";import"./useTransitionStatus-BM6Z4C5O.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-C57qdzJ0.js";import"./getHighlightReason-C_J9g5K2.js";import"./getPseudoElementBounds-LkP7PWDo.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CY687Ilu.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CszOAB_Z.js";import"./DirectionContext-4ufRm6LT.js";import"./useTypeahead-DYnRwaj4.js";import"./CompositeList-flp5bIzd.js";import"./useCompositeListItem-BLwomapp.js";import"./useButton-BstOWMYH.js";import"./inertValue-D1kwPKlQ.js";import"./usePositioner-DhY7l7ph.js";import"./useAnchoredPopupScrollLock-BAuTIphF.js";import"./useInitialLiveRegionTextMutation-hCRPCmx0.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
