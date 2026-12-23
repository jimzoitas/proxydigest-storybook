import{j as o,r as d}from"./iframe-D7ecLITh.js";import{T as u}from"./index-BpTnbYPJ.js";import{L as g}from"./label-D7Yl5LnR.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DQwX9jwL.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-ChrKpWOs.js";import"./x-C8RIeHXC.js";import"./createLucideIcon-DA5lIqZ3.js";import"./useRender-BZL4CTuo.js";import"./useRenderElement-COqxEoAy.js";import"./search-YstkZeUo.js";import"./input-Br36lXZ_.js";import"./Input-nf_xCDMi.js";import"./useIsoLayoutEffect-pwCGSsOl.js";import"./useTimeout-Dq9HftfN.js";import"./useOnMount-CcLGciUo.js";import"./useSetFieldFocused-KS-0np9d.js";import"./useBaseUiId-D-slDWIh.js";import"./reason-parts-CsFx4ohV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-OFY3pa5G.js";import"./floating-BNEmHnI0.js";import"./check-CqCtNlm4.js";import"./chevron-down-tc1sEIjr.js";import"./button-DontJ7AQ.js";import"./loader-circle-Caw8uhMV.js";import"./sparkle-ZPjHhEnM.js";import"./plus-DZK_4QoR.js";import"./sparkles-bxF1iqIQ.js";import"./indicator-Vo-AIPNT.js";import"./Button-C2oGO5_E.js";import"./useButton-CRZ_FgHV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-jYx4KNm_.js";import"./ListboxSeparator-BRm2lIhe.js";import"./FloatingRootStore-CnbWzaiy.js";import"./useOpenChangeComplete-TnWe1FSH.js";import"./index-HZJ1lKLR.js";import"./index-CA8a-HDo.js";import"./useAnimationFrame-B-M0PJfd.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BQ0XEPwH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D8Znl3ct.js";import"./with-selector-DNWrYQQx.js";import"./useTransitionStatus-BofVJ6XF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DWyCF8tY.js";import"./getHighlightReason-T5mCqgod.js";import"./getPseudoElementBounds-ClJMMQhi.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B5dltq12.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BpFlbutO.js";import"./DirectionContext-LABnY9jb.js";import"./useTypeahead-DOTZ5cvY.js";import"./CompositeList-BVWJ3pvN.js";import"./useCompositeListItem-CL2HwsE4.js";import"./inertValue-BIqI39ot.js";import"./usePositioner-BS3FXfxb.js";import"./useAnchoredPopupScrollLock-CqQsNn6L.js";import"./useInitialLiveRegionTextMutation-H8IQcjyX.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Ce=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,Ce as __namedExportsOrder,je as default};
