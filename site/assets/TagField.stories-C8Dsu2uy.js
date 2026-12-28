import{j as o,r as d}from"./iframe-BUjDPVnK.js";import{T as u}from"./index-BgV3ss2-.js";import{L as g}from"./label-xVa83BGQ.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-MOxUeZ3I.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DjdynsSk.js";import"./x-CzkDEWqY.js";import"./createLucideIcon-rKKatfk3.js";import"./useRender-CWNTzKgy.js";import"./useRenderElement-BB_tIBlD.js";import"./search-CRfbql3V.js";import"./input-DrBF-wMd.js";import"./Input-CxAK-8k1.js";import"./useIsoLayoutEffect-DkcCDjby.js";import"./useTimeout-BKyPMRSh.js";import"./useOnMount-BbywSjt7.js";import"./useSetFieldFocused-CwO9jAP6.js";import"./useBaseUiId-Bq6FeMr2.js";import"./reason-parts-YkHRL53g.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BT8uE3ku.js";import"./floating-BNEmHnI0.js";import"./check-DjZ69D-s.js";import"./chevron-down-DG6LN1B3.js";import"./button-3qej3w8g.js";import"./loader-circle-C1Kr90Z2.js";import"./sparkle-DdnGlwpy.js";import"./plus-RzjCoQue.js";import"./sparkles-spRHForm.js";import"./indicator-BWcrOu8w.js";import"./Button-DJewK78r.js";import"./useButton-CR1MAiBA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-l-1TLGTc.js";import"./ListboxSeparator-DdsIZLBP.js";import"./FloatingRootStore-DZcnCl8-.js";import"./useOpenChangeComplete-D1Jtw7Xz.js";import"./index-CBr4ytjA.js";import"./index-Dc6qZ_wj.js";import"./useAnimationFrame-DiudNHzI.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Do30a4Gy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DM0QuNKW.js";import"./with-selector-Buwrg5K6.js";import"./useTransitionStatus-CoTFTGoj.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DRMg7m6a.js";import"./getHighlightReason-DOzlUWfB.js";import"./getPseudoElementBounds-BjHb1VlB.js";import"./serializeValue-B8e3iXO-.js";import"./filter-19xe32QR.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BbVGPtXk.js";import"./DirectionContext-D1GEGLmD.js";import"./useTypeahead-BOqT2s9Z.js";import"./CompositeList-CzjNiKgg.js";import"./useCompositeListItem-Czkd5YAx.js";import"./inertValue-CkFsCWGA.js";import"./usePositioner-DlhPI6rv.js";import"./useAnchoredPopupScrollLock-DhF7MsaU.js";import"./useInitialLiveRegionTextMutation-CL6GwoLs.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
