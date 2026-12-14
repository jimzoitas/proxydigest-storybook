import{j as o,r as d}from"./iframe-QA_uH5ti.js";import{T as u}from"./index-D1G4bFCF.js";import{L as g}from"./label-vAgsz6RE.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DgqzfiHA.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BccnM5nn.js";import"./x-BcJGO_P2.js";import"./createLucideIcon-C3HJnK86.js";import"./useRender-B9h78jZw.js";import"./useRenderElement-KWb7kbHj.js";import"./search-C0kouf-6.js";import"./input-NhKpET84.js";import"./Input-CqzUEMsO.js";import"./useIsoLayoutEffect-B6jtr4uM.js";import"./useTimeout-DIFyUuCx.js";import"./useOnMount-Dfaujq5s.js";import"./useSetFieldFocused-CY8OZwrU.js";import"./useBaseUiId-DnBRXq-4.js";import"./reason-parts-CXwUG9Zh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-OZqZjjIl.js";import"./floating-BNEmHnI0.js";import"./check-CmlKEwEa.js";import"./chevron-down-BaPaiYgq.js";import"./useControlled-CRbIzgmT.js";import"./ListboxSeparator-CFwPIYXq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Dy9eYE6r.js";import"./useOpenChangeComplete-GLU7WWyb.js";import"./index-DcivGqGb.js";import"./index-BRi4IfvX.js";import"./useAnimationFrame-D2VCA1Sk.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-VZOlHBrS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DYEKQTXb.js";import"./with-selector-b5ioj3Le.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cy4aUdn6.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DJtOfgo9.js";import"./getHighlightReason-DvO4DSaL.js";import"./getPseudoElementBounds-BuAUCDBY.js";import"./serializeValue-B8e3iXO-.js";import"./filter-M-glWZzZ.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-wPoPcz80.js";import"./DirectionContext-DTKz_Co1.js";import"./useTypeahead-o6FdcJGJ.js";import"./CompositeList-C0WEFUbG.js";import"./useCompositeListItem-DXvQnxqu.js";import"./useButton-DULcxPk2.js";import"./inertValue-CnLGZ1Vx.js";import"./usePositioner-C17let4o.js";import"./useAnchoredPopupScrollLock-Bb_Vv-OH.js";import"./useInitialLiveRegionTextMutation-Bi0Lp44H.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
