import{j as o,r as d}from"./iframe-D6k73QMm.js";import{T as u}from"./index-CiQGj_0Z.js";import{L as g}from"./label-DuJdSmic.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-ByIfmtsx.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DawTSKyM.js";import"./x-D9dUdEcc.js";import"./createLucideIcon-52Hc16Tq.js";import"./useRender-Lj5gCJuO.js";import"./useRenderElement-DLWMr79r.js";import"./search-BQsaxK_c.js";import"./input-DK594Y17.js";import"./Input-C-cZMT97.js";import"./useIsoLayoutEffect-8VCqzGXI.js";import"./useTimeout-6_PgqXpK.js";import"./useOnMount-DgOuQNCk.js";import"./useSetFieldFocused-CBKneqea.js";import"./useBaseUiId-CwyRumm4.js";import"./reason-parts-DWHT1-1V.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BCK7ajwh.js";import"./floating-BNEmHnI0.js";import"./check-BF2et5oU.js";import"./chevron-down-CC6gMy8C.js";import"./useControlled-VIzdiTlS.js";import"./ListboxSeparator-BMV2BOb-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BYoLQQJX.js";import"./useOpenChangeComplete-Fn1d6fBb.js";import"./index-DfV0GzNF.js";import"./index-CRaZcbcB.js";import"./useAnimationFrame-BfsboZNv.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DtOnUjMs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B4KGj2P0.js";import"./with-selector-Df0JNg6p.js";import"./useTransitionStatus-C7fwhdXF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CaeD96w0.js";import"./getHighlightReason-JuYoHpk9.js";import"./getPseudoElementBounds-Fi_98rH3.js";import"./serializeValue-B8e3iXO-.js";import"./filter-sfuOrCRf.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-FeVgB573.js";import"./DirectionContext-5djFap7b.js";import"./useTypeahead-BVVa1uFS.js";import"./CompositeList-DneV_9l1.js";import"./useCompositeListItem-CxBtS9Xy.js";import"./useButton-Bd7_r3dI.js";import"./inertValue-CtMJa9AT.js";import"./usePositioner-TgvubrMy.js";import"./useAnchoredPopupScrollLock-Bdw3rxd9.js";import"./useInitialLiveRegionTextMutation-DswuYQR0.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
