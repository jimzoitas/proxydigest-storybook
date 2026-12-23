import{j as o,r as d}from"./iframe-Dp9CunYc.js";import{T as u}from"./index-CWu7U3n0.js";import{L as g}from"./label-CtkbkBKa.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DXdrmykC.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CnojjeH0.js";import"./x-BEBi45P6.js";import"./createLucideIcon-DU9i4hvi.js";import"./useRender-Cukr7Sc1.js";import"./useRenderElement-BMQS2B-O.js";import"./search-D-b4Ov_x.js";import"./input-BY0pYjyM.js";import"./Input-BCbxXYw-.js";import"./useIsoLayoutEffect-QOxjTB-R.js";import"./useTimeout-CmSkCxUl.js";import"./useOnMount-CfUXkhXA.js";import"./useSetFieldFocused-BKaLimBJ.js";import"./useBaseUiId-DVRZtKqT.js";import"./reason-parts-DBE8CJDB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Ue9AWlmU.js";import"./floating-BNEmHnI0.js";import"./check-DHNDAnMD.js";import"./chevron-down-ZkBR3vRr.js";import"./useControlled-DTC6qiWK.js";import"./ListboxSeparator-Do4LFKwr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BCaye518.js";import"./useOpenChangeComplete-Xtsln21q.js";import"./index-BkFKpZNR.js";import"./index-CHo2YtzX.js";import"./useAnimationFrame-BuJhLcAI.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BqCUYbdN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLbvVs2C.js";import"./with-selector-B96TrdsV.js";import"./useTransitionStatus-DqvTOJn5.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CGJqoy0V.js";import"./getHighlightReason-C1UBmMaJ.js";import"./getPseudoElementBounds-DXhufggt.js";import"./serializeValue-B8e3iXO-.js";import"./filter-ChYWPP7G.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-4VeHqc5Z.js";import"./DirectionContext-BwWkOPBU.js";import"./useTypeahead-DNuW1iff.js";import"./CompositeList-DtOTbQgy.js";import"./useCompositeListItem-C9rKeyov.js";import"./useButton-BaklwHI2.js";import"./inertValue-DmSPlSIX.js";import"./usePositioner-gE9mUoWB.js";import"./useAnchoredPopupScrollLock-CyA_i-iN.js";import"./useInitialLiveRegionTextMutation-DtPWzlXW.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
