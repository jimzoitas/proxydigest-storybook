import{j as o,r as d}from"./iframe-BCOvUPOl.js";import{T as u}from"./index-CA5vup9H.js";import{L as g}from"./label-CEz8me_C.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-C-KgSyKI.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Bvxu44wo.js";import"./x-CP0rXdUY.js";import"./createLucideIcon-DSRp39It.js";import"./useRender-B1h87hwA.js";import"./useRenderElement-D4mjL44Y.js";import"./search-C_XKEPkV.js";import"./input-CKGwJ081.js";import"./Input-BdlsUKcd.js";import"./useIsoLayoutEffect-BfeeZ0cz.js";import"./useTimeout-DnLln9hq.js";import"./useOnMount-DQ-4ceYv.js";import"./useSetFieldFocused-CM3A66CC.js";import"./useBaseUiId-GDb0csOU.js";import"./reason-parts-D2wh1ym1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-OfWcxJeF.js";import"./floating-BNEmHnI0.js";import"./check-BTjvPWuW.js";import"./chevron-down-DEQ83j-b.js";import"./useControlled-B_gp5-_e.js";import"./ListboxSeparator-DP1o1I7x.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-ZsRmaBrF.js";import"./useOpenChangeComplete-CuKiJsiB.js";import"./index-HMjhDYT-.js";import"./index-Kd67dJ_k.js";import"./useAnimationFrame-BzniOIrg.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-hRAimSMX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CVN2T5VX.js";import"./with-selector-Cmy6GW9-.js";import"./useTransitionStatus-CndqyST6.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Dqk9hudp.js";import"./getHighlightReason-BF9r0DPl.js";import"./getPseudoElementBounds-CMYgGh-Q.js";import"./serializeValue-B8e3iXO-.js";import"./filter-72MTxAx7.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-qLOkdt5g.js";import"./DirectionContext-C-jqksko.js";import"./useTypeahead-CfvqLdzM.js";import"./CompositeList-qVwAY8dS.js";import"./useCompositeListItem-DTWsQI9f.js";import"./useButton-ZppoeupD.js";import"./inertValue-E96W_XNT.js";import"./usePositioner-BZXEpORW.js";import"./useAnchoredPopupScrollLock-DCxz05Tu.js";import"./useInitialLiveRegionTextMutation-CULEqJKO.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
