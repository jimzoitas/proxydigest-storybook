import{j as o,r as d}from"./iframe-BjvWPnyK.js";import{T as u}from"./index-CwDiAI1I.js";import{L as g}from"./label-CDfcjs5D.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CIAEzqpU.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DQ-RRD_K.js";import"./x-LPDnvSpi.js";import"./createLucideIcon-Cst-62XH.js";import"./useRender-5hwJWj-m.js";import"./useRenderElement-CUxYBNVD.js";import"./search-B471BAAy.js";import"./input-Eo9XdolJ.js";import"./Input-D6SOjwpW.js";import"./useIsoLayoutEffect-Jypue9m7.js";import"./useTimeout-CG8Utu8N.js";import"./useOnMount-QWsl7amc.js";import"./useSetFieldFocused-CHdleSgQ.js";import"./useBaseUiId-BxgKKo5T.js";import"./reason-parts-DmR8x-tc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CCLhPkH7.js";import"./floating-BNEmHnI0.js";import"./check-NXqIVrE-.js";import"./chevron-down-CCuzZkPw.js";import"./useControlled-YVlhgD7R.js";import"./ListboxSeparator-DahDW1rZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BJ3RDSmT.js";import"./useOpenChangeComplete-B0mV3NUQ.js";import"./index-BR426Zdn.js";import"./index-BNIh_lgU.js";import"./useAnimationFrame-KE0rP50r.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CXZSuGts.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Csep_xQR.js";import"./with-selector-BfxszuUV.js";import"./useTransitionStatus-C9Ma2ERp.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Bpk55vz3.js";import"./getHighlightReason-CqA7S6Mp.js";import"./getPseudoElementBounds-BqI-7waA.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BKveWyUy.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-B_c1pxD5.js";import"./DirectionContext-CiXpF0HC.js";import"./useTypeahead-CB5Txu0T.js";import"./CompositeList-Q3GRf3MI.js";import"./useCompositeListItem-RR3sZueb.js";import"./useButton-D4TaSAup.js";import"./inertValue-dwsUwOpw.js";import"./usePositioner-DZCb8KGW.js";import"./useAnchoredPopupScrollLock-BnI-olqs.js";import"./useInitialLiveRegionTextMutation-96OO1hYE.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
