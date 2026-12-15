import{j as o,r as d}from"./iframe-BJPhTSVj.js";import{T as u}from"./index-plfBUk-P.js";import{L as g}from"./label-sCpNoZZf.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DDkk2_pl.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CtKgTvwS.js";import"./x-DiRzJh_C.js";import"./createLucideIcon-CH0PnAE3.js";import"./useRender-Cs-Hjgoe.js";import"./useRenderElement-C3-wVARa.js";import"./search-CLe9Z8cL.js";import"./input-BS-B1V5r.js";import"./Input-ClMtDQba.js";import"./useIsoLayoutEffect-oPjJkccr.js";import"./useTimeout-BChmvQ44.js";import"./useOnMount-Dxorz7qB.js";import"./useSetFieldFocused-DwLC1py3.js";import"./useBaseUiId-BDhvD_JV.js";import"./reason-parts-AyFcZmhC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DA8EmtLD.js";import"./floating-BNEmHnI0.js";import"./check-KrHF4x1n.js";import"./chevron-down-vTDqNmhx.js";import"./useControlled-CYSaRgbl.js";import"./ListboxSeparator-Bf9VOfWL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CO-ezAg_.js";import"./useOpenChangeComplete-CIZis-_p.js";import"./index-Cwryxs7i.js";import"./index-Dw4PVXox.js";import"./useAnimationFrame-DSEFFSA4.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CU6rNl4v.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BX9w6pgK.js";import"./with-selector-tnsxTcxS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C3AGCTBL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DU5ViY2x.js";import"./getHighlightReason-DY7_ORig.js";import"./getPseudoElementBounds-BO_mP5sO.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BjU7P68W.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BdEbghJ0.js";import"./DirectionContext-ByosEJuG.js";import"./useTypeahead--EIpf90I.js";import"./CompositeList-C_gIorVt.js";import"./useCompositeListItem-B6dsg7A9.js";import"./useButton-DXs3YpkN.js";import"./inertValue-DMgehDWc.js";import"./usePositioner-QTRGItTu.js";import"./useAnchoredPopupScrollLock-BLsQlJus.js";import"./useInitialLiveRegionTextMutation-DiQ-TpoP.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
