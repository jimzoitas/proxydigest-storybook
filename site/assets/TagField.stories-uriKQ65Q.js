import{j as o,r as d}from"./iframe-BGrzGH8q.js";import{T as u}from"./index-BlH14A5a.js";import{L as g}from"./label-adCyhUa8.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DwTqfvcR.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-D623rm0V.js";import"./x-CLJ7auEx.js";import"./createLucideIcon-Bo6E_Hfg.js";import"./useRender-B6aaJ1tP.js";import"./useRenderElement-BBkIDt0X.js";import"./search-C6NFOoRm.js";import"./input-B53xmRVB.js";import"./Input-s2DeCZnH.js";import"./useIsoLayoutEffect-CYsOOd49.js";import"./useTimeout-DcIy0l5D.js";import"./useOnMount-CIRf7aXT.js";import"./useSetFieldFocused-IzjMkRH5.js";import"./useBaseUiId-CnGNlUKN.js";import"./reason-parts-N81TDxoK.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Ba5YN2yE.js";import"./floating-BNEmHnI0.js";import"./check-BpCeTv2S.js";import"./chevron-down-D-RhzeD_.js";import"./useControlled-b0ZehINh.js";import"./ListboxSeparator-D7yyXqVB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DlXDNJyU.js";import"./useOpenChangeComplete-CK2SU7J3.js";import"./index-DTyQGeuP.js";import"./index-C6L-0tFr.js";import"./useAnimationFrame-Cj_KPkJJ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BIDb7Pxj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1thNkoY.js";import"./with-selector-D2DMPS3T.js";import"./useTransitionStatus-CpIyT6SW.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-C3ers6P_.js";import"./getHighlightReason-hrJQzJbL.js";import"./getPseudoElementBounds-Z-eUErf3.js";import"./serializeValue-B8e3iXO-.js";import"./filter-_Z56Numt.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-SJPfIJf9.js";import"./DirectionContext-3Z9vzXjs.js";import"./useTypeahead-Bvs4N6A9.js";import"./CompositeList-BFAu26g7.js";import"./useCompositeListItem-BWTvd20c.js";import"./useButton-DoNw6nma.js";import"./inertValue-CqoeDb8X.js";import"./usePositioner-BLJLL_Dz.js";import"./useAnchoredPopupScrollLock-BVQWKOVu.js";import"./useInitialLiveRegionTextMutation-BHJPVGZ1.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
