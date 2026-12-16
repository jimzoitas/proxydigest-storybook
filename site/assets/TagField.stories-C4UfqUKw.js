import{j as o,r as d}from"./iframe-DB1jACKI.js";import{T as u}from"./index-BnZRy5Sq.js";import{L as g}from"./label-CfRmOEKE.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-7ZdlLNv3.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-D25JBRkg.js";import"./x-DwR_BooL.js";import"./createLucideIcon-BELevFOz.js";import"./useRender-GUUkZQ3s.js";import"./useRenderElement-DV94N1za.js";import"./search-EQjAGBLh.js";import"./input-H_plkUNU.js";import"./Input-BaGWOMcs.js";import"./useIsoLayoutEffect-BIdXnrGE.js";import"./useTimeout-DjbdSKQy.js";import"./useOnMount-DIdLK7j7.js";import"./useSetFieldFocused-DcCKavGl.js";import"./useBaseUiId-BW76iwe0.js";import"./reason-parts-BbrdaB8F.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BT2uoDCM.js";import"./floating-BNEmHnI0.js";import"./check-B_-i9-mN.js";import"./chevron-down-Oyw6Otw7.js";import"./useControlled-C7FZHCMO.js";import"./ListboxSeparator-CDr9Uy-i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore--LUGtixD.js";import"./useOpenChangeComplete-DBrFdafb.js";import"./index-CF6P66qM.js";import"./index-DLJds-SL.js";import"./useAnimationFrame-B6p2IlV2.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DTIa0gq2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgYh1FnP.js";import"./with-selector-1JxoSEai.js";import"./useTransitionStatus-6_pzLKnk.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-D4Drpnuv.js";import"./getHighlightReason-D4yjBf87.js";import"./getPseudoElementBounds-CChzIXFU.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Cwdsu8lG.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-B7wjIgOy.js";import"./DirectionContext-DcGCmC4x.js";import"./useTypeahead-ClODCd7k.js";import"./CompositeList-CIo09Qyc.js";import"./useCompositeListItem-BsnnIsmB.js";import"./useButton-C2xU1xaP.js";import"./inertValue-CgeSZgmF.js";import"./usePositioner-DcLHBHIU.js";import"./useAnchoredPopupScrollLock-BB6HQXH_.js";import"./useInitialLiveRegionTextMutation-C_PEVqxk.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
