import{j as o,r as d}from"./iframe-BpFKmz7z.js";import{T as u}from"./index-DySv2ffj.js";import{L as g}from"./label-BcLUqFvA.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-e2Fgzq7z.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Cwyvue4M.js";import"./x-BtUMLwYv.js";import"./createLucideIcon-BDbBdcHb.js";import"./useRender-Bjrjcuyc.js";import"./useRenderElement-BMpKdsTn.js";import"./search-Bm2KxJZv.js";import"./input-BNnyxHud.js";import"./Input-5I4eeKn2.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./useTimeout-Ck53_DJh.js";import"./useOnMount-Mi5DRSMw.js";import"./useSetFieldFocused-aPyELQ3q.js";import"./useBaseUiId-CBfEQRG-.js";import"./reason-parts-BymtMScj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-xSxq7zk2.js";import"./floating-BNEmHnI0.js";import"./check-DPBHXsiY.js";import"./chevron-down-DgCYgmX1.js";import"./useControlled-CCrBeDcV.js";import"./ListboxSeparator-BkTflvYQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-DSNKSLWH.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./useAnimationFrame-CvOhL4WE.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CA8wQtHp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DloStiAj.js";import"./with-selector-DasNG362.js";import"./useTransitionStatus-BbSL-QeV.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DYOmnyV6.js";import"./getHighlightReason-B1GN-gAi.js";import"./getPseudoElementBounds-CNVIyRTo.js";import"./serializeValue-B8e3iXO-.js";import"./filter-C5yVFNf4.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-TGPWbrjL.js";import"./DirectionContext-DSKI1vgP.js";import"./useTypeahead-h6hyJQaa.js";import"./CompositeList-gARvITnx.js";import"./useCompositeListItem-Dj5Bg2Uo.js";import"./useButton-WPJiEmu4.js";import"./inertValue-C2-LQu7N.js";import"./usePositioner-B7i3hDJU.js";import"./useAnchoredPopupScrollLock-DO46aT8q.js";import"./useInitialLiveRegionTextMutation-BuAJab3X.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
