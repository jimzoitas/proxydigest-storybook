import{j as o,r as d}from"./iframe-D8S5MNdX.js";import{T as u}from"./index-CCG4rbZS.js";import{L as g}from"./label-BpNkw7J-.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DtEhr74X.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DQStTGHE.js";import"./x-Dc7k5RA2.js";import"./createLucideIcon-oeGwHsPO.js";import"./useRender-X-hlYvqE.js";import"./useRenderElement-COzqWbNh.js";import"./search-5-ECjMmF.js";import"./input-CRTl1Zg8.js";import"./Input-DtsmlS6t.js";import"./useIsoLayoutEffect-RMdjXVwl.js";import"./useTimeout-DlcYvJKd.js";import"./useOnMount-CT5XZGJl.js";import"./useSetFieldFocused-B97VHa9N.js";import"./useBaseUiId-ClZODKae.js";import"./reason-parts--gFok32Y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BEnagsRd.js";import"./floating-BNEmHnI0.js";import"./check-BZWUpiSR.js";import"./chevron-down-CdAELv-v.js";import"./useControlled-DhXX2jOB.js";import"./ListboxSeparator-DKd4ZnJP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DhPh9M3j.js";import"./useOpenChangeComplete-BzubxjV0.js";import"./index-Dlpd8YPf.js";import"./index-C_FVbYJJ.js";import"./useAnimationFrame-BnvT0hf7.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-khkqT1_0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cufv4lSD.js";import"./with-selector-COhsLUIH.js";import"./useTransitionStatus-C27r3pOF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CiANEltO.js";import"./getHighlightReason-HR1SA1dr.js";import"./getPseudoElementBounds-BJCMq_zb.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Cspphxp5.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Bp-pZyD6.js";import"./DirectionContext-Cqj0TBgg.js";import"./useTypeahead-DjRDlqwr.js";import"./CompositeList-Bj2ds5jv.js";import"./useCompositeListItem-CeoZbpVz.js";import"./useButton-7e9uAYrm.js";import"./inertValue-VfIKDnyX.js";import"./usePositioner-BRiQex0C.js";import"./useAnchoredPopupScrollLock-B_ncxVpG.js";import"./useInitialLiveRegionTextMutation-C9jA5UvY.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
