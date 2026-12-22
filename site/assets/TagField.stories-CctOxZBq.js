import{j as o,r as d}from"./iframe-6aJQYJQo.js";import{T as u}from"./index-CPHXgVDC.js";import{L as g}from"./label-Cp1PQASN.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-C-NGDMjt.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Bga-n9_I.js";import"./x--26pp938.js";import"./createLucideIcon-CQ1q-0TN.js";import"./useRender-DliBtbqm.js";import"./useRenderElement-D7et4dL4.js";import"./search-CRFUc-y-.js";import"./input-BDJRQqx-.js";import"./Input-DKyjsUJH.js";import"./useIsoLayoutEffect-C6PZb8P5.js";import"./useTimeout-B5lX-Yg8.js";import"./useOnMount-DDC98N_5.js";import"./useSetFieldFocused-CMJhTheE.js";import"./useBaseUiId-DPksKcA3.js";import"./reason-parts-BhGAxPkM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DHlkswCE.js";import"./floating-BNEmHnI0.js";import"./check-DME-va1N.js";import"./chevron-down-Bmto9riO.js";import"./useControlled-C0eeEUcc.js";import"./ListboxSeparator-y2tFSbRl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-si7KNqLd.js";import"./useOpenChangeComplete-CdjPkcCj.js";import"./index-BA9BZhRu.js";import"./index-C-S8KWs4.js";import"./useAnimationFrame-irYD2pR_.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-B2UhPhl0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DZENkl8T.js";import"./with-selector-BBzbTPyh.js";import"./useTransitionStatus-jtUCUGUd.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DDHfkRFG.js";import"./getHighlightReason-D55whMeP.js";import"./getPseudoElementBounds-vIy0OGGm.js";import"./serializeValue-B8e3iXO-.js";import"./filter-But73EYe.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CO5m0zza.js";import"./DirectionContext-Dc_f6m_M.js";import"./useTypeahead-CFc1GX20.js";import"./CompositeList-BlohWO_d.js";import"./useCompositeListItem-BiOEV5D9.js";import"./useButton-Bmx4PVjf.js";import"./inertValue-DqTmWVuO.js";import"./usePositioner-BjDsCLNo.js";import"./useAnchoredPopupScrollLock-DrWMgmnv.js";import"./useInitialLiveRegionTextMutation-BCptR2WE.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
