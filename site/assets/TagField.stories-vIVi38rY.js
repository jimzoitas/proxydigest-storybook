import{j as o,r as d}from"./iframe-Cm8XDXTZ.js";import{T as u}from"./index-BlJ2Ial8.js";import{L as g}from"./label-VPOcQZ5m.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-B0TUYV9Q.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DfyGBi33.js";import"./x-KsEJq6Q_.js";import"./createLucideIcon-By-PM0Zb.js";import"./useRender-4GSQzabl.js";import"./useRenderElement-D7iaB06C.js";import"./search-LCfeuzGw.js";import"./input-2sN2JW_k.js";import"./Input-C-5sJww_.js";import"./useIsoLayoutEffect-CndzBRSb.js";import"./useTimeout-BlAYcMUM.js";import"./useOnMount-B8gkOYIQ.js";import"./useSetFieldFocused-BB4TMaGU.js";import"./useBaseUiId-Bf3Ir72F.js";import"./reason-parts-D2rMawbO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-7c5gkoeD.js";import"./floating-BNEmHnI0.js";import"./check-D9QzpFJh.js";import"./chevron-down-CsCQpVUg.js";import"./useControlled-BwcymcCd.js";import"./ListboxSeparator-DVL4NOCu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BALYy6iI.js";import"./useOpenChangeComplete-DYXpVcpa.js";import"./index-316G9KSM.js";import"./index-CfxTaUhc.js";import"./useAnimationFrame-XHleqANX.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Cx6cpOQ0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CrggaeE8.js";import"./with-selector-DqwbUvDa.js";import"./useTransitionStatus-BcVNt6sM.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-B29S8KL-.js";import"./getHighlightReason-bsYAIWEB.js";import"./getPseudoElementBounds-B1O6gj5y.js";import"./serializeValue-B8e3iXO-.js";import"./filter-ScXp2_kN.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-COu2JRzR.js";import"./DirectionContext-CpxcLS4n.js";import"./useTypeahead-AxT43tS3.js";import"./CompositeList-D2LZTSBu.js";import"./useCompositeListItem-CIyro01p.js";import"./useButton-C-4nx-XH.js";import"./inertValue-DY2d2EZi.js";import"./usePositioner-CzwRUkoV.js";import"./useAnchoredPopupScrollLock-Cj3VEbSF.js";import"./useInitialLiveRegionTextMutation-C778dwpm.js";const{expect:c,userEvent:n,within:l}=__STORYBOOK_MODULE_TEST__;function v(e){const[t,a]=d.useState(e.value);return o.jsxs(o.Fragment,{children:[o.jsx(g,{htmlFor:"example-tags",children:e.label}),o.jsx(u,{...e,id:"example-tags",value:t,onChange:a})]})}const Ee={title:"Patterns/Tag Field",component:u,args:{label:"Tags",value:["Spring"],onChange:()=>{},suggestions:["Spring","Summer","Autumn"],createLabel:e=>"Create "+e,removeLabel:e=>"Remove "+e,placeholder:"Add tags…"},render:e=>o.jsx(v,{...e})},i={play:async({canvasElement:e})=>{const t=l(e),a=t.getByRole("combobox",{name:"Tags"});await n.click(a),await n.click(await l(e.ownerDocument.body).findByRole("option",{name:"Summer"})),await n.type(a,"Winter{Enter}"),await c(t.getByRole("button",{name:"Remove Winter"})).toBeVisible(),await n.click(t.getByRole("button",{name:"Remove Winter"})),await c(t.queryByRole("button",{name:"Remove Winter"})).toBeNull()}},r={args:{value:["Spring","Summer"]}},m={args:{value:[],suggestions:[]}},s={args:{appearance:"borderless"}},p={args:{disabled:!0,value:["Spring","Summer"]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
