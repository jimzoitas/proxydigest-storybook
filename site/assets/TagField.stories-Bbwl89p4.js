import{j as o,r as d}from"./iframe-DKlsR6XM.js";import{T as u}from"./index-DjPM5-ro.js";import{L as g}from"./label-B1QeYSxs.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-BwJqHRLU.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BGyalUbG.js";import"./x-CH3sB2za.js";import"./createLucideIcon-DBRTkUs4.js";import"./useRender-C5TRkSna.js";import"./useRenderElement-CLiMMVEF.js";import"./search-TF-5oO0f.js";import"./input-Croy9fTZ.js";import"./Input-BAF-go3k.js";import"./useIsoLayoutEffect-BnKAN8VM.js";import"./useTimeout-DPjM2lmj.js";import"./useOnMount-Blrq9ERs.js";import"./useSetFieldFocused-BbdpcXJa.js";import"./useBaseUiId-JUgFtSut.js";import"./reason-parts-B8-hUmJo.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-DMpA857U.js";import"./floating-BNEmHnI0.js";import"./check-BIWe_Eha.js";import"./chevron-down-Cqu_aLaE.js";import"./button-C13Mg8Sw.js";import"./loader-circle-DXHvHqKA.js";import"./sparkle-CD3s1-HR.js";import"./plus-BB-xpvGU.js";import"./sparkles-BA7bAgLh.js";import"./indicator-yQPdHgO2.js";import"./Button-jdQXFJnG.js";import"./useButton-BoQA8JIE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-UKjQJeGo.js";import"./ListboxSeparator-BGATJAzD.js";import"./FloatingRootStore-9Ka4LwmZ.js";import"./useOpenChangeComplete-COoYurnW.js";import"./index-GGqXh_l6.js";import"./index-348cnJUU.js";import"./useAnimationFrame-BrkQX-qO.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-kZoI-mY9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-WpFMeDJC.js";import"./with-selector-ZDleHz2A.js";import"./useTransitionStatus-Ccnanaop.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-C23J5UFp.js";import"./getHighlightReason-BYYhkdby.js";import"./getPseudoElementBounds-DtBnlvKm.js";import"./serializeValue-B8e3iXO-.js";import"./filter-C7_plDfw.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-eUM3wgI6.js";import"./DirectionContext-DYvfZaQG.js";import"./useTypeahead-BI_nWCPb.js";import"./CompositeList-D2FIdYmN.js";import"./useCompositeListItem-DwVNHKiE.js";import"./inertValue-bcI31tuJ.js";import"./usePositioner-Cqb-8d5-.js";import"./useAnchoredPopupScrollLock-CnQuglCw.js";import"./useInitialLiveRegionTextMutation-BYXWqM0a.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
