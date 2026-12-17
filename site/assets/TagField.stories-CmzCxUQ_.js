import{j as o,r as d}from"./iframe-8tNZV8IJ.js";import{T as u}from"./index-DFINXl82.js";import{L as g}from"./label-Cm696PfY.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-lishWrm2.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DpkAD-KW.js";import"./x-l-0VL6Ri.js";import"./createLucideIcon-1Q_U0Jfj.js";import"./useRender-C6wwvMOj.js";import"./useRenderElement-GtHj1aqf.js";import"./search-YbtqwgPR.js";import"./input-k18j9RhQ.js";import"./Input-oVe9Ajtm.js";import"./useIsoLayoutEffect-jgCkyva-.js";import"./useTimeout-B4N2b5wq.js";import"./useOnMount-B6MmVUgy.js";import"./useSetFieldFocused-BGLc2Rec.js";import"./useBaseUiId-D3pNkOp5.js";import"./reason-parts-Cov85E2v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-uttbOMba.js";import"./floating-BNEmHnI0.js";import"./check-CHdgUAEW.js";import"./chevron-down-MeuRWg0T.js";import"./useControlled--Xpa4s09.js";import"./ListboxSeparator-Cqoucet6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DPh5OKxh.js";import"./useOpenChangeComplete-BQbYMbwR.js";import"./index-BF185eGC.js";import"./index-Uahv2QxO.js";import"./useAnimationFrame-Bmkl5miu.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BwT4M5AB.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DrI51PYI.js";import"./with-selector-CmbLLg-f.js";import"./useTransitionStatus-Bo_ZJ5Th.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-ouEAwrOB.js";import"./getHighlightReason-xm-E_sNp.js";import"./getPseudoElementBounds-BdAQ6DNt.js";import"./serializeValue-B8e3iXO-.js";import"./filter-dmX97LSk.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-6R1xiEIV.js";import"./DirectionContext-Dwvp0TYC.js";import"./useTypeahead-Dgj0bhF8.js";import"./CompositeList-Bttj1zuf.js";import"./useCompositeListItem-Do23ei9r.js";import"./useButton-DnIU5dO5.js";import"./inertValue-DPIwG_Iq.js";import"./usePositioner-dEnW9z9o.js";import"./useAnchoredPopupScrollLock-CKQKZbjZ.js";import"./useInitialLiveRegionTextMutation-CtT0WsK9.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
