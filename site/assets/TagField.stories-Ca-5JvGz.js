import{j as o,r as d}from"./iframe-i6MhiFmr.js";import{T as u}from"./index-BKUksI8X.js";import{L as g}from"./label-CeBPk9n6.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DJnvnLdG.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CMpM80iW.js";import"./x-CCNNFnel.js";import"./createLucideIcon-B0jLMITO.js";import"./useRender-CryY0McL.js";import"./useRenderElement-DEUxJ01l.js";import"./search-H9DJvZSx.js";import"./input-DVP1iuD4.js";import"./Input-CT_D6bN8.js";import"./useIsoLayoutEffect-qt-2j0HM.js";import"./useTimeout-COJ1QIy3.js";import"./useOnMount-B3WsoRBk.js";import"./useSetFieldFocused-C_pAfgA5.js";import"./useBaseUiId-CQxdFwWv.js";import"./reason-parts-SzwBIZPd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C9B2t9SU.js";import"./floating-BNEmHnI0.js";import"./check-4Wya3u96.js";import"./chevron-down-1_G9d_wZ.js";import"./useControlled-DS_YlGlY.js";import"./ListboxSeparator-CQpWOaqb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CwOAcSS5.js";import"./useOpenChangeComplete-DODbWNlg.js";import"./index-BAMbBy-A.js";import"./index-C-_TaBGm.js";import"./useAnimationFrame-BbYp5k4A.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-n0eYyWf3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BofqVeyE.js";import"./with-selector-CUMX5_9m.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BNVEEc9Q.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BWz2dVya.js";import"./getHighlightReason-B7Zbpnrf.js";import"./getPseudoElementBounds-Cuc3VwNT.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BgXkBztf.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-D5Ip4UbL.js";import"./DirectionContext-DA4HGf3-.js";import"./useTypeahead-CZBjwCPz.js";import"./CompositeList-DetBHp-D.js";import"./useCompositeListItem-D3F5zxWy.js";import"./useButton-I8cm330z.js";import"./inertValue-B9C81SgQ.js";import"./usePositioner-BWPf2C92.js";import"./useAnchoredPopupScrollLock-IQmdn-T0.js";import"./useInitialLiveRegionTextMutation-BMCd0CGK.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
