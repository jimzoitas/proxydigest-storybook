import{j as o,r as d}from"./iframe-DPQBYHbS.js";import{T as u}from"./index-amsuBpkJ.js";import{L as g}from"./label-CDvdxRoK.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-B7laCc5X.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-D32tDQwg.js";import"./x-DTczj3Od.js";import"./createLucideIcon-C57e4lWF.js";import"./useRender-D3cwkaeR.js";import"./useRenderElement-qZWeweWk.js";import"./search-C2CWD54y.js";import"./input-C5p8V3MB.js";import"./Input-BNkVfNSG.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./useTimeout-CCs1BOoq.js";import"./useOnMount-BEW4WygX.js";import"./useSetFieldFocused-Cmn5tRWE.js";import"./useBaseUiId-rGMvcBCx.js";import"./reason-parts-DDHw2apc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Cb_wXTrx.js";import"./floating-BNEmHnI0.js";import"./check-CnIjjQ2t.js";import"./chevron-down-B0CjPuFG.js";import"./useControlled-DzqfvdpJ.js";import"./ListboxSeparator-DUYP4wPD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-D1idC2ml.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./useAnimationFrame-wjsbGGwh.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-gcuiBSpP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cr9sL6qu.js";import"./with-selector-DZhe0Sid.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CRt7gWQj.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DyCRRm18.js";import"./getHighlightReason-B3jQvttM.js";import"./getPseudoElementBounds-D-vTg-jT.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CyO9GzKP.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-B2xHwNd1.js";import"./DirectionContext-DK6fXPio.js";import"./useTypeahead-BQH_xHL2.js";import"./CompositeList-CUTHO7hQ.js";import"./useCompositeListItem-DwzHmvh-.js";import"./useButton-MxsuoZcf.js";import"./inertValue-DwC0a_SH.js";import"./usePositioner-ESg4d9HL.js";import"./useAnchoredPopupScrollLock-DqEn3KRR.js";import"./useInitialLiveRegionTextMutation-BtyvtUN3.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
