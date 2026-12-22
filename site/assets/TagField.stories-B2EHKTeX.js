import{j as o,r as d}from"./iframe-C9kyDLak.js";import{T as u}from"./index-BFs8Ysn1.js";import{L as g}from"./label-aVCvC9xG.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DbpSTmcu.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Bt36ETva.js";import"./x-BliQdbMT.js";import"./createLucideIcon-BILgxSsM.js";import"./useRender-CmXNS3QQ.js";import"./useRenderElement-BV_AmwIZ.js";import"./search-DtJEgoG1.js";import"./input-CDHP1pL_.js";import"./Input-RqC7Veft.js";import"./useIsoLayoutEffect-BRJ0hqLr.js";import"./useTimeout-UlYdhenw.js";import"./useOnMount-C6c1ulyM.js";import"./useSetFieldFocused-Cstv9Z8j.js";import"./useBaseUiId-8DMnT8Xl.js";import"./reason-parts-wLgSaeYG.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-SpsJ_4E-.js";import"./floating-BNEmHnI0.js";import"./check-DUQEEa3X.js";import"./chevron-down-CJ6GU29a.js";import"./useControlled-Cz2-l14n.js";import"./ListboxSeparator-4rYNVjvd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Dpaq3YOZ.js";import"./useOpenChangeComplete-BQMJpK2g.js";import"./index-DocPYfrI.js";import"./index-BJjGHOi-.js";import"./useAnimationFrame-F7KqrRKg.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CelJSSQw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-IuvzVBar.js";import"./with-selector--gA9x6SI.js";import"./useTransitionStatus-cpNJ4szW.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Boe7ZaRZ.js";import"./getHighlightReason-3lsMh1nh.js";import"./getPseudoElementBounds-BPRCkH4Q.js";import"./serializeValue-B8e3iXO-.js";import"./filter-Blq97NI0.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-1l4PYFNY.js";import"./DirectionContext-DpBnrGfh.js";import"./useTypeahead-D5qTUUb0.js";import"./CompositeList-BHTb_unV.js";import"./useCompositeListItem-D9fwf8H6.js";import"./useButton-CxKxErws.js";import"./inertValue-DU7XpTPs.js";import"./usePositioner-DjPWyEAe.js";import"./useAnchoredPopupScrollLock-DyNFOU0x.js";import"./useInitialLiveRegionTextMutation-B8F-V90A.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
