import{j as o,r as d}from"./iframe-DjqVkIGm.js";import{T as u}from"./index-Cxm0PrzQ.js";import{L as g}from"./label-DFzAUJdD.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BkSLKDSN.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Di15wfGc.js";import"./x-CdQNQcs2.js";import"./createLucideIcon-DKsQdsZT.js";import"./useRender-BscGWCka.js";import"./useRenderElement-U_wjagRk.js";import"./search-DeZT55qD.js";import"./input-2Ix9hJnS.js";import"./Input-Dl46ZESX.js";import"./useIsoLayoutEffect-DeabOPtx.js";import"./useTimeout-B4wAF9xm.js";import"./useOnMount-DHidAWzD.js";import"./useSetFieldFocused-CIw19ChY.js";import"./useBaseUiId-B3pu0KQR.js";import"./reason-parts-CRI5ejSJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BQEGzuuh.js";import"./floating-BNEmHnI0.js";import"./check-iYw0pQY0.js";import"./chevron-down-DggGe_Cc.js";import"./useControlled-B1JMmoOq.js";import"./ListboxSeparator-Bwu6PxMF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DEW4EcX1.js";import"./useOpenChangeComplete-HnBiRmoV.js";import"./index-DZECthBy.js";import"./index-Dwiwsi9P.js";import"./useAnimationFrame-BpTrMx31.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CyrAO9ma.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cas6M3Af.js";import"./with-selector-BeQqAkkP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CrKzSSHL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CI0Rt5Hp.js";import"./getHighlightReason-DYDzJLdg.js";import"./getPseudoElementBounds-DBEeSaxt.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DQh0WbKn.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-YOybJBlw.js";import"./DirectionContext-wrkiSe6i.js";import"./useTypeahead-wntcgPEn.js";import"./CompositeList-Brk_7cdS.js";import"./useCompositeListItem-DeBelgjw.js";import"./useButton-4NjYlnvQ.js";import"./inertValue-ik1_vw6T.js";import"./usePositioner-C6qyOxON.js";import"./useAnchoredPopupScrollLock-BXboOwWU.js";import"./useInitialLiveRegionTextMutation-DHH7wZo8.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
