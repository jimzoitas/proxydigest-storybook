import{j as o,r as d}from"./iframe-Do6wR9px.js";import{T as u}from"./index-BE__ecTq.js";import{L as g}from"./label-n44klJ0E.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BKwz1RPR.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BWj0iaJ6.js";import"./x-DuXyqQvU.js";import"./createLucideIcon-D9t0PjYw.js";import"./useRender-BJ-7AyyC.js";import"./useRenderElement-DuwmxAOI.js";import"./search-DtPOgnqp.js";import"./input-qhjKr7vj.js";import"./Input-1ycRmz-i.js";import"./useIsoLayoutEffect-BlxX8FXE.js";import"./useTimeout-DqwDp3JN.js";import"./useOnMount-C09pZT3V.js";import"./useSetFieldFocused-BhXbTbDz.js";import"./useBaseUiId-CvthjnWY.js";import"./reason-parts-Cj-xqvic.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-klhZQKXS.js";import"./floating-BNEmHnI0.js";import"./check-BAtlRCo1.js";import"./chevron-down-CE6-yUrd.js";import"./useControlled-u83PrBwA.js";import"./ListboxSeparator-DAoZjNyV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BwTkfi12.js";import"./useOpenChangeComplete-D8yBsJiY.js";import"./index-5uq8aM0c.js";import"./index-CwveWABQ.js";import"./useAnimationFrame-C6dyqjbi.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C0jyCGU_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DJA63h5F.js";import"./with-selector-DcOvkI7q.js";import"./useTransitionStatus-Bb1SU8Ep.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BtgWDiKF.js";import"./getHighlightReason-Dhtr28VR.js";import"./getPseudoElementBounds-Ca3bThBo.js";import"./serializeValue-B8e3iXO-.js";import"./filter-OnNGd4M8.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BfSMlkJk.js";import"./DirectionContext-CtASsVIb.js";import"./useTypeahead-g__T3K_N.js";import"./CompositeList-DPNNWsqS.js";import"./useCompositeListItem-DG8tJFke.js";import"./useButton-D1zZzXhi.js";import"./inertValue-DdZ7nkyu.js";import"./usePositioner-C4jytKRQ.js";import"./useAnchoredPopupScrollLock-CUbK0Z-v.js";import"./useInitialLiveRegionTextMutation-CBOi7lgA.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
