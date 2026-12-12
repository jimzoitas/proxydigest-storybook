import{j as o,r as d}from"./iframe-BPGouvLw.js";import{T as u}from"./index-DzAcOJBX.js";import{L as g}from"./label-DvOoSP48.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CoYAj8Vw.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CmomCf_6.js";import"./x-C6NTl93N.js";import"./createLucideIcon-CHu2mqGg.js";import"./useRender-u_enCu_s.js";import"./useRenderElement-BbhTPWob.js";import"./search-DFrE2ZGk.js";import"./input-UxdxW4KN.js";import"./Input-D1S7lOsa.js";import"./useIsoLayoutEffect-Dx9FNnYd.js";import"./useTimeout-CNmWIG4t.js";import"./useOnMount-CZ9jfaz0.js";import"./useSetFieldFocused-CCMLDw1k.js";import"./useBaseUiId-BfYoEHC1.js";import"./reason-parts-DeNH6qh5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-I8Bpo_Wk.js";import"./floating-BNEmHnI0.js";import"./check-DYQ-poKQ.js";import"./chevron-down-z3J4g9DC.js";import"./useControlled-z-oxjvbI.js";import"./ListboxSeparator-DwNUmSWs.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CabiR0Hq.js";import"./useOpenChangeComplete-CTcHSCpk.js";import"./index-BcRuAIKh.js";import"./index-auf59AFv.js";import"./useAnimationFrame-BhPbIPxK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BYxRumDQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-U4rjPJG0.js";import"./with-selector-DtaI40IU.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DszJV1Uw.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DLcJ6GLm.js";import"./getHighlightReason-kkMPWsnt.js";import"./getPseudoElementBounds-Br7MEved.js";import"./serializeValue-B8e3iXO-.js";import"./filter-2BxjVxJK.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-ZsVARkNu.js";import"./DirectionContext-Cg4h4JR4.js";import"./useTypeahead-BAnl2HX_.js";import"./CompositeList-lyVBmlvy.js";import"./useCompositeListItem-DhUBEqx5.js";import"./useButton-BcBEsQqy.js";import"./inertValue-ByZ4NeJy.js";import"./usePositioner-BcQAQZrL.js";import"./useAnchoredPopupScrollLock-Ct1fBuO-.js";import"./useInitialLiveRegionTextMutation-D5o14SLO.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
