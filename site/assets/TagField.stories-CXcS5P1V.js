import{j as o,r as d}from"./iframe-K1R4CZVx.js";import{T as u}from"./index-90VmzAUl.js";import{L as g}from"./label-aa9XuFoS.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-9pyqDfp1.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-rnxUY154.js";import"./x-zBVZhFMx.js";import"./createLucideIcon-DRdgpoQP.js";import"./useRender-D6xiNMxE.js";import"./useRenderElement-BopUc8DD.js";import"./search-BJLFySwG.js";import"./input-B_spoXbP.js";import"./Input-DDPGtl8Y.js";import"./useIsoLayoutEffect-Ui0tavza.js";import"./useTimeout-BP4C7i29.js";import"./useOnMount-BUqiGc4H.js";import"./useSetFieldFocused-CjlYDFNE.js";import"./useBaseUiId-D75qQ82V.js";import"./reason-parts-D8LWbB_E.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BcrdzY64.js";import"./floating-BNEmHnI0.js";import"./check-DI-BZSO8.js";import"./chevron-down-BJ-pexiZ.js";import"./button-Ch3YhtWe.js";import"./loader-circle-S_WldxT7.js";import"./sparkle-CfTX2R0T.js";import"./plus-B_eMTu8w.js";import"./sparkles-BCRP0k4V.js";import"./indicator-C0zDjy0c.js";import"./Button-C7d2TF4Z.js";import"./useButton-BPGCWeRx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-0FZp_6kT.js";import"./ListboxSeparator-DrCGZ3bg.js";import"./FloatingRootStore-BO5FXFvi.js";import"./useOpenChangeComplete-C4KXyQrK.js";import"./index-CT-DsFpN.js";import"./index-BoTPHO1j.js";import"./useAnimationFrame-D2IQmd1c.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-s7IYDL4T.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B1o38HnF.js";import"./with-selector-DoKHu1VW.js";import"./useTransitionStatus-DRYyZ2Ur.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Dxr83XH1.js";import"./getHighlightReason-2_gJvQnE.js";import"./getPseudoElementBounds-N28VFh8U.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CXp49e3D.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-B0GAi7Zl.js";import"./DirectionContext-DqzhWl7E.js";import"./useTypeahead-CNpiXIOI.js";import"./CompositeList-DW5fDfls.js";import"./useCompositeListItem-DConrr6K.js";import"./inertValue-3rF6Ztgn.js";import"./usePositioner-CzVWhKvX.js";import"./useAnchoredPopupScrollLock-Dy5AfkCK.js";import"./useInitialLiveRegionTextMutation-Q0r3xft0.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
