import{j as o,r as d}from"./iframe-jv1RVk8K.js";import{T as u}from"./index-B96oFfoG.js";import{L as g}from"./label-BFWOd88k.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-B7qPsl0e.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-10T7Y4ML.js";import"./x-D2GgdgO2.js";import"./createLucideIcon-SHkVSDFP.js";import"./useRender-C0cG7R_9.js";import"./useRenderElement-DVMNZezY.js";import"./search-DVm3d-dE.js";import"./input-HvKCEPGZ.js";import"./Input-ByVQwMnX.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./useTimeout-Bymt7yvz.js";import"./useOnMount-DjQ6ytR7.js";import"./useSetFieldFocused-Dcdg1QqN.js";import"./useBaseUiId-CqqwLf6j.js";import"./reason-parts-gfPtZQHB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B7EjYNKX.js";import"./floating-BNEmHnI0.js";import"./check-Coq1AgQ1.js";import"./chevron-down-DEK6m2aj.js";import"./useControlled-C8426euX.js";import"./ListboxSeparator-CODxHjeZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-C5CzSI4B.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./useAnimationFrame-B5nNrgfE.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ByQkorxl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./useTransitionStatus-D1cWgm0N.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CviKAiOV.js";import"./getHighlightReason-Do7SvEkV.js";import"./getPseudoElementBounds-4svv4H6M.js";import"./serializeValue-B8e3iXO-.js";import"./filter-_gwADaSH.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BZEHztFK.js";import"./DirectionContext-CJ8f5_-p.js";import"./useTypeahead-C04gqIzQ.js";import"./CompositeList-RZDLmW8H.js";import"./useCompositeListItem-BEaXB2um.js";import"./useButton-BTNRpA-9.js";import"./inertValue-Bs6y77Op.js";import"./usePositioner-CeAlwALz.js";import"./useAnchoredPopupScrollLock-CV6Wp38e.js";import"./useInitialLiveRegionTextMutation-DReWonHc.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
