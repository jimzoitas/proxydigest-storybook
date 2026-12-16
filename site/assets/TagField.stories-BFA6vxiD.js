import{j as o,r as d}from"./iframe-Ya_vcUmk.js";import{T as u}from"./index-C9_7WDvm.js";import{L as g}from"./label-ByXY27PH.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox--xFdZ8Ex.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DZUvcqv9.js";import"./x-DCJ-rKAN.js";import"./createLucideIcon-CWjHGvYt.js";import"./useRender-C3DGzulm.js";import"./useRenderElement-C-I9Z3tt.js";import"./search-REDxTarX.js";import"./input-Dv3hQoEG.js";import"./Input-Ch6pGh96.js";import"./useIsoLayoutEffect--R5XHbDZ.js";import"./useTimeout-DM3I7ecW.js";import"./useOnMount-UicvDORD.js";import"./useSetFieldFocused-CYfzegrP.js";import"./useBaseUiId-DGLyPiXd.js";import"./reason-parts-DOEiWc_O.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C7Se2VIl.js";import"./floating-BNEmHnI0.js";import"./check-BKUvds_7.js";import"./chevron-down-BYftz_Z2.js";import"./useControlled-gj7gPGmG.js";import"./ListboxSeparator-DGG4zcHJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Bas10pgL.js";import"./useOpenChangeComplete-D7RLND33.js";import"./index-DjOr2QdZ.js";import"./index-Dgvhklnp.js";import"./useAnimationFrame-ndeDWlh5.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BhpIo3Sj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-N3Mmt8A9.js";import"./with-selector-msyGDUf0.js";import"./useTransitionStatus-DfuGUkj1.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DeD2djN5.js";import"./getHighlightReason-B9jpoepB.js";import"./getPseudoElementBounds-Dsfgr3Gs.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DrajbU5_.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Dy7ksfAG.js";import"./DirectionContext-CPrT62Ys.js";import"./useTypeahead-DHCcivNU.js";import"./CompositeList-DgrlcO6l.js";import"./useCompositeListItem-71jBQTDg.js";import"./useButton-Dv6u1Fp5.js";import"./inertValue-Di45DeCM.js";import"./usePositioner-xZvSqoj0.js";import"./useAnchoredPopupScrollLock-_sfnpePu.js";import"./useInitialLiveRegionTextMutation-DwDkRcfM.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
