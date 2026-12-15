import{j as o,r as d}from"./iframe-D5cnU-Q5.js";import{T as u}from"./index-CwJBZ4YP.js";import{L as g}from"./label-B5zYbBn2.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-z8KHjiy3.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Bn8u9jdo.js";import"./x-C6GLKq65.js";import"./createLucideIcon-B58riMH_.js";import"./useRender-BmWnGMdM.js";import"./useRenderElement-JCIFqEXl.js";import"./search-DVoU0zdQ.js";import"./input-Cg5UTHn4.js";import"./Input-DMK4Y6xa.js";import"./useIsoLayoutEffect-CXfdBHlt.js";import"./useTimeout-DUghPPSd.js";import"./useOnMount-DaYv3Fts.js";import"./useSetFieldFocused-x1YVYsZb.js";import"./useBaseUiId-BOocwKDi.js";import"./reason-parts-CiUo_VvW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-WccA2QYp.js";import"./floating-BNEmHnI0.js";import"./check-D7gRh3xW.js";import"./chevron-down-ChYyxLBN.js";import"./useControlled-60mtHsb_.js";import"./ListboxSeparator-csGjWGl2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BX0oj42-.js";import"./useOpenChangeComplete-BEA2dr5x.js";import"./index-hOQfYw2U.js";import"./index-Dag_H3TU.js";import"./useAnimationFrame-D__YizHB.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-aD4u01L-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BX2-GFe-.js";import"./with-selector-DutPb5GX.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CGwK3W5V.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DC5xFxBB.js";import"./getHighlightReason-D0GMTyoj.js";import"./getPseudoElementBounds-B71FfcYE.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DGi-8KgN.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-C1XNMruC.js";import"./DirectionContext-CJhLdfAX.js";import"./useTypeahead-DjRwpFov.js";import"./CompositeList-BgzQiJta.js";import"./useCompositeListItem-CJC69uoV.js";import"./useButton-D3s3U2v5.js";import"./inertValue-DJvibJd9.js";import"./usePositioner-DPsd9S96.js";import"./useAnchoredPopupScrollLock-CqqGhKdt.js";import"./useInitialLiveRegionTextMutation-DwHCgFUF.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
