import{j as o,r as d}from"./iframe-DS38tlwA.js";import{T as u}from"./index-CXmfuXX_.js";import{L as g}from"./label-BPGBhtE3.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CL-VtOJy.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-bFNwo_UQ.js";import"./x-DomQn2ce.js";import"./createLucideIcon-B5f6it8c.js";import"./useRender-CqMLDYTE.js";import"./useRenderElement-DhT0WgEh.js";import"./search-BDJrS-oB.js";import"./input-KLvw-0bB.js";import"./Input-CV9012as.js";import"./useIsoLayoutEffect-D3-usqtk.js";import"./useTimeout-Dzw9xdNq.js";import"./useOnMount-Dd8B6dOM.js";import"./useSetFieldFocused-B4reVj6B.js";import"./useBaseUiId-CU9BbGyA.js";import"./reason-parts-8kWFBmGR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BPYmcgnx.js";import"./floating-BNEmHnI0.js";import"./check-DBKwjzsb.js";import"./chevron-down-BP4c6Pew.js";import"./useControlled-CYCshRkf.js";import"./ListboxSeparator-LPWKhHxd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DWTq_RwN.js";import"./useOpenChangeComplete-BH5pI6rK.js";import"./index-woNNJcVp.js";import"./index-BVyozNeY.js";import"./useAnimationFrame-BboKuPlh.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-wVlTanvr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-nnyMRiJU.js";import"./with-selector-qgj8eU0E.js";import"./useTransitionStatus-CPuZAShk.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BtW20yCi.js";import"./getHighlightReason-Ct3HA5sY.js";import"./getPseudoElementBounds-DCPRjRZt.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B-IoRhRw.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BSeWQXSH.js";import"./DirectionContext-C3_Dp3lr.js";import"./useTypeahead-YIfv7z9z.js";import"./CompositeList-DGwT3WSt.js";import"./useCompositeListItem-CQX1mgg0.js";import"./useButton-92HJYP5o.js";import"./inertValue-BXKuiUe0.js";import"./usePositioner-NEsAVv8F.js";import"./useAnchoredPopupScrollLock-BJSbU3Qn.js";import"./useInitialLiveRegionTextMutation-DJVXggMT.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
