import{j as o,r as d}from"./iframe-C8-gJaEX.js";import{T as u}from"./index-LCyRtkOv.js";import{L as g}from"./label-BXRG5HlD.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DuaLk4QH.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BtwG62x_.js";import"./x-CYfA23tJ.js";import"./createLucideIcon-8jEwiKCC.js";import"./useRender-DjXjySLk.js";import"./useRenderElement-B1a987xY.js";import"./search-DvhoEhN3.js";import"./input-BfPuKLtf.js";import"./Input-Cqre5sHM.js";import"./useIsoLayoutEffect-DfSILjYj.js";import"./useTimeout-x_5MXzUm.js";import"./useOnMount-DbkGkVlj.js";import"./useSetFieldFocused-C2LDFymF.js";import"./useBaseUiId-DoaJYOxc.js";import"./reason-parts-DGgv2k_x.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C8rstfQA.js";import"./floating-BNEmHnI0.js";import"./check-BJrQ-w9e.js";import"./chevron-down-B6cFB8Ga.js";import"./useControlled-B2KuxWTF.js";import"./ListboxSeparator-C5tNOIiv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BcWtts7K.js";import"./useOpenChangeComplete-BYy_H8Dt.js";import"./index-CY1VfF92.js";import"./index-DWnbFTBu.js";import"./useAnimationFrame-C91Kt0Oq.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DVQ3BbnG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-IZJcfvwc.js";import"./with-selector-BSTh95Tu.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-igc8mYTs.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Br9c4tah.js";import"./getHighlightReason-n6aRP0l7.js";import"./getPseudoElementBounds-BoAy3FU5.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Bl_hEPV8.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CnZhw9cq.js";import"./DirectionContext-BNuQJnqc.js";import"./useTypeahead-D_j_Gbim.js";import"./CompositeList-DsqYwirn.js";import"./useCompositeListItem-B62vAZ1N.js";import"./useButton-B-Jk93wF.js";import"./inertValue-CKBTbzpn.js";import"./usePositioner-CDN0LUUI.js";import"./useAnchoredPopupScrollLock-zxijG4XG.js";import"./useInitialLiveRegionTextMutation-CkBN9Iqx.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
