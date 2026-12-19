import{j as o,r as d}from"./iframe-CF2z4Ws0.js";import{T as u}from"./index-DZujBCQ0.js";import{L as g}from"./label-Duarz1ut.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DoKVrnN3.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-8VTu2_6d.js";import"./x-D9X5Qe8c.js";import"./createLucideIcon-DYnutoXH.js";import"./useRender-BOSIaLtl.js";import"./useRenderElement-BVlZt_kw.js";import"./search-Ds3JeCUu.js";import"./input-BITbo8K3.js";import"./Input-BIUJ-kzY.js";import"./useIsoLayoutEffect-CGVigsOD.js";import"./useTimeout-B77OUowz.js";import"./useOnMount-DfKOv3SJ.js";import"./useSetFieldFocused-C4f9SbYg.js";import"./useBaseUiId-BkmxpZzc.js";import"./reason-parts-DpGyF_67.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-A7HEWwG-.js";import"./floating-BNEmHnI0.js";import"./check--yL32eQp.js";import"./chevron-down-MTVQdi5U.js";import"./useControlled-B9LLP6Zh.js";import"./ListboxSeparator-fNpAK-ib.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CVbGQO-X.js";import"./useOpenChangeComplete-B2xS3UzN.js";import"./index-Ph_atVTc.js";import"./index-a-DXLTaZ.js";import"./useAnimationFrame-L-HbKs6Q.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Diz_9EPI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cjl83e0d.js";import"./with-selector-CWBhjIMH.js";import"./useTransitionStatus-dfgLb1Df.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-tnYAwnbP.js";import"./getHighlightReason-DOyyEQAb.js";import"./getPseudoElementBounds-vfopc-wu.js";import"./serializeValue-B8e3iXO-.js";import"./filter-TSCtKGKU.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Bmta83N9.js";import"./DirectionContext-DnvoCqye.js";import"./useTypeahead-BT3ipwcr.js";import"./CompositeList-D1Vpa01x.js";import"./useCompositeListItem-CKQWPvhI.js";import"./useButton-Dm-T6542.js";import"./inertValue-Dtvg3_Ul.js";import"./usePositioner-BNhB3pWF.js";import"./useAnchoredPopupScrollLock-D9zgCeLg.js";import"./useInitialLiveRegionTextMutation-CJoIjfS7.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
