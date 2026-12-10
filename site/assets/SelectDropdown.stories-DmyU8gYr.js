import{j as m,r as d}from"./iframe-5IYIHtNU.js";import{i as b}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{S as w}from"./index-WMeS7m_H.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-muBvuoU2.js";import"./index-BXbg8b4M.js";import"./index-Vpo3tMQB.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-BesUrLVe.js";import"./overlay-events-CfBfE_sY.js";import"./multi-search-select-D17pS-mR.js";import"./field-presentation-D7nLcugj.js";import"./numeric-defaults-CEb0hA8-.js";import"./command-parts-SoJIKZfd.js";import"./slot-DaCJbMgb.js";import"./useRender-AcY_QFhU.js";import"./useRenderElement-C-dllOPF.js";import"./Input-CzDqBb9_.js";import"./useIsoLayoutEffect-CX8mjKUd.js";import"./useTimeout-eEcWc5Tu.js";import"./useOnMount-BTNjBBHR.js";import"./useLabelableId-DcmhS0IQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Bv8Qdtrh.js";import"./reason-parts-EkVY7cXm.js";import"./useValueChanged-DMSoerqt.js";import"./search-D6qZVzsD.js";import"./createLucideIcon-t7kCE7r_.js";import"./popover-eee4wqEo.js";/* empty css                 */import"./overlay-anchored-p5lP2tfx.js";import"./TooltipProvider-DhVhMRi3.js";import"./ReactStore-CfoSCCcH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3cncxMi.js";import"./with-selector-Dvjg9qvS.js";import"./FloatingRootStore-D_Rm1To1.js";import"./useOpenChangeComplete-D9EMEy8Y.js";import"./useAnimationFrame-QpD_WMCt.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CV_rUu7j.js";import"./store-CnHKYqFE.js";import"./useValueAsRef-7m00vDeO.js";import"./safePolygon-B_XUb4fj.js";import"./useFocus-B2NdjEDA.js";import"./usePopupHandleStore-DK5uOq25.js";import"./FloatingPortalLite-oKHfZ1Kk.js";import"./usePositioner-CGuB5EDq.js";import"./DirectionContext-CxSFyTcA.js";/* empty css                            */import"./PopoverPopup-C-jKPXk3.js";import"./useButton-DOJY57Jv.js";import"./useTriggerFocusGuards-BKAQJSSD.js";import"./useOpenInteractionType-CIXqar07.js";import"./inertValue-CskU5aEM.js";import"./useTriggerSwitchTransition-Bu9X7aY5.js";import"./useAnchoredPopupScrollLock-Ds8hvZAS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-YBRMCMbK.js";import"./PreviewCardPopup-DX2fWEnN.js";import"./use-group-length-JX_19Woy.js";import"./ProxyLoader-B23ApEbb.js";import"./useTranslation-DFyiy7od.js";import"./Typography-BqtFAFIX.js";import"./tooltip-BJ9tQr-5.js";import"./x-D-u_1Q_a.js";import"./chevron-down-CyRV678C.js";import"./check-CaXQ6y1x.js";import"./DirectionProvider-B3G6pvzY.js";import"./chevron-up-tlxKRgjo.js";import"./SelectSeparator-BTy7fsFc.js";import"./ListboxSeparator-TsMP4wkQ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CmBIKPYi.js";import"./getPseudoElementBounds-3eSYRkH6.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-DsKcqCY2.js";import"./CompositeList-DH-t8RDt.js";import"./useCompositeListItem-Cktf4lbL.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-1JpiCqm0.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
