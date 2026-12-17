import{j as o,r as d}from"./iframe-BcOYpcWY.js";import{T as u}from"./index-fw3gRAJF.js";import{L as g}from"./label-Lb7h0LKr.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DOnWER3L.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-79t72wt8.js";import"./x-Cvz84nDN.js";import"./createLucideIcon-oqhuIa7W.js";import"./useRender-B_pNanPG.js";import"./useRenderElement-DyMwniRW.js";import"./search-j5xeUIDf.js";import"./input-QVwJpOhI.js";import"./Input-S7Soqdfo.js";import"./useIsoLayoutEffect-BZQ-c3vJ.js";import"./useTimeout-8I7vJMK6.js";import"./useOnMount-DkTDPH5D.js";import"./useSetFieldFocused-C--XwkyH.js";import"./useBaseUiId-DGXb0Vn4.js";import"./reason-parts-Dvg5ymzG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-EyebiAzX.js";import"./floating-BNEmHnI0.js";import"./check-tLvhnelE.js";import"./chevron-down-DnpFw_2s.js";import"./useControlled-BI4SCaje.js";import"./ListboxSeparator-DvonQSMv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Dd55KYar.js";import"./useOpenChangeComplete-CGuSsvzL.js";import"./index-BwTSj64y.js";import"./index-BWR1lI4J.js";import"./useAnimationFrame-2IxUcZnP.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Csl9-1MM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Bnar46uV.js";import"./with-selector-BZvk9BQk.js";import"./useTransitionStatus-BWwT8Lu0.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CP3rzHTb.js";import"./getHighlightReason-Cn_t-Y3S.js";import"./getPseudoElementBounds-CulU_aIe.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Cdajz-Io.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CB0BylrP.js";import"./DirectionContext-DZu-9df0.js";import"./useTypeahead-l6heBnMB.js";import"./CompositeList-MLxddMaW.js";import"./useCompositeListItem-CuTiWwBv.js";import"./useButton-3Uf1TgzP.js";import"./inertValue-CkLEgfZU.js";import"./usePositioner-CabYmxpa.js";import"./useAnchoredPopupScrollLock-BNk1e07L.js";import"./useInitialLiveRegionTextMutation-WcUYnrRZ.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
