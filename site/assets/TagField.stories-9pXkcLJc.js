import{j as o,r as d}from"./iframe-BBISzmCI.js";import{T as u}from"./index-DfHHTv8w.js";import{L as g}from"./label-Dr0E_iHZ.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-wQuNYZcA.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BUcoUgKE.js";import"./x-Dj65AL25.js";import"./createLucideIcon-D50Xmh0v.js";import"./useRender-D5pxNUx1.js";import"./useRenderElement-wfMbnF1W.js";import"./search-rgFNdK0I.js";import"./input-CtRo9kaA.js";import"./Input-59FL9uZO.js";import"./useIsoLayoutEffect-K9V8E-lb.js";import"./useTimeout-D3SxpvOQ.js";import"./useOnMount-BYuI2ix4.js";import"./useSetFieldFocused--Xi4dqEj.js";import"./useBaseUiId-DG92bvco.js";import"./reason-parts-CFO_jWR0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DHm8UtBL.js";import"./floating-BNEmHnI0.js";import"./check-BvM7-eVj.js";import"./chevron-down-BnyrXYkX.js";import"./useControlled-BMNC4SoG.js";import"./ListboxSeparator-Dm7idFrC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CGlYY8rR.js";import"./useOpenChangeComplete-BSeGJYrr.js";import"./index-C83iShbw.js";import"./index-DRdgurV_.js";import"./useAnimationFrame-c7pv5sj5.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Bb1K8Hvp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BJdr7SDW.js";import"./with-selector-CUXCYE9F.js";import"./useTransitionStatus-BH9lDyop.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DD6NltCK.js";import"./getHighlightReason-KlNGAJAy.js";import"./getPseudoElementBounds-Cq8pzmJ9.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BZfAinpT.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BXiGD8up.js";import"./DirectionContext-CiKaytIZ.js";import"./useTypeahead-DGxfa-W2.js";import"./CompositeList-DfqJSdnS.js";import"./useCompositeListItem-BZmXtD-P.js";import"./useButton-TGvxt90D.js";import"./inertValue-DMeClmT9.js";import"./usePositioner-CCmMOhSP.js";import"./useAnchoredPopupScrollLock-NqY1SE6R.js";import"./useInitialLiveRegionTextMutation-DnwTQt09.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
