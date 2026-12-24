import{j as o,r as d}from"./iframe-n_ScVHF3.js";import{T as u}from"./index-CHXITR4C.js";import{L as g}from"./label-Cy_keWhx.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-6xqk0jx5.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BYojz1GJ.js";import"./x-BSDMqESt.js";import"./createLucideIcon-D1HmzuNl.js";import"./useRender-BZ3-OvAK.js";import"./useRenderElement-C7hcBxpO.js";import"./search-DoQgQ21h.js";import"./input-BwhQ3Pj_.js";import"./Input-CCW-8SoO.js";import"./useIsoLayoutEffect-BZKGYXe5.js";import"./useTimeout-BBcPGpJf.js";import"./useOnMount-Cw4jf3FR.js";import"./useSetFieldFocused-D8bygEfC.js";import"./useBaseUiId-Dpnpus15.js";import"./reason-parts-CNCo8mYi.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BKYJljo9.js";import"./floating-BNEmHnI0.js";import"./check-CUiC3xyw.js";import"./chevron-down-DZxOWalT.js";import"./button-BmL90dhT.js";import"./loader-circle-BMU5EpOp.js";import"./sparkle-DKeWIUGp.js";import"./plus-BtdC1ODY.js";import"./sparkles-3MUGiC7M.js";import"./indicator-CCmo7MJ_.js";import"./Button-DuZvbNUZ.js";import"./useButton-DDFxKfLq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-DzNxQxrt.js";import"./ListboxSeparator-CZZhS3YN.js";import"./FloatingRootStore-Cv85cgfB.js";import"./useOpenChangeComplete-D6-gflYs.js";import"./index-DD8GbDvT.js";import"./index-DsqXYM8e.js";import"./useAnimationFrame-D4Nu98MX.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Emwdxf2x.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-De-Ox9GT.js";import"./with-selector-BFSFTC8l.js";import"./useTransitionStatus-q_lChy1m.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-HRq-obav.js";import"./getHighlightReason-C9oDWvy0.js";import"./getPseudoElementBounds-C2eOWTug.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DET5ss7H.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Dx8Q7pf6.js";import"./DirectionContext-IP5nSCl9.js";import"./useTypeahead-CX4hE-kk.js";import"./CompositeList-DdlzO2sn.js";import"./useCompositeListItem-CgFo8bk9.js";import"./inertValue-BMQK3D6v.js";import"./usePositioner-BcXTW_Yl.js";import"./useAnchoredPopupScrollLock-BoyVnyAk.js";import"./useInitialLiveRegionTextMutation-BhQ-Axhf.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Ce=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,Ce as __namedExportsOrder,je as default};
