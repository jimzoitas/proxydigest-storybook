import{j as o,r as d}from"./iframe-IrDTGiWi.js";import{T as u}from"./index-DRTLxM0r.js";import{L as g}from"./label-DHy8__eY.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DalkbJZu.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BoZiDIau.js";import"./x-DSRiWklO.js";import"./createLucideIcon-CDeiKUBa.js";import"./useRender-DPN7cyCy.js";import"./useRenderElement-CPCQbTbF.js";import"./search-DH-vXBye.js";import"./input-DwSrLHfV.js";import"./Input-Bph5XGEu.js";import"./useIsoLayoutEffect-AihMj8VP.js";import"./useTimeout-BgI6cLjt.js";import"./useOnMount-Dflp9aT-.js";import"./useSetFieldFocused-DA72ME_U.js";import"./useBaseUiId-BFHsJs3M.js";import"./reason-parts-bZI5Q683.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BOG0-026.js";import"./floating-BNEmHnI0.js";import"./check-Dk8m_sYN.js";import"./chevron-down-DGSnAI0u.js";import"./useControlled-ulFlMTAJ.js";import"./ListboxSeparator-hdnxuyf-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BBL8cxwe.js";import"./useOpenChangeComplete-Bh1BeCL1.js";import"./index-CS9r_v_1.js";import"./index-D6et2Ewu.js";import"./useAnimationFrame-DMVsKf-k.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DYGbkr1B.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DK07hTNQ.js";import"./with-selector-BAjighfD.js";import"./useTransitionStatus-BW4SZMFc.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CX8Ga49Y.js";import"./getHighlightReason-DLbvhZqW.js";import"./getPseudoElementBounds-DYD3GKeX.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BnHmeeg_.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BM37SVmV.js";import"./DirectionContext-C60_knaI.js";import"./useTypeahead-ajQdHTfS.js";import"./CompositeList-DRjlYxS8.js";import"./useCompositeListItem-B6NzK_Gi.js";import"./useButton-CXhKe4zg.js";import"./inertValue-BEwELs3w.js";import"./usePositioner-DywVRy8_.js";import"./useAnchoredPopupScrollLock-DNqjXG5z.js";import"./useInitialLiveRegionTextMutation-BtYJuHh4.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
