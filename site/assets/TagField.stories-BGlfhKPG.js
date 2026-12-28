import{j as o,r as d}from"./iframe-9vHCk13H.js";import{T as u}from"./index-vki1PZDX.js";import{L as g}from"./label-BM4jWNAx.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-lRLyFJku.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-JhUy5nSp.js";import"./x-DgS6NQbI.js";import"./createLucideIcon-A_HrEFZl.js";import"./useRender-CDvbVw0Z.js";import"./useRenderElement-CEoqrs7D.js";import"./search-D2ZBNR-q.js";import"./input-CMdiJ141.js";import"./Input-B4UE9x3X.js";import"./useIsoLayoutEffect-CQrBOO-Q.js";import"./useTimeout-DAEBCcX4.js";import"./useOnMount-CajhSXcq.js";import"./useSetFieldFocused-B8oNLkpy.js";import"./useBaseUiId-D55QBif9.js";import"./reason-parts-B1ItN28o.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CPcEdqBt.js";import"./floating-BNEmHnI0.js";import"./check-hhJsmQx9.js";import"./chevron-down-EgWLvpah.js";import"./button-UKZhl8pt.js";import"./loader-circle-C_AGyRu2.js";import"./sparkle-DHEkwD2l.js";import"./plus-DSWJOngO.js";import"./sparkles-BTXXl4TI.js";import"./indicator-BXfAk_Up.js";import"./Button-Dvbs-xJ0.js";import"./useButton-E6VPrajO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-DoF6pZFz.js";import"./ListboxSeparator-CrdSP5jl.js";import"./FloatingRootStore-Dc7dV7XM.js";import"./useOpenChangeComplete-CwmywebT.js";import"./index-CGT1Q1B9.js";import"./index-By3fwoPL.js";import"./useAnimationFrame-DWeSlrue.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore--AQB8Cjh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B3ojhhau.js";import"./with-selector-BUdXvU-T.js";import"./useTransitionStatus-lrg2kPqL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DOs59A7I.js";import"./getHighlightReason-D9aN2UXf.js";import"./getPseudoElementBounds-L-PdKoI6.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DyXTH5yH.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CxGPxqUU.js";import"./DirectionContext-C9my5kYy.js";import"./useTypeahead-BYOlqBVy.js";import"./CompositeList-_fiyPrl8.js";import"./useCompositeListItem-WyDLOvkd.js";import"./inertValue-Bpexw030.js";import"./usePositioner-OW3Ekg1f.js";import"./useAnchoredPopupScrollLock-DqMKukz3.js";import"./useInitialLiveRegionTextMutation-C4P7mSCv.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
