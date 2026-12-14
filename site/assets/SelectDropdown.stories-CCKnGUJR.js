import{j as m,r as d}from"./iframe-DPaEzrMo.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-i2QHi8K2.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-Dld2lsvr.js";import"./index-CL9PZhoh.js";import"./index-DsHS2ARA.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CBGsZRqN.js";import"./overlay-events-Dl5uW7p6.js";import"./multi-search-select-B3CFWPqg.js";import"./field-presentation-p1BXopAB.js";import"./numeric-defaults-Cin2B-GS.js";import"./command-parts-p3P5Kz18.js";import"./slot-CfHifDKF.js";import"./useRender-BKBvUHTq.js";import"./useRenderElement-CzBTMrVL.js";import"./Input-xjqnJlNx.js";import"./useIsoLayoutEffect-rhUGIzHj.js";import"./useTimeout-8HAifabT.js";import"./useOnMount-DD-hxsCY.js";import"./useSetFieldFocused-omHOk2Sp.js";import"./useBaseUiId-B_fGnev6.js";import"./reason-parts-D0OCKYtD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D8Fa4_kB.js";import"./search-CWCS7e63.js";import"./createLucideIcon-BUKqAUcn.js";import"./popover-CJ5lVdoi.js";/* empty css                 */import"./overlay-anchored-DiIe--BW.js";import"./TooltipProvider-D4_j30Zy.js";import"./ReactStore-oKRsxdVM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-qmJ0LJS4.js";import"./with-selector-BxC2Qqwv.js";import"./FloatingRootStore-CCrGa3Ey.js";import"./useOpenChangeComplete-CMFvBmYv.js";import"./useAnimationFrame-DW6jE8Sh.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CEjBXVWN.js";import"./store-C5vfKCrK.js";import"./useValueAsRef-Bwbc20dV.js";import"./safePolygon-CPaApdWu.js";import"./useFocus-UTj37vlb.js";import"./usePopupHandleStore-BoNc2IqS.js";import"./FloatingPortalLite-D8_EBsrq.js";import"./usePositioner-DWWCUSqB.js";import"./DirectionContext-BKURTUlF.js";/* empty css                            */import"./PopoverPopup-BjPUbyR0.js";import"./useButton-BcysyLJh.js";import"./useTriggerFocusGuards-kcY9JsI0.js";import"./useOpenInteractionType-Dx9BWY_Q.js";import"./inertValue-BrA86y3Z.js";import"./useTriggerSwitchTransition-B9SHfNSf.js";import"./useAnchoredPopupScrollLock-B5SqZsGx.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CZ0ConEe.js";import"./PreviewCardPopup-73Z3V_4l.js";import"./use-group-length-CKlCdi1s.js";import"./ProxyLoader-_vH8g2dU.js";import"./useTranslation-CeB10Srb.js";import"./Typography-D30_bGIo.js";import"./tooltip-DhAr898j.js";import"./x-BuVdj57K.js";import"./chevron-down-CZkxWCSZ.js";import"./check-DYVDknI5.js";import"./DirectionProvider-ChgJYg2R.js";import"./chevron-up-D9M3fnsL.js";import"./SelectSeparator-D1l2SJEk.js";import"./ListboxSeparator-z7goUzA3.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Br8Ghq1M.js";import"./getPseudoElementBounds-4jOsKpT0.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-vdo8CaHd.js";import"./CompositeList-DZtzXdXC.js";import"./useCompositeListItem-DLuNV0gu.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-C-eoZHP9.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
