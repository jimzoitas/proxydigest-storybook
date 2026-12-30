import{j as o,r as d}from"./iframe-BHP41e6Z.js";import{T as u}from"./index-DRFH9aSa.js";import{L as g}from"./label-BZV7Cwq3.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-ODKev-g0.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BFVrnrUf.js";import"./x-BpYIqZ5B.js";import"./createLucideIcon-DVLYCS-m.js";import"./useRender-D7hYff43.js";import"./useRenderElement-BpDgQ2Ct.js";import"./search-4-4ztb1r.js";import"./input-CWkC4XQe.js";import"./Input-Bym35DrS.js";import"./useIsoLayoutEffect-OFL4-4-s.js";import"./useTimeout-lsrBBn2g.js";import"./useOnMount-BPukspc2.js";import"./useSetFieldFocused-gpHG1oUc.js";import"./useBaseUiId-DlZ0oH-V.js";import"./reason-parts-DPD_SZyP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-ggE05IY-.js";import"./floating-BNEmHnI0.js";import"./check-C2xtAHNt.js";import"./chevron-down-OAI7pmOw.js";import"./button-GGqYC_Ab.js";import"./loader-circle-C5j9RVd8.js";import"./sparkle-Crp6Goj3.js";import"./plus-DuZQepxV.js";import"./sparkles-DU14AImx.js";import"./indicator-KgKmvcOY.js";import"./Button-vTUaWnex.js";import"./useButton-DV9aMcys.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-B6mvkG3T.js";import"./ListboxSeparator-CqCZJZ00.js";import"./FloatingRootStore-B8_0QEkD.js";import"./useOpenChangeComplete-Db237hn9.js";import"./index-C7lxcL3y.js";import"./index-zTfvWsNk.js";import"./useAnimationFrame-duA6_gl2.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BxdygR9F.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BlbJFP6v.js";import"./with-selector-DAVCF3wE.js";import"./useTransitionStatus-DoBypzlx.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BAFhnrpM.js";import"./getHighlightReason-B_y3Xs0B.js";import"./getPseudoElementBounds-DeYdNt4q.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DAJHARHJ.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CUgRgRuV.js";import"./DirectionContext-BnpjiFtX.js";import"./useTypeahead-DszwDDXz.js";import"./CompositeList-BiryOnt9.js";import"./useCompositeListItem-BNT4Ad36.js";import"./inertValue-C8F4Kya6.js";import"./usePositioner-BDZA-iD8.js";import"./useAnchoredPopupScrollLock-Dvj0biuW.js";import"./useInitialLiveRegionTextMutation-0H2c_IbS.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const Ce=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,Ce as __namedExportsOrder,je as default};
