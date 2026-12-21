import{j as m,r as d}from"./iframe-b08CL0Tt.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-_ZtsKSdF.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-DxZ1QVNf.js";import"./index-xFlEEnvo.js";import"./index-DDkUOEBV.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CJixzbsr.js";import"./overlay-events-COfmTlWz.js";import"./multi-search-select-BMl7cv2b.js";import"./field-presentation-Cjzewa0k.js";import"./numeric-defaults-BBH2NAi5.js";import"./command-parts-Bt9FTaSM.js";import"./slot-Dz47iB6Z.js";import"./useRender-Bba1x8Px.js";import"./useRenderElement-CubbNJPl.js";import"./Input-BncaoptN.js";import"./useIsoLayoutEffect-DnspmUN2.js";import"./useTimeout-DyLDEu1r.js";import"./useOnMount-CK6-hL3C.js";import"./useSetFieldFocused-sSYuMR_5.js";import"./useBaseUiId-DFMyleJt.js";import"./reason-parts-CNIlUmXg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-vvbgxW4N.js";import"./search-DERcE6b-.js";import"./createLucideIcon-CRXxcETd.js";import"./popover-CP4WSMsW.js";/* empty css                 */import"./overlay-anchored-DltCUVKu.js";import"./TooltipProvider-C5owzEVS.js";import"./ReactStore-CFC6iAqh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B5KWJkgy.js";import"./with-selector-DVAayoxm.js";import"./FloatingRootStore-DHpdOtOy.js";import"./useOpenChangeComplete-BUgiBNZC.js";import"./useAnimationFrame-DkFTi-vM.js";import"./useTransitionStatus-GWom9fdl.js";import"./store-BqKduGCp.js";import"./useValueAsRef-BmSOVqeu.js";import"./safePolygon-D0HdmRv0.js";import"./useFocus-DLJIbrrN.js";import"./usePopupHandleStore-PPoEdzwl.js";import"./FloatingPortalLite-CIrSM_Il.js";import"./usePositioner-BQSA4_zf.js";import"./DirectionContext-CJ-T_buv.js";/* empty css                            */import"./PopoverPopup-BBv_6l-2.js";import"./useButton-ZH7B4UaM.js";import"./useTriggerFocusGuards-DQ3My66s.js";import"./useOpenInteractionType-CIDeTdCb.js";import"./inertValue-CUhGmloA.js";import"./useTriggerSwitchTransition-KOwNEcSM.js";import"./useAnchoredPopupScrollLock-DLOjYKtP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CaRs4hK1.js";import"./PreviewCardPopup-DS82xFwQ.js";import"./use-group-length-DTcGdos3.js";import"./ProxyLoader-Bkcv6RBI.js";import"./useTranslation-BGefY6_3.js";import"./Typography-BbHsg5Ot.js";import"./tooltip--tQUco0Q.js";import"./x-D2n_Da5l.js";import"./chevron-down-DFyGhwSC.js";import"./check-CVe0sG8-.js";import"./DirectionProvider-zHtIi0xR.js";import"./chevron-up-B2_NY7si.js";import"./SelectSeparator-oiXwOGqf.js";import"./ListboxSeparator-BkgIN_X_.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CVlpjTCr.js";import"./getPseudoElementBounds-B9E7eKJB.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-D50HiKqq.js";import"./CompositeList-BNJvgFLh.js";import"./useCompositeListItem-BgnIjL6f.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C4nLMGPQ.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const $e={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},s={args:{options:[]}},p={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
