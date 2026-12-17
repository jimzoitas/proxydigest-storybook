import{j as o,r as d}from"./iframe-CcA-K3iZ.js";import{T as u}from"./index-CWp9WOUt.js";import{L as g}from"./label-D_hKCPeE.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-7wGIAczO.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BwUFdFbx.js";import"./x-ClnEvTxC.js";import"./createLucideIcon-BhiiPzRF.js";import"./useRender-C4XCv22d.js";import"./useRenderElement-C62I_SIs.js";import"./search-C8vK9Bkh.js";import"./input-DwAtwn5V.js";import"./Input-DHGBJyHN.js";import"./useIsoLayoutEffect-CF10qZhV.js";import"./useTimeout-BlCfipDM.js";import"./useOnMount-BGZOLqa5.js";import"./useSetFieldFocused-CSkoAB1o.js";import"./useBaseUiId-CFXOoR-P.js";import"./reason-parts-4_3bomI6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CKhFOs2Z.js";import"./floating-BNEmHnI0.js";import"./check-BjpkNzvj.js";import"./chevron-down-C3P-K806.js";import"./useControlled-BXU857uv.js";import"./ListboxSeparator-CzCQ3iqE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BmviFWkV.js";import"./useOpenChangeComplete-Cp-mhT9A.js";import"./index-DuT9heG7.js";import"./index-DwlgoKe7.js";import"./useAnimationFrame-kSzZBx6D.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DPG_AU6i.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ABNbIhGU.js";import"./with-selector-DFQIZxBE.js";import"./useTransitionStatus-C0--u-VL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DMQ7HHg1.js";import"./getHighlightReason--k82TNIB.js";import"./getPseudoElementBounds-D3hvUGow.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Gbh1K8od.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-kywdlNVF.js";import"./DirectionContext-DTgzKQjn.js";import"./useTypeahead--nHJbpbF.js";import"./CompositeList-DWAg5IMr.js";import"./useCompositeListItem-D56jN7p2.js";import"./useButton-DgcuMSl5.js";import"./inertValue-pHSPJViV.js";import"./usePositioner-occ3hYkP.js";import"./useAnchoredPopupScrollLock-D1S9zRQS.js";import"./useInitialLiveRegionTextMutation-zWDKtYla.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
