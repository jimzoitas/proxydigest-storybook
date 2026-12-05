import{j as m,r as d}from"./iframe-DcPVRLWG.js";import{i as b}from"./input-sizes-XwbgYqup.js";/* empty css                      */import{S as w}from"./index-CBE7a0s2.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-D3YkY5U1.js";import"./index-oRPpOSet.js";import"./index-CxcTo7k2.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BUPgRLAe.js";import"./overlay-events-BVDdIlKk.js";import"./multi-search-select-mzyu0feA.js";import"./field-presentation-CRablSzl.js";import"./numeric-defaults-DiayYBSE.js";import"./command-parts-C0U1I1zO.js";import"./slot-Do7JIufJ.js";import"./useRender-BFlx-M0E.js";import"./useRenderElement-Baj7A0pb.js";import"./Input-CVvsK1vi.js";import"./useIsoLayoutEffect-DFR3iL9d.js";import"./useTimeout-DXgMq4XY.js";import"./useOnMount-DML1pOTm.js";import"./useLabelableId-BQsgssz3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DCqOlR3G.js";import"./reason-parts-CeM8lilA.js";import"./useValueChanged-BSpjO7-X.js";import"./search-CbRSJd0b.js";import"./createLucideIcon-KKRSwvXJ.js";import"./popover-TKq5QniW.js";/* empty css                 */import"./overlay-anchored-DRx1VXBE.js";import"./TooltipProvider-jq8su1Qo.js";import"./ReactStore-CYMdD0fB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CggajhVj.js";import"./with-selector-jyuf6-Fm.js";import"./FloatingRootStore-BXbvlzAR.js";import"./useOpenChangeComplete-pGQVvX9R.js";import"./useAnimationFrame-Cun99bIU.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C5Q1yv0C.js";import"./store-BiUkNWLf.js";import"./useValueAsRef-BciXDpMY.js";import"./safePolygon-BYyKYhw3.js";import"./useFocus-3pnslwY0.js";import"./usePopupHandleStore-X3Ghh_EK.js";import"./FloatingPortalLite-CUB-YLZP.js";import"./usePositioner-C79yHmbp.js";import"./DirectionContext-Dy8AeHa4.js";/* empty css                            */import"./PopoverPopup-owxNfMzx.js";import"./useButton-DsWEQIJG.js";import"./useTriggerFocusGuards-ikjPkeQL.js";import"./useOpenInteractionType-Cyp8fYRy.js";import"./inertValue-CXH197JU.js";import"./useTriggerSwitchTransition-BdzUUHeN.js";import"./useAnchoredPopupScrollLock-BH04mKe9.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B_AXxVbg.js";import"./PreviewCardPopup-B8UbpgJW.js";import"./use-group-length-OoytbTsn.js";import"./ProxyLoader-qaj7V4aI.js";import"./useTranslation-jubcTiBO.js";import"./Typography-CGKSRBVJ.js";import"./tooltip-DxOz8bYr.js";import"./x-CTNNoA2C.js";import"./chevron-down-BeurUKt5.js";import"./check-CU21IZY7.js";import"./DirectionProvider-CeejJAl4.js";import"./chevron-up-e0y5K0e8.js";import"./SelectSeparator-DtcvonAt.js";import"./ListboxSeparator-CQDUqQC9.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Bpg8liT9.js";import"./getPseudoElementBounds-BXeoB9tZ.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-BM2hb_qk.js";import"./CompositeList-CJXbArah.js";import"./useCompositeListItem-DWumQC0f.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-D8LHB0VT.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    options: []
  }
}`,...p.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const oo=["Playground","Selected","Disabled","PlainOptions","EmptyOptions","ChooseOption"];export{s as ChooseOption,a as Disabled,p as EmptyOptions,n as PlainOptions,r as Playground,i as Selected,oo as __namedExportsOrder,eo as default};
