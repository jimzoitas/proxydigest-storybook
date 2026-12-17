import{j as m,r as d}from"./iframe-DEU6feR7.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-CuAgttmV.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-KfMb5Oif.js";import"./index-BhTKgOFO.js";import"./index-ClDh2sqE.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CGDEOOkb.js";import"./overlay-events-CjY9gDdt.js";import"./multi-search-select-CxvG3vzO.js";import"./field-presentation-vbV_Y25V.js";import"./numeric-defaults-DSEJjs7i.js";import"./command-parts-l7ARdxno.js";import"./slot-DRXmz2JE.js";import"./useRender-B8yt_rVq.js";import"./useRenderElement-BkwgBjv5.js";import"./Input-DAk9LMsz.js";import"./useIsoLayoutEffect-eFirgy1f.js";import"./useTimeout-BK4yzbXL.js";import"./useOnMount-BTQSj1vw.js";import"./useSetFieldFocused-vKjyMNl9.js";import"./useBaseUiId-CQKxJGPl.js";import"./reason-parts-By99HkhO.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-BL5XN7TM.js";import"./search-D9638hbn.js";import"./createLucideIcon-BWTJZ1Gi.js";import"./popover-InEmg0g2.js";/* empty css                 */import"./overlay-anchored-D3Ye2QGr.js";import"./TooltipProvider-DiV8j4_e.js";import"./ReactStore-m4hFJkwo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CZnoxNM6.js";import"./with-selector-oBD7t6M3.js";import"./FloatingRootStore-BplwVm67.js";import"./useOpenChangeComplete-BU5jD-gp.js";import"./useAnimationFrame-DpZaAVFN.js";import"./useTransitionStatus-DId1IvSK.js";import"./store-Bddl6mZE.js";import"./useValueAsRef-D9Z_UHGo.js";import"./safePolygon-DowsUfG4.js";import"./useFocus-LBq6XVRl.js";import"./usePopupHandleStore-C5w3HJGQ.js";import"./FloatingPortalLite-BwNgVSpq.js";import"./usePositioner-BwnjFPP8.js";import"./DirectionContext-DcBZpP7w.js";/* empty css                            */import"./PopoverPopup-DCMM0obU.js";import"./useButton-D0JKX7xW.js";import"./useTriggerFocusGuards-Ds_QhdBH.js";import"./useOpenInteractionType-UZayOyL5.js";import"./inertValue-Bqx8g4DU.js";import"./useTriggerSwitchTransition-DddBwnwN.js";import"./useAnchoredPopupScrollLock-CKneUYSC.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-YKn-vOBb.js";import"./PreviewCardPopup-CSKbHtxl.js";import"./use-group-length-DDVR2jUw.js";import"./ProxyLoader-CurfNasF.js";import"./useTranslation-BL3HDw0A.js";import"./Typography-KpTTHe6_.js";import"./tooltip-Dc_VuViW.js";import"./x-ClgjhVfN.js";import"./chevron-down-IU1NNf_v.js";import"./check-DPRPHTzp.js";import"./DirectionProvider-DfI1C-f4.js";import"./chevron-up-rN8etjSt.js";import"./SelectSeparator-lawzQF1_.js";import"./ListboxSeparator-HFniNeFI.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Bl_Tf52L.js";import"./getPseudoElementBounds-D7vqdxNu.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Cjh-0g20.js";import"./CompositeList-DU8ACQN4.js";import"./useCompositeListItem-Bqh3KXw2.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-B_tyJVHb.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    value: "review"
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "draft",
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      value: "draft",
      label: "Draft"
    }, {
      value: "review",
      label: "Ready for review"
    }]
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    const menu = within(document.body);
    await expect(await menu.findByRole("option", {
      name: "Archived"
    })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(menu.getByRole("option", {
      name: /Ready for review/
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Selected value: review");
    await expect(canvas.getByRole("combobox")).toHaveTextContent("Ready for review");
  }
}`,...p.parameters?.docs?.source}}};const eo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{p as ChooseOption,a as Disabled,s as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,eo as __namedExportsOrder,$e as default};
