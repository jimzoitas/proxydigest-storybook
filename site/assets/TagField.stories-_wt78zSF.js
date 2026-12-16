import{j as o,r as d}from"./iframe-DjsGA563.js";import{T as u}from"./index-C8ZFys61.js";import{L as g}from"./label-WlvMCGGp.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BVIta5E5.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-9-KNEuZk.js";import"./x-DnkSB0wr.js";import"./createLucideIcon-Z8D7NMCU.js";import"./useRender-IyT20ebX.js";import"./useRenderElement-CdVmce1l.js";import"./search-bdumloLd.js";import"./input-DbiwwwjZ.js";import"./Input-B3wxPsq3.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./useTimeout-DK4S4qgE.js";import"./useOnMount-C-5MPYQ6.js";import"./useSetFieldFocused-BkEjYoK_.js";import"./useBaseUiId-B-ujyHsJ.js";import"./reason-parts-ClmrBGL2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B2pNf4dw.js";import"./floating-BNEmHnI0.js";import"./check-ZxMu8DzH.js";import"./chevron-down-BUSecpYm.js";import"./useControlled-BkeNkVx6.js";import"./ListboxSeparator-o8jv-fad.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BH8tezP-.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./useAnimationFrame-DvfagH1N.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BxmY4qQb.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-smNzADwW.js";import"./with-selector-DC61pNhE.js";import"./useTransitionStatus-VcGj0kkd.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Bf0fLaIa.js";import"./getHighlightReason-DUmp7bPS.js";import"./getPseudoElementBounds-BI59kkZW.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BLWuSSSO.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CwwnsyXj.js";import"./DirectionContext-BErQ_L8M.js";import"./useTypeahead-Ds1mcHP8.js";import"./CompositeList-Dre1brFA.js";import"./useCompositeListItem-w6E10Tjv.js";import"./useButton-BT7KrKch.js";import"./inertValue-BEtH0wmu.js";import"./usePositioner-DIqv0QMo.js";import"./useAnchoredPopupScrollLock-D8F1gX--.js";import"./useInitialLiveRegionTextMutation-DI9FHLXe.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
