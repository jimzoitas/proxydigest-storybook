import{j as o,r as d}from"./iframe-Dmyngb4V.js";import{T as u}from"./index-DIyqzAtZ.js";import{L as g}from"./label-V2-zOzvE.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CSdR2HaO.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-wIf1LU6k.js";import"./x-BmKyvWml.js";import"./createLucideIcon-JdDLLUQY.js";import"./useRender-ahbmlYll.js";import"./useRenderElement-B1YAQvgS.js";import"./search-DHCYR97H.js";import"./input-B4YyGeXr.js";import"./Input-3hz-oOv1.js";import"./useIsoLayoutEffect-CzffXN8j.js";import"./useTimeout-XQb_tROR.js";import"./useOnMount-BpUexqoz.js";import"./useSetFieldFocused-DzSOvDcp.js";import"./useBaseUiId-1t8gcawr.js";import"./reason-parts-Du4czrXG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Bya6pv8p.js";import"./floating-BNEmHnI0.js";import"./check-DfX2Qbgo.js";import"./chevron-down-BqOBD6cm.js";import"./useControlled-C6xPHDDD.js";import"./ListboxSeparator-0b7RN9jw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DpEmV2YM.js";import"./useOpenChangeComplete-D6xI54gw.js";import"./index-BbyXlttI.js";import"./index-BfUWrE72.js";import"./useAnimationFrame-B5uLvDAm.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-LDacODwM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ZQ_yBXiM.js";import"./with-selector-CWTQEFPA.js";import"./useTransitionStatus-scB9qa2X.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CUrVVf3V.js";import"./getHighlightReason-CtYEF5nG.js";import"./getPseudoElementBounds-D0oBv6OD.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BvPJSNMy.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-C1_ULxCe.js";import"./DirectionContext-DtFFlKuG.js";import"./useTypeahead-CDWHWime.js";import"./CompositeList-Cgh2raBd.js";import"./useCompositeListItem-BAgwE973.js";import"./useButton-QOnxzq6X.js";import"./inertValue-C659g-sp.js";import"./usePositioner-DU6me53k.js";import"./useAnchoredPopupScrollLock-pbc0ZIcH.js";import"./useInitialLiveRegionTextMutation-BXbCaIaL.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
