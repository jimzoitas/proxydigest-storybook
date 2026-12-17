import{j as o,r as d}from"./iframe-BO8qwF3U.js";import{T as u}from"./index-CkP6ddmx.js";import{L as g}from"./label-BkEmUGtC.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BG2IpITV.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CzugmWmu.js";import"./x-DeUujwDS.js";import"./createLucideIcon-DBy6UvyE.js";import"./useRender-CqLjSR56.js";import"./useRenderElement-CQTZMYhI.js";import"./search-BrsdhAa1.js";import"./input-zSe9NEsl.js";import"./Input-Dw6elduo.js";import"./useIsoLayoutEffect-CGVokDqC.js";import"./useTimeout-BOz7Mrvq.js";import"./useOnMount-v9iYAIih.js";import"./useSetFieldFocused-T2E4ZhQp.js";import"./useBaseUiId-CRMKEYDc.js";import"./reason-parts-Bnjx8ex8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BPVPwnDN.js";import"./floating-BNEmHnI0.js";import"./check-DFbhTpJr.js";import"./chevron-down-CECGmE4P.js";import"./useControlled-BYwke4bE.js";import"./ListboxSeparator-6ED2YmRg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DvNI61_t.js";import"./useOpenChangeComplete-BjNp8Xyx.js";import"./index-BmjRwF56.js";import"./index-CLQWh1hF.js";import"./useAnimationFrame-Cg75LZEs.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-v6qU-lRC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CI4ExhLb.js";import"./with-selector-92Sr4bnX.js";import"./useTransitionStatus-Kd0RIg5w.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CU6rYCiB.js";import"./getHighlightReason-BmFTB6X3.js";import"./getPseudoElementBounds-Dgfsz0i9.js";import"./serializeValue-B8e3iXO-.js";import"./filter-bnYXNSEA.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CxEopp-b.js";import"./DirectionContext--aLiqhlN.js";import"./useTypeahead-CKJD1rxT.js";import"./CompositeList-UZ7mYvBz.js";import"./useCompositeListItem-R-evizpM.js";import"./useButton-ByW4Oq1S.js";import"./inertValue-DK4AOO8V.js";import"./usePositioner-Dm0_QklR.js";import"./useAnchoredPopupScrollLock-Dn_Obi8a.js";import"./useInitialLiveRegionTextMutation-CK0gb-mi.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
