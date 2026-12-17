import{j as o,r as d}from"./iframe-kaZhZ5kv.js";import{T as u}from"./index-DmXg7VSo.js";import{L as g}from"./label-CxOb_nRw.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DO6NiLT8.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-5SB-Q5PB.js";import"./x-ObXBXy1s.js";import"./createLucideIcon-DVygHP9j.js";import"./useRender-B8p5yt7V.js";import"./useRenderElement-CSKvWshP.js";import"./search-CP_MKB0W.js";import"./input-DYAi-NF2.js";import"./Input-BGB1xG06.js";import"./useIsoLayoutEffect-0aoN1t2m.js";import"./useTimeout-B_Q0RS63.js";import"./useOnMount-D5XuR2U_.js";import"./useSetFieldFocused-Cvp_oTS-.js";import"./useBaseUiId-DrzR6nNk.js";import"./reason-parts-Cm2WIaOq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CNQ9MUsP.js";import"./floating-BNEmHnI0.js";import"./check-BfLn9z0E.js";import"./chevron-down-BfdS_nPo.js";import"./useControlled-rBQP8T81.js";import"./ListboxSeparator-XY2-MzLs.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BeKZlcvr.js";import"./useOpenChangeComplete-CZ6CLb8K.js";import"./index-BlLHzIUY.js";import"./index-DY7IXam_.js";import"./useAnimationFrame-DQgg7rGz.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Cmes05aP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B0dbtYlY.js";import"./with-selector-DAT0GCuc.js";import"./useTransitionStatus-C45S3bye.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-BA5wy_DM.js";import"./getHighlightReason-De6p7uQL.js";import"./getPseudoElementBounds-gYFrx39j.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CkLoDpND.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-ClX69CMY.js";import"./DirectionContext-CC6y-viV.js";import"./useTypeahead-I15HqbJ8.js";import"./CompositeList-BDtKgTYV.js";import"./useCompositeListItem-zVU09y-E.js";import"./useButton-YAJ49N8-.js";import"./inertValue-BadOCdgS.js";import"./usePositioner-CSieijFO.js";import"./useAnchoredPopupScrollLock-fLUprwce.js";import"./useInitialLiveRegionTextMutation-DAV-blth.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
