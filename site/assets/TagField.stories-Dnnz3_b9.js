import{j as o,r as d}from"./iframe-DmT36txJ.js";import{T as u}from"./index-WGR8OuCS.js";import{L as g}from"./label-B_OcYE4D.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Dgv2sStP.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-B6xW1yH_.js";import"./x-BCMJtoJ1.js";import"./createLucideIcon-DA1k4Mg_.js";import"./useRender-DWoQ0tpy.js";import"./useRenderElement-BGiW4-44.js";import"./search-BS7C5do4.js";import"./input-eHBI33oJ.js";import"./Input-CEluKNKz.js";import"./useIsoLayoutEffect-DcF_A7ta.js";import"./useTimeout-CXWTuvPf.js";import"./useOnMount-DBiDATVR.js";import"./useSetFieldFocused-DrlMH-Qp.js";import"./useBaseUiId-324eSIC4.js";import"./reason-parts-CGY_89vY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BN4fhzSF.js";import"./floating-BNEmHnI0.js";import"./check-D2JdcczT.js";import"./chevron-down-BsG-CQJ5.js";import"./useControlled-DPIVdf48.js";import"./ListboxSeparator-780eO_Fb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CMivMYh8.js";import"./useOpenChangeComplete-BvGKX_5K.js";import"./index-huqZoExd.js";import"./index-BIJPiZvI.js";import"./useAnimationFrame-DOulkLTq.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CPCBxJd-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9xXMgxR.js";import"./with-selector-1yfeg8BW.js";import"./useTransitionStatus-Iuyue52Q.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Bok1gy6o.js";import"./getHighlightReason-TdTPzQMg.js";import"./getPseudoElementBounds-FvpW2Fxc.js";import"./serializeValue-B8e3iXO-.js";import"./filter-D5h0d3lD.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CpYV-QlR.js";import"./DirectionContext-afgOTGW3.js";import"./useTypeahead-DDoEsNQP.js";import"./CompositeList-C56VBb3E.js";import"./useCompositeListItem-DHfh1JjY.js";import"./useButton-OYxZZYKg.js";import"./inertValue-Cr0cyC5x.js";import"./usePositioner-DkU-izN-.js";import"./useAnchoredPopupScrollLock-BJOsa20z.js";import"./useInitialLiveRegionTextMutation-CLdBh5Tc.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
