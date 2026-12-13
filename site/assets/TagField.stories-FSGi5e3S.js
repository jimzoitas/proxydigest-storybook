import{j as o,r as d}from"./iframe-DSBlVsdd.js";import{T as u}from"./index-CpeilefJ.js";import{L as g}from"./label-D-lSZtLy.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Dvimrl-j.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DtMthhaG.js";import"./x-Ch5lQj01.js";import"./createLucideIcon-3LlaHaDx.js";import"./useRender-C8VoL5ca.js";import"./useRenderElement-DaemTGC-.js";import"./search-G1O3sK6a.js";import"./input--OamBYOM.js";import"./Input-pNaYToeG.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./useTimeout-EDNHkg4E.js";import"./useOnMount-DjVxe8j-.js";import"./useSetFieldFocused-j6pDf1xK.js";import"./useBaseUiId-BKOXeksE.js";import"./reason-parts-PRaFrkBu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C1bOaABk.js";import"./floating-BNEmHnI0.js";import"./check-DqbUCEgx.js";import"./chevron-down-n5Yya_sH.js";import"./useControlled-B0h35ySc.js";import"./ListboxSeparator-DxshvTjW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-R3R9gDoI.js";import"./useOpenChangeComplete-BlXnXrUA.js";import"./index-C9dlOU84.js";import"./index-CMJYfz5U.js";import"./useAnimationFrame-DgPJ8S80.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-VDJFEDQB.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-u83oS6O1.js";import"./with-selector-2q6xPoVw.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-oMmTXyce.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CiaYxANv.js";import"./getHighlightReason-OvCJ7-WA.js";import"./getPseudoElementBounds-ZK8FPevn.js";import"./serializeValue-B8e3iXO-.js";import"./filter-gAvlXBEF.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Cei9atMq.js";import"./DirectionContext-FvMcCCQW.js";import"./useTypeahead-CbWJBE4Z.js";import"./CompositeList-CVEkbdgU.js";import"./useCompositeListItem-CQZeX4UR.js";import"./useButton-bywwXgLg.js";import"./inertValue-CjnH6TKm.js";import"./usePositioner-C2LXMNxA.js";import"./useAnchoredPopupScrollLock-BEa0IJoy.js";import"./useInitialLiveRegionTextMutation-DfGCyyRd.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
