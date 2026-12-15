import{j as o,r as d}from"./iframe-BEV99J4v.js";import{T as u}from"./index-CvKausHI.js";import{L as g}from"./label-CrbRdD3v.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-b8lluk9c.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-tvnBdITt.js";import"./x-m3_QrNao.js";import"./createLucideIcon-QzCWdexp.js";import"./useRender-DFqHCebk.js";import"./useRenderElement-Be_yXVG8.js";import"./search-C3-Ag-yH.js";import"./input-8nCkp-7G.js";import"./Input-BPCLy_2t.js";import"./useIsoLayoutEffect-BWe8hBau.js";import"./useTimeout-D2ONoCO9.js";import"./useOnMount-C2YY0QZ-.js";import"./useSetFieldFocused-mvFcTfYD.js";import"./useBaseUiId-DyqorJSx.js";import"./reason-parts-Ce9NYsGn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-oxRkNTMh.js";import"./floating-BNEmHnI0.js";import"./check-CXdtwAyf.js";import"./chevron-down-CRw8F3lt.js";import"./useControlled-DB9CvJjX.js";import"./ListboxSeparator-gwjVSQqH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-I3Lwb8Oo.js";import"./useOpenChangeComplete-Dlou8MnR.js";import"./index-hjlM5taA.js";import"./index-DBGqb66k.js";import"./useAnimationFrame-oxo6o4pR.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DUyLkQic.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DHm0A_DX.js";import"./with-selector-BzCzTQfG.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DOmbJiKg.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DL8V_dig.js";import"./getHighlightReason-CUQPProP.js";import"./getPseudoElementBounds-cFz6xPTr.js";import"./serializeValue-B8e3iXO-.js";import"./filter-D3gLnHvM.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-srZaoaO_.js";import"./DirectionContext-CHnL6KHd.js";import"./useTypeahead-Cspjl3Fv.js";import"./CompositeList-CZovprCc.js";import"./useCompositeListItem-B6PVcBfB.js";import"./useButton-D1fECkXq.js";import"./inertValue-OsdDr5n9.js";import"./usePositioner-DoUw1g4z.js";import"./useAnchoredPopupScrollLock-BhEK8slF.js";import"./useInitialLiveRegionTextMutation-CGqnFCer.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};const fe=["SelectAndCreate","SelectedTags","Empty","Borderless","Disabled"];export{s as Borderless,p as Disabled,m as Empty,i as SelectAndCreate,r as SelectedTags,fe as __namedExportsOrder,Te as default};
