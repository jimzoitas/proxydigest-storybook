import{j as o,r as d}from"./iframe-CePv-lBW.js";import{T as u}from"./index-CUirNQ-y.js";import{L as g}from"./label-CA0MqbDC.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DuaUigOH.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CtBGR-p9.js";import"./x-NGnIr3j0.js";import"./createLucideIcon-DiXqwjyw.js";import"./useRender-iarS9i92.js";import"./useRenderElement-CMBnKgDV.js";import"./search-DNXxOdBY.js";import"./input-MHea74j_.js";import"./Input-BGmfcndh.js";import"./useIsoLayoutEffect-CUC3MhZW.js";import"./useTimeout-DPofB2XJ.js";import"./useOnMount-CWOdLxsK.js";import"./useSetFieldFocused-BzEkQ8LV.js";import"./useBaseUiId-CADWuBAL.js";import"./reason-parts-Bw5MM_FC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-H0fOaYiV.js";import"./floating-BNEmHnI0.js";import"./check-VoNny95e.js";import"./chevron-down-DC81Za3x.js";import"./useControlled-DOntP4aX.js";import"./ListboxSeparator-Ww1_l43l.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BWfvgMIL.js";import"./useOpenChangeComplete-DXzu0P9L.js";import"./index-CRbCcA_c.js";import"./index-Cek0URo6.js";import"./useAnimationFrame-CN-Wwo8Y.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-_IAzJR7R.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Do5DmRqN.js";import"./with-selector-DLFMtdh2.js";import"./useTransitionStatus-4LO6T39z.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-MDqLawUC.js";import"./getHighlightReason-LHSSb27c.js";import"./getPseudoElementBounds-DC_wBzAi.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CNDCvVBj.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-D0e4EEH0.js";import"./DirectionContext-iQf1EVj6.js";import"./useTypeahead-gxsCN2tZ.js";import"./CompositeList-D0xMZE7u.js";import"./useCompositeListItem-B_g9J-wp.js";import"./useButton-D8Q-0Sn6.js";import"./inertValue-H5k_05Lu.js";import"./usePositioner-BLHsC2T-.js";import"./useAnchoredPopupScrollLock-B0aARRJD.js";import"./useInitialLiveRegionTextMutation-xux4Hr8Z.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
