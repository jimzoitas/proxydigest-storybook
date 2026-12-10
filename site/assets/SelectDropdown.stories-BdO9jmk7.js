import{j as m,r as d}from"./iframe-BOeViK3F.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-COO36YLl.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-tomXvvgO.js";import"./index-EhnpiE3I.js";import"./index-BLA9hec2.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-CInJR-hV.js";import"./overlay-events-CqLvtqRl.js";import"./multi-search-select-C3-AQqnl.js";import"./field-presentation-CXM5guLK.js";import"./numeric-defaults-CmUSL4q5.js";import"./command-parts-BUhza5um.js";import"./slot-Bj95RXaa.js";import"./useRender-DHS8OZvd.js";import"./useRenderElement-CunoHyVm.js";import"./Input-BKzNf0aO.js";import"./useIsoLayoutEffect-BWamCV5m.js";import"./useTimeout-D_AVHOK7.js";import"./useOnMount-CNo1-Rxv.js";import"./useLabelableId-D4lmm_7V.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BtN52xcA.js";import"./reason-parts-DJ6yU_Kx.js";import"./useValueChanged-PJHAD-Tr.js";import"./search-houLwEGh.js";import"./createLucideIcon-CnpZjl7h.js";import"./popover-BhIEsuNk.js";/* empty css                 */import"./overlay-anchored-cijCEVFC.js";import"./TooltipProvider-zPAvEE7P.js";import"./ReactStore-D_vRC_4r.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BKmzl7DZ.js";import"./with-selector-iPJOBHOF.js";import"./FloatingRootStore-D09T-XRi.js";import"./useOpenChangeComplete-DJzH64cT.js";import"./useAnimationFrame-DhG3GlBo.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DtgshQTz.js";import"./store-DTE3N7o8.js";import"./useValueAsRef-B52oWguO.js";import"./safePolygon-Cibno8HQ.js";import"./useFocus-Bg9Wm5bs.js";import"./usePopupHandleStore-C18nUEdA.js";import"./FloatingPortalLite-BiS6jvvx.js";import"./usePositioner-BD5FmkfV.js";import"./DirectionContext--eRjRrIC.js";/* empty css                            */import"./PopoverPopup-psCsgXs2.js";import"./useButton-u_f0FtJ1.js";import"./useTriggerFocusGuards-tYlPl1Ne.js";import"./useOpenInteractionType-BfmA0C81.js";import"./inertValue-CNgW5Qnh.js";import"./useTriggerSwitchTransition-QxGbXwZy.js";import"./useAnchoredPopupScrollLock-BmIWICKo.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C_OomFCv.js";import"./PreviewCardPopup-CyphVQhl.js";import"./use-group-length-BJdGVeZi.js";import"./ProxyLoader-DI58xZUh.js";import"./useTranslation-DjswYjcp.js";import"./Typography-B6vSFacn.js";import"./tooltip-DFSsSbz1.js";import"./x-DUIzNqsq.js";import"./chevron-down-CgKIm4j5.js";import"./check-RIguMvIS.js";import"./DirectionProvider-lYJh_eas.js";import"./chevron-up-BnC0b8vX.js";import"./SelectSeparator-B0tuX3Ry.js";import"./ListboxSeparator-BQZGObWF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CvBwikK2.js";import"./getPseudoElementBounds-DYWVQ0ge.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-Do4bDVul.js";import"./CompositeList-BfbkCMIY.js";import"./useCompositeListItem-DtpShkMz.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-wB8RpepJ.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
