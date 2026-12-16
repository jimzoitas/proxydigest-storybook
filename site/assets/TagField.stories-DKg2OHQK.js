import{j as o,r as d}from"./iframe-D1XMXMVg.js";import{T as u}from"./index-BaN8pgIE.js";import{L as g}from"./label-_14mZFUm.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-7r7kP4QU.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BC4yP2iw.js";import"./x-CTnaI4JO.js";import"./createLucideIcon-C-nU_vCi.js";import"./useRender-Dg6aJJUH.js";import"./useRenderElement-CzH-KrP4.js";import"./search-V5NJhcG4.js";import"./input-BnHKEwDm.js";import"./Input-CI8reYkH.js";import"./useIsoLayoutEffect-Dl40CZxV.js";import"./useTimeout-COq3hpn1.js";import"./useOnMount-C9eVuHz_.js";import"./useSetFieldFocused-BFqP-FIh.js";import"./useBaseUiId-BDcu4irX.js";import"./reason-parts-D9EROIDD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DFdzJ76l.js";import"./floating-BNEmHnI0.js";import"./check-CgYmc2N3.js";import"./chevron-down-DIBg7XUh.js";import"./useControlled-Cto9HiPD.js";import"./ListboxSeparator-CqIcP3j-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DLqzrfba.js";import"./useOpenChangeComplete-D_avQWjo.js";import"./index-DAK15BAv.js";import"./index-Dgx1e_AB.js";import"./useAnimationFrame-R6obB7eH.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-jRRQ5eer.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIJpsEso.js";import"./with-selector-DnKtfJPV.js";import"./useTransitionStatus-BGY2iiZ7.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CqCOhiDR.js";import"./getHighlightReason-CYjfRCoA.js";import"./getPseudoElementBounds-Dpwqcajg.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BC741wCG.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Cp8Vjric.js";import"./DirectionContext-DPIK-gxx.js";import"./useTypeahead-C0ygxMTN.js";import"./CompositeList-Dht8C_Na.js";import"./useCompositeListItem-C4nRMwV4.js";import"./useButton-BeMChHjb.js";import"./inertValue-BQtA9PrR.js";import"./usePositioner-Fs68_IoH.js";import"./useAnchoredPopupScrollLock-BbVaQhoo.js";import"./useInitialLiveRegionTextMutation-DvLCBEmC.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
