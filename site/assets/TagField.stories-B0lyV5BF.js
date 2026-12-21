import{j as o,r as d}from"./iframe-AF4kJqu_.js";import{T as u}from"./index-DETbrrf9.js";import{L as g}from"./label-DEYHPhOq.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Dommhvt2.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-1i2qpNmL.js";import"./x-DcNM-84_.js";import"./createLucideIcon-7ofEo0Wx.js";import"./useRender-tzuM8g60.js";import"./useRenderElement-CePFMshw.js";import"./search-Bx__0Gs3.js";import"./input-BNFy2exz.js";import"./Input-NjaEPvCg.js";import"./useIsoLayoutEffect-DQ0nsoyW.js";import"./useTimeout-cIPUXDOr.js";import"./useOnMount-BozFzCOn.js";import"./useSetFieldFocused-r6g2nYHp.js";import"./useBaseUiId-D0trDaS2.js";import"./reason-parts-DrmVkHel.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D2tqD1QZ.js";import"./floating-BNEmHnI0.js";import"./check-tb1J-awb.js";import"./chevron-down-Cvp3LcN9.js";import"./useControlled-D4aOkrKb.js";import"./ListboxSeparator-LyVuUUPx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-D4bN_sdW.js";import"./useOpenChangeComplete-BRS0_6A_.js";import"./index-C6pATyET.js";import"./index-DgB5QacE.js";import"./useAnimationFrame-Dok3afgw.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DTJ276Gr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CuqZce6E.js";import"./with-selector-CliHaLhg.js";import"./useTransitionStatus-B3tct9_w.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BmRHuvwe.js";import"./getHighlightReason-DWwHlFsI.js";import"./getPseudoElementBounds-DWVGSpQd.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B8a5LU9z.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Ck5cYTnX.js";import"./DirectionContext-BZ2gYeFV.js";import"./useTypeahead-BM0wiChu.js";import"./CompositeList-RW2QXq7U.js";import"./useCompositeListItem-BXcbchSc.js";import"./useButton-CdyLbwzB.js";import"./inertValue-DzAA6vhM.js";import"./usePositioner-BRadm5rf.js";import"./useAnchoredPopupScrollLock-D7QI2a96.js";import"./useInitialLiveRegionTextMutation-D2y2VebB.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
