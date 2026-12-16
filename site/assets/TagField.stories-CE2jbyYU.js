import{j as o,r as d}from"./iframe-BYpAoB9D.js";import{T as u}from"./index-BYmReX7t.js";import{L as g}from"./label-BLF7xdn6.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DrddrA12.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-lLdvAzPe.js";import"./x-oyyJF-lw.js";import"./createLucideIcon-CMvDxk2H.js";import"./useRender-Dd6tTl_H.js";import"./useRenderElement-GpeqIV8F.js";import"./search-D59EBx6b.js";import"./input-BOTe5zFr.js";import"./Input-Bjljaftq.js";import"./useIsoLayoutEffect-BgAPoJvs.js";import"./useTimeout-BPuS_Jw8.js";import"./useOnMount-D-0M1rid.js";import"./useSetFieldFocused-BSsp_F6m.js";import"./useBaseUiId-BGvFe0E5.js";import"./reason-parts-Bh8lrvnU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BiZbaImI.js";import"./floating-BNEmHnI0.js";import"./check-2j4T2NeR.js";import"./chevron-down-BXd6jel1.js";import"./useControlled-YbCs8Dlr.js";import"./ListboxSeparator-Cl7iy1Ry.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-B9jB5erW.js";import"./useOpenChangeComplete-D6qufJF8.js";import"./index-D8IHKqZS.js";import"./index-B6Y45I1G.js";import"./useAnimationFrame-DNqlo5CN.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-mhlZQ2k5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BrWcsBHw.js";import"./with-selector-DDN2ZIsQ.js";import"./useTransitionStatus-DDpov-BE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DIUZOM9e.js";import"./getHighlightReason-B7vIiZEy.js";import"./getPseudoElementBounds-DQYEgo9s.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CFapl10N.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-CC_KUCIM.js";import"./DirectionContext-Bt79W3cO.js";import"./useTypeahead-BN-byAH4.js";import"./CompositeList-Bdr6PP7m.js";import"./useCompositeListItem-C2AZfixZ.js";import"./useButton-CHKdSRLE.js";import"./inertValue-BaW1TAh7.js";import"./usePositioner-BWLEuXhN.js";import"./useAnchoredPopupScrollLock-DRYgCJiO.js";import"./useInitialLiveRegionTextMutation-EXXGgB-5.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
