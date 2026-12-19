import{j as o,r as d}from"./iframe-BLEXnZ4p.js";import{T as u}from"./index-C4pMaOob.js";import{L as g}from"./label-CZG97MLy.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Ct8FUg8S.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CkYY0sFS.js";import"./x-Hv8b_BkT.js";import"./createLucideIcon-BcDaq1cy.js";import"./useRender-BkQ3DGo7.js";import"./useRenderElement-D2Vb2fDE.js";import"./search-DQgjt-RO.js";import"./input-DCAqRuGe.js";import"./Input-CcBTCIn5.js";import"./useIsoLayoutEffect-Cs5u0Wjd.js";import"./useTimeout-C6jTxYxE.js";import"./useOnMount-DP-AgE6d.js";import"./useSetFieldFocused-Bup9c6iG.js";import"./useBaseUiId-8-qrmCK3.js";import"./reason-parts-CTB8kWYV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D6ezTF-O.js";import"./floating-BNEmHnI0.js";import"./check-C_gRs_Ly.js";import"./chevron-down-BQkezuRz.js";import"./useControlled-xuQ9tzpT.js";import"./ListboxSeparator-Ci0pFUMa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BWWfJmBg.js";import"./useOpenChangeComplete-CN9kEMpc.js";import"./index-Cxzh7Uxy.js";import"./index-BoNUMCKl.js";import"./useAnimationFrame-9eLdIaUA.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-VluJMXxH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CQmItOW6.js";import"./with-selector-BEZpxDv5.js";import"./useTransitionStatus-KbsvHnLf.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DIxLXpZL.js";import"./getHighlightReason-D32njJnG.js";import"./getPseudoElementBounds-KDPSYErU.js";import"./serializeValue-B8e3iXO-.js";import"./filter-PHxzA9Fh.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CPaTixCT.js";import"./DirectionContext-DHbJEhKG.js";import"./useTypeahead-qWGy1Vpt.js";import"./CompositeList-BWqmD0eQ.js";import"./useCompositeListItem-BUn3hdZj.js";import"./useButton-BqyVzk3K.js";import"./inertValue-BU9QWpPn.js";import"./usePositioner-CqVOMerc.js";import"./useAnchoredPopupScrollLock-CN5YHBUA.js";import"./useInitialLiveRegionTextMutation-Gmmfptuo.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
