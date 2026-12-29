import{j as o,r as d}from"./iframe-CNVk05ev.js";import{T as u}from"./index-tV74ejuC.js";import{L as g}from"./label-DfDKoyS8.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-C7g2kDtk.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-C-TG1NkY.js";import"./x-B6MDocRq.js";import"./createLucideIcon-CymEKIZ2.js";import"./useRender-xI2v_R8i.js";import"./useRenderElement-C3oiV3Lt.js";import"./search-C8kwedUP.js";import"./input-D71lpYlo.js";import"./Input-a0HN718j.js";import"./useIsoLayoutEffect-DncXQ2c0.js";import"./useTimeout-BcjLjXEA.js";import"./useOnMount-08PxQn4d.js";import"./useSetFieldFocused-DL1uBIzz.js";import"./useBaseUiId-BdZS57dr.js";import"./reason-parts-DCvkCt1e.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-vg2kxIjn.js";import"./floating-BNEmHnI0.js";import"./check-Bqil1n4W.js";import"./chevron-down-mw3CESGI.js";import"./button-B_NdX71Q.js";import"./loader-circle-BFAtghjj.js";import"./sparkle-bcJYWExz.js";import"./plus-CKokHwo8.js";import"./sparkles-CNhjcDoN.js";import"./indicator-D44-1H8L.js";import"./Button-CPlIArzV.js";import"./useButton-RLglVp_8.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-CXT6rpPu.js";import"./ListboxSeparator-iZNcNUmv.js";import"./FloatingRootStore-DvfUgXI-.js";import"./useOpenChangeComplete-Dxh-pxEK.js";import"./index-asGjuM_1.js";import"./index-BrbJGfxj.js";import"./useAnimationFrame-DYt4eGUt.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-JaBLiq9S.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CFjLpPjq.js";import"./with-selector-DUF-7SYK.js";import"./useTransitionStatus-B-Br6Ix3.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DCQrAozy.js";import"./getHighlightReason-DOeaJwoa.js";import"./getPseudoElementBounds-DLwnjkh3.js";import"./serializeValue-B8e3iXO-.js";import"./filter-HJBhrGZl.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-XFdzyOwu.js";import"./DirectionContext-Chvrk3Jq.js";import"./useTypeahead-B_0YETB1.js";import"./CompositeList-D5PPpe1G.js";import"./useCompositeListItem-QmL-aKgT.js";import"./inertValue-BDqJrDqD.js";import"./usePositioner-BowM8dF1.js";import"./useAnchoredPopupScrollLock-BQsNgZjX.js";import"./useInitialLiveRegionTextMutation-43K0DUQJ.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
