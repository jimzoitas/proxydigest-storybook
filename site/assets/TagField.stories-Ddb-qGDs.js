import{j as o,r as d}from"./iframe-q0WhMuJd.js";import{T as u}from"./index-DaXoRrvC.js";import{L as g}from"./label-BWOSoZ9W.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-D09Hn6Pf.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-B8K1ffLO.js";import"./x-D2ISoifC.js";import"./createLucideIcon-B6Bqyevd.js";import"./useRender-ppjRKn2R.js";import"./useRenderElement-BNez6mGm.js";import"./search-BNtVKwbW.js";import"./input-whb4UiVJ.js";import"./Input-CBqSCnrE.js";import"./useIsoLayoutEffect-ZAIUo9gj.js";import"./useTimeout-h-atwNiu.js";import"./useOnMount-D_fyzMOM.js";import"./useSetFieldFocused-Bx3ybpUn.js";import"./useBaseUiId-Ba44lrUY.js";import"./reason-parts-BApRw-7F.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B-E6eZMM.js";import"./floating-BNEmHnI0.js";import"./check-BM14j_Kz.js";import"./chevron-down-ClV1moSk.js";import"./useControlled-DeuBmxKT.js";import"./ListboxSeparator-QOJN4tEY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DDVu3xzn.js";import"./useOpenChangeComplete-DFI2w5Ja.js";import"./index-CQNygJfV.js";import"./index-BM6qMXs5.js";import"./useAnimationFrame-BMx7XtIl.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BndZaRuA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-aUSE7rvp.js";import"./with-selector-DekU50WY.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BCZCHHV2.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DqQEw2Jk.js";import"./getHighlightReason-Dsf8Fi9X.js";import"./getPseudoElementBounds-DN3l4xGR.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DrWblLCL.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-C67Z91u4.js";import"./DirectionContext-kptREd4i.js";import"./useTypeahead-CQY55PrG.js";import"./CompositeList-lisMs2Xt.js";import"./useCompositeListItem-C_eY4fSd.js";import"./useButton-BE9lIOfk.js";import"./inertValue-DxQrpCx0.js";import"./usePositioner-BYu3euXx.js";import"./useAnchoredPopupScrollLock-BaJL8unI.js";import"./useInitialLiveRegionTextMutation-DwSK_g9j.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
