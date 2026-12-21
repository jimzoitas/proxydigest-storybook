import{j as o,r as d}from"./iframe-DZlfZxgh.js";import{T as u}from"./index-BUz_6w6z.js";import{L as g}from"./label-BtGMZ_V2.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-j_CLUgQ_.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Biv4tbAd.js";import"./x-CYbIiRbu.js";import"./createLucideIcon-DvlpatdI.js";import"./useRender-BCDGkYrN.js";import"./useRenderElement-BatM94ws.js";import"./search-B9cHX9tr.js";import"./input-fzI3xqP0.js";import"./Input-DMhLd5IK.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./useTimeout-BZrRLMR1.js";import"./useOnMount-1wlILWuH.js";import"./useSetFieldFocused-BEyKBp-s.js";import"./useBaseUiId-CWs3DqZB.js";import"./reason-parts-QSjOkyVD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CSyC_kyA.js";import"./floating-BNEmHnI0.js";import"./check-BepVgiEf.js";import"./chevron-down-DraF05fB.js";import"./useControlled-Cq1p8-0-.js";import"./ListboxSeparator-DhWdoe4S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-l7P0TtTF.js";import"./useOpenChangeComplete-DDzNAQ3G.js";import"./index-rqOjVtDJ.js";import"./index-BWr3JY0l.js";import"./useAnimationFrame-DWW5D_6g.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CXBogrOo.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIQakX7N.js";import"./with-selector-f2NV4ki9.js";import"./useTransitionStatus-CAl2Hdxo.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-D5ESP1Wr.js";import"./getHighlightReason-C5h6_8k4.js";import"./getPseudoElementBounds-D3XJehUd.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CeG9A_Rh.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-B4zKsadQ.js";import"./DirectionContext-DfkWVFdp.js";import"./useTypeahead-BQNu9Q0e.js";import"./CompositeList-BvYTl8dj.js";import"./useCompositeListItem-PwCXdWTg.js";import"./useButton-0adXIdgO.js";import"./inertValue-Bj0tOMAW.js";import"./usePositioner-zYdhqnYo.js";import"./useAnchoredPopupScrollLock--tnzdbHD.js";import"./useInitialLiveRegionTextMutation-BoxOJtfw.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
