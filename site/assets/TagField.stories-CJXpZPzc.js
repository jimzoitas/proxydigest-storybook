import{j as o,r as d}from"./iframe-XxF9dt-U.js";import{T as u}from"./index-C89vuixY.js";import{L as g}from"./label-CHAEWlXw.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-C9mHEe-5.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BdCZCq76.js";import"./x-BIlvRRgG.js";import"./createLucideIcon-CJOPoxbb.js";import"./useRender-ICZryJYN.js";import"./useRenderElement-BpZaHMlo.js";import"./search-Cjt-ysEb.js";import"./input-C44bZHIW.js";import"./Input-zOZuIat8.js";import"./useIsoLayoutEffect-C9hI8q6D.js";import"./useTimeout-S7T4Hso9.js";import"./useOnMount-CNC2t8lt.js";import"./useSetFieldFocused-DVWvwep3.js";import"./useBaseUiId-e8JRI_Ie.js";import"./reason-parts-DHLvyp9G.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CyWjYTC8.js";import"./floating-BNEmHnI0.js";import"./check-DvMuDxo_.js";import"./chevron-down-Cwr1Uyn3.js";import"./button-BesubXzC.js";import"./loader-circle-CGsCx9vp.js";import"./sparkle-rAcu18Ge.js";import"./plus-CzcW7xJK.js";import"./sparkles-D6tpFVjo.js";import"./indicator-BK8Px2FV.js";import"./Button-BE4aXHh3.js";import"./useButton-eDY9yGZj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useControlled-D73q1_Pk.js";import"./ListboxSeparator-hHfVaLhC.js";import"./FloatingRootStore-C2nwFtV8.js";import"./useOpenChangeComplete-Bntxk6g_.js";import"./index-DQFL-ofj.js";import"./index-i0oDW5Fb.js";import"./useAnimationFrame-BXLZTBJy.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CCeoLRuS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Cg7VvDri.js";import"./with-selector-BIhIWiBv.js";import"./useTransitionStatus-DjaGd8wN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-B4eak_Um.js";import"./getHighlightReason-D4HlIiNA.js";import"./getPseudoElementBounds-DzrotrMJ.js";import"./serializeValue-B8e3iXO-.js";import"./filter-B8COo2Pq.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Cp0ay4zm.js";import"./DirectionContext-CZz6ZfO6.js";import"./useTypeahead-ByXTXaDm.js";import"./CompositeList-J8kb8GgO.js";import"./useCompositeListItem-CkWfwYrN.js";import"./inertValue-DuLESTUs.js";import"./usePositioner-Cuq9Ihmb.js";import"./useAnchoredPopupScrollLock-DwLcaka1.js";import"./useInitialLiveRegionTextMutation-DjCM5Ob-.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const je={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
