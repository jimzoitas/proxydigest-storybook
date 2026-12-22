import{j as o,r as d}from"./iframe-BoFvwZ_z.js";import{T as u}from"./index-CFQqRjWs.js";import{L as g}from"./label-DOf3k1vZ.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CXZqY85x.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DYfiCOmf.js";import"./x-uTz959Xy.js";import"./createLucideIcon-w4K3RC7v.js";import"./useRender-DTv5buBI.js";import"./useRenderElement-BlTF8QMs.js";import"./search-IpEnPoKQ.js";import"./input--2S665nw.js";import"./Input-D1s83s1c.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./useTimeout-CgmL7EOZ.js";import"./useOnMount-Yhc9111a.js";import"./useSetFieldFocused-BcB8nATV.js";import"./useBaseUiId-Ban0aTrJ.js";import"./reason-parts-BrnBRUwd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DA2Ri49U.js";import"./floating-BNEmHnI0.js";import"./check-Dy51aUtB.js";import"./chevron-down-gOnvCANw.js";import"./useControlled-BMcCD8Hy.js";import"./ListboxSeparator-BWkWErrc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BGnDm86T.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./useAnimationFrame-S666-2mt.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DKArfAZy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgJka2z7.js";import"./with-selector-DjCCC1Jc.js";import"./useTransitionStatus-p027k2SE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CX3BV7-N.js";import"./getHighlightReason-NMV3aeQZ.js";import"./getPseudoElementBounds-dP1JILtq.js";import"./serializeValue-B8e3iXO-.js";import"./filter-m7f-nO4v.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CY0wWaJp.js";import"./DirectionContext-BF8gwR1H.js";import"./useTypeahead-CsTk4GVg.js";import"./CompositeList-DQPfbZ5x.js";import"./useCompositeListItem-DgMAAj7P.js";import"./useButton-BIpOFsOv.js";import"./inertValue-CaaieSYX.js";import"./usePositioner-Cd59otKf.js";import"./useAnchoredPopupScrollLock-wLolPHmy.js";import"./useInitialLiveRegionTextMutation-_4lGwtKe.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
