import{j as o,r as d}from"./iframe-C9X2rscR.js";import{T as u}from"./index-B11FYvhL.js";import{L as g}from"./label-D04oWrR0.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-mcTtoJa7.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-C3ErGo-x.js";import"./x-DX35tw06.js";import"./createLucideIcon-DcyWcAAE.js";import"./useRender-CT2J83i_.js";import"./useRenderElement-BF1zfwAb.js";import"./search-DAphqM4o.js";import"./input-upFWNWrY.js";import"./Input-C_3b0DVT.js";import"./useIsoLayoutEffect-BCaNLONu.js";import"./useTimeout-DYneosaP.js";import"./useOnMount-BiU4gdj1.js";import"./useSetFieldFocused-d9ppbI6g.js";import"./useBaseUiId-CaaBanrM.js";import"./reason-parts-DMWqSN9D.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-By-tcXQY.js";import"./floating-BNEmHnI0.js";import"./check-CmngqARK.js";import"./chevron-down-UJwWPucJ.js";import"./button-DQTiNWeJ.js";import"./loader-circle-DahMtjSj.js";import"./sparkle-3Vt41IHK.js";import"./plus-DuIFiJBr.js";import"./sparkles-Ul50C90g.js";import"./indicator-D9ksy_cW.js";import"./Button-25jaFS2X.js";import"./useButton-B4Ehj8gX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-DWVCmhdN.js";import"./ListboxSeparator-Dmy8ghQ5.js";import"./FloatingRootStore-QpSR1wqQ.js";import"./useOpenChangeComplete-BVy9QO2z.js";import"./index-rqKAmDQC.js";import"./index-B5BZtPXg.js";import"./useAnimationFrame-ByqeIwlU.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Ds1B4rqE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C3QiaH1K.js";import"./with-selector-B8Dkk0Cf.js";import"./useTransitionStatus-DSUSpoRc.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BBHwHjBc.js";import"./getHighlightReason-2KGsZ5zC.js";import"./getPseudoElementBounds-PM6CGdBG.js";import"./serializeValue-B8e3iXO-.js";import"./filter-3v_UVmKN.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-C3Au6N_Y.js";import"./DirectionContext-gMVQnqdx.js";import"./useTypeahead-DW3dtWk2.js";import"./CompositeList-jRvvzMAq.js";import"./useCompositeListItem-DEH9lsgY.js";import"./inertValue-CFa0BrIc.js";import"./usePositioner-D3dCigVI.js";import"./useAnchoredPopupScrollLock-BSOrfz2L.js";import"./useInitialLiveRegionTextMutation-LAz4CmkD.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
