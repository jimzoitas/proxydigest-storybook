import{j as o,r as d}from"./iframe-DEU6feR7.js";import{T as u}from"./index-CqD3-KBw.js";import{L as g}from"./label-D8B4l4HM.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-MJP2-Sxu.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-j-RyPOD-.js";import"./x-ClgjhVfN.js";import"./createLucideIcon-BWTJZ1Gi.js";import"./useRender-B8yt_rVq.js";import"./useRenderElement-BkwgBjv5.js";import"./search-D9638hbn.js";import"./input-CjlpxrAI.js";import"./Input-DAk9LMsz.js";import"./useIsoLayoutEffect-eFirgy1f.js";import"./useTimeout-BK4yzbXL.js";import"./useOnMount-BTQSj1vw.js";import"./useSetFieldFocused-vKjyMNl9.js";import"./useBaseUiId-CQKxJGPl.js";import"./reason-parts-By99HkhO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BL5XN7TM.js";import"./floating-BNEmHnI0.js";import"./check-DPRPHTzp.js";import"./chevron-down-IU1NNf_v.js";import"./useControlled-Bl_Tf52L.js";import"./ListboxSeparator-HFniNeFI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BplwVm67.js";import"./useOpenChangeComplete-BU5jD-gp.js";import"./index-BhTKgOFO.js";import"./index-ClDh2sqE.js";import"./useAnimationFrame-DpZaAVFN.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-m4hFJkwo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CZnoxNM6.js";import"./with-selector-oBD7t6M3.js";import"./useTransitionStatus-DId1IvSK.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-D9Z_UHGo.js";import"./getHighlightReason-O_vDwiLR.js";import"./getPseudoElementBounds-D7vqdxNu.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CxGq4zBl.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-UZayOyL5.js";import"./DirectionContext-DcBZpP7w.js";import"./useTypeahead-Cjh-0g20.js";import"./CompositeList-DU8ACQN4.js";import"./useCompositeListItem-Bqh3KXw2.js";import"./useButton-D0JKX7xW.js";import"./inertValue-Bqx8g4DU.js";import"./usePositioner-BwnjFPP8.js";import"./useAnchoredPopupScrollLock-CKneUYSC.js";import"./useInitialLiveRegionTextMutation-BNGPNrxw.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
