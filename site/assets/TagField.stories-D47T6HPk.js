import{j as o,r as d}from"./iframe-RWLuQ0a3.js";import{T as u}from"./index-v8pDAX94.js";import{L as g}from"./label-CU35YFAF.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CCKle39q.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-eBx5s0H9.js";import"./x-DNN7cdsT.js";import"./createLucideIcon-D8Rx1YoL.js";import"./useRender-D5bMo02X.js";import"./useRenderElement-D4yMunA_.js";import"./search-CxIFzvxo.js";import"./input-kRsehe38.js";import"./Input-DqJbXKZL.js";import"./useIsoLayoutEffect-CyikaVzG.js";import"./useTimeout-C7OGoksD.js";import"./useOnMount-4UcIsMnh.js";import"./useSetFieldFocused-Dy9xqa5N.js";import"./useBaseUiId-DaUpx7IG.js";import"./reason-parts-zY6kwNI0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BEz-nwWe.js";import"./floating-BNEmHnI0.js";import"./check-vfaEXLfJ.js";import"./chevron-down-B5J7DHtD.js";import"./useControlled-Cj9oefif.js";import"./ListboxSeparator-BjTdPn5F.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-WWJMNVBy.js";import"./useOpenChangeComplete-BZc_Q-hf.js";import"./index-DCoMgvT_.js";import"./index-2-WZalbS.js";import"./useAnimationFrame-GGA6eLII.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CySpTapN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D3YI_77A.js";import"./with-selector-UKznGIJp.js";import"./useTransitionStatus-BXeJyxnv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CIn9AVQq.js";import"./getHighlightReason-BQe6-dlq.js";import"./getPseudoElementBounds-Szci7COF.js";import"./serializeValue-B8e3iXO-.js";import"./filter-RZpAspaa.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-C6udeged.js";import"./DirectionContext-DMf1X8QK.js";import"./useTypeahead-BnwYZ2Gy.js";import"./CompositeList-BLlwvJvc.js";import"./useCompositeListItem-B0ggrWfF.js";import"./useButton-BS8EdsUW.js";import"./inertValue-Bkgh00qA.js";import"./usePositioner-DybfV0wY.js";import"./useAnchoredPopupScrollLock-3-UMa2mi.js";import"./useInitialLiveRegionTextMutation-Czsr3pLP.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
