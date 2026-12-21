import{j as o,r as d}from"./iframe-e4GkndCw.js";import{T as u}from"./index-jImM9b8A.js";import{L as g}from"./label-BJ-0YJua.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-8hJY_ZKF.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-_ZWreMPJ.js";import"./x-Bq5xXUQV.js";import"./createLucideIcon-Zgh6Z72Q.js";import"./useRender-Dcr7145s.js";import"./useRenderElement-CIorEerc.js";import"./search-DDxKU0qW.js";import"./input-DCGjcQSb.js";import"./Input-B5TImH9f.js";import"./useIsoLayoutEffect-eQlzcyxz.js";import"./useTimeout-D1mTJjOu.js";import"./useOnMount-B1gzZUP7.js";import"./useSetFieldFocused-DbcHdtq0.js";import"./useBaseUiId-CL5lvkCs.js";import"./reason-parts-CdR_ojJS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-kH9dhgK5.js";import"./floating-BNEmHnI0.js";import"./check--0k_saeu.js";import"./chevron-down-DKId3sxL.js";import"./useControlled-0Olj_Yfb.js";import"./ListboxSeparator-DIXrbim8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BT8ANM8k.js";import"./useOpenChangeComplete-Dew7RMG-.js";import"./index-BrUW40lK.js";import"./index-y0pqZEJY.js";import"./useAnimationFrame-CcxU5xID.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CqRh0BzA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-44864n22.js";import"./with-selector-DhD6NOJ8.js";import"./useTransitionStatus-ACFbRIoP.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-5aIXhhS9.js";import"./getHighlightReason-DQ7edH31.js";import"./getPseudoElementBounds-BCwzD5ad.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BbtVeZO6.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CmqERKIh.js";import"./DirectionContext-BjWJHpT0.js";import"./useTypeahead-jrsWKUn4.js";import"./CompositeList-CB1qCOGs.js";import"./useCompositeListItem-BCg0Z4Vw.js";import"./useButton-Cu4NxQw5.js";import"./inertValue-BjTa_FpR.js";import"./usePositioner-DhGL-nnj.js";import"./useAnchoredPopupScrollLock-CULL6EoY.js";import"./useInitialLiveRegionTextMutation-uTlvWw7e.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
