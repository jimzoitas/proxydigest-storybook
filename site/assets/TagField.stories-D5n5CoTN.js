import{j as o,r as d}from"./iframe-Cp_sHRq3.js";import{T as u}from"./index-BjHpye38.js";import{L as g}from"./label-CNVbxs24.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BR8oKRky.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Dwxh4SB7.js";import"./x-7opR1ftB.js";import"./createLucideIcon-DLHfsfLR.js";import"./useRender-DTSzhKjJ.js";import"./useRenderElement-BLf1H7vI.js";import"./search-DPipLT9i.js";import"./input-BwFN8bqH.js";import"./Input-DEO7yH8B.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./useTimeout-CDglJLiK.js";import"./useOnMount-Co2MH6RN.js";import"./useSetFieldFocused-DQcTkZW7.js";import"./useBaseUiId-I7iAphPN.js";import"./reason-parts-OyOrnHTE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-c_6qHEap.js";import"./floating-BNEmHnI0.js";import"./check-BWd6wJCs.js";import"./chevron-down-d3xmwFG8.js";import"./useControlled-BNdYV6BB.js";import"./ListboxSeparator-DHJZcT95.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-C5AEVfDp.js";import"./useOpenChangeComplete-D-P_4xD7.js";import"./index-DzAoa-A8.js";import"./index-BEIb6dEt.js";import"./useAnimationFrame-Bvg3N5kf.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ppjwMVST.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CbN2exqg.js";import"./with-selector-CTJvd00K.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CwLH58ti.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BI9jorix.js";import"./getHighlightReason-CCGNS9dy.js";import"./getPseudoElementBounds-DqspS2nn.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Bf3DTqYg.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DINnVki6.js";import"./DirectionContext-BVLYhRB5.js";import"./useTypeahead-BrkbU1ZP.js";import"./CompositeList-BqjA8Yy1.js";import"./useCompositeListItem-BUHTgY36.js";import"./useButton-BJyDTRDn.js";import"./inertValue-fJAo3mFH.js";import"./usePositioner-BtZo0w7u.js";import"./useAnchoredPopupScrollLock-0MrDCFrk.js";import"./useInitialLiveRegionTextMutation-C_OXIx8P.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
