import{j as o,r as d}from"./iframe-CABWBNJJ.js";import{T as u}from"./index-CHqBmzQz.js";import{L as g}from"./label-CzBsi1g3.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-n15BKkqt.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-JM-FPlzL.js";import"./x-nUUN07Bz.js";import"./createLucideIcon-nHkx2WRH.js";import"./useRender-DJrrL-5Q.js";import"./useRenderElement-B4OUdIAd.js";import"./search-CejUWZLN.js";import"./input-DChMtmKi.js";import"./Input-CJ0L2qCt.js";import"./useIsoLayoutEffect-dXb7s1qA.js";import"./useTimeout-ConwCPK_.js";import"./useOnMount-BKDzpr95.js";import"./useSetFieldFocused-DPIjTTny.js";import"./useBaseUiId-CL3npbao.js";import"./reason-parts-2RxhZprM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-cvcAyhTZ.js";import"./floating-BNEmHnI0.js";import"./check-CgVadAqs.js";import"./chevron-down-0ZtTINus.js";import"./useControlled-BwOZYndq.js";import"./ListboxSeparator-Dwqr4rSY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CCFuTK-2.js";import"./useOpenChangeComplete-Bnkl3SnV.js";import"./index-KTtcrzNB.js";import"./index-BnU8ud0Z.js";import"./useAnimationFrame-D3a1iALx.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ayxdL-Ve.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-TMGfJJei.js";import"./with-selector-C5gg8U4X.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-ptGkVPVl.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Cu0fAGb3.js";import"./getHighlightReason-2IHxhLwu.js";import"./getPseudoElementBounds-Bzm1CwWo.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BRoIjyLZ.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Dli4jmBN.js";import"./DirectionContext-BGE9Fqoj.js";import"./useTypeahead-CvOPJDhb.js";import"./CompositeList-BAx2XzDQ.js";import"./useCompositeListItem-C8wpJpyt.js";import"./useButton-Cb1o8_Us.js";import"./inertValue-BMJ9cE67.js";import"./usePositioner-DbmJSybA.js";import"./useAnchoredPopupScrollLock-Nl86_n2g.js";import"./useInitialLiveRegionTextMutation-DZxic-dQ.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
