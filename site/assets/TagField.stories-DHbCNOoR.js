import{j as o,r as d}from"./iframe-DQPk_lkD.js";import{T as u}from"./index-rWWbBjbl.js";import{L as g}from"./label-WUafQwnv.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-Bop0GqzA.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-MvsuhchF.js";import"./x-CumqCwEc.js";import"./createLucideIcon-DXBZklMx.js";import"./useRender-BB06x5SA.js";import"./useRenderElement-LA8Pw3Xs.js";import"./search-DD17rdvF.js";import"./input-8kTiahpQ.js";import"./Input-C0ORnEZ6.js";import"./useIsoLayoutEffect-DIDAU7Ts.js";import"./useTimeout-D6J2Kv-f.js";import"./useOnMount-BQCHLa71.js";import"./useSetFieldFocused-CeH2DQiS.js";import"./useBaseUiId-CVbxfn8b.js";import"./reason-parts-t_QCZGwm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-yKvcCFmo.js";import"./floating-BNEmHnI0.js";import"./check-DL85SzBw.js";import"./chevron-down-C6d-ws9T.js";import"./useControlled-DY8OgXOx.js";import"./ListboxSeparator-BAa-1bPb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CYlvn4sa.js";import"./useOpenChangeComplete-DwmugKcd.js";import"./index-cy-sKjrC.js";import"./index-4pwmwFHr.js";import"./useAnimationFrame-3xBXWaCo.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BgyXzVt2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D1FLO4I3.js";import"./with-selector-DeDTDx8c.js";import"./useTransitionStatus-BOa8gnbI.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-CNGOocKC.js";import"./getHighlightReason-D1ahMnKq.js";import"./getPseudoElementBounds-C-DZZDK_.js";import"./serializeValue-B8e3iXO-.js";import"./filter-D5rHlZzj.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-YJ4Bdqcj.js";import"./DirectionContext-DcQ9o1pB.js";import"./useTypeahead-BGuVligr.js";import"./CompositeList-wzd7QQPg.js";import"./useCompositeListItem-DQz6fzwh.js";import"./useButton-DNfRZ6wq.js";import"./inertValue-BnkV9ata.js";import"./usePositioner-5gk6vIUB.js";import"./useAnchoredPopupScrollLock-C5EqKB60.js";import"./useInitialLiveRegionTextMutation-Db72lwMa.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
