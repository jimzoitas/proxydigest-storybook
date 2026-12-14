import{j as o,r as d}from"./iframe-91xs5pTf.js";import{T as u}from"./index-CpaHItOB.js";import{L as g}from"./label-H3RaWW0y.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DRepeUR1.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-NqfJaTCO.js";import"./x-Cz3mEQCZ.js";import"./createLucideIcon-D4aq0Afk.js";import"./useRender-k9Ws8iiY.js";import"./useRenderElement-DMF2Q5C4.js";import"./search-DKdqAu1B.js";import"./input-DXQfXi9e.js";import"./Input-yRHFjlZN.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./useTimeout-puo15w67.js";import"./useOnMount-DaPlvlcM.js";import"./useSetFieldFocused-DITbQJJA.js";import"./useBaseUiId-CUEUsB7D.js";import"./reason-parts-DVCrse32.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-AOuWlG3a.js";import"./floating-BNEmHnI0.js";import"./check-CjXfmwvZ.js";import"./chevron-down-DTVGU743.js";import"./useControlled-CML1ZwKw.js";import"./ListboxSeparator-C3VhvYad.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Cp1Sw8kb.js";import"./useOpenChangeComplete-B6oVjlg2.js";import"./index-COZn_8Aq.js";import"./index-BMJFfxKM.js";import"./useAnimationFrame-C-ipZOnK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CGTCMmKM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DOAVR-JX.js";import"./with-selector-q06zRp3H.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BBgZOXbd.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-vWV1JUUv.js";import"./getHighlightReason-BYFK5qB4.js";import"./getPseudoElementBounds-BZ4ZxEve.js";import"./serializeValue-B8e3iXO-.js";import"./filter-FCIiWnhZ.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Dd2a4UvH.js";import"./DirectionContext-DQZY7wdQ.js";import"./useTypeahead-DE8dKJ0a.js";import"./CompositeList-_UXL25o-.js";import"./useCompositeListItem-BRGUGjhg.js";import"./useButton-6k004Mdy.js";import"./inertValue-BJDctQdm.js";import"./usePositioner-BcnjToqP.js";import"./useAnchoredPopupScrollLock-QQ8loZTN.js";import"./useInitialLiveRegionTextMutation-CnV0erKt.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
