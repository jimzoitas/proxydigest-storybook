import{j as o,r as d}from"./iframe-DlB6GblJ.js";import{T as u}from"./index-BUgpelfM.js";import{L as g}from"./label-D25CEv2O.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CXg7c5gm.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DwnDhQl7.js";import"./x-03v0PLKK.js";import"./createLucideIcon-DVgpt0Mg.js";import"./useRender-BcbBdk8M.js";import"./useRenderElement-rLyO6dM9.js";import"./search-CvCqNQg2.js";import"./input-D-jOAAhc.js";import"./Input-BkomvDDw.js";import"./useIsoLayoutEffect-BOZQAQpi.js";import"./useTimeout-J9gmerqb.js";import"./useOnMount-CODIq-rm.js";import"./useSetFieldFocused-Cx6mIp0k.js";import"./useBaseUiId-CSFPF_E-.js";import"./reason-parts-uYyVAdbw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-P9jJU8A7.js";import"./floating-BNEmHnI0.js";import"./check-D_GRyyvY.js";import"./chevron-down-Cz7kNuYf.js";import"./useControlled-CFnJ5Oo1.js";import"./ListboxSeparator-Y4rImjL-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BgoMbhWp.js";import"./useOpenChangeComplete-BNtigkJ6.js";import"./index-DN8APq1r.js";import"./index-Bf5mdbvN.js";import"./useAnimationFrame-CSr8fnoP.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-atyLtf8t.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BMUF3hEd.js";import"./with-selector-DtubEn9l.js";import"./useTransitionStatus-CkW-4sLP.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Cp7worCr.js";import"./getHighlightReason-uMUfRs0d.js";import"./getPseudoElementBounds-CPpAcY4w.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BcCepNNM.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CBXcEEIb.js";import"./DirectionContext-DFJTDGNd.js";import"./useTypeahead-BMFdvZy7.js";import"./CompositeList-cr083Mcr.js";import"./useCompositeListItem-C79Jlgx1.js";import"./useButton-DF5-HS7a.js";import"./inertValue-DaRtnS2V.js";import"./usePositioner-Bsy0NG-3.js";import"./useAnchoredPopupScrollLock-CeZrSzZJ.js";import"./useInitialLiveRegionTextMutation-DIYnupPx.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
