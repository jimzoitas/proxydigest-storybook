import{j as o,r as d}from"./iframe-CW8N-ZDm.js";import{T as u}from"./index-C5YcuyXO.js";import{L as g}from"./label-CqXNerN-.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BClMo2xb.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-CjdqKhbP.js";import"./x-DkFJ1CPL.js";import"./createLucideIcon-DDD8KkRr.js";import"./useRender-1NdiA3-x.js";import"./useRenderElement-BJKRzlYf.js";import"./search-BJkFb1vL.js";import"./input-TG65f052.js";import"./Input-C2DvGM9z.js";import"./useIsoLayoutEffect-CR0RURkk.js";import"./useTimeout-DXq4-qQ9.js";import"./useOnMount-C6NUBQeL.js";import"./useSetFieldFocused-BvsJ1p_s.js";import"./useBaseUiId-wGG5l8Ls.js";import"./reason-parts-Cg-S9_s3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-B3VxAVkT.js";import"./floating-BNEmHnI0.js";import"./check-Dhs-2EiB.js";import"./chevron-down-BMdPNhNC.js";import"./useControlled-DEu62Bkw.js";import"./ListboxSeparator-C5J3_Cpn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-COmg76_y.js";import"./useOpenChangeComplete-Pw57b6t0.js";import"./index-CXoLH3X3.js";import"./index-D7x_xPnY.js";import"./useAnimationFrame-Dky7cEq1.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-C-A2caCO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Ge6leiZY.js";import"./with-selector-C95GG46C.js";import"./useTransitionStatus-BXIBLmGE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DaIpz7dg.js";import"./getHighlightReason-DFA_7CKz.js";import"./getPseudoElementBounds-BQ3wBE3s.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CU7WeX1D.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Cv3tsY4x.js";import"./DirectionContext-D35RZei5.js";import"./useTypeahead-CxcXOhPC.js";import"./CompositeList-BLuupnBu.js";import"./useCompositeListItem-Td_M91aD.js";import"./useButton-D5jCTVYw.js";import"./inertValue-Cd50due_.js";import"./usePositioner-7Qf8HLZb.js";import"./useAnchoredPopupScrollLock-BK_ROZhS.js";import"./useInitialLiveRegionTextMutation-CCWu00N8.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
