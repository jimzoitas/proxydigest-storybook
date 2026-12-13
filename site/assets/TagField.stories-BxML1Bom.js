import{j as o,r as d}from"./iframe-BqyRI7XT.js";import{T as u}from"./index-BXZvqejo.js";import{L as g}from"./label-GPlKKbTY.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-2z9IEBFS.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BIXHG4m9.js";import"./x-DCPh30wA.js";import"./createLucideIcon-BV7tV6Oc.js";import"./useRender-OJu6zkAC.js";import"./useRenderElement-DmpkSUlN.js";import"./search-BO3fEOm6.js";import"./input-pC6jOU1g.js";import"./Input-BkcYtxub.js";import"./useIsoLayoutEffect-CNWMITqV.js";import"./useTimeout-B9skhjeI.js";import"./useOnMount-jiYv8M3Q.js";import"./useSetFieldFocused-qnHLW77R.js";import"./useBaseUiId-B89Jw3Eh.js";import"./reason-parts-Bm5TGHuY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BiCkL-d4.js";import"./floating-BNEmHnI0.js";import"./check-IZXV84B4.js";import"./chevron-down-CExmkL31.js";import"./useControlled-BngKrvud.js";import"./ListboxSeparator-BcZMmjJ7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CywdnQDE.js";import"./useOpenChangeComplete-5_5zF4ns.js";import"./index-l0XG_wcT.js";import"./index-hfHH_zDb.js";import"./useAnimationFrame-CBxNBtgK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-J9G1XBVp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CjUqMSzB.js";import"./with-selector-Dm_YqNEm.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DeEut9uK.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-B8YGbS_J.js";import"./getHighlightReason-gZ52QHz4.js";import"./getPseudoElementBounds-TjcKAufl.js";import"./serializeValue-B8e3iXO-.js";import"./filter-k-w6QE28.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BLmDZYBJ.js";import"./DirectionContext-DJ2NxFUL.js";import"./useTypeahead-BlsH5Six.js";import"./CompositeList-ICCldXuP.js";import"./useCompositeListItem-BtjU02ls.js";import"./useButton-4qVxQ8QD.js";import"./inertValue-BDbPDorW.js";import"./usePositioner-CObezFNP.js";import"./useAnchoredPopupScrollLock-wHgOYlNS.js";import"./useInitialLiveRegionTextMutation-Cl4_J6QB.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
