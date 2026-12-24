import{j as o,r as d}from"./iframe-DHcDB0YW.js";import{T as u}from"./index-BaaFsPn8.js";import{L as g}from"./label-Dqf-j7CV.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-6Lit9i31.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-B_GWmdoI.js";import"./x-x8CSuHN5.js";import"./createLucideIcon-BasMycqt.js";import"./useRender-BJlFxVMz.js";import"./useRenderElement-DOmKKNlb.js";import"./search-D5UeFvHS.js";import"./input-Cw9Qmick.js";import"./Input-skhbCtUJ.js";import"./useIsoLayoutEffect-BXm1TZes.js";import"./useTimeout-2Sep51aK.js";import"./useOnMount-q0Dh6xEj.js";import"./useSetFieldFocused-Fs8pf88D.js";import"./useBaseUiId-CYJ716ff.js";import"./reason-parts-CyKaMdPu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B_pZsCdI.js";import"./floating-BNEmHnI0.js";import"./check-BCEkTAdQ.js";import"./chevron-down-uo6G8Z6v.js";import"./button-BazRrJS_.js";import"./loader-circle-fsYxXQ4K.js";import"./sparkle-CIL5bkBr.js";import"./plus-C_B8zNQX.js";import"./sparkles-CHbjFVQx.js";import"./indicator-PYP3-bDh.js";import"./Button-Cwj-dxue.js";import"./useButton-DWp3Zw9Y.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-6eABcNym.js";import"./ListboxSeparator-9q3iDbR7.js";import"./FloatingRootStore-BjwuT0jR.js";import"./useOpenChangeComplete-CTUAqlry.js";import"./index-B1RUuqpb.js";import"./index-B82iKqUg.js";import"./useAnimationFrame-C13GG-rO.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Dguh_e7i.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D9xBgxJh.js";import"./with-selector-BcMimMEQ.js";import"./useTransitionStatus-MXwWujfm.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DHE9X3Xf.js";import"./getHighlightReason-BM9CkFv2.js";import"./getPseudoElementBounds-DYZq5D_e.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CR_jVaGh.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CJJwLZKo.js";import"./DirectionContext-BsA0zXUG.js";import"./useTypeahead-QuWredSU.js";import"./CompositeList-vPDhSii-.js";import"./useCompositeListItem-D15fZ_PL.js";import"./inertValue-jxQrE7sd.js";import"./usePositioner-Dr3xMYiN.js";import"./useAnchoredPopupScrollLock-BvRxezh5.js";import"./useInitialLiveRegionTextMutation-HoBfZpyu.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
