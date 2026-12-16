import{j as o,r as d}from"./iframe-QUvk1J-y.js";import{T as u}from"./index-B5jbfVPR.js";import{L as g}from"./label-B8u9x55P.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Bqum6zu1.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Bke-hhI5.js";import"./x-DdYHvl4E.js";import"./createLucideIcon-Bk1c8ymN.js";import"./useRender-DyIZ7xFJ.js";import"./useRenderElement-CRX8oxAU.js";import"./search-_eGmHS3A.js";import"./input-DUfaIUKi.js";import"./Input-CH7ItC9S.js";import"./useIsoLayoutEffect-CZsRifZk.js";import"./useTimeout-BPPeNrDf.js";import"./useOnMount-CFgvkH7l.js";import"./useSetFieldFocused-EFQg664H.js";import"./useBaseUiId-CM5o64cH.js";import"./reason-parts-BxgCihJN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DI8RPoqw.js";import"./floating-BNEmHnI0.js";import"./check-8AcTvveD.js";import"./chevron-down-DDZs5xZ_.js";import"./useControlled-BDdhqu0F.js";import"./ListboxSeparator-BCnp-BnS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-kYGUzRHl.js";import"./useOpenChangeComplete-B3rr1_PZ.js";import"./index-CxYDJD0a.js";import"./index-CQYJ0UXn.js";import"./useAnimationFrame-B9Z1ifI0.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CpaCtWyb.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClqUzC0d.js";import"./with-selector-BYaYN9q0.js";import"./useTransitionStatus-Ct5Q0H2F.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Cihm1ZR2.js";import"./getHighlightReason--8Ks3ZxW.js";import"./getPseudoElementBounds-kC5WPOvR.js";import"./serializeValue-B8e3iXO-.js";import"./filter-_GKyLbT2.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DfICchlw.js";import"./DirectionContext-aL7iqEds.js";import"./useTypeahead-CPZ7o8wj.js";import"./CompositeList-iMtwJEZ-.js";import"./useCompositeListItem-KGUwMz7S.js";import"./useButton-CClzPK5S.js";import"./inertValue-DON9VXWD.js";import"./usePositioner-bxa2JPuY.js";import"./useAnchoredPopupScrollLock-CyhpdFt5.js";import"./useInitialLiveRegionTextMutation-IE49YrMz.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
