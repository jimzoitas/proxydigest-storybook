import{j as o,r as d}from"./iframe-C_NajCmv.js";import{T as u}from"./index-Bs8N87MD.js";import{L as g}from"./label-DSwrrGD6.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-B7byoCmP.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-D6jIu9rY.js";import"./x-BYt69wnI.js";import"./createLucideIcon-ByL-zeXo.js";import"./useRender-BljVlRtP.js";import"./useRenderElement-Oky_yZGk.js";import"./search-1wynd9nf.js";import"./input-D4pgb-or.js";import"./Input-Dq2VtTyZ.js";import"./useIsoLayoutEffect-Bj64rDrn.js";import"./useTimeout-D1FrifUv.js";import"./useOnMount-C2vAr-ka.js";import"./useSetFieldFocused-DTkq8-tc.js";import"./useBaseUiId-D_BajZXG.js";import"./reason-parts-j7CBh-oR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Ckbowpbr.js";import"./floating-BNEmHnI0.js";import"./check-BrgJQX22.js";import"./chevron-down-CjH_bgPB.js";import"./useControlled-DNtk2p5N.js";import"./ListboxSeparator-D4YpVgs_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Bvjnv4X8.js";import"./useOpenChangeComplete-Dh_an8cN.js";import"./index-CS6ffT-t.js";import"./index-VV9ZD8Pt.js";import"./useAnimationFrame-Bz7C0rTf.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-AoiImyjh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CcbTaWZo.js";import"./with-selector-DZhfx1XJ.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C31eigT1.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-QHKzMfH4.js";import"./getHighlightReason-CPiRrG55.js";import"./getPseudoElementBounds--zwxbN0H.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BIqQgrRQ.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CZGIxFvd.js";import"./DirectionContext-sU5yFv96.js";import"./useTypeahead-BmLLaDij.js";import"./CompositeList-BSdsNehq.js";import"./useCompositeListItem-LJxCZtbT.js";import"./useButton-BfMGQ_qT.js";import"./inertValue-DsPTeTQ3.js";import"./usePositioner-CSs8aGmG.js";import"./useAnchoredPopupScrollLock-5OtsMAjx.js";import"./useInitialLiveRegionTextMutation-DiLHWoYx.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
