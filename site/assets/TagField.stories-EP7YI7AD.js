import{j as o,r as d}from"./iframe-Cq0FzqGP.js";import{T as u}from"./index-BkyICTFp.js";import{L as g}from"./label-4ETqpXIe.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DVPBvkui.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-B357Cahp.js";import"./x-CTBRgeJv.js";import"./createLucideIcon-CPHZC6SH.js";import"./useRender-yz0QPwAv.js";import"./useRenderElement-CPc6_VJv.js";import"./search-eZhup-5x.js";import"./input-APpQBwEo.js";import"./Input-_A0N22yw.js";import"./useIsoLayoutEffect-BzpyiqH4.js";import"./useTimeout-4ELH1jn1.js";import"./useOnMount-DJ79A94A.js";import"./useSetFieldFocused-C44-zCas.js";import"./useBaseUiId-PS4GeQJ1.js";import"./reason-parts--n9IShq8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-0OV5UAxp.js";import"./floating-BNEmHnI0.js";import"./check-CxJCr3tE.js";import"./chevron-down-Cz90F_PP.js";import"./useControlled-C6cIpFJY.js";import"./ListboxSeparator-BNQ15yvR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CQ_Pa8k2.js";import"./useOpenChangeComplete-7y5DLATX.js";import"./index-DyMwBoYK.js";import"./index-8IVUTq3J.js";import"./useAnimationFrame-B4vwVrUK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-O1aeXhln.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-sTxiHb9N.js";import"./with-selector-C-CUhB3S.js";import"./useTransitionStatus-ByQ7zztp.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-hTvDnzf6.js";import"./getHighlightReason-DA_Z9v0K.js";import"./getPseudoElementBounds-C_hqVYaa.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Bdx-YfHW.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DEVhWPCu.js";import"./DirectionContext-BrHa6tvj.js";import"./useTypeahead-BeEkbh1A.js";import"./CompositeList-voR7JET7.js";import"./useCompositeListItem-LOf3FlHC.js";import"./useButton-BRGtowih.js";import"./inertValue-CLjrn2Cg.js";import"./usePositioner-DvVwYtcf.js";import"./useAnchoredPopupScrollLock-BaqyOZ-S.js";import"./useInitialLiveRegionTextMutation-DnuEc5l_.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
