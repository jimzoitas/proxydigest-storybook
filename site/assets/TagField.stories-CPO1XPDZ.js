import{j as o,r as d}from"./iframe-473M46_c.js";import{T as u}from"./index-BU0rv9WP.js";import{L as g}from"./label-BIWf2GNA.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CQkSiVMK.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DpcNfM18.js";import"./x-CA17qf83.js";import"./createLucideIcon-BWvRca_2.js";import"./useRender-DC6iiNmO.js";import"./useRenderElement-D6w3pe3F.js";import"./search-Bd1S3wKL.js";import"./input-CeF4uxuN.js";import"./Input-DfxYdzq3.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./useTimeout-D-xbTA-D.js";import"./useOnMount-qTRCISn7.js";import"./useSetFieldFocused-BLPJbTDe.js";import"./useBaseUiId-CHsVR87L.js";import"./reason-parts-Dn-mUsUm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DupmZjRG.js";import"./floating-BNEmHnI0.js";import"./check-Dg74OEmH.js";import"./chevron-down-Bi-156tg.js";import"./useControlled-DyTO4puS.js";import"./ListboxSeparator-CkHTWlBz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-D9UYe6p-.js";import"./useOpenChangeComplete-Codd9COy.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CNlkUu0G.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DS7V8_rc.js";import"./with-selector-CF55ebrP.js";import"./useTransitionStatus-D7q-qPXt.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BTqmrD4b.js";import"./getHighlightReason-MLJknvHh.js";import"./getPseudoElementBounds-DlrYHAH5.js";import"./serializeValue-B8e3iXO-.js";import"./filter-C9rfY8G2.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Boz992ES.js";import"./DirectionContext-CHLIBynv.js";import"./useTypeahead-CYsPA1D6.js";import"./CompositeList-DEkK2kMp.js";import"./useCompositeListItem-DgMvfa-a.js";import"./useButton-C20_KlVT.js";import"./inertValue-YXvUB7SR.js";import"./usePositioner-CGBDuagx.js";import"./useAnchoredPopupScrollLock-V8ExjVhd.js";import"./useInitialLiveRegionTextMutation-Dhn6YzTx.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
