import{j as o,r as d}from"./iframe-D-7bNzFQ.js";import{T as u}from"./index-csYvL2fs.js";import{L as g}from"./label-yHCiKgTY.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-D939UQAc.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-C3g1oEMC.js";import"./x-DOz2VtnZ.js";import"./createLucideIcon-DlZ9xp8i.js";import"./useRender-84WCNqX4.js";import"./useRenderElement-DZvVul5M.js";import"./search-BBhorvtW.js";import"./input-BvVermln.js";import"./Input-C0WlD6gr.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./useTimeout-AFqO6kWS.js";import"./useOnMount-CX_fv4g4.js";import"./useSetFieldFocused-CnC3aJjz.js";import"./useBaseUiId-wX45ayG6.js";import"./reason-parts-CEISLJPp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Du7fnKRv.js";import"./floating-BNEmHnI0.js";import"./check-DbvuT-UL.js";import"./chevron-down-D9742F15.js";import"./useControlled-Ch_Vi2IA.js";import"./ListboxSeparator-JghT9aen.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CNGz27Ui.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./useAnimationFrame-i1sXnJGl.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Bk2TYOsI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DC3BF6aX.js";import"./with-selector-BiZI3JDW.js";import"./useTransitionStatus-DQ4zB358.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-C1TJ-IiA.js";import"./getHighlightReason-BSFzo4iG.js";import"./getPseudoElementBounds-BoL1t4o1.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DVkcwXlC.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CvXfC-z3.js";import"./DirectionContext-DFGte4C7.js";import"./useTypeahead-WVZwGIIF.js";import"./CompositeList-D_IcZqc_.js";import"./useCompositeListItem-DLzv6xEB.js";import"./useButton-CynFp1VN.js";import"./inertValue-B00rISMg.js";import"./usePositioner-BWW0UJjz.js";import"./useAnchoredPopupScrollLock-B9fcsi8O.js";import"./useInitialLiveRegionTextMutation-BjZBh63o.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
