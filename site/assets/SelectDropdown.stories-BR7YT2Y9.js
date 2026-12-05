import{j as m,r as d}from"./iframe-DzJC_pz5.js";import{i as b}from"./input-sizes-XwbgYqup.js";/* empty css                      */import{S as w}from"./index-BLIRblis.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./select-CGnqd3GP.js";import"./index-C8X9fELO.js";import"./index-dBr8Gtx_.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./as-child-button-DkameqMW.js";import"./overlay-events-CqE5VsKh.js";import"./multi-search-select-DXEC88Xx.js";import"./field-presentation-BmEwL-Mr.js";import"./numeric-defaults-DiayYBSE.js";import"./command-parts-K4FJ-Nvj.js";import"./slot-DDZrYnvb.js";import"./useRender-Dz1yABgN.js";import"./useRenderElement-DI-VUEeH.js";import"./Input-DJmd19yF.js";import"./useIsoLayoutEffect-1FWGX0fU.js";import"./useTimeout-jQ2bNSMx.js";import"./useOnMount-BSItqQ9r.js";import"./useLabelableId-CAPxboJc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-gQu3TFJH.js";import"./reason-parts-B8AgFhvu.js";import"./useValueChanged-CBcNcRqB.js";import"./search-3h0gJEg4.js";import"./createLucideIcon-BpZ0CQ0g.js";import"./popover-DoKF4tgf.js";/* empty css                 */import"./overlay-anchored-ZJQnzIUs.js";import"./TooltipProvider-nycc2gke.js";import"./ReactStore-BQtQpz1U.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BUmLZqAk.js";import"./with-selector-CX3UGRYx.js";import"./FloatingRootStore-n0L0dsXl.js";import"./useOpenChangeComplete-Cp6n8meT.js";import"./useAnimationFrame-BX10vh-K.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Wbou1yZJ.js";import"./store-Bs9Xlo-v.js";import"./useValueAsRef-cxVSMg3j.js";import"./safePolygon-CqChea4Q.js";import"./useFocus-Cxo9_t6u.js";import"./usePopupHandleStore-J8YKADGY.js";import"./FloatingPortalLite-xZ1ua9D2.js";import"./usePositioner-CD5km3Ji.js";import"./DirectionContext-DbxmK-7G.js";/* empty css                            */import"./PopoverPopup-C2Pcj2PW.js";import"./useButton-HFbwFBBg.js";import"./useTriggerFocusGuards-C5T1QZ4F.js";import"./useOpenInteractionType-CbrZB51i.js";import"./inertValue-e_XlmhIm.js";import"./useTriggerSwitchTransition-DfGaiZZH.js";import"./useAnchoredPopupScrollLock-C9Nv9TEl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BN5ohzPl.js";import"./PreviewCardPopup-CPQAhTtq.js";import"./use-group-length-D826URfB.js";import"./ProxyLoader-36WdCP_U.js";import"./useTranslation-JlW_diyy.js";import"./Typography-D-fHX1T1.js";import"./tooltip-DyeMwdHe.js";import"./x-DMKDY2Qd.js";import"./chevron-down-CONVws1F.js";import"./check-DbM2Lxgy.js";import"./DirectionProvider-DjY2FhZo.js";import"./chevron-up-C97hELWm.js";import"./SelectSeparator-Fz1Vyd82.js";import"./ListboxSeparator-BMH5KNWl.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CPcelwol.js";import"./getPseudoElementBounds-D5c8Pwgh.js";import"./serializeValue-B8e3iXO-.js";import"./useTypeahead-_UgVSM9v.js";import"./CompositeList-CURAb4Ht.js";import"./useCompositeListItem-HEnOTlFk.js";import"./clamp-DyuOe9kr.js";import"./CSPContext-tjxzyZaw.js";const{expect:l,userEvent:u,within:v}=__STORYBOOK_MODULE_TEST__;function g(e){const[o,t]=d.useState(e.value);return d.useEffect(()=>t(e.value),[e.value]),m.jsxs("div",{className:"pf-story-select-dropdown-preview",children:[m.jsx(w,{...e,value:o,onChange:c=>{t(c),e.onChange?.(c)}}),m.jsxs("p",{role:"status",className:"pf-story-note",children:["Selected value: ",o||"none"]})]})}const eo={title:"Components/Inputs/Select Dropdown",id:"components-inputs-selection-select-dropdown",component:w,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Application single-choice wrapper around Select. Supply options with string values, optional descriptions and disabled items; the selected trigger shows only the label. value/onChange is the public controlled contract. The fixture owns that value and reports the selection below. This wrapper does not expose an accessible-name prop; use the lower-level Select composition when a labelled form control is required."}}},args:{options:[{value:"draft",label:"Draft",description:"Still being edited"},{value:"review",label:"Ready for review",description:"Available to reviewers"},{value:"archived",label:"Archived",disabled:!0}],value:"",placeholder:"Choose status",disabled:!1},argTypes:{controlSize:{control:"inline-radio",options:b},value:{control:"select",options:["","draft","review"]},disabled:{control:"boolean"},placeholder:{control:"text"},options:{control:"object"},onChange:{action:"selection changed"}},render:e=>m.jsx(g,{...e})},r={},i={args:{value:"review"}},a={args:{value:"draft",disabled:!0}},n={args:{options:[{value:"draft",label:"Draft"},{value:"review",label:"Ready for review"}]}},p={args:{options:[]}},s={play:async({canvasElement:e})=>{const o=v(e);await u.click(o.getByRole("combobox"));const t=v(document.body);await l(await t.findByRole("option",{name:"Archived"})).toHaveAttribute("aria-disabled","true"),await u.click(t.getByRole("option",{name:/Ready for review/})),await l(o.getByRole("status")).toHaveTextContent("Selected value: review"),await l(o.getByRole("combobox")).toHaveTextContent("Ready for review")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
