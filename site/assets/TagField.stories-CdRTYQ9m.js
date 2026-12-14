import{j as o,r as d}from"./iframe-DqysyKgU.js";import{T as u}from"./index-BTnO0Aai.js";import{L as g}from"./label-Bly_sPZT.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DN1M2-pI.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CNF7VwYb.js";import"./x-gFsi4VEo.js";import"./createLucideIcon-BmqEkrRq.js";import"./useRender-CVeT4MAM.js";import"./useRenderElement-BwAc4f20.js";import"./search-Dn-Wsg-m.js";import"./input-gHWOUKkn.js";import"./Input-BiltUohB.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./useTimeout-BCua0deO.js";import"./useOnMount-DwVLf5U5.js";import"./useSetFieldFocused-DOpWWU8R.js";import"./useBaseUiId-B-N8Ci_0.js";import"./reason-parts-CL3gZYqn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C79vUu3q.js";import"./floating-BNEmHnI0.js";import"./check-CbfjOL6g.js";import"./chevron-down-D7qYNtR9.js";import"./useControlled-CA6x0lJF.js";import"./ListboxSeparator-BS1rqwPX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-B4k8gGW5.js";import"./useOpenChangeComplete-CLngVyGY.js";import"./index-B_5hGyID.js";import"./index-2LTfK-9M.js";import"./useAnimationFrame-Cm-t9yFf.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CC-kT2WH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CE8J6WAs.js";import"./with-selector-CnG-1beq.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B-y59qjF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-_OXW-Tp4.js";import"./getHighlightReason-qOUU2k_z.js";import"./getPseudoElementBounds-Dq3DIFB2.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DhS0GjFd.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-D3PxL-SM.js";import"./DirectionContext-DjAW27GI.js";import"./useTypeahead-C6mSwZpH.js";import"./CompositeList-DUmspVn0.js";import"./useCompositeListItem-dDACiVra.js";import"./useButton-CVLyGkpJ.js";import"./inertValue-Boy5lLn7.js";import"./usePositioner-CB9gWms4.js";import"./useAnchoredPopupScrollLock-CwW1EIZ9.js";import"./useInitialLiveRegionTextMutation-D5xy2SxM.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
