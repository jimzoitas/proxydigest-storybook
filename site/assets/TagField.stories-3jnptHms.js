import{j as o,r as d}from"./iframe-BmByrr4k.js";import{T as u}from"./index-TBBxQqjn.js";import{L as g}from"./label-BGmIBckI.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-C91Ne9Lw.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Pl_-eJTv.js";import"./x-CXTWtnTb.js";import"./createLucideIcon-BQUw3Uu4.js";import"./useRender-C8ubuo-j.js";import"./useRenderElement-CfYZvgoT.js";import"./search-CjkSyNO8.js";import"./input-C1awAn7Q.js";import"./Input-DD0fP2hm.js";import"./useIsoLayoutEffect-y9zYCbI9.js";import"./useTimeout-DQdmNlAx.js";import"./useOnMount-YcWfIKnH.js";import"./useSetFieldFocused-BHmC5-LJ.js";import"./useBaseUiId-jbywS4kT.js";import"./reason-parts-BifPFf0I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D7Iobklf.js";import"./floating-BNEmHnI0.js";import"./check-CfdZ-wkW.js";import"./chevron-down-DhyTJcl-.js";import"./useControlled-CSDMzOHY.js";import"./ListboxSeparator-1GhQyvVz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Fm0xhTKI.js";import"./useOpenChangeComplete-BcmCRlcX.js";import"./index-DmV6dYil.js";import"./index-CwVL2OWv.js";import"./useAnimationFrame-BZ3rQzxo.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-_Syk8YGd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DNqVLOCM.js";import"./with-selector-BKTtyo5F.js";import"./useTransitionStatus-HDGJAzXy.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-C9YDvKq3.js";import"./getHighlightReason-CrUWAV1D.js";import"./getPseudoElementBounds-tOmcMYww.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BwYX-3FV.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Buxdimoz.js";import"./DirectionContext-D1rFwH0B.js";import"./useTypeahead-Bx9vbgZ1.js";import"./CompositeList-BeyQfYhf.js";import"./useCompositeListItem-CDS4PSal.js";import"./useButton-DROOd3Sf.js";import"./inertValue-DQ36W6ew.js";import"./usePositioner-viivgkqg.js";import"./useAnchoredPopupScrollLock-ptlUjc82.js";import"./useInitialLiveRegionTextMutation-VRr-AAtm.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
