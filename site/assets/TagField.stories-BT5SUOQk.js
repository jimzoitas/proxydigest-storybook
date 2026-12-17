import{j as o,r as d}from"./iframe-CtVhrnIN.js";import{T as u}from"./index-DniAUSMX.js";import{L as g}from"./label-BBOXQE1Y.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CKNMzhkK.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-j-yPfmQS.js";import"./x-DWDSwnAz.js";import"./createLucideIcon-OugvbQ-O.js";import"./useRender-gLB9qb_-.js";import"./useRenderElement-BBZ9Lunu.js";import"./search-BmF4ZK7Y.js";import"./input-Bwy5tFAt.js";import"./Input-B4mLqKtN.js";import"./useIsoLayoutEffect-D8cr1aQ2.js";import"./useTimeout-CU55axPK.js";import"./useOnMount-CmXzTlEt.js";import"./useSetFieldFocused-BcI6vW_O.js";import"./useBaseUiId-z7Hp2rrY.js";import"./reason-parts-C5psDnsI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-QuN8NWf3.js";import"./floating-BNEmHnI0.js";import"./check-CnvXW9uX.js";import"./chevron-down-Dr2Jk4Nd.js";import"./useControlled-DMKjLMVe.js";import"./ListboxSeparator-yjH6b07f.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-AmuHUxfh.js";import"./useOpenChangeComplete-Db8kdGlr.js";import"./index-Cmhd5Xag.js";import"./index-o7_IAX6Q.js";import"./useAnimationFrame-k466lnBk.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-B-aI_uyE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CGEKviYi.js";import"./with-selector-BKohxYAz.js";import"./useTransitionStatus-DxYXsUJs.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-thjN-Jbx.js";import"./getHighlightReason-Dsn5D3z7.js";import"./getPseudoElementBounds-gnSNPeXK.js";import"./serializeValue-B8e3iXO-.js";import"./filter-LF5F79AD.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CZFZ2rRw.js";import"./DirectionContext-MxIGTBuT.js";import"./useTypeahead-DMjhtUFp.js";import"./CompositeList-B5BsJhqU.js";import"./useCompositeListItem-CSei2EYC.js";import"./useButton-DiCPZDVi.js";import"./inertValue-DEgGZzNL.js";import"./usePositioner-DIrOMIhL.js";import"./useAnchoredPopupScrollLock-B6UFgePt.js";import"./useInitialLiveRegionTextMutation-lIyE4U4T.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
