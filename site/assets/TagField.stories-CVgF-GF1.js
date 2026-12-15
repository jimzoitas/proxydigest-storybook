import{j as o,r as d}from"./iframe-DqNC_tlw.js";import{T as u}from"./index-CBuJ9uqm.js";import{L as g}from"./label-VfHKqYKL.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DlGx911L.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-sgSZq2GQ.js";import"./x-DS9YF_dJ.js";import"./createLucideIcon-BppfebZd.js";import"./useRender-DraDHNg4.js";import"./useRenderElement-CcpAQ9aQ.js";import"./search-BTNg9NCU.js";import"./input-C0SQJzDM.js";import"./Input-DBK1MpPj.js";import"./useIsoLayoutEffect-EzCssmyF.js";import"./useTimeout-B-OZUzqg.js";import"./useOnMount-BqYqLAen.js";import"./useSetFieldFocused-Ch-eCGNR.js";import"./useBaseUiId-CuZkhRxE.js";import"./reason-parts-CM5T-c6A.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CuUG9eYr.js";import"./floating-BNEmHnI0.js";import"./check-DsRhI8Gh.js";import"./chevron-down-DPNI6wn5.js";import"./useControlled-DDqVFbsE.js";import"./ListboxSeparator-CdiQIIRA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BzQ5T8qA.js";import"./useOpenChangeComplete-c0epT2Oe.js";import"./index-B4zIzd6z.js";import"./index-DkcQbpoe.js";import"./useAnimationFrame-BIUgbLzP.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DJ-3Le2q.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-WZ7S1QoX.js";import"./with-selector-B7qxnJ4r.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BUYQvmnA.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DOFESRJM.js";import"./getHighlightReason-7L0B95SL.js";import"./getPseudoElementBounds-0HnqljkT.js";import"./serializeValue-B8e3iXO-.js";import"./filter-ybp3JVQd.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BQ4yhFdB.js";import"./DirectionContext-isFc8ise.js";import"./useTypeahead-BkIwNZN9.js";import"./CompositeList-Cw-Q4duq.js";import"./useCompositeListItem-C6co_5Jl.js";import"./useButton-BWIwkOKy.js";import"./inertValue-HZvaOBeU.js";import"./usePositioner-DMfT9GMf.js";import"./useAnchoredPopupScrollLock-Bj8rPWyH.js";import"./useInitialLiveRegionTextMutation-DecwkVWt.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
