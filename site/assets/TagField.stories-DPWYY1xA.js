import{j as o,r as d}from"./iframe-CBFBASTT.js";import{T as u}from"./index-DpRz9q5x.js";import{L as g}from"./label-C2Zhktuf.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Bjb35PuS.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DlvqRbS_.js";import"./x-ClNCIP4W.js";import"./createLucideIcon-CLSovulM.js";import"./useRender-Dl2fNLBo.js";import"./useRenderElement-D0RNHffh.js";import"./search-wXNqB2Ns.js";import"./input-CyIB_QoK.js";import"./Input-dEjfK_65.js";import"./useIsoLayoutEffect-Coo2ZGp-.js";import"./useTimeout-7RhhU_wR.js";import"./useOnMount-sxZUuf2z.js";import"./useSetFieldFocused-B2lpmqMl.js";import"./useBaseUiId-WLWqp5mb.js";import"./reason-parts-Db9EcnzK.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BLDkH38B.js";import"./floating-BNEmHnI0.js";import"./check-4P9KRppw.js";import"./chevron-down-BkhA2iKK.js";import"./useControlled-u-ZUXr4o.js";import"./ListboxSeparator-BDWVNo_S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-B_lrpcYk.js";import"./useOpenChangeComplete-D7HkGxRA.js";import"./index-DkjV9x0V.js";import"./index-C0LP1Lar.js";import"./useAnimationFrame-CI5C8O8l.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ByXrNI9n.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DX_AmNoy.js";import"./with-selector-DRq93-o4.js";import"./useTransitionStatus-BlrcH0f8.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-O51JXI4l.js";import"./getHighlightReason-D_NHDQpU.js";import"./getPseudoElementBounds-B_C2hL3Y.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BwT7tPyD.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CAj_N_Zk.js";import"./DirectionContext-GW0Lu9Zd.js";import"./useTypeahead-CT5oRpwc.js";import"./CompositeList-sua_wDc8.js";import"./useCompositeListItem-n_Ttc3gs.js";import"./useButton-C7LhZ1wn.js";import"./inertValue-DYqCGM5y.js";import"./usePositioner-DS4RpLp3.js";import"./useAnchoredPopupScrollLock-ZkkGPjVM.js";import"./useInitialLiveRegionTextMutation-CtRu_AMM.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
