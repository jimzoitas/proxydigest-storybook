import{j as o,r as d}from"./iframe-BShXrneM.js";import{T as u}from"./index-CIYO07e1.js";import{L as g}from"./label-DW8l2E65.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Ba4aB-wr.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-B9uru4Ro.js";import"./x-BopvEAqy.js";import"./createLucideIcon-_ylqrHef.js";import"./useRender-u0gAJH20.js";import"./useRenderElement-DuMzNHJd.js";import"./search-BLhbdlE_.js";import"./input-DCQnA2em.js";import"./Input-WdJ5WTwh.js";import"./useIsoLayoutEffect-DVYm4xjf.js";import"./useTimeout-DzScB44P.js";import"./useOnMount-DeHNLZXd.js";import"./useSetFieldFocused-W33P2VTE.js";import"./useBaseUiId-8nHb-tA0.js";import"./reason-parts-BdeZAc8Z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Cp5AqgY1.js";import"./floating-BNEmHnI0.js";import"./check-d5vx4Kzv.js";import"./chevron-down-fRPNAHuw.js";import"./useControlled-BcHCQBmm.js";import"./ListboxSeparator-ggE16abb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BM1xKx_d.js";import"./useOpenChangeComplete-DzRKlkcP.js";import"./index-By73rpy1.js";import"./index-wyukhVK-.js";import"./useAnimationFrame-CJbIQ794.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DsYUZiZV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1ncqkaL.js";import"./with-selector-DRuf0M_r.js";import"./useTransitionStatus-CxXVoRn0.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DesQEiyj.js";import"./getHighlightReason-CUGR4LCO.js";import"./getPseudoElementBounds-MI6RcmCd.js";import"./serializeValue-B8e3iXO-.js";import"./filter-D6xm1nni.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CfWyHij6.js";import"./DirectionContext-XpQRyNOS.js";import"./useTypeahead-Kh9CueTa.js";import"./CompositeList-B8wwYarY.js";import"./useCompositeListItem-BbhaLl3w.js";import"./useButton-Dc0Vk7TR.js";import"./inertValue-DXlS1rkW.js";import"./usePositioner-HsSXM_wV.js";import"./useAnchoredPopupScrollLock-CcxPpN17.js";import"./useInitialLiveRegionTextMutation-IajBIZ4E.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
