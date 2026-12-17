import{j as o,r as d}from"./iframe-DSnPVfSx.js";import{T as u}from"./index-DdVZz3dt.js";import{L as g}from"./label-CtzywLnz.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DI7IBmGc.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BWRw5NNt.js";import"./x-D0Zq3qNB.js";import"./createLucideIcon-K5xw-vBV.js";import"./useRender-C38QX5WF.js";import"./useRenderElement-CfUyKnMf.js";import"./search-CNb9y6K-.js";import"./input-DapvbJIY.js";import"./Input-DUpF9FkS.js";import"./useIsoLayoutEffect-B1J1KsVg.js";import"./useTimeout-jwrGuEg9.js";import"./useOnMount-BD1KVWtN.js";import"./useSetFieldFocused-DboElUsC.js";import"./useBaseUiId-Cune00ej.js";import"./reason-parts-C6ZAbonZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-TKkqpPbq.js";import"./floating-BNEmHnI0.js";import"./check-DtHKXZeD.js";import"./chevron-down-BAU4qxnS.js";import"./useControlled-BtSonlQt.js";import"./ListboxSeparator-C7KP7Q5y.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Diftpc_2.js";import"./useOpenChangeComplete-CUdeVdYZ.js";import"./index-BnewqLZZ.js";import"./index-C4LTS2Oy.js";import"./useAnimationFrame-B8sCKFDK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CK69uc7a.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-W6EpYtBJ.js";import"./with-selector-CuRSG7jS.js";import"./useTransitionStatus-B7dI_SmZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DxTJ0yI-.js";import"./getHighlightReason-rn4Ipwt6.js";import"./getPseudoElementBounds-BD6FBRiL.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B3iTNLxH.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-C89dP72C.js";import"./DirectionContext-DAt24B8w.js";import"./useTypeahead-BAQsg0Xd.js";import"./CompositeList-BVYf2leB.js";import"./useCompositeListItem-5p0FazMz.js";import"./useButton-4l6fYCz0.js";import"./inertValue-B4CLku-J.js";import"./usePositioner-De1NcAfQ.js";import"./useAnchoredPopupScrollLock-Cx7tKkS1.js";import"./useInitialLiveRegionTextMutation-GM36RRq0.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
