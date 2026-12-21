import{j as o,r as d}from"./iframe-DrVHGQTi.js";import{T as u}from"./index-Dh7d5ShE.js";import{L as g}from"./label-D9YlAQ5d.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DklarCSQ.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BA5RTjbO.js";import"./x-DHGNFufk.js";import"./createLucideIcon-DOHvgQcE.js";import"./useRender-D3zMH--z.js";import"./useRenderElement-BqAFaMvb.js";import"./search-CxJJ5lEF.js";import"./input-_0ptePIV.js";import"./Input-hgREbsZN.js";import"./useIsoLayoutEffect-DdFFTorP.js";import"./useTimeout-Pvs290cT.js";import"./useOnMount-8SjbiXHe.js";import"./useSetFieldFocused-2as7A0Qs.js";import"./useBaseUiId-VOMxHd2G.js";import"./reason-parts-KXV5NgUz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BmzHuZ4_.js";import"./floating-BNEmHnI0.js";import"./check-AmQ5LvWo.js";import"./chevron-down-CNrMuK5h.js";import"./useControlled-Cj7gOvEl.js";import"./ListboxSeparator-PdSI9bqg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CS2Smsa1.js";import"./useOpenChangeComplete-wVZLChxe.js";import"./index-Bn9Vl61y.js";import"./index-2KtG9tYN.js";import"./useAnimationFrame-DtCf9y7L.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CGIy5z1j.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-wqCX8BAK.js";import"./with-selector-BsU0TJXl.js";import"./useTransitionStatus-S3jYX3vo.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-C9D_JNRH.js";import"./getHighlightReason-BHTtcjB-.js";import"./getPseudoElementBounds-kdqyEtS2.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DgOpqwCy.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-B6jBe0vo.js";import"./DirectionContext-D6QFpV7Y.js";import"./useTypeahead-CdlXtuBc.js";import"./CompositeList-CCe6LTYm.js";import"./useCompositeListItem-BVdM7yC5.js";import"./useButton-CqohSufa.js";import"./inertValue-Bc_Hv35y.js";import"./usePositioner-BrPzx-k6.js";import"./useAnchoredPopupScrollLock-BKM9uPIi.js";import"./useInitialLiveRegionTextMutation-CPcrCcjZ.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
