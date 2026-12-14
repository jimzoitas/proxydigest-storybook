import{j as o,r as d}from"./iframe-DPaEzrMo.js";import{T as u}from"./index-YjmsFSZp.js";import{L as g}from"./label-BdiVfNea.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CsDYhPaD.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-FtTlov59.js";import"./x-BuVdj57K.js";import"./createLucideIcon-BUKqAUcn.js";import"./useRender-BKBvUHTq.js";import"./useRenderElement-CzBTMrVL.js";import"./search-CWCS7e63.js";import"./input-BuOsKT1t.js";import"./Input-xjqnJlNx.js";import"./useIsoLayoutEffect-rhUGIzHj.js";import"./useTimeout-8HAifabT.js";import"./useOnMount-DD-hxsCY.js";import"./useSetFieldFocused-omHOk2Sp.js";import"./useBaseUiId-B_fGnev6.js";import"./reason-parts-D0OCKYtD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D8Fa4_kB.js";import"./floating-BNEmHnI0.js";import"./check-DYVDknI5.js";import"./chevron-down-CZkxWCSZ.js";import"./useControlled-Br8Ghq1M.js";import"./ListboxSeparator-z7goUzA3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CCrGa3Ey.js";import"./useOpenChangeComplete-CMFvBmYv.js";import"./index-CL9PZhoh.js";import"./index-DsHS2ARA.js";import"./useAnimationFrame-DW6jE8Sh.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-oKRsxdVM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-qmJ0LJS4.js";import"./with-selector-BxC2Qqwv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CEjBXVWN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-Bwbc20dV.js";import"./getHighlightReason-DgWh23US.js";import"./getPseudoElementBounds-4jOsKpT0.js";import"./serializeValue-B8e3iXO-.js";import"./filter-polOzQAo.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Dx9BWY_Q.js";import"./DirectionContext-BKURTUlF.js";import"./useTypeahead-vdo8CaHd.js";import"./CompositeList-DZtzXdXC.js";import"./useCompositeListItem-DLuNV0gu.js";import"./useButton-BcysyLJh.js";import"./inertValue-BrA86y3Z.js";import"./usePositioner-DWWCUSqB.js";import"./useAnchoredPopupScrollLock-B5SqZsGx.js";import"./useInitialLiveRegionTextMutation-D-QjWTAc.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Te={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
