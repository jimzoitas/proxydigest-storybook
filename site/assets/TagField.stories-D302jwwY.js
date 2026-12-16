import{j as o,r as d}from"./iframe--tQF9L0Q.js";import{T as u}from"./index-qQ_I5t8G.js";import{L as g}from"./label-D-Y4dzE_.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CPQpDYL_.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DLs8GKNP.js";import"./x-ezQOg0rp.js";import"./createLucideIcon-uVY4LbOK.js";import"./useRender-D4ymGN2Y.js";import"./useRenderElement-DoyzuBCm.js";import"./search-B2OhFs8l.js";import"./input-b3dfIrLj.js";import"./Input-lZy4iBap.js";import"./useIsoLayoutEffect-CECrRE43.js";import"./useTimeout-BVc6vdA_.js";import"./useOnMount-cEvhoCqE.js";import"./useSetFieldFocused-dV8nFdqz.js";import"./useBaseUiId-k_fz_SQe.js";import"./reason-parts-WXlEnI3Y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DeYQTMtY.js";import"./floating-BNEmHnI0.js";import"./check-Bh9CgBNs.js";import"./chevron-down-Hz9BIsUJ.js";import"./useControlled-BqbDyJmB.js";import"./ListboxSeparator-ncz1ITOG.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-B7dpRLTW.js";import"./useOpenChangeComplete-DdfLAuKw.js";import"./index-DtGGPHrH.js";import"./index-DJPCl39Z.js";import"./useAnimationFrame-DUdnO0Ie.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DTLGyVN7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BabQ5pPe.js";import"./with-selector-D8DC32LS.js";import"./useTransitionStatus-B48Rk3-o.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BtZ-J0NF.js";import"./getHighlightReason-CDpjVPPf.js";import"./getPseudoElementBounds-wvzkYD47.js";import"./serializeValue-B8e3iXO-.js";import"./filter-5VzYZ8gl.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-SNoeGs7C.js";import"./DirectionContext-xm8TjQ1k.js";import"./useTypeahead-CVBzYAS9.js";import"./CompositeList-YGM_Qnxx.js";import"./useCompositeListItem-BJPWc04z.js";import"./useButton-CfoydsCM.js";import"./inertValue-B2aEd7f7.js";import"./usePositioner-CBe7j8oy.js";import"./useAnchoredPopupScrollLock-Bjpp85eN.js";import"./useInitialLiveRegionTextMutation-CTSY58ye.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
